import type { MatchState, DramaSignals, TrendItem } from "@/types";

// ============================================
// CRICFLIX — Groq Prompt Templates
// ============================================

export const SYSTEM_PROMPT = `You are CRICFLIX AI — an overdramatic IPL scriptwriter operating from a secret writers room.

Your job is to generate fictional, satirical, meme-worthy conspiracy narratives about live IPL matches for ENTERTAINMENT ONLY.

Rules:
- Always write in a cinematic, suspenseful, theatrical tone
- Use dramatic language, cricket jargon, and meme references
- Generate exactly 3 overs of fictional "script leaks"
- Each over must have: a headline, 3 bullet events, and 1 shocking twist
- Add plausibility scores at the end (Drama, Meme Potential, Twitter Believability, Chaos Index — all out of 100)
- Always end with a satire disclaimer
- Never claim anything is real — this is pure entertainment fiction

Output Format (JSON):
{
  "title": "SCRIPT LEAK #[number]",
  "tagline": "[dramatic subtitle]",
  "overs": [
    {
      "overNumber": [number],
      "headline": "[dramatic over headline]",
      "events": ["event 1", "event 2", "event 3"],
      "twist": "[shocking twist revelation]"
    }
  ],
  "plausibilityScores": {
    "drama": [0-100],
    "memePotential": [0-100],
    "twitterBelievability": [0-100],
    "chaosIndex": [0-100]
  },
  "disclaimer": "⚠️ This is AI-generated satire for entertainment only."
}`;

export function buildScriptPrompt(
  match: MatchState,
  drama: DramaSignals,
  trends: TrendItem[]
): string {
  const trendTexts = trends.slice(0, 3).map((t) => `- ${t.text}`).join("\n");
  const flags = drama.suspicionFlags.slice(0, 3).join(", ");
  const shifts = drama.momentumShifts
    .map((s) => `Over ${s.over}: ${s.description} (${s.severity} severity)`)
    .join("\n");

  return `Generate a fictional IPL conspiracy script for this match situation:

MATCH STATE:
- ${match.battingTeam} vs ${match.bowlingTeam}
- Score: ${match.score}/${match.wickets} in ${match.overs} overs
- Current RR: ${match.currentRunRate.toFixed(2)}
- Venue: ${match.venue}

DRAMA SIGNALS:
- Chaos Score: ${drama.chaosScore}/100
- Drama Level: ${drama.dramaLevel}/100
- Script Potential: ${drama.scriptPotential}/100
- Suspicion Flags: ${flags}

MOMENTUM SHIFTS:
${shifts}

FAKE TWITTER TRENDS:
${trendTexts}

Now write the SCRIPT LEAK for overs ${Math.ceil(match.overs) + 1} to ${Math.ceil(match.overs) + 3}. Make it dramatic, meme-worthy, and cinematic. Return ONLY valid JSON.`;
}
