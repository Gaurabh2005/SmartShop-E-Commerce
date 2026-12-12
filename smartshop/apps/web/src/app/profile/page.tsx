"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, User, MapPin, Ruler, Package, ShieldCheck, Mail, Phone, Edit3, CheckCircle2, Sparkles, LogOut, Truck, Clock, Check, X } from "lucide-react";

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);
  const [activeSection, setActiveSection] = useState<"profile" | "orders" | "measurements">("profile");
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [trackingOrder, setTrackingOrder] = useState<any>(null);

  useEffect(() => {
    const saved = localStorage.getItem("smartshop_user");
    if (saved) {
      try {
        setUser(JSON.parse(saved));
      } catch (e) {}
    } else {
      const initial = {
        name: "",
        email: "",
        phone: "",
        address: "",
        measurements: { chest: "38", waist: "32", length: "40" },
        skinTone: { band: "Standard Profile", undertone: "Neutral", season: "All-Season" },
        orders: []
      };
      setUser(initial);
    }
  }, []);

  const handleUpdateField = (key: string, val: string) => {
    const updated = { ...user, [key]: val };
    setUser(updated);
    localStorage.setItem("smartshop_user", JSON.stringify(updated));
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleUpdateMeasurement = (k: string, val: string) => {
    const updated = {
      ...user,
      measurements: { ...user.measurements, [k]: val }
    };
    setUser(updated);
    localStorage.setItem("smartshop_user", JSON.stringify(updated));
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleLogout = () => {
    localStorage.removeItem("smartshop_user");
    window.location.href = "/";
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1A1A1A]">
      <header className="sticky top-0 z-40 backdrop-blur-md bg-white/90 border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/" className="p-2 hover:bg-neutral-100 rounded-xl transition text-neutral-600 flex items-center gap-1.5 text-xs font-semibold">
              <ArrowLeft className="w-4 h-4" /> Storefront
            </Link>
            <div className="h-5 w-px bg-neutral-200" />
            <span className="font-extrabold tracking-tight text-lg">My Account</span>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/" className="text-xs text-neutral-500 hover:text-black font-semibold">
              Continue Shopping
            </Link>
            <button
              onClick={handleLogout}
              className="text-xs font-semibold text-red-600 hover:text-red-700 cursor-pointer flex items-center gap-1"
            >
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        {savedSuccess && (
          <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-800 text-xs font-medium flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Profile details & measurements updated successfully!</span>
          </div>
        )}

        <div className="grid md:grid-cols-12 gap-8">
          {/* Sidebar */}
          <div className="md:col-span-4 space-y-4">
            <div className="bg-white p-6 rounded-3xl border border-neutral-200 shadow-xs flex items-center gap-4">
              <div className="h-14 w-14 rounded-full bg-neutral-900 text-white flex items-center justify-center font-bold text-xl uppercase shadow-xs">
                {user.name ? user.name.charAt(0) : "U"}
              </div>
              <div className="min-w-0">
                <span className="text-[11px] text-neutral-400 font-medium block">Hello,</span>
                <h3 className="font-bold text-base text-neutral-900 truncate">
                  {user.name || "Customer Account"}
                </h3>
                <span className="text-xs text-neutral-500 truncate block">
                  {user.phone || "No phone number added"}
                </span>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-neutral-200 shadow-xs overflow-hidden text-xs font-semibold">
              <button
                onClick={() => setActiveSection("profile")}
                className={`w-full p-4 text-left flex items-center gap-3 border-b border-neutral-100 transition cursor-pointer ${
                  activeSection === "profile" ? "bg-amber-50/70 text-amber-900 font-bold" : "text-neutral-700 hover:bg-neutral-50"
                }`}
              >
                <User className="w-4 h-4 text-neutral-500" /> Personal Information & Address
              </button>

              <button
                onClick={() => setActiveSection("measurements")}
                className={`w-full p-4 text-left flex items-center gap-3 border-b border-neutral-100 transition cursor-pointer ${
                  activeSection === "measurements" ? "bg-amber-50/70 text-amber-900 font-bold" : "text-neutral-700 hover:bg-neutral-50"
                }`}
              >
                <Ruler className="w-4 h-4 text-neutral-500" /> Custom Tailor Fit Vault
              </button>

              <button
                onClick={() => setActiveSection("orders")}
                className={`w-full p-4 text-left flex items-center gap-3 transition cursor-pointer ${
                  activeSection === "orders" ? "bg-amber-50/70 text-amber-900 font-bold" : "text-neutral-700 hover:bg-neutral-50"
                }`}
              >
                <Package className="w-4 h-4 text-neutral-500" /> My Orders & Invoices ({user.orders?.length || 0})
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="md:col-span-8">
            {activeSection === "profile" && (
              <div className="bg-white p-7 rounded-3xl border border-neutral-200 shadow-xs space-y-6">
                <div>
                  <h3 className="text-lg font-bold">Personal Information</h3>
                  <p className="text-xs text-neutral-500">Manage your name, contact and delivery coordinates</p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="font-semibold text-neutral-700 block mb-1">Full Name</label>
                    <input
                      type="text"
                      value={user.name || ""}
                      onChange={(e) => handleUpdateField("name", e.target.value)}
                      placeholder="Enter your name"
                      className="w-full p-3 bg-neutral-50 border border-neutral-200 rounded-xl font-medium outline-hidden focus:border-black placeholder:text-neutral-400"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-neutral-700 block mb-1">Mobile Number</label>
                    <input
                      type="text"
                      value={user.phone || ""}
                      onChange={(e) => handleUpdateField("phone", e.target.value)}
                      placeholder="Enter your phone number"
                      className="w-full p-3 bg-neutral-50 border border-neutral-200 rounded-xl font-medium outline-hidden focus:border-black placeholder:text-neutral-400"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="font-semibold text-neutral-700 block mb-1">Email Address</label>
                    <input
                      type="email"
                      value={user.email || ""}
                      onChange={(e) => handleUpdateField("email", e.target.value)}
                      placeholder="name@example.com"
                      className="w-full p-3 bg-neutral-50 border border-neutral-200 rounded-xl font-medium outline-hidden focus:border-black placeholder:text-neutral-400"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="font-semibold text-neutral-700 block mb-1 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-amber-700" /> Delivery & Doorstep Pickup Address
                    </label>
                    <textarea
                      rows={3}
                      value={user.address || ""}
                      onChange={(e) => handleUpdateField("address", e.target.value)}
                      placeholder="Enter your flat/house no, street name, area, city, state and PIN code"
                      className="w-full p-3 bg-neutral-50 border border-neutral-200 rounded-xl font-medium outline-hidden focus:border-black resize-none placeholder:text-neutral-400"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeSection === "measurements" && (
              <div className="bg-white p-7 rounded-3xl border border-neutral-200 shadow-xs space-y-6">
                <div>
                  <h3 className="text-lg font-bold flex items-center gap-2">
                    <Ruler className="w-5 h-5 text-amber-600" /> Custom Tailor Fit Vault
                  </h3>
                  <p className="text-xs text-neutral-500">Your body measurements for doorstep tailor alteration</p>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 bg-neutral-50 border border-neutral-200 rounded-2xl text-center">
                    <span className="text-[11px] text-neutral-400 font-bold uppercase block mb-1">Chest</span>
                    <div className="flex items-center justify-center gap-1">
                      <input
                        type="number"
                        value={user.measurements?.chest || 38}
                        onChange={(e) => handleUpdateMeasurement("chest", e.target.value)}
                        className="w-14 text-xl font-extrabold text-center bg-white border rounded-lg py-1"
                      />
                      <span className="text-xs text-neutral-500">in</span>
                    </div>
                  </div>

                  <div className="p-4 bg-neutral-50 border border-neutral-200 rounded-2xl text-center">
                    <span className="text-[11px] text-neutral-400 font-bold uppercase block mb-1">Waist</span>
                    <div className="flex items-center justify-center gap-1">
                      <input
                        type="number"
                        value={user.measurements?.waist || 32}
                        onChange={(e) => handleUpdateMeasurement("waist", e.target.value)}
                        className="w-14 text-xl font-extrabold text-center bg-white border rounded-lg py-1"
                      />
                      <span className="text-xs text-neutral-500">in</span>
                    </div>
                  </div>

                  <div className="p-4 bg-neutral-50 border border-neutral-200 rounded-2xl text-center">
                    <span className="text-[11px] text-neutral-400 font-bold uppercase block mb-1">Length</span>
                    <div className="flex items-center justify-center gap-1">
                      <input
                        type="number"
                        value={user.measurements?.length || 40}
                        onChange={(e) => handleUpdateMeasurement("length", e.target.value)}
                        className="w-14 text-xl font-extrabold text-center bg-white border rounded-lg py-1"
                      />
                      <span className="text-xs text-neutral-500">in</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeSection === "orders" && (
              <div className="bg-white p-7 rounded-3xl border border-neutral-200 shadow-xs space-y-4">
                <div className="flex items-center justify-between border-b pb-4">
                  <div>
                    <h3 className="text-lg font-bold">My Orders & Live Trackers</h3>
                    <p className="text-xs text-neutral-500">Check garment dispatches and tailor fitting progress</p>
                  </div>
                  <span className="text-xs font-bold bg-neutral-100 px-3 py-1 rounded-lg">
                    {user.orders?.length || 0} Orders Placed
                  </span>
                </div>

                {(!user.orders || user.orders.length === 0) ? (
                  <div className="p-8 text-center text-xs text-neutral-500 bg-neutral-50 rounded-2xl border border-dashed">
                    No orders placed yet. Add items from the catalog and checkout with Razorpay sandbox.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {user.orders.map((ord: any) => (
                      <div key={ord.orderNumber} className="p-5 rounded-2xl border border-neutral-200 bg-neutral-50/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-neutral-900">{ord.title}</span>
                            <span className="text-[10px] font-mono bg-white px-2 py-0.5 rounded border text-neutral-600">
                              #{ord.orderNumber}
                            </span>
                          </div>
                          <p className="text-xs text-neutral-500">
                            Placed on {ord.invoiceDate} · Paid via {ord.paymentMethod}
                          </p>
                          <span className="text-sm font-extrabold text-amber-700 block mt-1">
                            ₹{ord.grandTotal}
                          </span>
                        </div>

                        <button
                          onClick={() => setTrackingOrder(ord)}
                          className="px-4 py-2.5 bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-bold rounded-xl transition shadow-xs flex items-center gap-2 cursor-pointer self-start sm:self-center"
                        >
                          <Truck className="w-3.5 h-3.5 text-amber-400" /> Track Live Status
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Tracking Modal in Profile */}
      {trackingOrder && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full border border-neutral-200 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-neutral-900 text-white p-6 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block">
                  Delivery & Fitting Tracker
                </span>
                <h3 className="font-extrabold text-base flex items-center gap-2 mt-0.5">
                  <Truck className="w-4 h-4 text-emerald-400" /> Order #{trackingOrder.orderNumber}
                </h3>
              </div>
              <button onClick={() => setTrackingOrder(null)} className="p-1 hover:bg-white/10 rounded-full transition cursor-pointer text-neutral-300">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="space-y-6 relative before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-0.5 before:bg-neutral-200">
                {trackingOrder.trackingHistory?.map((stepItem: any, idx: number) => {
                  const isDone = stepItem.done;
                  const isCurrent = idx === 1;

                  return (
                    <div key={idx} className="relative flex items-start gap-4">
                      <div
                        className={`relative z-10 h-10 w-10 rounded-full flex items-center justify-center shrink-0 border-2 transition shadow-xs ${
                          isDone
                            ? "bg-emerald-600 border-emerald-600 text-white"
                            : isCurrent
                            ? "bg-white border-amber-600 text-amber-600 ring-4 ring-amber-100"
                            : "bg-neutral-100 border-neutral-300 text-neutral-400"
                        }`}
                      >
                        {isDone ? <Check className="w-4 h-4 stroke-[3]" /> : idx + 1}
                      </div>

                      <div className="flex-1 min-w-0 pt-1">
                        <div className="flex items-center justify-between">
                          <h4 className={`text-xs font-bold ${isDone ? "text-neutral-900" : "text-neutral-500"}`}>
                            {stepItem.title}
                          </h4>
                          {isCurrent && (
                            <span className="text-[10px] bg-amber-100 text-amber-900 font-bold px-2 py-0.5 rounded-md animate-pulse">
                              IN PROGRESS
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-neutral-400 block mt-0.5 font-medium">
                          {stepItem.time}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <button
                onClick={() => setTrackingOrder(null)}
                className="w-full py-3 bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-bold rounded-xl transition cursor-pointer"
              >
                Close Tracker
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
