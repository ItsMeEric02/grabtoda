"use client";

import React, { useState } from "react";
import { useToda } from "@/context/TodaContext";
import { UserRole } from "@/lib/types";
import { LogIn } from "lucide-react";

export default function SignInView() {
  const { signIn } = useToda();
  const [selectedRole, setSelectedRole] = useState<UserRole>("passenger");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const err = signIn(identifier, password, selectedRole);
    if (err) {
      setError(err);
    } else {
      setError(null);
    }
  };

  return (
    <section className="flex-1 flex flex-col justify-between bg-gradient-to-b from-emerald-700 via-emerald-700 to-emerald-800 text-white p-5 sm:p-8 overflow-y-auto">
      <div className="pt-4 md:pt-8 w-full max-w-md mx-auto my-auto space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur flex items-center justify-center font-black text-xl tracking-tight shadow-sm">
            GT
          </div>
          <div>
            <h1 className="text-2xl font-black leading-none">GrabToda</h1>
            <p className="text-xs text-emerald-100 mt-1">
              TODA-Exclusive Tricycle Dispatch
            </p>
          </div>
        </div>

        <div className="bg-white text-slate-800 rounded-3xl p-5 shadow-xl space-y-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Sign in to GrabToda
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Choose your account type and sign in below.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-1.5 bg-slate-100 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => {
                setSelectedRole("passenger");
                setError(null);
              }}
              className={`py-2 rounded-lg text-xs font-bold transition ${
                selectedRole === "passenger"
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "text-slate-600 hover:bg-white/70"
              }`}
            >
              Passenger
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedRole("driver");
                setError(null);
              }}
              className={`py-2 rounded-lg text-xs font-bold transition ${
                selectedRole === "driver"
                  ? "bg-sky-600 text-white shadow-sm"
                  : "text-slate-600 hover:bg-white/70"
              }`}
            >
              Driver
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="text-[11px] font-semibold text-slate-600 block mb-1">
                EMAIL OR MOBILE NUMBER
              </label>
              <input
                type="text"
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="e.g. passenger@grabtoda.ph"
                className="w-full text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold text-slate-600 block mb-1">
                PASSWORD / PIN
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {error && (
              <p className="text-xs font-semibold text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm py-3 rounded-xl shadow-sm transition capitalize"
            >
              <LogIn className="w-4 h-4" />
              Sign In as {selectedRole}
            </button>
          </form>
        </div>
      </div>

      <p className="text-center text-[11px] text-emerald-200 pt-4">
        CBSUA Pili • Naga–Pili Boundary ↔ Centro Pili
      </p>
    </section>
  );
}
