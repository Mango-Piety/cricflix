import type { MatchState, ApiResponse } from "@/types";
import { MOCK_MATCH } from "@/data/mockMatch";

// ============================================
// CRICFLIX — Match Data Service (cricketdata.org)
// cricketdata.org is the rebranded CricAPI — same v1 endpoint base
// ============================================

const CRICKET_API_BASE = "https://api.cricapi.com/v1";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function normalizeCricketDataMatch(raw: any): MatchState {
  const score0 = raw.score?.[0] ?? {};
  const score1 = raw.score?.[1] ?? {};

  // Determine which inning is batting
  const innings1Runs = score0.r ?? 0;
  const innings1Wkts = score0.w ?? 0;
  const innings1Overs = parseFloat(score0.o ?? "0");

  const teams: string[] = raw.teams ?? ["Team A", "Team B"];
  const battingTeam = teams[0] ?? "Team A";
  const bowlingTeam = teams[1] ?? "Team B";

  // Required runs (2nd innings scenario)
  const target = innings1Runs + 1;
  const innings2Runs = score1.r ?? 0;
  const innings2Overs = parseFloat(score1.o ?? "0");
  const isSecondInnings = !!score1.r;
  const requiredRuns = isSecondInnings ? Math.max(0, target - innings2Runs) : 0;
  const ballsRemaining = isSecondInnings
    ? Math.max(0, (20 - innings2Overs) * 6)
    : 0;
  const requiredRunRate =
    ballsRemaining > 0 ? (requiredRuns / ballsRemaining) * 6 : 0;
  const currentRunRate =
    innings1Overs > 0 ? innings1Runs / innings1Overs : 0;

  return {
    matchId: raw.id ?? "unknown",
    battingTeam,
    bowlingTeam,
    score: innings1Runs,
    wickets: innings1Wkts,
    overs: innings1Overs,
    totalOvers: 20,
    currentRunRate: parseFloat(currentRunRate.toFixed(2)),
    requiredRunRate: parseFloat(requiredRunRate.toFixed(2)),
    requiredRuns,
    requiredBalls: ballsRemaining,
    venue: raw.venue ?? "Unknown Venue",
    status: raw.matchStarted && !raw.matchEnded ? "live" : "completed",
    lastUpdated: new Date().toISOString(),
    batsmen: [],
    bowler: {
      name: "Unknown",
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
  const primaryKey = process.env.CRICKET_API_KEY;
  const fallbackKey = process.env.CRICKET_API_KEY_FALLBACK;
  
  const keys = [primaryKey, fallbackKey].filter(k => k && k !== "your_cricket_api_key_here");

  if (keys.length === 0) {
    return { success: true, data: [MOCK_MATCH], source: "mock" };
  }

  for (const apiKey of keys) {
    try {
      const res = await fetch(
        `${CRICKET_API_BASE}/currentMatches?apikey=${apiKey}&offset=0`,
        { next: { revalidate: 30 } }
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();

      if (json.status !== "success" || !Array.isArray(json.data)) {
        throw new Error("Invalid response format");
      }

      // Filter for T20 matches
      const t20Matches = json.data.filter((m: any) =>
        m.matchType === "t20" && m.matchStarted
      );

      // Prioritize IPL/Demo teams
      // STRICT FILTER: Only CSK vs LSG as requested by user
      const iplMatches = t20Matches.filter((m: any) =>
        (m.name?.toLowerCase().includes("chennai") || m.name?.toLowerCase().includes("csk")) ||
        (m.name?.toLowerCase().includes("lucknow") || m.name?.toLowerCase().includes("lsg"))
      );

      const candidates = iplMatches;

      if (candidates.length === 0) {
        return { success: true, data: [MOCK_MATCH], source: "mock" };
      }

      const normalized = candidates.map((m: any) => normalizeCricketDataMatch(m));
      return { success: true, data: normalized, source: "live" };
    } catch (err) {
      console.warn(`[Cricflix] Key ${apiKey?.slice(0, 5)}... failed:`, err);
      continue; // Try next key
    }
  }

  return { success: true, data: [MOCK_MATCH], source: "mock" };
}

/**
 * Get a single match by ID
 */
export async function getMatchById(
  matchId: string
): Promise<ApiResponse<MatchState>> {
  const primaryKey = process.env.CRICKET_API_KEY;
  const fallbackKey = process.env.CRICKET_API_KEY_FALLBACK;
  
  const keys = [primaryKey, fallbackKey].filter(k => k && k !== "your_cricket_api_key_here");

  if (matchId === MOCK_MATCH.matchId || keys.length === 0) {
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
