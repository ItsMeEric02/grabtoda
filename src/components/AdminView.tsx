"use client";

import React from "react";
import { useToda } from "@/context/TodaContext";
import { CheckCircle2, Clock, Settings2, ShieldCheck, XCircle } from "lucide-react";

export default function AdminView() {
  const {
    drivers,
    toggleDriverVerified,
    fareRules,
    updateFareRules,
    tripHistory,
  } = useToda();

  return (
    <div className="p-4 flex-1 bg-slate-50 flex flex-col gap-4">
      {/* Live Fare Matrix Editor */}
      <section className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-3">
        <div className="flex items-center gap-2">
          <Settings2 className="w-4 h-4 text-emerald-700" />
          <h2 className="text-sm font-bold text-slate-800">
            TODA Fare Matrix (fare_rules)
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label className="text-[11px] font-semibold text-slate-500 block mb-1">
              Base Fare (₱)
            </label>
            <input
              type="number"
              value={fareRules.baseFare}
              onChange={(e) =>
                updateFareRules({ baseFare: Number(e.target.value) || 0 })
              }
              className="w-full text-xs font-bold border border-slate-200 rounded-xl px-3 py-2 bg-slate-50"
            />
          </div>
          <div>
            <label className="text-[11px] font-semibold text-slate-500 block mb-1">
              Base Distance (km)
            </label>
            <input
              type="number"
              step="0.5"
              value={fareRules.baseKm}
              onChange={(e) =>
                updateFareRules({ baseKm: Number(e.target.value) || 0 })
              }
              className="w-full text-xs font-bold border border-slate-200 rounded-xl px-3 py-2 bg-slate-50"
            />
          </div>
          <div>
            <label className="text-[11px] font-semibold text-slate-500 block mb-1">
              Per-km Rate (₱)
            </label>
            <input
              type="number"
              value={fareRules.perKmRate}
              onChange={(e) =>
                updateFareRules({ perKmRate: Number(e.target.value) || 0 })
              }
              className="w-full text-xs font-bold border border-slate-200 rounded-xl px-3 py-2 bg-slate-50"
            />
          </div>
          <div>
            <label className="text-[11px] font-semibold text-slate-500 block mb-1">
              Solo Multiplier (x)
            </label>
            <input
              type="number"
              step="0.1"
              value={fareRules.soloMultiplier}
              onChange={(e) =>
                updateFareRules({ soloMultiplier: Number(e.target.value) || 1 })
              }
              className="w-full text-xs font-bold border border-slate-200 rounded-xl px-3 py-2 bg-slate-50"
            />
          </div>
        </div>
        <p className="text-[11px] text-slate-500">
          Changes apply immediately to the Passenger fare calculator.
        </p>
      </section>

      {/* TODA Driver Verification Table */}
      <section className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-700" />
          <h2 className="text-sm font-bold text-slate-800">
            TODA Driver Verification
          </h2>
        </div>

        <div className="divide-y divide-slate-100">
          {drivers.map((d) => (
            <div
              key={d.id}
              className="py-2.5 flex items-center justify-between gap-2"
            >
              <div>
                <p className="text-xs font-bold text-slate-800">
                  {d.name}{" "}
                  <span className="text-emerald-700">#{d.bodyNumber}</span>
                </p>
                <p className="text-[11px] text-slate-500">
                  {d.todaName} • Plate {d.plateNumber} •{" "}
                  {d.isOnline ? "Online" : "Offline"}
                </p>
              </div>
              <button
                onClick={() => toggleDriverVerified(d.id)}
                className={`text-[11px] font-bold px-3 py-1.5 rounded-xl flex items-center gap-1 transition ${
                  d.isVerified
                    ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                    : "bg-slate-200 text-slate-700 hover:bg-slate-300"
                }`}
              >
                {d.isVerified ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                  </>
                ) : (
                  <>
                    <XCircle className="w-3.5 h-3.5" /> Unverified
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Completed Trips Log */}
      <section className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-2">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-emerald-700" />
          <h2 className="text-sm font-bold text-slate-800">
            Completed Trips ({tripHistory.length})
          </h2>
        </div>
        {tripHistory.length === 0 ? (
          <p className="text-xs text-slate-500">
            Complete a trip in Passenger/Driver view to see it logged here.
          </p>
        ) : (
          <div className="space-y-2">
            {tripHistory.map((t) => (
              <div
                key={t.id}
                className="text-xs bg-slate-50 p-2.5 rounded-xl border border-slate-100 flex justify-between items-center"
              >
                <div>
                  <p className="font-bold text-slate-800">
                    {t.id} ({t.rideType})
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {t.distanceKm} km • {t.createdAt}
                  </p>
                </div>
                <span className="font-black text-emerald-700">₱{t.fare}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
