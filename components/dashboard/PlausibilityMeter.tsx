"use client";

import { motion } from "framer-motion";
import type { DramaSignals } from "@/types";
import { getDramaLabel } from "@/services/dramaEngine";
import { getIntensityColor } from "@/lib/utils";

interface PlausibilityMeterProps {
  drama: DramaSignals;
}

const METERS = [
  { key: "dramaLevel" as const,          label: "Drama Score",           color: "#f43f5e", glow: "rgba(244,63,94,0.4)" },
  { key: "memePotential" as const,       label: "Meme Potential",        color: "#a855f7", glow: "rgba(168,85,247,0.4)" },
  { key: "twitterBelievability" as const,label: "Twitter Believability", color: "#38bdf8", glow: "rgba(56,189,248,0.4)" },
  { key: "chaosScore" as const,          label: "Chaos Index",           color: "#f97316", glow: "rgba(249,115,22,0.4)" },
];

export default function PlausibilityMeter({ drama }: PlausibilityMeterProps) {
  const overallScore = Math.round(
    (drama.dramaLevel + drama.memePotential + drama.chaosScore) / 3
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="card-cinematic p-5"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xs font-terminal uppercase tracking-widest text-[#475569]">
          Plausibility Meter
        </h3>
        <span className={`text-xs font-terminal font-bold ${getIntensityColor(overallScore)}`}>
          {getDramaLabel(overallScore)}
        </span>
      </div>

      {/* Big Score Ring */}
      <div className="flex justify-center mb-6">
        <div className="relative w-24 h-24">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            {/* Track */}
            <circle cx="50" cy="50" r="42" fill="none" stroke="#1e293b" strokeWidth="8" />
            {/* Fill */}
            <motion.circle
              cx="50" cy="50" r="42"
              fill="none"
              stroke="#f43f5e"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 42}`}
              initial={{ strokeDashoffset: 2 * Math.PI * 42 }}
              animate={{ strokeDashoffset: 2 * Math.PI * 42 * (1 - overallScore / 100) }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              style={{ filter: "drop-shadow(0 0 6px #f43f5e)" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-2xl font-black text-white"
            >
              {overallScore}
            </motion.span>
            <span className="text-[9px] text-[#475569] font-terminal">/ 100</span>
          </div>
        </div>
      </div>

      {/* Individual meters */}
      <div className="space-y-3">
        {METERS.map((m, i) => {
          const value = drama[m.key];
          return (
            <div key={m.key}>
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] text-[#94a3b8] font-terminal">{m.label}</span>
                <span className="text-[10px] font-bold font-terminal" style={{ color: m.color }}>
                  {value}%
                </span>
              </div>
              <div className="progress-bar-track">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background: `linear-gradient(90deg, ${m.color}aa, ${m.color})`,
                    boxShadow: `0 0 8px ${m.glow}`,
                  }}
                  initial={{ width: 0 }}
                  animate={{ width: `${value}%` }}
                  transition={{ duration: 1, delay: 0.2 + i * 0.1, ease: "easeOut" }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Suspicion Flags */}
      {drama.suspicionFlags.length > 0 && (
        <div className="mt-4 pt-3 border-t border-[#1e293b]">
          <p className="text-[9px] font-terminal text-[#475569] uppercase tracking-widest mb-2">
            🚨 Suspicion Flags
          </p>
          <ul className="space-y-1">
            {drama.suspicionFlags.slice(0, 3).map((flag, i) => (
              <motion.li
                key={i}
                initial={{ x: -8, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.8 + i * 0.1 }}
                className="flex items-start gap-2 text-[10px] text-[#f97316] font-terminal"
              >
                <span className="mt-0.5 shrink-0">›</span>
                <span>{flag}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      )}
    </motion.div>
  );
}
