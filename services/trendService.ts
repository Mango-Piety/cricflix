import type { TrendItem } from "@/types";
import { shortId } from "@/lib/utils";
import { MOCK_TRENDS } from "@/data/mockMatch";

// ============================================
// CRICFLIX — Fake Twitter Trend Generator
// ============================================

const TREND_TEMPLATES = [
  "#Scripted is trending with {n}M tweets 🔥",
  "\"No way that was real\" — r/Cricket erupts",
  "IPL writers room just cooked their BEST episode yet 🎬",
  "WhatsApp groups: \"Called it since over 3\" 📱",
  "Twitter ratio incoming on the official IPL account 😂",
  "\"That DRS decision was rehearsed\" — fan with 47 followers goes viral",
  "The boundary catch that broke the internet 🤯",
  "Dugout mic slip: \"Just like we planned\" (unverified) 👀",
  "Reddit thread: 37 pieces of 'evidence' compiled in 11 minutes",
  "#IPLScriptwriters trending for the 3rd time this season",
  "ESPN commentator goes off-script — producers panicking 🎙️",
  "\"The fielding placement changes PROVE it\" — local cricket uncle",
];

const PLATFORM_WEIGHTS: Array<{ platform: TrendItem["platform"]; weight: number }> = [
  { platform: "twitter", weight: 0.6 },
  { platform: "reddit", weight: 0.25 },
  { platform: "whatsapp", weight: 0.15 },
];

function randomPlatform(): TrendItem["platform"] {
  const r = Math.random();
  let cumulative = 0;
  for (const pw of PLATFORM_WEIGHTS) {
    cumulative += pw.weight;
    if (r <= cumulative) return pw.platform;
  }
  return "twitter";
}

function randomIntensity(): TrendItem["intensity"] {
  const r = Math.random();
  if (r > 0.7) return "viral";
  if (r > 0.45) return "high";
  if (r > 0.2) return "medium";
  return "low";
}

/**
 * Generate fresh fake trend items based on current drama level
 */
export function generateFakeTrends(
  dramaScore: number,
  count: number = 6
): TrendItem[] {
  const shuffled = [...TREND_TEMPLATES].sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, count);

  return selected.map((template) => ({
    id: shortId(),
    text: template.replace("{n}", (Math.random() * 3 + 1).toFixed(1)),
    platform: randomPlatform(),
    timestamp: new Date().toISOString(),
    intensity:
      dramaScore >= 80
        ? "viral"
        : dramaScore >= 60
        ? "high"
        : randomIntensity(),
  }));
}

/**
 * Get trends — always returns something for demo reliability
 */
export function getTrends(dramaScore: number): TrendItem[] {
  try {
    return generateFakeTrends(dramaScore);
  } catch {
    return MOCK_TRENDS;
  }
}
