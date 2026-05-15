"use client";

import { useState, useEffect } from "react";
import type { MatchState, DramaSignals } from "@/types";
import { analyzeDrama } from "@/services/dramaEngine";
import { MOCK_DRAMA_SIGNALS } from "@/data/mockMatch";

// ============================================
// useDramaEngine — Compute drama from match state
// ============================================

export function useDramaEngine(match: MatchState | null): DramaSignals {
  const [drama, setDrama] = useState<DramaSignals>(MOCK_DRAMA_SIGNALS);

  useEffect(() => {
    if (!match) return;
    const computed = analyzeDrama(match);
    setDrama(computed);
  }, [match]);

  return drama;
}
