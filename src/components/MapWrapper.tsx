"use client";

import dynamic from "next/dynamic";

const TodaMap = dynamic(() => import("./TodaMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full rounded-2xl bg-slate-200 animate-pulse flex items-center justify-center text-xs text-slate-500">
      Loading local TODA map...
    </div>
  ),
});

export default TodaMap;
