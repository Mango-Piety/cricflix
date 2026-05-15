import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cricflix — Every IPL Match Deserves a Screenplay",
  description:
    "AI-powered cinematic IPL conspiracy storytelling. Real-time match data meets ultra-fast Groq inference to generate dramatic script leaks.",
  keywords: ["IPL", "cricket", "AI", "screenplay", "conspiracy", "Groq", "entertainment"],
  openGraph: {
    title: "Cricflix — Every IPL Match Deserves a Screenplay",
    description: "AI-generated IPL conspiracy narratives. Live match data + Groq = cinematic drama.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cricflix",
    description: "The IPL writers room powered by AI 🎬",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-[#080b14] text-[#e2e8f0] font-sans antialiased">
        {/* Cinematic scan line */}
        <div className="scan-line" />
        {children}
      </body>
    </html>
  );
}
