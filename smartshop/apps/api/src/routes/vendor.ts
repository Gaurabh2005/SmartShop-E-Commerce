import { Router } from "express";
import { PrismaClient } from "@prisma/client";

const router = Router();
const prisma = new PrismaClient();

router.get("/dashboard-summary", async (_req, res) => {
  try {
    let seller: any = null;
    let tailors: any[] = [];
    try {
      seller = await (prisma as any).sellers?.findFirst();
      tailors = await (prisma as any).tailors?.findMany({ take: 3 });
    } catch (e) {
      // Prisma fallback
    }

    const businessName = seller?.business_name || seller?.businessName || "Bengal Weaves Studio";
    const gstin = seller?.gstin || "19AAACB2212M1Z5";
    const tailorShop = tailors?.[0]?.shop_name || tailors?.[0]?.shopName || "Rafiq Master & Sons Tailors";

    return res.json({
      vendor: {
        id: seller?.id || "v-01",
        businessName,
        gstin,
        totalRevenue: 48920,
        pendingPayout: 18450,
        settledPayout: 30470,
        activeOrdersCount: 2,
        recentOrders: [
          {
            id: "ORD-9821",
            item: "Women Floral Printed Summer Day Dress",
            customer: "Ritika Sen",
            amount: 2299,
            payout: 2207,
            status: "PROCESSING",
            date: "20 Sep 2026",
            hasTailor: true
          },
          {
            id: "ORD-9815",
            item: "Men Slim-Fit Black Formal Blazer Suit",
            customer: "Anirban Mukherjee",
            amount: 4999,
            payout: 4799,
            status: "DISPATCHED",
            date: "19 Sep 2026",
            hasTailor: false
          }
        ]
      },
      tailor: {
        id: tailors?.[0]?.id || "t-01",
        shopName: tailorShop,
        rating: 4.9,
        totalStitchingEarned: 14850,
        pendingSettlement: 4200,
        completedFittings: 38,
        activeAssignments: [
          {
            bookingId: "TLR-6854",
            service: "Standard Fitting & Alteration",
            garment: "Women Floral Printed Summer Day Dress",
            customer: "Ritika Sen",
            pickupDate: "22 Sep 2026",
            measurements: { chest: "38\"", waist: "32\"", length: "40\"" },
            payout: 322,
            status: "PICKUP_SCHEDULED"
          },
          {
            bookingId: "TLR-6790",
            service: "Trouser Waist & Hem Tapering",
            garment: "Men Classic Dark Wash Denim Jeans",
            customer: "Devendra Verma",
            pickupDate: "21 Sep 2026",
            measurements: { waist: "34\"", length: "42\"" },
            payout: 230,
            status: "IN_ALTERATION"
          }
        ]
      }
    });
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
});

export default router;
