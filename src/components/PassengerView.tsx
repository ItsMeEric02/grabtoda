"use client";

import React from "react";
import MapWrapper from "@/components/MapWrapper";
import { useToda } from "@/context/TodaContext";
import { LOCAL_LANDMARKS } from "@/lib/mockData";
import {
  MapPin,
  Navigation,
  Package,
  Users,
  User,
  CheckCircle2,
  Loader2,
  ShieldCheck,
  Banknote,
  RotateCcw,
} from "lucide-react";

export default function PassengerView() {
  const {
    pickup,
    dropoff,
    setPickup,
    setDropoff,
    pinTarget,
    setPinTarget,
    landmarkNote,
    setLandmarkNote,
    rideType,
    setRideType,
    hasCargo,
    setHasCargo,
    distanceKm,
    durationMin,
    isRouting,
    estimatedFare,
    drivers,
    activeTrip,
    bookTricycle,
    acceptTrip,
    resetTrip,
  } = useToda();

  const assignedDriver = activeTrip?.driverId
    ? drivers.find((d) => d.id === activeTrip.driverId)
    : null;

  const firstOnlineVerifiedDriver = drivers.find(
    (d) => d.isOnline && d.isVerified
  );

  return (
    <div className="flex flex-col md:grid md:grid-cols-12 flex-1 bg-slate-50">
      {/* Interactive Map Section */}
      <div className="relative h-64 sm:h-72 md:h-auto md:min-h-[520px] md:col-span-7 lg:col-span-8 w-full p-3 pb-0 md:p-4 md:pr-0">
        <MapWrapper />

        {/* Tap-to-pin Mode Pill */}
        {(!activeTrip || activeTrip.status === "idle") && (
          <div className="absolute top-5 left-5 right-5 md:top-6 md:left-6 md:right-6 z-[400] flex justify-between items-center pointer-events-none">
            <div className="bg-white/95 backdrop-blur px-2 py-1 rounded-full shadow-md flex gap-1 pointer-events-auto border border-slate-200">
              <button
                onClick={() => setPinTarget("pickup")}
                className={`text-[11px] font-semibold px-2.5 py-1 rounded-full transition ${
                  pinTarget === "pickup"
                    ? "bg-emerald-600 text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                Tap Map: Pickup
              </button>
              <button
                onClick={() => setPinTarget("dropoff")}
                className={`text-[11px] font-semibold px-2.5 py-1 rounded-full transition ${
                  pinTarget === "dropoff"
                    ? "bg-red-600 text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                Tap Map: Drop-off
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Booking Card or Active Trip Tracker */}
      <div className="p-3 md:p-4 md:col-span-5 lg:col-span-4 flex-1 flex flex-col gap-3">
        {!activeTrip || activeTrip.status === "idle" ? (
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 flex flex-col gap-3">
            {/* Pickup & Drop-off Quick Landmark Selectors */}
            <div className="space-y-2">
              <div>
                <label className="text-[11px] font-semibold text-emerald-700 flex items-center gap-1 mb-1">
                  <MapPin className="w-3.5 h-3.5" /> PICKUP TODA LANDMARK
                </label>
                <select
                  value={pickup.label || ""}
                  onChange={(e) => {
                    const lm = LOCAL_LANDMARKS.find(
                      (l) => l.name === e.target.value
                    );
                    if (lm) setPickup({ lat: lm.lat, lng: lm.lng, label: lm.name });
                  }}
                  className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {!LOCAL_LANDMARKS.some((l) => l.name === pickup.label) && (
                    <option value={pickup.label}>{pickup.label}</option>
                  )}
                  {LOCAL_LANDMARKS.map((lm) => (
                    <option key={lm.id} value={lm.name}>
                      {lm.name} ({lm.todaZone})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-red-600 flex items-center gap-1 mb-1">
                  <Navigation className="w-3.5 h-3.5" /> DROP-OFF LANDMARK
                </label>
                <select
                  value={dropoff.label || ""}
                  onChange={(e) => {
                    const lm = LOCAL_LANDMARKS.find(
                      (l) => l.name === e.target.value
                    );
                    if (lm) setDropoff({ lat: lm.lat, lng: lm.lng, label: lm.name });
                  }}
                  className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {!LOCAL_LANDMARKS.some((l) => l.name === dropoff.label) && (
                    <option value={dropoff.label}>{dropoff.label}</option>
                  )}
                  {LOCAL_LANDMARKS.map((lm) => (
                    <option key={lm.id} value={lm.name}>
                      {lm.name} ({lm.todaZone})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-600 block mb-1">
                  LANDMARK NOTE (FOR DRIVER)
                </label>
                <input
                  type="text"
                  value={landmarkNote}
                  onChange={(e) => setLandmarkNote(e.target.value)}
                  placeholder="e.g., beside the sari-sari store"
                  className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            {/* Solo / Special vs Shared / Regular Toggle */}
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setRideType("shared")}
                className={`p-2.5 rounded-xl border text-left transition ${
                  rideType === "shared"
                    ? "border-emerald-600 bg-emerald-50"
                    : "border-slate-200 bg-white hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                  <Users className="w-4 h-4 text-emerald-600" />
                  Shared / Regular
                </div>
                <p className="text-[10px] text-slate-500 mt-0.5">
                  Standard per-seat TODA rate
                </p>
              </button>

              <button
                onClick={() => setRideType("solo")}
                className={`p-2.5 rounded-xl border text-left transition ${
                  rideType === "solo"
                    ? "border-emerald-600 bg-emerald-50"
                    : "border-slate-200 bg-white hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                  <User className="w-4 h-4 text-emerald-600" />
                  Solo / Special
                </div>
                <p className="text-[10px] text-slate-500 mt-0.5">
                  Private tricycle trip
                </p>
              </button>
            </div>

            {/* Cargo Checkbox + Fare Summary */}
            <label className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
              <span className="flex items-center gap-2 text-xs font-medium text-slate-700">
                <Package className="w-4 h-4 text-amber-600" />
                Extra Cargo / Market Groceries
              </span>
              <input
                type="checkbox"
                checked={hasCargo}
                onChange={(e) => setHasCargo(e.target.checked)}
                className="w-4 h-4 accent-emerald-600"
              />
            </label>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <div>
                <p className="text-[11px] text-slate-500">
                  {isRouting
                    ? "Calculating OSRM route..."
                    : `${distanceKm} km • ~${durationMin} min • Cash`}
                </p>
                <p className="text-2xl font-black text-emerald-700">
                  ₱{estimatedFare}
                </p>
              </div>
              <button
                onClick={bookTricycle}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-5 py-3 rounded-xl shadow-sm transition active:scale-95"
              >
                Book Tricycle
              </button>
            </div>
          </div>
        ) : (
          /* Active Trip State Card */
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500">
                {activeTrip.id}
              </span>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 uppercase">
                {activeTrip.status}
              </span>
            </div>

            {activeTrip.status === "searching" && (
              <div className="py-4 text-center space-y-2">
                <Loader2 className="w-8 h-8 text-emerald-600 animate-spin mx-auto" />
                <p className="text-sm font-bold text-slate-800">
                  Broadcasting to nearby TODA drivers...
                </p>
                <p className="text-xs text-slate-500">
                  Switch to <strong>Driver</strong> tab to accept, or use quick
                  demo accept below.
                </p>
                {firstOnlineVerifiedDriver && (
                  <button
                    onClick={() => acceptTrip(firstOnlineVerifiedDriver.id)}
                    className="mt-2 text-xs font-semibold bg-slate-900 text-white px-4 py-2 rounded-xl hover:bg-slate-800"
                  >
                    Simulate Accept ({firstOnlineVerifiedDriver.todaName} #
                    {firstOnlineVerifiedDriver.bodyNumber})
                  </button>
                )}
              </div>
            )}

            {assignedDriver && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-bold text-emerald-700 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {assignedDriver.todaName} • VERIFIED
                    </p>
                    <p className="text-sm font-bold text-slate-900">
                      {assignedDriver.name}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-black text-emerald-800 leading-none">
                      #{assignedDriver.bodyNumber}
                    </div>
                    <div className="text-[11px] font-mono text-slate-600 mt-0.5">
                      {assignedDriver.plateNumber}
                    </div>
                  </div>
                </div>
                <div className="text-[11px] text-slate-600 flex items-center justify-between pt-1.5 border-t border-emerald-200/70">
                  <span>Verify Body # before boarding</span>
                  <span className="font-bold text-slate-900 flex items-center gap-1">
                    <Banknote className="w-3.5 h-3.5 text-emerald-700" /> ₱
                    {activeTrip.fare} Cash
                  </span>
                </div>
              </div>
            )}

            {/* Status Progress Steps */}
            <div className="grid grid-cols-4 gap-1 text-center pt-1">
              {(["assigned", "arrived", "ongoing", "completed"] as const).map(
                (step) => {
                  const order = [
                    "searching",
                    "assigned",
                    "arrived",
                    "ongoing",
                    "completed",
                  ];
                  const active =
                    order.indexOf(activeTrip.status) >= order.indexOf(step);
                  return (
                    <div
                      key={step}
                      className={`py-1.5 rounded-lg text-[10px] font-bold capitalize ${
                        active
                          ? "bg-emerald-600 text-white"
                          : "bg-slate-100 text-slate-400"
                      }`}
                    >
                      {step}
                    </div>
                  );
                }
              )}
            </div>

            {activeTrip.status === "completed" && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-900">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Trip Completed — Cash ₱{activeTrip.fare} Paid
                </div>
                <button
                  onClick={resetTrip}
                  className="text-xs font-bold text-emerald-700 flex items-center gap-1 hover:underline"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> New Ride
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
