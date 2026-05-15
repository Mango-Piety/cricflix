"use client";

import { motion } from "framer-motion";
import { AlertTriangle, TrendingDown, TrendingUp, Zap } from "lucide-react";
import type { DramaSignals } from "@/types";

interface DataFeedPanelProps {
  drama: DramaSignals;
}

const SEVERITY_COLORS = {
  critical: { text: "text-[#f43f5e]", bg: "bg-[#f43f5e]/10", border: "border-[#f43f5e]/25" },
  high:     { text: "text-[#f97316]", bg: "bg-[#f97316]/10", border: "border-[#f97316]/25" },
  medium:   { text: "text-[#facc15]", bg: "bg-[#facc15]/10", border: "border-[#facc15]/25" },
  low:      { text: "text-[#94a3b8]", bg: "bg-[#94a3b8]/10", border: "border-[#94a3b8]/25" },
};

const TYPE_ICONS = {
  collapse:      <TrendingDown className="w-3 h-3" />,
  surge:         <TrendingUp   className="w-3 h-3" />,
  slowdown:      <TrendingDown className="w-3 h-3" />,
  wicket_streak: <AlertTriangle className="w-3 h-3" />,
  pressure:      <Zap          className="w-3 h-3" />,
};

export default function DataFeedPanel({ drama }: DataFeedPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15 }}
      className="card-cinematic p-5 flex flex-col gap-4"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-terminal uppercase tracking-widest text-[#475569]">
          Drama Signal Feed
        </h3>
        <span className="text-[9px] font-terminal text-[#10b981] bg-[#10b981]/10 border border-[#10b981]/25 rounded px-2 py-0.5">
          ACTIVE
        </span>
      </div>

      {/* Chaos Score hero */}
      <div className="bg-[#080b14] border border-[#1e293b] rounded-xl p-4 text-center">
        <p className="text-[9px] font-terminal text-[#475569] uppercase tracking-widest mb-1">
          Chaos Index
        </p>
        <motion.p
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-5xl font-black text-[#f43f5e] text-glow-red leading-none"
        >
          {drama.chaosScore}
        </motion.p>
        <p className="text-[10px] text-[#475569] font-terminal mt-1">/ 100</p>
      </div>

      {/* Momentum Shifts */}
      <div>
        <p className="text-[9px] font-terminal text-[#475569] uppercase tracking-widest mb-2">
          Momentum Shifts
        </p>
        <div className="space-y-2">
          {drama.momentumShifts.length === 0 && (
            <p className="text-xs text-[#475569] font-terminal">No anomalies detected yet.</p>
          )}
          {drama.momentumShifts.map((shift, i) => {
            const c = SEVERITY_COLORS[shift.severity];
            return (
              <motion.div
                key={i}
                initial={{ x: -8, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className={`flex items-start gap-2 rounded-lg border ${c.border} ${c.bg} px-3 py-2`}
              >
                <span className={`mt-0.5 ${c.text}`}>
                  {TYPE_ICONS[shift.type]}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span className={`text-[9px] font-terminal font-bold uppercase ${c.text}`}>
                      {shift.severity}
                    </span>
                    <span className="text-[9px] text-[#475569] font-terminal">
                      Over {shift.over}
                    </span>
                  </div>
                  <p className="text-[10px] text-[#94a3b8] leading-snug">
                    {shift.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Script potential bar */}
      <div>
        <div className="flex justify-between text-[9px] font-terminal text-[#475569] mb-1">
          <span>Script Potential</span>
          <span className="text-[#a855f7]">{drama.scriptPotential}%</span>
        </div>
        <div className="progress-bar-track">
          <motion.div
            className="h-full rounded-full"
            style={{
              background: "linear-gradient(90deg, #a855f7aa, #a855f7)",
              boxShadow: "0 0 8px rgba(168,85,247,0.4)",
            }}
            initial={{ width: 0 }}
            animate={{ width: `${drama.scriptPotential}%` }}
            transition={{ duration: 1.1, delay: 0.5, ease: "easeOut" }}
          />
        </div>
      </div>
    </motion.div>
  );
}
