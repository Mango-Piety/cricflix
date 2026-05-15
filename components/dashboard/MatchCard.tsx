"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Wifi, WifiOff, RefreshCw, MapPin, Clock } from "lucide-react";
import type { MatchState } from "@/types";
import { formatOvers } from "@/lib/utils";

interface MatchCardProps {
  match: MatchState;
  isLive: boolean;
  isLoading: boolean;
  onRefresh?: () => void;
}

export default function MatchCard({
  match,
  isLive,
  isLoading,
  onRefresh,
}: MatchCardProps) {
  const [mounted, setMounted] = useState(false);
  const isChase = match.requiredRuns > 0;

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="card-cinematic p-5 relative overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#38bdf8]/5 to-transparent pointer-events-none rounded-xl" />

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          {isLive ? (
            <span className="badge-live">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f43f5e] animate-pulse" />
              LIVE
            </span>
          ) : (
            <span className="badge-live badge-mock">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f97316]" />
              DEMO
            </span>
          )}
          {isLive ? (
            <Wifi className="w-3.5 h-3.5 text-[#10b981]" />
          ) : (
            <WifiOff className="w-3.5 h-3.5 text-[#475569]" />
          )}
        </div>

        <button
          onClick={onRefresh}
          disabled={isLoading}
          className="text-[#475569] hover:text-[#38bdf8] transition-colors disabled:opacity-40"
          title="Refresh match data"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
        </button>
      </div>

      {/* Teams */}
      <div className="mb-4">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[11px] text-[#475569] font-terminal uppercase tracking-widest mb-1">
              Batting
            </p>
            <h2 className="text-xl font-bold text-white leading-none">
              {match.battingTeam}
            </h2>
          </div>
          <div className="text-right">
            <p className="text-[11px] text-[#475569] font-terminal uppercase tracking-widest mb-1">
              vs
            </p>
            <p className="text-sm text-[#94a3b8] font-semibold">
              {match.bowlingTeam}
            </p>
          </div>
        </div>
      </div>

      {/* Score */}
      <div className="flex items-end gap-3 mb-4">
        <div>
          <span className="text-4xl font-black text-white tracking-tight text-glow-blue">
            {match.score}
          </span>
          <span className="text-2xl font-bold text-[#475569]">
            /{match.wickets}
          </span>
        </div>
        <div className="mb-1 text-[#94a3b8] font-terminal text-sm">
          ({formatOvers(match.overs)})
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <StatBox label="CRR" value={match.currentRunRate.toFixed(2)} color="blue" />
        {isChase ? (
          <>
            <StatBox label="Need" value={`${match.requiredRuns} (${match.requiredBalls}b)`} color="red" />
            <StatBox label="RRR" value={match.requiredRunRate.toFixed(2)} color="orange" />
          </>
        ) : (
          <>
            <StatBox label="Overs" value={`${match.overs}/${match.totalOvers}`} color="green" />
            <StatBox label="Wkts Left" value={String(10 - match.wickets)} color="purple" />
          </>
        )}
      </div>

      {/* Batsmen */}
      {match.batsmen.length > 0 && (
        <div className="border-t border-[#1e293b] pt-3 space-y-2">
          {match.batsmen.map((b, i) => (
            <div key={i} className="flex justify-between items-center text-xs">
              <span className="text-[#94a3b8] font-medium">{b.name}</span>
              <span className="font-terminal text-white">
                {b.runs}
                <span className="text-[#475569]">({b.balls})</span>
                <span className="text-[#38bdf8] ml-1">SR:{b.strikeRate.toFixed(0)}</span>
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Venue */}
      <div className="flex items-center gap-1.5 mt-3 text-[10px] text-[#475569] font-terminal">
        <MapPin className="w-2.5 h-2.5" />
        <span>{match.venue}</span>
        <Clock className="w-2.5 h-2.5 ml-auto" />
        <span>{mounted ? new Date(match.lastUpdated).toLocaleTimeString() : "--:--:--"}</span>
      </div>
    </motion.div>
  );
}

function StatBox({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color: "blue" | "red" | "green" | "orange" | "purple";
}) {
  const colors = {
    blue:   { text: "text-[#38bdf8]",  bg: "bg-[#38bdf8]/08",  border: "border-[#38bdf8]/20" },
    red:    { text: "text-[#f43f5e]",  bg: "bg-[#f43f5e]/08",  border: "border-[#f43f5e]/20" },
    green:  { text: "text-[#10b981]",  bg: "bg-[#10b981]/08",  border: "border-[#10b981]/20" },
    orange: { text: "text-[#f97316]",  bg: "bg-[#f97316]/08",  border: "border-[#f97316]/20" },
    purple: { text: "text-[#a855f7]",  bg: "bg-[#a855f7]/08",  border: "border-[#a855f7]/20" },
  };
  const c = colors[color];
  return (
    <div className={`rounded-lg border ${c.border} ${c.bg} px-2.5 py-2`}>
      <p className="text-[9px] text-[#475569] font-terminal uppercase tracking-widest mb-0.5">{label}</p>
      <p className={`text-sm font-bold font-terminal ${c.text} leading-tight`}>{value}</p>
    </div>
  );
}
