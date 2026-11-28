"use client";

import React from "react";
import { useToda } from "@/context/TodaContext";
import {
  Bike,
  CheckCircle2,
  MapPin,
  Navigation,
  Power,
  Radio,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";

export default function DriverView() {
  const {
    drivers,
    currentDriverId,
    setCurrentDriverId,
    toggleDriverOnline,
    demoMode,
    setDemoMode,
    activeTrip,
    acceptTrip,
    declineTrip,
    advanceTripStatus,
  } = useToda();

  const driver =
    drivers.find((d) => d.id === currentDriverId) || drivers[0];

  const canAccept =
    driver.isOnline &&
    driver.isVerified &&
    activeTrip?.status === "searching";

  const isAssignedToMe = activeTrip?.driverId === driver.id;

  return (
    <div className="p-4 flex-1 bg-slate-50 flex flex-col gap-3">
      {/* Driver Profile Switcher */}
      <div className="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-[11px] font-bold text-slate-500 uppercase">
            Active Driver Account
          </label>
          <span
            className={`text-[11px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${
              driver.isVerified
                ? "bg-emerald-100 text-emerald-800"
                : "bg-amber-100 text-amber-800"
            }`}
          >
            {driver.isVerified ? (
              <>
                <ShieldCheck className="w-3 h-3" /> Verified TODA
              </>
            ) : (
              <>
                <ShieldAlert className="w-3 h-3" /> Pending Admin
              </>
            )}
          </span>
        </div>

        <select
          value={driver.id}
          onChange={(e) => setCurrentDriverId(e.target.value)}
          className="w-full text-xs font-semibold border border-slate-200 rounded-xl px-3 py-2 bg-slate-50"
        >
          {drivers.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name} — {d.todaName} #{d.bodyNumber}
            </option>
          ))}
        </select>

        {/* TODA Identity Badge */}
        <div className="grid grid-cols-3 gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-center">
          <div>
            <p className="text-[10px] text-slate-400 font-semibold">TODA</p>
            <p className="text-xs font-bold text-slate-800">{driver.todaName}</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-semibold">BODY #</p>
            <p className="text-sm font-black text-emerald-700">
              #{driver.bodyNumber}
            </p>
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-semibold">PLATE #</p>
            <p className="text-xs font-mono font-bold text-slate-800">
              {driver.plateNumber}
            </p>
          </div>
        </div>

        {/* Online / Offline & Demo GPS Override */}
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => toggleDriverOnline(driver.id)}
            className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold transition ${
              driver.isOnline
                ? "bg-emerald-600 text-white shadow-sm"
                : "bg-slate-200 text-slate-700"
            }`}
          >
            <Power className="w-4 h-4" />
            {driver.isOnline ? "Online (Ready)" : "Offline"}
          </button>

          <button
            onClick={() => setDemoMode(!demoMode)}
            className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold border transition ${
              demoMode
                ? "bg-indigo-50 border-indigo-300 text-indigo-700"
                : "bg-white border-slate-200 text-slate-600"
            }`}
          >
            <Radio className="w-4 h-4" />
            Demo GPS: {demoMode ? "ON" : "OFF"}
          </button>
        </div>
      </div>

      {/* Incoming Trip Alert Card */}
      {canAccept && activeTrip && (
        <div className="bg-amber-50 border-2 border-amber-400 rounded-2xl p-4 shadow-sm space-y-3 animate-pulse">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-amber-900 uppercase tracking-wide">
              New TODA Ride Request!
            </span>
            <span className="text-lg font-black text-emerald-700">
              ₱{activeTrip.fare}
            </span>
          </div>

          <div className="space-y-1.5 text-xs text-slate-700">
            <p className="flex items-start gap-1.5">
              <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong>Pickup:</strong> {activeTrip.pickup.label}
                {activeTrip.landmarkNote && (
                  <span className="block text-[11px] text-slate-500">
                    Note: &ldquo;{activeTrip.landmarkNote}&rdquo;
                  </span>
                )}
              </span>
            </p>
            <p className="flex items-start gap-1.5">
              <Navigation className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <span>
                <strong>Drop-off:</strong> {activeTrip.dropoff.label}
              </span>
            </p>
          </div>

          <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-600">
            <span className="bg-white px-2 py-0.5 rounded-md border">
              {activeTrip.rideType === "solo" ? "Solo / Special" : "Shared"}
            </span>
            <span className="bg-white px-2 py-0.5 rounded-md border">
              {activeTrip.distanceKm} km
            </span>
            {activeTrip.hasCargo && (
              <span className="bg-white px-2 py-0.5 rounded-md border">
                + Cargo
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              onClick={declineTrip}
              className="py-2.5 rounded-xl bg-white border border-slate-300 text-slate-700 text-xs font-bold"
            >
              Decline
            </button>
            <button
              onClick={() => acceptTrip(driver.id)}
              className="py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold shadow-sm hover:bg-emerald-700"
            >
              Accept Ride
            </button>
          </div>
        </div>
      )}

      {/* Active Trip Lifecycle Controls */}
      {isAssignedToMe && activeTrip && (
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">
              ACTIVE TRIP • {activeTrip.id}
            </span>
            <span className="text-sm font-black text-emerald-700">
              ₱{activeTrip.fare} Cash
            </span>
          </div>

          <div className="text-xs space-y-1 text-slate-700 bg-slate-50 p-3 rounded-xl">
            <p>
              <strong>Passenger:</strong> {activeTrip.passengerName}
            </p>
            <p>
              <strong>Pickup:</strong> {activeTrip.pickup.label}
            </p>
            <p>
              <strong>Drop-off:</strong> {activeTrip.dropoff.label}
            </p>
            {activeTrip.landmarkNote && (
              <p className="text-emerald-700 font-medium">
                Landmark: &ldquo;{activeTrip.landmarkNote}&rdquo;
              </p>
            )}
          </div>

          {activeTrip.status === "assigned" && (
            <button
              onClick={advanceTripStatus}
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm"
            >
              I&apos;ve Arrived at Pickup
            </button>
          )}
          {activeTrip.status === "arrived" && (
            <button
              onClick={advanceTripStatus}
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm"
            >
              Start Tricycle Trip
            </button>
          )}
          {activeTrip.status === "ongoing" && (
            <button
              onClick={advanceTripStatus}
              className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm"
            >
              Complete & Confirm ₱{activeTrip.fare} Cash
            </button>
          )}
          {activeTrip.status === "completed" && (
            <div className="flex items-center justify-center gap-2 py-2 text-emerald-700 font-bold text-xs">
              <CheckCircle2 className="w-4 h-4" />
              Trip Completed & Cash Confirmed
            </div>
          )}
        </div>
      )}

      {/* Idle Waiting State */}
      {!canAccept && !isAssignedToMe && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200 text-center space-y-2">
          <Bike className="w-8 h-8 text-slate-400 mx-auto" />
          <p className="text-sm font-bold text-slate-700">
            {driver.isOnline
              ? "Waiting for passenger bookings..."
              : "You are currently Offline"}
          </p>
          <p className="text-xs text-slate-500">
            {!driver.isVerified
              ? "Ask Admin to verify your TODA Body # in the Admin tab."
              : "Book a ride in the Passenger tab to see live dispatch here."}
          </p>
        </div>
      )}
    </div>
  );
}
