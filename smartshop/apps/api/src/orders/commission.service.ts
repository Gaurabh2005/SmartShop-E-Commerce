import { Injectable } from '@nestjs/common';

export interface CommissionPlan {
  rateBps: number;
  flatFeeMinor: bigint;
  minFeeMinor: bigint;
  maxFeeMinor?: bigint | null;
}

export interface SuborderSummary {
  sellerId: string;
  subtotalMinor: bigint;
  shippingMinor: bigint;
  commissionMinor: bigint;
  gatewayFeeMinor: bigint;
  payoutMinor: bigint;
}

export interface LedgerEntryRecord {
  txnId: string;
  account: string;
  direction: 'D' | 'C';
  amountMinor: bigint;
  currency: string;
  refType: string;
  refId: string;
}

@Injectable()
export class CommissionService {
  resolveFee(plan: CommissionPlan, subtotalMinor: bigint): {
    rateBps: number;
    flatMinor: bigint;
    feeMinor: bigint;
  } {
    let fee = (subtotalMinor * BigInt(plan.rateBps)) / 10000n + plan.flatFeeMinor;
    if (plan.minFeeMinor > fee) fee = plan.minFeeMinor;
    if (plan.maxFeeMinor != null && fee > plan.maxFeeMinor) fee = plan.maxFeeMinor;
    return { rateBps: plan.rateBps, flatMinor: plan.flatFeeMinor, feeMinor: fee };
  }

  buildLedger(txnId: string, suborderId: string, suborder: SuborderSummary): LedgerEntryRecord[] {
    const gross = suborder.subtotalMinor + suborder.shippingMinor;
    const entries: LedgerEntryRecord[] = [
      { txnId, account: 'buyer:escrow', direction: 'D', amountMinor: gross, currency: 'INR', refType: 'ORDER', refId: suborderId },
      { txnId, account: `seller:${suborder.sellerId}:payable`, direction: 'C', amountMinor: suborder.payoutMinor, currency: 'INR', refType: 'ORDER', refId: suborderId },
      { txnId, account: 'platform:revenue', direction: 'C', amountMinor: suborder.commissionMinor, currency: 'INR', refType: 'ORDER', refId: suborderId },
      { txnId, account: 'gateway:fees', direction: 'C', amountMinor: suborder.gatewayFeeMinor, currency: 'INR', refType: 'ORDER', refId: suborderId },
    ];

    const debits = entries.filter((e) => e.direction === 'D').reduce((s, e) => s + e.amountMinor, 0n);
    const credits = entries.filter((e) => e.direction === 'C').reduce((s, e) => s + e.amountMinor, 0n);
    if (debits !== credits) {
      throw new Error(`Unbalanced ledger transaction ${txnId}: Debits ${debits} vs Credits ${credits}`);
    }
    return entries;
  }
}
