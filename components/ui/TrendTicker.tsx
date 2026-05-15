"use client";

import { motion } from "framer-motion";
import type { TrendItem } from "@/types";

interface TrendTickerProps {
  trends: TrendItem[];
}

const INTENSITY_COLORS: Record<TrendItem["intensity"], string> = {
  viral: "text-[#f43f5e]",
  high: "text-[#f97316]",
  medium: "text-[#facc15]",
  low: "text-[#94a3b8]",
};

const PLATFORM_ICONS: Record<TrendItem["platform"], string> = {
  twitter: "𝕏",
  reddit: "🔴",
  whatsapp: "📱",
};

export default function TrendTicker({ trends }: TrendTickerProps) {
  const doubled = [...trends, ...trends]; // duplicate for seamless loop

  return (
    <div className="relative overflow-hidden border-y border-[#1e293b] bg-[#0d1117] py-2">
      {/* Left fade */}
      <div className="absolute left-0 top-0 bottom-0 w-16 z-10 bg-gradient-to-r from-[#0d1117] to-transparent pointer-events-none" />
      {/* Right fade */}
      <div className="absolute right-0 top-0 bottom-0 w-16 z-10 bg-gradient-to-l from-[#0d1117] to-transparent pointer-events-none" />

      <div className="ticker-track">
        {doubled.map((trend, i) => (
          <span
            key={`${trend.id}-${i}`}
            className={`inline-flex items-center gap-2 px-6 text-xs font-terminal ${INTENSITY_COLORS[trend.intensity]}`}
          >
            <span className="opacity-60">{PLATFORM_ICONS[trend.platform]}</span>
            <span>{trend.text}</span>
            <span className="text-[#1e293b] mx-2 select-none">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
