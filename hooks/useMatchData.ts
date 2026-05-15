"use client";

import { useState, useEffect, useCallback } from "react";
import type { MatchState } from "@/types";
import { MOCK_MATCH } from "@/data/mockMatch";

// ============================================
// useMatchData — Fetch & poll match state
// ============================================

interface UseMatchDataReturn {
  match: MatchState;
  allMatches: MatchState[];
  selectedId: string;
  isLoading: boolean;
  isLive: boolean;
  refresh: () => void;
  selectMatch: (id: string) => void;
  source: "live" | "mock";
}

export function useMatchData(): UseMatchDataReturn {
  const [match, setMatch] = useState<MatchState>(MOCK_MATCH);
  const [allMatches, setAllMatches] = useState<MatchState[]>([]);
  const [selectedId, setSelectedId] = useState<string>(MOCK_MATCH.matchId);
  const [isLoading, setIsLoading] = useState(false);
  const [source, setSource] = useState<"live" | "mock">("mock");

  const fetchMatchList = useCallback(async () => {
    try {
      const res = await fetch(`/api/match?list=true`);
      const data = await res.json();
      if (data.success) {
        setAllMatches(data.data);
      }
    } catch (err) {
      console.error("List fetch failed", err);
    }
  }, []);

  const fetchMatchDetail = useCallback(async (id: string) => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/match?id=${id}`);
      if (!res.ok) throw new Error("Failed");
      const data = await res.json();
      setMatch(data.data);
      setSource(data.source);
    } catch {
      // If we are looking for the mock match, just use it
      if (id === MOCK_MATCH.matchId) {
        setMatch(MOCK_MATCH);
        setSource("mock");
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initial load
  useEffect(() => {
    const init = async () => {
      setIsLoading(true);
      await fetchMatchList();
      // Try to fetch the default match (first live or mock)
      const res = await fetch(`/api/match`);
      const data = await res.json();
      if (data.success) {
        setMatch(data.data);
        setSelectedId(data.data.matchId);
        setSource(data.source);
      }
      setIsLoading(false);
    };
    init();
  }, [fetchMatchList]);

  // Polling for the selected match
  useEffect(() => {
    const interval = setInterval(() => {
      fetchMatchDetail(selectedId);
      fetchMatchList();
    }, 30000);
    return () => clearInterval(interval);
  }, [selectedId, fetchMatchDetail, fetchMatchList]);

  const selectMatch = (id: string) => {
    setSelectedId(id);
    fetchMatchDetail(id);
  };

  return {
    match,
    allMatches,
    selectedId,
    isLoading,
    isLive: source === "live",
    refresh: () => fetchMatchDetail(selectedId),
    selectMatch,
    source,
  };
}
