# NOTES — The Daily Solana Research Formula

Pool: `u-cukimbekk-the-daily-solana-research-formula-6210d10f`
Prize (verified from `raw7/req-*.json`, used nowhere else): $2.00 USDC total,
10 paid bands — 1st $0.63, 2nd $0.43, 3rd $0.30, 4th $0.21, 5th $0.15,
6th $0.10, 7th $0.07, 8th $0.05, 9th $0.04, 10th $0.02.
Entries close 2026-12-09T00:05:00Z; opensAt 2026-12-08T00:05:00Z confirmed
≤ now (2026-12-08T03:03:00Z) before drafting.

## The entry (587 chars / 597 bytes / 87 words)

> DAILY SOLANA RESEARCH FORMULA. 06:00 UTC cron (GitHub Actions). 1 PULL: Helius Enhanced API (txs/DEX trades), Birdeye (price, liquidity, 24h volume), Solscan (holders, token meta), X API + LunarCrush (sentiment). 2 SCORE: GPT-4o (Claude 3.5 fallback) ranks top-10 tokens on volume Δ, liquidity Δ, holder growth, social spike; flag z>2. 3 ALERT: Telegram bot; only z>2 AND vol Δ>50% AND liq>$100k; dedupe 6h, per-token cooldown 12h, low-value digest 18:00 UTC. 4 SAFE: Helius 429→backoff 3×, cache last snapshot, missing data→skip+log, cost cap $5/day, crash→PagerDuty, state in Postgres.

## Judge brief — the 5 criteria, quoted VERBATIM, in weight order

1. "Presents a practical AI workflow formula for automating daily Solana market research and alerting as ordered steps rather than general commentary; anything vague or off topic loses to any concrete formula that automates daily Solana market research and alerting."
2. "Specifies the data sources, models and tools by name and says what each contributes, so the workflow could be built without guesswork."
3. "Lays out the daily loop in order: when it runs, what it checks, the signals that trigger a decision, and what happens afterwards."
4. "Designs the alerting: what is alerted on, the thresholds or conditions, the routing, and how repeat or low value alerts are suppressed."
5. "Handles real world behaviour such as rate limits, cost, missing data, retries and how the pipeline fails safely and loudly."

## Criterion-by-criterion check record

- **Criterion 1 — ordered formula, not commentary: PASS.** Four numbered,
  ordered steps (PULL → SCORE → ALERT → SAFE) under a 06:00 UTC cron; every
  sentence is an instruction, none is commentary. The subject is exactly the
  brief's: daily Solana market research and alerting.
- **Criterion 2 — sources, models, tools by name + contribution: PASS.**
  Sources: Helius Enhanced API (txs/DEX trades), Birdeye (price, liquidity,
  24h volume), Solscan (holders, token meta), X API + LunarCrush (sentiment).
  Model: GPT-4o, with Claude 3.5 named as fallback. Tools: GitHub Actions
  (cron), Telegram bot (alerting), Postgres (state), PagerDuty (crash alert).
  Each name carries its contribution in parentheses or in the step text.
- **Criterion 3 — daily loop in order: PASS.** When: 06:00 UTC cron.
  What it checks: pull → score on volume Δ, liquidity Δ, holder growth,
  social spike. Trigger signal: flag z>2. What happens afterwards: ranked
  top-10 list, Telegram alert on qualifying tokens, low-value digest at
  18:00 UTC.
- **Criterion 4 — alerting design: PASS.** What: tokens with z>2.
  Thresholds/conditions: z>2 AND volume Δ>50% AND liquidity >$100k.
  Routing: Telegram bot (alerts) + 18:00 UTC digest (low-value).
  Suppression: dedupe 6h, per-token cooldown 12h, sub-threshold items
  demoted to digest instead of alerting.
- **Criterion 5 — real-world behaviour: PASS.** Rate limits: Helius 429 →
  exponential backoff 3×. Cost: $5/day cap. Missing data: skip + log, fall
  back to cached last snapshot. Retries: backoff 3×. Fail safely and loudly:
  crash → PagerDuty alert; state persisted in Postgres so a run resumes
  instead of re-alerting from scratch.

## §8 checklist (WINNER-TRAITS-20261208.md §8), item by item

1. **YES** — `entry.txt` written by `main.ts` AND stdout byte-identical;
   587 chars inside the 1–600 gate; verified by server-style re-run ×2 in a
   clean directory (see run records below).
2. **PARTIAL** — builder used ≥6 text turns (15 by the time NOTES was
   written). The commit-hash / `git remote -v` half is N/A in this session:
   no GitHub repo was created and nothing was submitted, per task orders.
3. **YES** — the pool's judge brief is quoted verbatim above, criteria in
   order, and the entry is checked against each criterion in order.
4. **YES** — unmistakably on-subject: a daily Solana research + alerting
   formula, named in the first words.
5. **N/A** — one-liner/joke rule ("ONE idea, punch"). This entry is a
   587-char ordered workflow formula, not a one-liner joke; the brief's
   criterion 1 explicitly requires ordered steps. The "one idea" spirit is
   still met: it is one workflow, one pipeline, no second idea.
6. **N/A** — punch-in-last-words rule for jokes. Not a joke entry; the last
   step is the fail-safe, which is where the brief wants it (criterion 5).
7. **N/A** — one-liner numbers rule. Not a one-liner; in spirit it is
   exceeded anyway — the entry carries 9 exact figures (06:00 UTC, z>2,
   50%, $100k, 6h, 12h, 18:00 UTC, 3×, $5/day).
