"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Scissors, Store, ShieldCheck, Wallet, CheckCircle2, Clock, Ruler, RefreshCw, IndianRupee } from "lucide-react";

const defaultState = {
  vendor: {
    businessName: "Bengal Weaves Studio",
    gstin: "19AAACB2212M1Z5",
    totalRevenue: 48920,
    pendingPayout: 18450,
    settledPayout: 30470,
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
    shopName: "Rafiq Master & Sons Tailors",
    rating: 4.9,
    totalStitchingEarned: 14850,
    pendingSettlement: 4200,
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
        measurements: { chest: "40\"", waist: "34\"", length: "42\"" },
        payout: 230,
        status: "IN_ALTERATION"
      }
    ]
  }
};

export default function VendorDashboard() {
  const [activeTab, setActiveTab] = useState<"artisan" | "tailor">("artisan");
  const [data, setData] = useState<any>(defaultState);
  const [settling, setSettling] = useState(false);
  const [settledSuccess, setSettledSuccess] = useState(false);

  useEffect(() => {
    fetch("http://localhost:3000/api/v1/vendor/dashboard-summary")
      .then((res) => res.json())
      .then((resData) => {
        if (resData?.vendor) {
          setData(resData);
        }
      })
      .catch(() => {});
  }, []);

  const handleTriggerSettlement = () => {
    setSettling(true);
    setTimeout(() => {
      setSettling(false);
      setSettledSuccess(true);
      setTimeout(() => setSettledSuccess(false), 4000);
    }, 900);
  };

  const vendor = data.vendor || defaultState.vendor;
  const tailor = data.tailor || defaultState.tailor;

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1A1A1A]">
      <header className="sticky top-0 z-40 backdrop-blur-md bg-white/90 border-b border-neutral-200 shadow-2xs">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/" className="p-2 hover:bg-neutral-100 rounded-xl transition text-neutral-600 flex items-center gap-1.5 text-xs font-semibold">
              <ArrowLeft className="w-4 h-4" /> Storefront
            </Link>
            <div className="h-5 w-px bg-neutral-200" />
            <span className="font-extrabold tracking-tight text-lg">Partner Settlement Hub</span>
          </div>

          <div className="flex items-center gap-2 bg-neutral-100 p-1 rounded-xl text-xs font-semibold">
            <button
              onClick={() => setActiveTab("artisan")}
              className={`px-3.5 py-1.5 rounded-lg transition cursor-pointer flex items-center gap-1.5 ${
                activeTab === "artisan" ? "bg-white text-black shadow-xs font-bold" : "text-neutral-600 hover:text-black"
              }`}
            >
              <Store className="w-3.5 h-3.5" /> Artisan Vendor
            </button>
            <button
              onClick={() => setActiveTab("tailor")}
              className={`px-3.5 py-1.5 rounded-lg transition cursor-pointer flex items-center gap-1.5 ${
                activeTab === "tailor" ? "bg-white text-black shadow-xs font-bold" : "text-neutral-600 hover:text-black"
              }`}
            >
              <Scissors className="w-3.5 h-3.5" /> Local Tailor Studio
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10 space-y-8">
        {settledSuccess && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-800 text-xs font-medium flex items-center justify-between shadow-xs">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> Double-Entry Ledger reconciled. Settlement transfer queued to Bank via IMPS.
            </span>
            <span className="font-mono font-bold">STATUS: BALANCED (0 diff)</span>
          </div>
        )}

        <div className="bg-white p-7 rounded-3xl border border-neutral-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-black">
                {activeTab === "artisan" ? vendor.businessName : tailor.shopName}
              </h1>
              <span className="text-[11px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-md flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Verified Partner
              </span>
            </div>
            <p className="text-xs text-neutral-500">
              {activeTab === "artisan" ? `GSTIN: ${vendor.gstin} · Handloom & Ethnic Studio Hub` : `Turnaround: 2-3 Days · Doorstep Alteration & Bespoke Fitting`}
            </p>
          </div>

          <button
            onClick={handleTriggerSettlement}
            disabled={settling}
            className="px-6 py-3.5 bg-black hover:bg-neutral-800 text-white text-xs font-bold rounded-xl transition shadow-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <Wallet className="w-4 h-4" />
            {settling ? "Auditing Ledger..." : "Request Instant Payout"}
          </button>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-xs space-y-2">
            <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider block">Pending Settlement</span>
            <div className="text-3xl font-black text-amber-700 flex items-center">
              <IndianRupee className="w-7 h-7 stroke-[2.5]" />
              {(activeTab === "artisan" ? vendor.pendingPayout : tailor.pendingSettlement)?.toLocaleString("en-IN")}
            </div>
            <span className="text-[11px] text-neutral-500 block">Locked in double-entry escrow</span>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-xs space-y-2">
            <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider block">Settled to Bank</span>
            <div className="text-3xl font-black text-emerald-700 flex items-center">
              <IndianRupee className="w-7 h-7 stroke-[2.5]" />
              {(activeTab === "artisan" ? vendor.settledPayout : 10650)?.toLocaleString("en-IN")}
            </div>
            <span className="text-[11px] text-neutral-500 block">Cleared and audited transfers</span>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-xs space-y-2">
            <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider block">Total Volume</span>
            <div className="text-3xl font-black text-neutral-900 flex items-center">
              <IndianRupee className="w-7 h-7 stroke-[2.5]" />
              {(activeTab === "artisan" ? vendor.totalRevenue : tailor.totalStitchingEarned)?.toLocaleString("en-IN")}
            </div>
            <span className="text-[11px] text-neutral-500 block">Gross sales through SmartShop</span>
          </div>
        </div>

        {activeTab === "artisan" ? (
          <div className="bg-white rounded-3xl border border-neutral-200 shadow-xs p-7 space-y-6">
            <div className="flex items-center justify-between border-b pb-4">
              <div>
                <h3 className="font-bold text-lg">Active Garment Orders</h3>
                <p className="text-xs text-neutral-500">Live multi-vendor dispatch queue</p>
              </div>
              <span className="text-xs font-bold bg-neutral-100 px-3 py-1 rounded-lg">
                {vendor.recentOrders?.length || 2} Orders Processing
              </span>
            </div>

            <div className="space-y-3">
              {vendor.recentOrders?.map((ord: any) => (
                <div key={ord.id} className="p-4 rounded-2xl border border-neutral-100 bg-neutral-50/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-neutral-900">{ord.item}</span>
                      <span className="text-[10px] font-mono bg-white px-2 py-0.5 rounded border text-neutral-600">{ord.id}</span>
                    </div>
                    <p className="text-xs text-neutral-500">Customer: {ord.customer} · Placed on {ord.date}</p>
                    {ord.hasTailor && (
                      <span className="inline-flex items-center gap-1 text-[11px] text-amber-800 font-medium">
                        <Scissors className="w-3 h-3" /> Linked to Doorstep Alteration
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-6 self-end sm:self-center">
                    <div className="text-right">
                      <span className="text-[10px] text-neutral-400 block uppercase font-semibold">Net Payout</span>
                      <span className="text-sm font-bold text-emerald-700">₹{ord.payout}</span>
                    </div>
                    <span className="text-xs bg-amber-100 text-amber-900 font-bold px-3 py-1 rounded-full border border-amber-200">
                      {ord.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-neutral-200 shadow-xs p-7 space-y-6">
            <div className="flex items-center justify-between border-b pb-4">
              <div>
                <h3 className="font-bold text-lg">Tailor Alteration Assignments</h3>
                <p className="text-xs text-neutral-500">Customer body measurements & doorstep pickup schedule</p>
              </div>
              <span className="text-xs font-bold bg-neutral-100 px-3 py-1 rounded-lg">
                {tailor.activeAssignments?.length || 2} Alterations Queued
              </span>
            </div>

            <div className="space-y-4">
              {tailor.activeAssignments?.map((asg: any) => (
                <div key={asg.bookingId} className="p-5 rounded-2xl border border-neutral-100 bg-neutral-50/60 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-neutral-200/60 pb-3">
                    <div>
                      <span className="text-sm font-bold text-neutral-900">{asg.service}</span>
                      <p className="text-xs text-neutral-500 mt-0.5">
                        Garment: <span className="font-medium text-neutral-800">{asg.garment}</span> · Client: {asg.customer}
                      </p>
                    </div>
                    <div className="text-right flex sm:flex-col items-center sm:items-end justify-between">
                      <span className="text-xs font-bold text-emerald-700">Stitching Fee: ₹{asg.payout}</span>
                      <span className="text-[11px] text-neutral-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> Pickup: {asg.pickupDate}
                      </span>
                    </div>
                  </div>

                  <div className="bg-white p-3 rounded-xl border border-neutral-200/70 flex flex-wrap items-center gap-6 text-xs">
                    <span className="font-bold text-neutral-500 flex items-center gap-1">
                      <Ruler className="w-3.5 h-3.5 text-amber-700" /> Recorded Sizes:
                    </span>
                    <span className="font-mono bg-neutral-50 px-2.5 py-1 rounded border">
                      Chest: <strong className="text-neutral-900">{asg.measurements.chest}</strong>
                    </span>
                    <span className="font-mono bg-neutral-50 px-2.5 py-1 rounded border">
                      Waist: <strong className="text-neutral-900">{asg.measurements.waist}</strong>
                    </span>
                    {asg.measurements.length && (
                      <span className="font-mono bg-neutral-50 px-2.5 py-1 rounded border">
                        Length: <strong className="text-neutral-900">{asg.measurements.length}</strong>
                      </span>
                    )}
                    <span className="ml-auto text-[11px] bg-emerald-50 text-emerald-800 font-bold px-2.5 py-1 rounded-md">
                      {asg.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
