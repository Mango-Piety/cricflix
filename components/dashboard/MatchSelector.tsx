"use client";

import { motion } from "framer-motion";
import { ListFilter, Trophy, Target } from "lucide-react";
import type { MatchState } from "@/types";

interface MatchSelectorProps {
  matches: MatchState[];
  selectedId: string;
  onSelect: (id: string) => void;
  isLoading: boolean;
}

export default function MatchSelector({
  matches,
  selectedId,
  onSelect,
  isLoading,
}: MatchSelectorProps) {
  return (
    <div className="card-cinematic p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between mb-1">
        <h3 className="text-xs font-terminal uppercase tracking-widest text-[#475569] flex items-center gap-2">
          <ListFilter className="w-3 h-3" />
          Live Matches
        </h3>
        {isLoading && (
          <div className="w-3 h-3 border-2 border-[#38bdf8] border-t-transparent rounded-full animate-spin" />
        )}
      </div>

      <div className="space-y-2 max-h-[200px] overflow-y-auto pr-1 custom-scrollbar">
        {matches.length === 0 && !isLoading && (
          <p className="text-[10px] text-[#475569] font-terminal italic">No live matches found.</p>
        )}

        {matches.map((m) => {
          const isActive = m.matchId === selectedId;
          return (
            <button
              key={m.matchId}
              onClick={() => onSelect(m.matchId)}
              className={`w-full text-left p-2.5 rounded-lg border transition-all duration-200 group ${
                isActive
                  ? "bg-[#38bdf8]/10 border-[#38bdf8]/40 shadow-[0_0_15px_rgba(56,189,248,0.1)]"
                  : "bg-[#080b14] border-[#1e293b] hover:border-[#475569]"
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className={`text-[10px] font-terminal font-bold ${isActive ? "text-[#38bdf8]" : "text-[#475569]"}`}>
                  {m.matchId.split("-").pop()}
                </span>
                <span className="text-[9px] text-[#475569] font-terminal">
                  {m.status.toUpperCase()}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Trophy className={`w-3 h-3 ${isActive ? "text-[#38bdf8]" : "text-[#475569]"}`} />
                <span className={`text-xs font-bold truncate ${isActive ? "text-white" : "text-[#94a3b8]"}`}>
                  {m.battingTeam} vs {m.bowlingTeam}
                </span>
              </div>
              {isActive && (
                <motion.div 
                  layoutId="active-indicator"
                  className="mt-2 h-0.5 w-full bg-[#38bdf8] rounded-full"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="pt-2 border-t border-[#1e293b] flex items-center gap-2 text-[9px] text-[#475569] font-terminal">
        <Target className="w-2.5 h-2.5" />
        <span>Select match to ingest data</span>
      </div>
    </div>
  );
}