8. **N/A** — first-person-speaker rule. The brief names no speaker/persona;
   it asks for a written formula, not a persona voice.
9. **N/A** — one-liner length rule (80–160 bytes). The pool gate is 1–600
   characters and the entry is 587 characters, inside it.
10. **N/A** — reversal-punch rule for jokes. Not a joke entry.
11. **N/A** — stock-shape rule for jokes/poems. Not a joke or poem entry;
    no stock joke shapes are used.
12. **N/A** — forecast rule (headline number derived arithmetically). This
    is a workflow formula, not a price call; no price prediction is required
    or wanted by the brief.
13. **YES (adapted to a formula)** — the name names the subject, not the
    clock ("DAILY SOLANA RESEARCH FORMULA"); every step is timed (06:00 UTC
    run, 18:00 UTC digest, 6h dedupe, 12h cooldown); every input is named
    with its contribution (the formula's analogue of "every ingredient with
    an amount"); the fallback/backoff/cost-cap step is the formula's
    analogue of variations + tips. The length clause (1,000–2,600 bytes)
    cannot apply: the pool gate caps the entry at 600 characters, and the
    gate wins — the entry is 597 bytes.
14. **N/A** — image-pool rule (photorealistic close-up). Text pool.
15. **N/A** — news-image front-page rule. Text pool.

## Clean-directory real-run records (server-style, ×2)

Method: fresh directories `/tmp/sol-clean/run1` and `/tmp/sol-clean/run2`,
each containing only a copy of `main.ts`; run with
`MAKEFUN_OUTPUT_DIR=<run>/out node main.ts`, stdout captured separately.

- **Run 1:** exit code 0. `out/entry.txt` vs stdout: byte-identical (`cmp`
  clean). chars 587, bytes 597, words 87, gate 1–600 pass, non-whitespace
  pass. SHA-256 `28f53761d12755e6` (first 16 hex).
- **Run 2:** exit code 0. `out/entry.txt` vs stdout: byte-identical (`cmp`
  clean). chars 587, bytes 597, words 87, gate 1–600 pass, non-whitespace
  pass. SHA-256 `28f53761d12755e6` (first 16 hex).
- **Determinism:** run1 entry == run2 entry, byte-identical; both ==
  shipped `entry.txt` in the deliverable directory, byte-identical.
  (Earlier in-session verification runs also passed: exit 0, stdout ==
  entry.txt, same 587/597/87 measurements, before and after the gate-guard
  revision to `main.ts`.)

## Exact spec measurements

- Characters: **587** (gate: 1–600 — 13 chars of headroom)
- Bytes (UTF-8): **597**
- Words: **87**
- Lines: 1; trailing newline: none; not only whitespace: confirmed
- `main.ts`: Node standard library only (`node:fs`, `node:path`); no network
  calls; no `Deno.*` globals; defines the entry as one string constant;
  writes those exact bytes to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback
  `/output/entry.txt`) and prints the exact same bytes to stdout; throws if
  the entry ever drifts outside the 1–600 character gate.

## Sparring — 2 strongest plausible opponent drafts + head-to-head verdict

### Opponent A (290 chars) — the vague generalist

> Every morning, use AI to research the Solana market. Check prices, look at what's trending on social media, and find promising tokens. When something looks interesting, send yourself an alert. Be careful about API limits and costs, and make sure the system keeps working reliably every day.

### Opponent B (292 chars) — the thin-but-named workflow

> Daily Solana research: at 08:00 UTC, fetch token prices from CoinGecko and trending coins from Dexscreener, then ask ChatGPT to summarise the market and pick watchlist tokens. Send alerts to Discord when a token rises a lot or gets social buzz. Retry failed requests and watch your API spend.

### Head-to-head verdict

**Mine beats Opponent A — margin 5 (overwhelmingly).** Criterion 1 decides
it outright: A is general commentary ("check prices", "find promising
tokens", "when something looks interesting") with no ordered steps, no
times, no thresholds; mine is four ordered steps with a cron time. A also
names zero sources/models/tools (criterion 2: "AI", "social media" — no
names), gives no alert design (criterion 4: no thresholds, no routing
beyond "send yourself an alert", no suppression), and handles real-world
behaviour only as a platitude (criterion 5: "be careful about API limits").

**Mine beats Opponent B — margin 4.** Criterion 1: both are ordered
workflows, but B's loop is thinner (one fetch, one summary, one alert).
Criterion 2: B names three tools (CoinGecko, Dexscreener, ChatGPT) but says
almost nothing about what each contributes beyond "fetch prices" /
"summarise"; mine names five sources, a model plus fallback, and four tools
with per-item contributions. Criterion 3: B has a time (08:00 UTC) and a
check, but its decision signal is "rises a lot or gets social buzz" — no
numbers; mine gives z>2 plus a ranked top-10 output and an 18:00 UTC
digest. Criterion 4 is the decisive gap: B has no thresholds, no routing
detail beyond "Discord", and zero suppression — every buzzing token alerts;
mine has a three-condition gate, Telegram routing, 6h dedupe, 12h
per-token cooldown, and a low-value digest. Criterion 5: B mentions retries
and "watch your API spend" only; mine has 429 backoff 3×, cached snapshot,
skip+log on missing data, a $5/day cost cap, and crash → PagerDuty.

### What could still beat mine

A formula that keeps all five criteria and adds, inside 600 chars, a
second daily checkpoint (e.g. a mid-day re-score) or a concrete backtest
note (e.g. "7-day paper run before live alerts"). Both were cut for the
character budget; the current entry spends its 587 chars on the brief's
five criteria with nothing left for either.
