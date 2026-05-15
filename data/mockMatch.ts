import type { MatchState, DramaSignals, TrendItem } from "@/types";

export const MOCK_MATCH: MatchState = {
  matchId: "ipl-2024-csk-lsg",
  battingTeam: "Chennai Super Kings",
  bowlingTeam: "Lucknow Super Giants",
  score: 182,
  wickets: 4,
  overs: 17.2,
  totalOvers: 20,
  currentRunRate: 10.5,
  requiredRunRate: 0,
  requiredRuns: 0,
  requiredBalls: 0,
  venue: "MA Chidambaram Stadium, Chennai",
  status: "live",
  lastUpdated: new Date().toISOString(),
  batsmen: [
    { name: "MS Dhoni", runs: 28, balls: 9, fours: 1, sixes: 3, strikeRate: 311.1 },
    { name: "Ravindra Jadeja", runs: 14, balls: 8, fours: 2, sixes: 0, strikeRate: 175.0 },
  ],
  bowler: {
    name: "Ravi Bishnoi",
    overs: 3.2,
    maidens: 0,
    runs: 32,
    wickets: 1,
    economy: 9.6,
  },
};

export const MOCK_DRAMA_SIGNALS: DramaSignals = {
  chaosScore: 78,
  dramaLevel: 85,
  scriptPotential: 92,
  memePotential: 88,
  twitterBelievability: 65,
  momentumShifts: [
    { over: 14, type: "surge", severity: "high", description: "CSK accelerated after the break" },
    { over: 17, type: "wicket_streak", severity: "critical", description: "Two wickets in an over changed the script" }
  ],
  suspicionFlags: ["Dhoni's strike rate exceeds baseline", "Suspiciously placed fielders"]
};

export const MOCK_TRENDS: TrendItem[] = [
  { id: "1", text: "#IPLScripted is trending in Chennai", platform: "twitter", timestamp: new Date().toISOString(), intensity: "viral" },
  { id: "2", text: "Leaked WhatsApp forward claiming 200+ score", platform: "whatsapp", timestamp: new Date().toISOString(), intensity: "high" }
];
