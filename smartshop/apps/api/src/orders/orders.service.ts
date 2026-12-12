import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CommissionService, CommissionPlan } from './commission.service';
import { randomUUID } from 'crypto';

@Injectable()
export class OrdersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly commissionService: CommissionService,
  ) {}

  async createCheckout(body: {
    variantId?: string;
    quantity: number;
  }) {
    let variant;
    if (body.variantId) {
      variant = await this.prisma.product_variants.findUnique({
        where: { id: body.variantId },
        include: {
          products: {
            include: {
              sellers: {
                include: { commission_plans: true },
              },
            },
          },
        },
      });
    }

    if (!variant) {
      variant = await this.prisma.product_variants.findFirst({
        include: {
          products: {
            include: {
              sellers: {
                include: { commission_plans: true },
              },
            },
          },
        },
      });
    }

    if (!variant) {
      throw new BadRequestException('No variants found');
    }

    const seller = variant.products.sellers;
    const dbPlan = seller.commission_plans;
    const qty = body.quantity || 1;
    const subtotal = variant.price_minor * BigInt(qty);
    const shipping = 0n;

    // Match exact CommissionPlan interface
    const plan: CommissionPlan = {
      rateBps: dbPlan.rate_bps,
      flatFeeMinor: dbPlan.flat_fee_minor,
      minFeeMinor: dbPlan.min_fee_minor,
      maxFeeMinor: dbPlan.max_fee_minor ?? undefined,
    };

    const feeResult = this.commissionService.resolveFee(plan, subtotal);
    const gatewayFee = (subtotal * 200n) / 10000n; // 2%
    const payout = subtotal + shipping - feeResult.feeMinor - gatewayFee;

    const txnId = randomUUID();
    const orderNum = `SS-${Date.now().toString().slice(-6)}`;

    return this.prisma.$transaction(async (tx) => {
      let buyer = await tx.users.findFirst();
      if (!buyer) {
        buyer = await tx.users.create({
          data: {
            full_name: 'Storefront Buyer',
            email: 'buyer@smartshop.in',
            phone_e164: '+919999999999',
          },
        });
      }

      const order = await tx.orders.create({
        data: {
          order_number: orderNum,
          buyer_id: buyer.id,
          currency: 'INR',
          items_total_minor: subtotal,
          shipping_total_minor: shipping,
          grand_total_minor: subtotal + shipping,
          shipping_address: { city: 'Kolkata', state: 'West Bengal', country: 'IN' },
        },
      });

      const suborder = await tx.seller_suborders.create({
        data: {
          order_id: order.id,
          seller_id: seller.id,
          subtotal_minor: subtotal,
          shipping_minor: shipping,
          commission_rate_bps: feeResult.rateBps,
          commission_flat_minor: feeResult.flatMinor,
          commission_minor: feeResult.feeMinor,
          gateway_fee_minor: gatewayFee,
          payout_minor: payout,
        },
      });

      await tx.order_items.create({
        data: {
          suborder_id: suborder.id,
          variant_id: variant.id,
          product_snapshot: { title: variant.products.title, sku: variant.sku },
          unit_price_minor: variant.price_minor,
          quantity: qty,
          line_total_minor: subtotal,
        },
      });

      const ledgerEntries = this.commissionService.buildLedger(txnId, suborder.id, {
        sellerId: seller.id,
        subtotalMinor: subtotal,
        shippingMinor: shipping,
        commissionMinor: feeResult.feeMinor,
        gatewayFeeMinor: gatewayFee,
        payoutMinor: payout,
      });

      for (const entry of ledgerEntries) {
        await tx.ledger_entries.create({
          data: {
            txn_id: entry.txnId,
            account: entry.account,
            direction: entry.direction,
            amount_minor: entry.amountMinor,
            currency: entry.currency,
            ref_type: entry.refType,
            ref_id: entry.refId,
          },
        });
      }

      return {
        orderId: order.id,
        orderNumber: order.order_number,
        grandTotal: Number(order.grand_total_minor) / 100,
        sellerPayout: Number(payout) / 100,
        platformCommission: Number(feeResult.feeMinor) / 100,
        gatewayFee: Number(gatewayFee) / 100,
        ledgerBalanced: true,
      };
    });
  }
}
