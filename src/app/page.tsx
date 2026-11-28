"use client";

import React from "react";
import { useToda } from "@/context/TodaContext";
import SignInView from "@/components/SignInView";
import PassengerView from "@/components/PassengerView";
import DriverView from "@/components/DriverView";
import AdminView from "@/components/AdminView";
import { LogOut } from "lucide-react";

export default function HomePage() {
  const { currentUser, signOut, role, activeTrip } = useToda();

  return (
    <main className="min-h-[100dvh] bg-slate-100 flex justify-center">
      {/* Responsive wrapper: full-width on CP, wide dashboard on laptop/desktop */}
      <div className="w-full max-w-md md:max-w-5xl lg:max-w-6xl mx-auto min-h-[100dvh] md:my-4 md:min-h-[calc(100dvh-2rem)] md:rounded-3xl bg-white shadow-xl flex flex-col relative overflow-hidden">
        {!currentUser ? (
          <SignInView />
        ) : (
          <>
            {/* Top Brand + Signed-in User Info */}
            <header className="bg-emerald-700 text-white px-4 pt-3 pb-3 shadow-sm z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-white/15 flex items-center justify-center font-black text-sm tracking-tight">
                    GT
                  </div>
                  <div>
                    <h1 className="text-base font-bold leading-none">
                      GrabToda
                    </h1>
                    <p className="text-[11px] text-emerald-100 mt-0.5">
                      {currentUser.name}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {activeTrip && activeTrip.status !== "idle" && (
                    <span className="text-[10px] font-semibold uppercase tracking-wider bg-amber-400 text-slate-900 px-2 py-0.5 rounded-full">
                      {activeTrip.status}
                    </span>
                  )}
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-white/20 text-white px-2 py-0.5 rounded-full">
                    {currentUser.role}
                  </span>
                  <button
                    onClick={signOut}
                    className="flex items-center gap-1 text-[11px] font-semibold bg-emerald-800/80 hover:bg-emerald-900 px-2.5 py-1 rounded-lg transition"
                  >
                    <LogOut className="w-3 h-3" />
                    Sign Out
                  </button>
                </div>
              </div>
            </header>

            {/* Active Role Screen */}
            <div className="flex-1 flex flex-col overflow-y-auto">
              {role === "passenger" && <PassengerView />}
              {role === "driver" && <DriverView />}
              {role === "admin" && <AdminView />}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
