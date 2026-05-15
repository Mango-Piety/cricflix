"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Download, Share2, AlertCircle, Check } from "lucide-react";
import type { GeneratedScript } from "@/types";
import { copyToClipboard } from "@/lib/utils";

interface ScriptOutputPanelProps {
  script: GeneratedScript | null;
  isGenerating: boolean;
}

export default function ScriptOutputPanel({ script, isGenerating }: ScriptOutputPanelProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!script) return;
    
    const text = `🎬 CRICFLIX: ${script.title}\n"${script.tagline}"\n\n` + 
      script.overs.map(o => `OVER ${o.overNumber}: ${o.headline}\n• ${o.events.join("\n• ")}\n⚡ TWIST: ${o.twist}\n`).join("\n") +
      `\n${script.disclaimer}`;

    const success = await copyToClipboard(text);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!script && !isGenerating) {
    return (
      <div className="card-cinematic p-5 flex flex-col items-center justify-center text-center h-full min-h-[400px] border-dashed border-[#1e293b]">
        <div className="w-12 h-12 rounded-full bg-[#1e293b]/50 flex items-center justify-center mb-4">
          <AlertCircle className="w-6 h-6 text-[#475569]" />
        </div>
        <h3 className="text-sm font-bold text-[#94a3b8] mb-1">No Script Generated</h3>
        <p className="text-xs text-[#475569] max-w-[200px]">
          Click "Generate Script Leak" to orchestrate the next 3 overs.
        </p>
      </div>
    );
  }

  // Use a placeholder layout while generating to keep UI stable
  if (isGenerating) {
    return (
      <div className="card-cinematic p-5 h-full min-h-[400px]">
        <div className="flex items-center justify-between border-b border-[#1e293b] pb-4 mb-4">
          <div className="h-6 w-32 bg-[#1e293b] rounded animate-pulse" />
          <div className="h-4 w-20 bg-[#1e293b] rounded animate-pulse" />
        </div>
        <div className="space-y-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="space-y-2">
              <div className="h-5 w-40 bg-[#1e293b] rounded animate-pulse" />
              <div className="h-3 w-full bg-[#1e293b]/50 rounded animate-pulse" />
              <div className="h-3 w-5/6 bg-[#1e293b]/50 rounded animate-pulse" />
              <div className="h-3 w-4/6 bg-[#1e293b]/50 rounded animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!script) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="card-cinematic flex flex-col h-full border-[#a855f7]/30 shadow-[0_0_30px_rgba(168,85,247,0.1)] relative overflow-hidden"
    >
      {/* Top red warning stripe */}
      <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#f43f5e] to-transparent opacity-70" />

      {/* Header */}
      <div className="p-5 border-b border-[#1e293b] flex items-start justify-between bg-[#0d1117]/50">
        <div>
          <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
            <span className="text-[#f43f5e]">CONFIDENTIAL:</span>
            {script.title}
          </h2>
          <p className="text-sm text-[#94a3b8] italic mt-1">&quot;{script.tagline}&quot;</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={handleCopy}
            className="p-2 rounded bg-[#1e293b]/50 text-[#94a3b8] hover:text-white hover:bg-[#1e293b] transition-colors relative"
            title="Copy to clipboard"
          >
            {copied ? <Check className="w-4 h-4 text-[#10b981]" /> : <Share2 className="w-4 h-4" />}
          </button>
          <button className="p-2 rounded bg-[#1e293b]/50 text-[#94a3b8] hover:text-white hover:bg-[#1e293b] transition-colors">
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 overflow-y-auto space-y-6">
        {script.overs.map((over, index) => (
          <motion.div
            key={over.overNumber}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 + 0.3 }}
            className="relative pl-4 border-l-2 border-[#1e293b]"
          >
            {/* Timeline dot */}
            <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-[#a855f7] shadow-[0_0_8px_rgba(168,85,247,0.6)]" />
            
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-xs font-terminal font-bold text-[#a855f7]">OVER {over.overNumber}</span>
              <span className="text-sm font-bold text-white uppercase">{over.headline}</span>
            </div>
            
            <ul className="space-y-1.5 mb-3">
              {over.events.map((event, i) => (
                <li key={i} className="text-[13px] text-[#94a3b8] flex items-start gap-2">
                  <span className="text-[#475569] mt-0.5">•</span>
                  <span>{event}</span>
                </li>
              ))}
            </ul>

            <div className="bg-[#f43f5e]/10 border border-[#f43f5e]/20 rounded p-3 mt-2">
              <span className="text-[10px] font-terminal text-[#f43f5e] uppercase tracking-widest block mb-1">
                ⚡ THE TWIST
              </span>
              <p className="text-sm text-[#f43f5e] font-medium leading-snug">{over.twist}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Footer / Disclaimer */}
      <div className="p-4 border-t border-[#1e293b] bg-[#0d1117] text-[10px] text-[#475569] font-terminal text-center">
        {script.disclaimer}
      </div>
    </motion.div>
  );
}
