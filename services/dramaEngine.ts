import type { MatchState, DramaSignals, MomentumShift } from "@/types";
import { clamp } from "@/lib/utils";

// ============================================
// CRICFLIX — Drama Signal Engine
// ============================================

/**
 * Analyze match state and generate drama signals
 */
export function analyzeDrama(match: MatchState): DramaSignals {
  const momentumShifts: MomentumShift[] = [];
  const suspicionFlags: string[] = [];

  // --- Collapse Detection ---
  if (match.wickets >= 4 && match.overs < 15) {
    momentumShifts.push({
      over: Math.floor(match.overs),
      type: "collapse",
      severity: "critical",
      description: `${match.battingTeam} crumbling — ${match.wickets} wickets already gone`,
    });
    suspicionFlags.push(`Suspicious batting collapse at over ${Math.floor(match.overs)}`);
  }

  // --- Required Rate Pressure ---
  if (match.requiredRunRate > 12) {
    momentumShifts.push({
      over: Math.floor(match.overs),
      type: "pressure",
      severity: "high",
      description: `Required rate at ${match.requiredRunRate.toFixed(1)} — nearly impossible territory`,
    });
    suspicionFlags.push("Impossible required rate detected — script incoming");
  }

  // --- Scoring Slowdown ---
  if (match.currentRunRate < match.requiredRunRate - 3 && match.requiredRuns > 0) {
    momentumShifts.push({
      over: Math.floor(match.overs),
      type: "slowdown",
      severity: "high",
      description: "Batsmen inexplicably slowing despite easy scoring conditions",
    });
    suspicionFlags.push("Batting slowdown contradicts match pressure — suspicious");
  }

  // --- Death Over dot-ball pressure ---
  if (match.overs >= 18 && match.requiredRunRate > 8) {
    momentumShifts.push({
      over: Math.floor(match.overs),
      type: "pressure",
      severity: "critical",
      description: `Critical dot-ball pressure in over ${Math.floor(match.overs)} — script peaked`,
    });
    suspicionFlags.push("Suspicious dot-ball cluster in death overs");
  }

  // --- Wicket Cluster Detection ---
  if (match.wickets >= 7 && match.overs < 18) {
    momentumShifts.push({
      over: Math.floor(match.overs),
      type: "collapse",
      severity: "critical",
      description: "Unprecedented lower-order collapse — checking writer room logs",
    });
    suspicionFlags.push("Wicket cluster violates statistical norms");
  }

  // --- Slow RR with wickets in hand ---
  if (match.currentRunRate < 7 && match.wickets < 4 && match.overs > 10) {
    momentumShifts.push({
      over: Math.floor(match.overs),
      type: "slowdown",
      severity: "high",
      description: "Inexplicable defensive play with depth remaining",
    });
    suspicionFlags.push("Defensive tempo mismatch — potential scripted slowdown");
  }

  // --- Always add some fake flags for drama ---
  suspicionFlags.push("DRS usage pattern aligns with high-stakes overs");
  suspicionFlags.push("Fielding positions changed 0.3s before ball delivery");

  // --- Score Calculations ---
  const wicketScore = clamp((match.wickets / match.totalOvers) * 150, 0, 100);
  const overScore = clamp((match.overs / match.totalOvers) * 70, 0, 70);
  const rrGap = Math.abs(match.currentRunRate - match.requiredRunRate);
  const rrScore = clamp(rrGap * 8, 0, 30);

  const chaosScore = clamp(wicketScore + Math.random() * 15, 40, 100);
  const dramaLevel = clamp(chaosScore + overScore * 0.3 + Math.random() * 10, 50, 100);
  const scriptPotential = clamp(dramaLevel + 5 + Math.random() * 10, 60, 100);
  const memePotential = clamp(scriptPotential - 5 + Math.random() * 20, 55, 100);
  const twitterBelievability = clamp(memePotential - 15 + Math.random() * 10, 40, 95);

  return {
    chaosScore: Math.round(chaosScore),
    dramaLevel: Math.round(dramaLevel),
    scriptPotential: Math.round(scriptPotential),
    memePotential: Math.round(memePotential),
    twitterBelievability: Math.round(twitterBelievability),
    momentumShifts,
    suspicionFlags: suspicionFlags.slice(0, 5),
  };
}

/**
 * Get a dramatic label for a score (0–100)
 */
export function getDramaLabel(score: number): string {
  if (score >= 90) return "MAXIMUM CHAOS";
  if (score >= 75) return "HIGHLY SUSPICIOUS";
  if (score >= 60) return "SCRIPTED ENERGY";
  if (score >= 45) return "SOMETHING'S OFF";
  return "NORMAL CRICKET";
}
