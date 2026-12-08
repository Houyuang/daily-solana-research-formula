// The Daily Solana Research Formula — make.fun longtail Sweep #7
// Entry: a short written formula for a practical AI workflow automating
// daily Solana market research and alerting, as ordered steps.
// Node standard library only. No network calls. Deterministic output:
// the exact same bytes are written to entry.txt and printed to stdout.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "DAILY SOLANA RESEARCH FORMULA. 06:00 UTC cron (GitHub Actions). 1 PULL: Helius Enhanced API (txs/DEX trades), Birdeye (price, liquidity, 24h volume), Solscan (holders, token meta), X API + LunarCrush (sentiment). 2 SCORE: GPT-4o (Claude 3.5 fallback) ranks top-10 tokens on volume Δ, liquidity Δ, holder growth, social spike; flag z>2. 3 ALERT: Telegram bot; only z>2 AND vol Δ>50% AND liq>$100k; dedupe 6h, per-token cooldown 12h, low-value digest 18:00 UTC. 4 SAFE: Helius 429→backoff 3×, cache last snapshot, missing data→skip+log, cost cap $5/day, crash→PagerDuty, state in Postgres.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Gate guard: the sealed scorer requires 1–600 UTF-8 characters, not only
// whitespace. Fail loudly here rather than shipping an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 600 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} chars is outside the 1-600 gate`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
process.stdout.write(ENTRY);
