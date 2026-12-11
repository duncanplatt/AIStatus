import type { ProbeResult } from "./types";

export type ProbeProvider = "openai" | "anthropic" | "google";
export type ProbeTier = ProbeResult["tier"];

export interface ProbeModelEntry {
  model: string;
  displayName: string;
  tier: ProbeTier;
}

/**
 * Curated list of models to probe per provider.
 * This is the single source of truth — update here when models change.
 */
export const PROBE_MODELS: Record<ProbeProvider, readonly ProbeModelEntry[]> = {
  openai: [
    { model: "gpt-6.3-astra", displayName: "GPT 6.3 Astra", tier: "flagship" },
    { model: "gpt-6.2-sol", displayName: "GPT 6.2 Sol", tier: "flagship" },
    { model: "gpt-6.1-terra", displayName: "GPT 6.1 Terra", tier: "fast" },
    { model: "gpt-6-luna", displayName: "GPT 6 Luna", tier: "fast" },
  ],
  anthropic: [
    { model: "claude-fable-5-2", displayName: "Fable 5.2", tier: "flagship" },
    { model: "claude-opus-5-5", displayName: "Opus 5.5", tier: "flagship" },
    { model: "claude-sonnet-5-5", displayName: "Sonnet 5.5", tier: "flagship" },
    { model: "claude-haiku-5-5", displayName: "Haiku 5.5", tier: "fast" },
  ],
  google: [
    { model: "gemini-4-carbon", displayName: "Gemini 4 Carbon", tier: "flagship" },
    { model: "gemini-4-neon", displayName: "Gemini 4 Neon", tier: "flagship" },
    { model: "gemini-4-hydrogen", displayName: "Gemini 4 Hydrogen", tier: "fast" },
  ],
} as const;
