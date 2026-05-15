// ============================================
// CRICFLIX — Core TypeScript Types
// ============================================

// --- Match Data ---

export interface Batsman {
  name: string;
  runs: number;
  balls: number;
  fours: number;
  sixes: number;
  strikeRate: number;
}

export interface Bowler {
  name: string;
  overs: number;
  maidens: number;
  runs: number;
  wickets: number;
  economy: number;
}

export interface MatchState {
  matchId: string;
  battingTeam: string;
  bowlingTeam: string;
  score: number;
  wickets: number;
  overs: number;
  totalOvers: number;
  currentRunRate: number;
  requiredRunRate: number;
  requiredRuns: number;
  requiredBalls: number;
  batsmen: Batsman[];
  bowler: Bowler;
  venue: string;
  status: "live" | "completed" | "upcoming";
  lastUpdated: string;
}

// --- Drama Engine ---

export interface MomentumShift {
  over: number;
  type: "collapse" | "surge" | "slowdown" | "wicket_streak" | "pressure";
  severity: "low" | "medium" | "high" | "critical";
  description: string;
}

export interface DramaSignals {
  chaosScore: number;       // 0–100
  dramaLevel: number;       // 0–100
  scriptPotential: number;  // 0–100
  memePotential: number;    // 0–100
  twitterBelievability: number; // 0–100
  momentumShifts: MomentumShift[];
  suspicionFlags: string[];
}

// --- Trend Feed ---

export interface TrendItem {
  id: string;
  text: string;
  platform: "twitter" | "reddit" | "whatsapp";
  timestamp: string;
  intensity: "low" | "medium" | "high" | "viral";
}

// --- AI Script ---

export interface ScriptOver {
  overNumber: number;
  headline: string;
  events: string[];
  twist: string;
}

export interface GeneratedScript {
  id: string;
  title: string;
  tagline: string;
  overs: ScriptOver[];
  plausibilityScores: {
    drama: number;
    memePotential: number;
    twitterBelievability: number;
    chaosIndex: number;
  };
  disclaimer: string;
  generatedAt: string;
}

// --- API Response Wrappers ---

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: string;
  source: "live" | "mock";
}

// --- UI State ---

export type PipelineStage =
  | "idle"
  | "fetching_match"
  | "analyzing_drama"
  | "reading_trends"
  | "generating_script"
  | "complete"
  | "error";

export interface PipelineState {
  stage: PipelineStage;
  progress: number; // 0–100
  message: string;
}
