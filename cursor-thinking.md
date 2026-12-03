## AI Thought Log

- **2026-11-19** | `src/lib/probe-models.ts` — Added Gemini 4 Neon (`gemini-4-neon`, flagship tier) to the Google probe list, positioned between Argon and Hydrogen to mirror Google's own positioning (Neon sits between Carbon and Hydrogen). Google now has 3 probed models (under the 4-model cap). Carbon PR #8 has not merged, so no entries needed to be dropped.
- **2026-12-03** | `src/lib/probe-models.ts`, `README.md` — Replaced `gemini-4-argon` with `gemini-4-carbon` (flagship tier). Argon deprecated Dec 1 2026; API calls reroute to Carbon Dec 15. Existing open PRs #8 and #12 cover similar ground but with different scope/body, so created a new focused PR with the exact references requested.
