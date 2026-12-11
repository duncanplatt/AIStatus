## AI Thought Log

- **2026-11-19** | `src/lib/probe-models.ts` — Added Gemini 4 Neon (`gemini-4-neon`, flagship tier) to the Google probe list, positioned between Argon and Hydrogen to mirror Google's own positioning (Neon sits between Carbon and Hydrogen). Google now has 3 probed models (under the 4-model cap). Carbon PR #8 has not merged, so no entries needed to be dropped.

- **2026-12-11** | `src/lib/probe-models.ts`, `README.md` — Replaced `gpt-6.2-astra` with `gpt-6.3-astra` (display name GPT 6.3 Astra) in the OpenAI probe list and the README providers table. Kept gpt-6.2-sol, gpt-6.1-terra, and gpt-6-luna unchanged. Only two files referenced the old model; no test fixtures or other docs needed updating. Google entries left untouched per instructions (PRs #12/#13 handle Carbon).
