import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind classes safely with clsx
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format a number as a percentage string
 */
export function formatPercent(value: number): string {
  return `${Math.round(value)}%`;
}

/**
 * Clamp a number between min and max
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Get a color class based on an intensity score (0–100)
 */
export function getIntensityColor(score: number): string {
  if (score >= 85) return "text-red-400";
  if (score >= 65) return "text-orange-400";
  if (score >= 45) return "text-yellow-400";
  return "text-green-400";
}

/**
 * Get a neon glow class based on score (0–100)
 */
export function getGlowClass(score: number): string {
  if (score >= 85) return "shadow-red-500/50";
  if (score >= 65) return "shadow-orange-500/50";
  if (score >= 45) return "shadow-yellow-500/50";
  return "shadow-green-500/50";
}

/**
 * Randomly pick an element from an array
 */
export function randomPick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * Delay for n milliseconds
 */
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Format overs — e.g. 17.3 → "17.3 overs"
 */
export function formatOvers(overs: number): string {
  return `${overs.toFixed(1)} ov`;
}

/**
 * Generate a short unique ID
 */
export function shortId(): string {
  return Math.random().toString(36).slice(2, 8).toUpperCase();
}

/**
 * Copy text to clipboard
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    console.error("Failed to copy: ", err);
    return false;
  }
}
