import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Cinematic dark background
        background: {
          DEFAULT: "#080b14",
          secondary: "#0d1117",
          card: "#0f1623",
          elevated: "#141c2b",
        },
        // Neon accents
        neon: {
          blue: "#38bdf8",
          cyan: "#06b6d4",
          green: "#10b981",
          red: "#f43f5e",
          orange: "#f97316",
          purple: "#a855f7",
          yellow: "#facc15",
        },
        // Text hierarchy
        text: {
          primary: "#e2e8f0",
          secondary: "#94a3b8",
          muted: "#475569",
          accent: "#38bdf8",
        },
        // Border
        border: {
          DEFAULT: "#1e293b",
          glow: "#38bdf8",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "Fira Code", "monospace"],
      },
      boxShadow: {
        "neon-blue": "0 0 20px rgba(56, 189, 248, 0.35), 0 0 60px rgba(56, 189, 248, 0.1)",
        "neon-red": "0 0 20px rgba(244, 63, 94, 0.35), 0 0 60px rgba(244, 63, 94, 0.1)",
        "neon-green": "0 0 20px rgba(16, 185, 129, 0.35), 0 0 60px rgba(16, 185, 129, 0.1)",
        "neon-orange": "0 0 20px rgba(249, 115, 22, 0.35), 0 0 60px rgba(249, 115, 22, 0.1)",
        "card": "0 4px 24px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255,255,255,0.03)",
        "card-hover": "0 8px 40px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(56, 189, 248, 0.08)",
      },
      backgroundImage: {
        "grid-pattern": "linear-gradient(rgba(56,189,248,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.03) 1px, transparent 1px)",
        "glow-radial": "radial-gradient(ellipse at center, rgba(56,189,248,0.08) 0%, transparent 70%)",
        "hero-gradient": "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(56, 189, 248, 0.12) 0%, transparent 60%)",
        "card-gradient": "linear-gradient(135deg, rgba(56,189,248,0.05) 0%, transparent 100%)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "spin-slow": "spin 8s linear infinite",
        "flicker": "flicker 0.15s infinite",
        "scan": "scan 4s linear infinite",
        "ticker": "ticker 25s linear infinite",
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
      },
      keyframes: {
        flicker: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.85" },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        ticker: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "glow-pulse": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(56, 189, 248, 0.3)" },
          "50%": { boxShadow: "0 0 40px rgba(56, 189, 248, 0.6), 0 0 80px rgba(56, 189, 248, 0.2)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
