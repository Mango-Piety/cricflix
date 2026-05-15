import { NextResponse } from "next/server";
import { generateScriptStream } from "@/services/groqService";
import type { MatchState, DramaSignals, TrendItem } from "@/types";

export const runtime = "edge"; // Use Edge Runtime for streaming

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { match, drama, trends } = body as {
      match: MatchState;
      drama: DramaSignals;
      trends: TrendItem[];
    };

    if (!match || !drama || !trends) {
      return NextResponse.json({ error: "Missing required payload data" }, { status: 400 });
    }

    const stream = await generateScriptStream(match, drama, trends);
    
    // Create a ReadableStream to pipe the Groq stream to the client
    const responseStream = new ReadableStream({
      async start(controller) {
        for await (const chunk of stream) {
          const content = chunk.choices[0]?.delta?.content || "";
          if (content) {
            controller.enqueue(new TextEncoder().encode(content));
          }
        }
        controller.close();
      },
    });

    return new Response(responseStream, {
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-cache",
      },
    });
  } catch (error) {
    console.error("[API] /api/generate error:", error);
    return NextResponse.json({ success: false, error: "Failed to generate script" }, { status: 500 });
  }
}
