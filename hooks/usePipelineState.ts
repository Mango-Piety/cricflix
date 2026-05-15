"use client";

import { useState, useCallback } from "react";
import type { PipelineState, PipelineStage } from "@/types";

// ============================================
// usePipelineState — Track AI pipeline progress
// ============================================

const STAGE_CONFIG: Record<PipelineStage, { progress: number; message: string }> = {
  idle: { progress: 0, message: "Awaiting match data..." },
  fetching_match: { progress: 15, message: "📡 Intercepting live match feed..." },
  analyzing_drama: { progress: 35, message: "🎭 Analyzing suspicious patterns..." },
  reading_trends: { progress: 55, message: "📱 Reading Twitter outrage levels..." },
  generating_script: { progress: 75, message: "✍️ Consulting IPL scriptwriters..." },
  complete: { progress: 100, message: "🎬 Script leak ready. Don't share this." },
  error: { progress: 0, message: "❌ Pipeline disrupted. Retrying..." },
};

export function usePipelineState() {
  const [state, setState] = useState<PipelineState>({
    stage: "idle",
    progress: 0,
    message: STAGE_CONFIG.idle.message,
  });

  const setStage = useCallback((stage: PipelineStage) => {
    setState({
      stage,
      progress: STAGE_CONFIG[stage].progress,
      message: STAGE_CONFIG[stage].message,
    });
  }, []);

  const reset = useCallback(() => setStage("idle"), [setStage]);

  return { state, setStage, reset };
}
