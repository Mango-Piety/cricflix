"use client";

import { motion } from "framer-motion";
import { Tv, Zap, Code2 } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-[#1e293b] bg-[#080b14]/80 backdrop-blur-xl"
    >
      <div className="mx-auto max-w-screen-2xl px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="relative">
            <Tv className="w-5 h-5 text-[#38bdf8]" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#f43f5e] pulse-dot" />
          </div>
          <span className="font-bold text-lg tracking-tight">
            <span className="text-white">Cric</span>
            <span className="text-[#38bdf8] text-glow-blue">flix</span>
          </span>
          <span className="hidden sm:inline text-[10px] font-terminal text-[#475569] border border-[#1e293b] rounded px-1.5 py-0.5 ml-1">
            AI BETA
          </span>
        </Link>

        {/* Center tag */}
        <div className="hidden md:flex items-center gap-2 text-xs text-[#475569] font-terminal">
          <Zap className="w-3 h-3 text-[#facc15]" />
          <span>Every IPL match deserves a screenplay</span>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-[11px] font-terminal text-[#f43f5e] bg-[#f43f5e]/10 border border-[#f43f5e]/25 rounded-full px-3 py-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#f43f5e] animate-pulse" />
            LIVE
          </div>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#475569] hover:text-[#38bdf8] transition-colors"
          >
            <Code2 className="w-4 h-4" />
          </a>
        </div>
      </div>
    </motion.header>
  );
}
