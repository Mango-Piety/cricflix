"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/ui/Navbar";
import TrendTicker from "@/components/ui/TrendTicker";
import MatchCard from "@/components/dashboard/MatchCard";
import DataFeedPanel from "@/components/dashboard/DataFeedPanel";
import PlausibilityMeter from "@/components/dashboard/PlausibilityMeter";
import ScriptOutputPanel from "@/components/dashboard/ScriptOutputPanel";
import AIThinkingAnimation from "@/components/animations/AIThinkingAnimation";
import MatchSelector from "@/components/dashboard/MatchSelector";
import PipelineNodes from "@/components/dashboard/PipelineNodes";
import { useMatchData, useDramaEngine, usePipelineState } from "@/hooks";
import { getTrends } from "@/services/trendService";
import { delay } from "@/lib/utils";
import type { TrendItem, GeneratedScript } from "@/types";

export default function Dashboard() {
  const { match, allMatches, selectedId, isLive, isLoading: isMatchLoading, refresh, selectMatch } = useMatchData();
  const drama = useDramaEngine(match);
  const { state: pipelineState, setStage, reset: resetPipeline } = usePipelineState();

  const [trends, setTrends] = useState<TrendItem[]>([]);
  const [script, setScript] = useState<GeneratedScript | null>(null);

  // Update trends when drama changes significantly
  useEffect(() => {
    setTrends(getTrends(drama.chaosScore));
  }, [drama.chaosScore]);

  const handleGenerateScript = async () => {
    setScript(null);
    setStage("fetching_match");
    await delay(1200);

    setStage("analyzing_drama");
    await delay(1500);

    setStage("reading_trends");
    await delay(1200);

    setStage("generating_script");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ match, drama, trends }),
      });
      
      if (!res.ok) throw new Error("Generation failed");

      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      let accumulated = "";

      if (!reader) throw new Error("No reader");

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        accumulated += decoder.decode(value, { stream: true });
        // Optional: show partial progress or "streaming" text
      }
      
      const parsed = JSON.parse(accumulated);
      
      if (parsed) {
        setScript(parsed);
        setStage("complete");
      } else {
        throw new Error("Invalid script format");
      }
    } catch (error) {
      console.error(error);
      setStage("error");
      await delay(2000);
      resetPipeline();
    }
  };

  const isGenerating = pipelineState.stage !== "idle" && pipelineState.stage !== "complete" && pipelineState.stage !== "error";

  return (
    <main className="min-h-screen flex flex-col pt-14">
      <Navbar />
      
      {/* Dynamic Background */}
      <div className="fixed inset-0 z-[-1] bg-grid pointer-events-none" />
      <div className="fixed inset-0 z-[-1] bg-hero-gradient pointer-events-none" />

      {/* Ticker */}
      <TrendTicker trends={trends} />

      <div className="flex-1 p-4 md:p-6 lg:p-8 mx-auto w-full max-w-screen-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
          
          {/* Left Column: Context (Match + Drama) */}
          <div className="lg:col-span-3 space-y-6 flex flex-col">
            <MatchSelector 
              matches={allMatches} 
              selectedId={selectedId} 
              onSelect={selectMatch} 
              isLoading={isMatchLoading} 
            />
            <MatchCard 
              match={match} 
              isLive={isLive} 
              isLoading={isMatchLoading} 
              onRefresh={refresh} 
            />
            <DataFeedPanel drama={drama} />
            <PlausibilityMeter drama={drama} />
          </div>

          {/* Middle Column: Orchestration (Pipeline + CTA) */}
          <div className="lg:col-span-4 flex flex-col justify-center space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-4">
                The <span className="text-[#38bdf8] text-glow-blue">Writers Room</span>
              </h1>
              <p className="text-[#94a3b8] mb-8 max-w-md mx-auto">
                Ingest live match context, analyze drama signals, and orchestrate the next 3 overs using ultra-fast LLM inference.
              </p>

              <div className="mb-10 max-w-sm mx-auto">
                <PipelineNodes currentStage={pipelineState.stage} />
              </div>
              
              <button
                onClick={handleGenerateScript}
                disabled={isGenerating}
                className={`relative group overflow-hidden rounded-lg px-8 py-4 font-bold text-lg w-full max-w-sm mx-auto transition-all duration-300 ${
                  isGenerating 
                    ? "bg-[#1e293b] text-[#475569] cursor-not-allowed"
                    : "bg-[#f43f5e] text-white hover:bg-[#e11d48] shadow-[0_0_40px_rgba(244,63,94,0.3)] hover:shadow-[0_0_60px_rgba(244,63,94,0.5)]"
                }`}
              >
                {!isGenerating && (
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                )}
                {isGenerating ? "ORCHESTRATING..." : "GENERATE SCRIPT LEAK"}
              </button>
            </motion.div>

            <div className="min-h-[200px]">
              <AIThinkingAnimation 
                pipelineState={pipelineState} 
                isVisible={pipelineState.stage !== "idle" && pipelineState.stage !== "complete"} 
              />
            </div>
          </div>

          {/* Right Column: Output */}
          <div className="lg:col-span-5 h-[800px] lg:h-auto">
            <ScriptOutputPanel script={script} isGenerating={isGenerating} />
          </div>

        </div>
      </div>

      {/* Global CSS for shimmer animation */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}} />
    </main>
  );
}
