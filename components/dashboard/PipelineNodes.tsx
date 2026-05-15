"use client";

import { motion } from "framer-motion";
import { Database, Activity, Share2, Cpu, ArrowRight } from "lucide-react";
import type { PipelineStage } from "@/types";

interface PipelineNodesProps {
  currentStage: PipelineStage;
}

const NODES = [
  { id: "fetching_match",  label: "DATA FEED",    icon: <Database className="w-4 h-4" /> },
  { id: "analyzing_drama", label: "DRAMA ENGINE", icon: <Activity className="w-4 h-4" /> },
  { id: "reading_trends",  label: "TREND AGENT",  icon: <Share2   className="w-4 h-4" /> },
  { id: "generating_script",label: "GROQ LLM",    icon: <Cpu      className="w-4 h-4" /> },
];

export default function PipelineNodes({ currentStage }: PipelineNodesProps) {
  return (
    <div className="flex items-center justify-between gap-2 px-2 py-4">
      {NODES.map((node, i) => {
        const isActive = currentStage === node.id;
        const isPast = NODES.findIndex(n => n.id === currentStage) > i || currentStage === "complete";
        
        return (
          <div key={node.id} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-2">
              <motion.div
                animate={isActive ? { 
                  scale: [1, 1.1, 1],
                  borderColor: ["#1e293b", "#38bdf8", "#1e293b"],
                  backgroundColor: ["#080b14", "#38bdf81a", "#080b14"]
                } : {}}
                transition={{ duration: 2, repeat: Infinity }}
                className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-colors duration-500 ${
                  isPast ? "bg-[#38bdf8]/10 border-[#38bdf8]/50 text-[#38bdf8]" : 
                  isActive ? "bg-[#080b14] border-[#38bdf8] text-[#38bdf8]" : 
                  "bg-[#080b14] border-[#1e293b] text-[#475569]"
                }`}
                style={isPast || isActive ? { boxShadow: "0 0 15px rgba(56,189,248,0.2)" } : {}}
              >
                {node.icon}
              </motion.div>
              <span className={`text-[8px] font-terminal tracking-tighter uppercase ${
                isPast || isActive ? "text-[#38bdf8]" : "text-[#475569]"
              }`}>
                {node.label}
              </span>
            </div>

            {i < NODES.length - 1 && (
              <div className="flex-1 flex flex-col items-center mb-4">
                <div className="h-[1px] w-full bg-[#1e293b] relative overflow-hidden">
                  {(isActive || isPast) && (
                    <motion.div
                      initial={{ left: "-100%" }}
                      animate={{ left: "100%" }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                      className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-[#38bdf8] to-transparent opacity-50"
                    />
                  )}
                </div>
                <ArrowRight className={`w-2.5 h-2.5 mt-1 ${isPast ? "text-[#38bdf8]" : "text-[#1e293b]"}`} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
