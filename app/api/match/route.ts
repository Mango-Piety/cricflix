import { NextResponse } from "next/server";
import { getLiveMatches, getMatchById } from "@/services/matchService";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  const list = searchParams.get("list");

  try {
    if (id) {
      const match = await getMatchById(id);
      return NextResponse.json(match);
    } 
    
    const matches = await getLiveMatches();
    
    if (list === "true") {
      return NextResponse.json(matches);
    }

    // Default behavior: return first live match
    if (matches.success && matches.data.length > 0) {
      return NextResponse.json({ success: true, data: matches.data[0], source: matches.source });
    }
    
    return NextResponse.json(matches);
  } catch (error) {
    console.error("[API] /api/match error:", error);
    return NextResponse.json({ success: false, error: "Failed to fetch match data" }, { status: 500 });
  }
}
