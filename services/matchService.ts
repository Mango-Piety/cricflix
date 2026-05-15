import type { MatchState, ApiResponse } from "@/types";
import { MOCK_MATCH } from "@/data/mockMatch";

// ============================================
// CRICFLIX — Match Data Service (cricketdata.org)
// cricketdata.org is the rebranded CricAPI — same v1 endpoint base
// ============================================

const CRICKET_API_BASE = "https://api.cricapi.com/v1";

function normalizeCricketDataMatch(raw: any): MatchState {
  const score = raw.score ?? [];
  const activeInning = score.length > 0 ? score[score.length - 1] : {};
  const isSecondInnings = score.length > 1;

  const teams: string[] = raw.teams ?? ["Team A", "Team B"];
  
  // If 2nd innings is active, the 2nd team in the 'teams' array is usually batting 
  // (or we check the inning string if provided, but the array order is reliable in this API)
  const battingTeam = isSecondInnings ? teams[1] : teams[0];
  const bowlingTeam = isSecondInnings ? teams[0] : teams[1];

  const currentRuns = activeInning.r ?? 0;
  const currentWkts = activeInning.w ?? 0;
  const currentOvers = parseFloat(activeInning.o ?? "0");

  // Calculate target and RRR if in 2nd innings
  let requiredRuns = 0;
  let ballsRemaining = 0;
  let requiredRunRate = 0;

  if (isSecondInnings) {
    const firstInningsRuns = score[0].r ?? 0;
    const target = firstInningsRuns + 1;
    requiredRuns = Math.max(0, target - currentRuns);
    ballsRemaining = Math.max(0, (20 - currentOvers) * 6);
    requiredRunRate = ballsRemaining > 0 ? (requiredRuns / ballsRemaining) * 6 : 0;
  }

  const currentRunRate = currentOvers > 0 ? currentRuns / currentOvers : 0;

  return {
    matchId: raw.id ?? "unknown",
    battingTeam,
    bowlingTeam,
    score: currentRuns,
    wickets: currentWkts,
    overs: currentOvers,
    totalOvers: 20,
    currentRunRate: parseFloat(currentRunRate.toFixed(2)),
    requiredRunRate: parseFloat(requiredRunRate.toFixed(2)),
    requiredRuns,
    requiredBalls: Math.floor(ballsRemaining),
    venue: raw.venue ?? "Unknown Venue",
    status: raw.matchStarted && !raw.matchEnded ? "live" : "completed",
    lastUpdated: new Date().toISOString(),
    batsmen: [], // Full scorecard requires a separate API call, we'll keep this empty for dashboard speed
    bowler: {
      name: "In Attack",
      overs: 0,
      maidens: 0,
      runs: 0,
      wickets: 0,
      economy: 0,
    },
  };
}

/**
 * Fetch current live matches from cricketdata.org
 * Falls back to mock data if API key is missing or request fails
 */
export async function getLiveMatches(): Promise<ApiResponse<MatchState[]>> {
  const primaryKey = "516ed98a-aaff-4b3c-b218-33e86dd1c610";
  const fallbackKey = "3b9e97d7-bb40-4c8f-a871-cb9bcfd9341d";
  
  const keys = [primaryKey, fallbackKey];

  for (const apiKey of keys) {
    try {
      const res = await fetch(
        `${CRICKET_API_BASE}/currentMatches?apikey=${apiKey}&offset=0`,
        { next: { revalidate: 30 } }
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();

      if (json.status !== "success") {
        console.warn(`[MatchService] API Key ${apiKey.slice(0,5)} failed: ${json.reason || 'Unknown error'}`);
        continue;
      }

      if (!Array.isArray(json.data)) {
        throw new Error("Invalid response format");
      }

      // Filter for T20 matches
      const t20Matches = json.data.filter((m: any) =>
        m.matchType === "t20" && m.matchStarted
      );

      // STRICT FILTER: Only CSK vs LSG
      const iplMatches = t20Matches.filter((m: any) => {
        const name = m.name?.toLowerCase() || "";
        const isCSK = name.includes("chennai") || name.includes("csk");
        const isLSG = name.includes("lucknow") || name.includes("lsg");
        return isCSK || isLSG;
      });

      if (iplMatches.length === 0) {
        // If no CSK/LSG match found in the current T20 list, try next key or fallback
        continue;
      }

      const normalized = iplMatches.map((m: any) => normalizeCricketDataMatch(m));
      return { success: true, data: normalized, source: "live" };
    } catch (err) {
      console.warn(`[Cricflix] Key ${apiKey?.slice(0, 5)}... failed:`, err);
      continue; 
    }
  }

  return { success: true, data: [MOCK_MATCH], source: "mock" };
}

/**
 * Fetch detailed info for a single match
 */
export async function getMatchById(
  matchId: string
): Promise<ApiResponse<MatchState>> {
  const primaryKey = "516ed98a-aaff-4b3c-b218-33e86dd1c610";
  const fallbackKey = "3b9e97d7-bb40-4c8f-a871-cb9bcfd9341d";
  
  const keys = [primaryKey, fallbackKey];

  if (matchId === MOCK_MATCH.matchId) {
    return { success: true, data: MOCK_MATCH, source: "mock" };
  }

  for (const apiKey of keys) {
    try {
      const res = await fetch(
        `${CRICKET_API_BASE}/match_info?apikey=${apiKey}&id=${matchId}`,
        { next: { revalidate: 15 } }
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (json.status !== "success" || !json.data) throw new Error("Bad data");
      return {
        success: true,
        data: normalizeCricketDataMatch(json.data),
        source: "live",
      };
    } catch (err) {
      console.warn(`[Cricflix] Key ${apiKey?.slice(0, 5)}... failed for match ${matchId}:`, err);
      continue;
    }
  }

  return { success: true, data: MOCK_MATCH, source: "mock" };
}
