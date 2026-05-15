"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { PipelineState } from "@/types";

interface AIThinkingAnimationProps {
  pipelineState: PipelineState;
  isVisible: boolean;
}

const TERMINAL_LINES = [
  { icon: "✓", text: "Intercepting encrypted dugout comms...", color: "text-[#10b981]" },
  { icon: "✓", text: "Analyzing suspicious field placements...", color: "text-[#10b981]" },
  { icon: "✓", text: "Cross-referencing scriptwriter database...", color: "text-[#10b981]" },
  { icon: "⟳", text: "Finalizing cinematic payoff...", color: "text-[#38bdf8]" },
];

const STAGES = ["DATA", "DRAMA", "TRENDS", "AI", "SCRIPT"];

export default function AIThinkingAnimation({ pipelineState, isVisible }: AIThinkingAnimationProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.3 }}
          className="card-cinematic p-5 border-[#38bdf8]/20"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#38bdf8] animate-pulse" />
            <span className="text-xs font-terminal text-[#38bdf8] uppercase tracking-widest">
              AI Pipeline Active
            </span>
          </div>

          {/* Terminal */}
          <div className="bg-[#080b14] rounded-lg border border-[#1e293b] p-4 font-terminal text-xs space-y-1.5 mb-4 min-h-[110px]">
            <div className="text-[#475569] mb-2">$ cricflix --generate --mode=conspiracy</div>
            {TERMINAL_LINES.map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -4 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.28 }}
                className="flex items-center gap-2"
              >
                <span className={line.color}>{line.icon}</span>
                <span className="text-[#94a3b8]">{line.text}</span>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
              className="text-[#38bdf8] typewriter-cursor"
            >
              {pipelineState.message}
            </motion.div>
          </div>

          {/* Progress */}
          <div className="space-y-1.5 mb-3">
            <div className="flex justify-between text-[9px] font-terminal text-[#475569]">
              <span>PIPELINE</span>
              <span className="text-[#38bdf8]">{pipelineState.progress}%</span>
            </div>
            <div className="progress-bar-track">
              <motion.div
                className="progress-bar-fill"
                animate={{ width: `${pipelineState.progress}%` }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            </div>
          </div>

          {/* Stage dots */}
          <div className="flex gap-1.5">
            {STAGES.map((stage, i) => {
              const threshold = (i + 1) * 20;
              const done = pipelineState.progress >= threshold;
              const active = pipelineState.progress >= threshold - 10 && !done;
              return (
                <div key={stage} className="flex-1 flex flex-col items-center gap-1">
                  <div
                    className={`h-1 w-full rounded-full transition-all duration-500 ${
                      done ? "bg-[#38bdf8]" : active ? "bg-[#38bdf8]/50" : "bg-[#1e293b]"
                    }`}
                    style={done ? { boxShadow: "0 0 6px rgba(56,189,248,0.6)" } : {}}
                  />
                  <span className="text-[8px] font-terminal text-[#475569]">{stage}</span>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
