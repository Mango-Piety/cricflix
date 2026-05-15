import Groq from "groq-sdk";
import type { MatchState, DramaSignals, TrendItem, GeneratedScript } from "@/types";
import { SYSTEM_PROMPT, buildScriptPrompt } from "@/prompts/scriptwriter";
import { shortId } from "@/lib/utils";

// ============================================
// CRICFLIX — Groq AI Service (Streaming Support)
// ============================================

let groqClient: Groq | null = null;

function getGroqClient(): Groq | null {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey || apiKey === "your_groq_api_key_here") return null;
  if (!groqClient) {
    groqClient = new Groq({ apiKey });
  }
  return groqClient;
}

/**
 * Generate a cinematic IPL script using Groq LLM with streaming support
 */
export async function generateScriptStream(
  match: MatchState,
  drama: DramaSignals,
  trends: TrendItem[]
) {
  const client = getGroqClient();
  if (!client) throw new Error("Groq API key not configured");

  const userPrompt = buildScriptPrompt(match, drama, trends);
  const model = "llama-3.3-70b-versatile";

  return await client.chat.completions.create({
    model,
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: userPrompt },
    ],
    temperature: 0.85,
    max_tokens: 1500,
    stream: true, // Enable streaming
    response_format: { type: "json_object" },
  });
}
