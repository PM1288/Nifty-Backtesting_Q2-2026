## 2026-12-10 — NSE session hours for web and iPhone Paper Trading alerts

Use the exchange-session calendar for Paper Trading push, popups, sound and
speech. Limit delivery to fresh events from the current session, cap push
expiry at close, and show a trading-hours message for out-of-session device
tests. The bell retains historical records.

## 2026-10-02 — Production UI cleanup deployed

Branch: `ui/production-copy-cleanup-20261002`, based on `c75b0a7`.
Application release: `6527489`, pushed to master and deployed dashboard-only.
Public asset: `index-CrD9StIe.js`; container healthy, zero restarts.
Scope: UI presentation/copy only; trading calculations and execution rules unchanged.
Report: `docs/uiux/PRODUCTION_UI_CLEANUP_20261002.md`.
Web 291 / API 289 tests pass; builds, typechecks and canonical gate pass.
Public audit: 71 route/views at desktop/mobile; zero page exceptions/overflow,
one main landmark each. Final public accessibility 16, UI copy/error 6, canonical 9 pass.
Additional ledger, paper, Home, refresh and keyboard preservation evidence is in report.
Rollback image: `ui-cleanup-rollback-20261002:n50-dashboard`.
Remaining: archived H30 chart files unavailable, existing lint debt (226 errors/65
warnings), English fallback for revised long translations. No warnings suppressed.
Evidence: `/home/novius2/NIFTY50/evidence/ui-cleanup-20261002/`.
Existing untracked OIIS reports and report generator belong to the user; left intact.

# Agent Handoff — Phase 1 Data Foundation

## 2026-09-25 — Home MWHD alert gates and Motilal delivery diagnosis

- Home MWHD alert eligibility now requires both M−1 and M−2, W0, W−1, D0,
  1H, 15m and 5m comparisons, plus projected full-day volume >1.0× the prior
  20-session daily-volume average. Missing V20 blocks. Intraday 15m volume is
  not an alert criterion.
- Production outbox showed Motilal Oswal candidates with all eight recorded
  price checks passing, but delivery attempts returned HTTP 403. Existing
  events did not store V20, so they cannot prove the new volume gate. Gateway
  authorization remains unresolved; no delivery is claimed.
- Closest live volume evidence at 15:01:53 IST projects V20 at 1.0067× (just
  over threshold), but is not an exact 14:58 observation. Commit `173a609` is
  pushed to master and deployed; dashboard healthy, route verified. API 277/277
  tests, web 283/283, both typechecks/builds and preservation gate passed.
  Host Python unittest was blocked by missing `psycopg`; scheduler-container
  formatter smoke passed. Gateway authorization remains unresolved.
- Evidence: `docs/trading-analytics/HOME_MWHD_5M_WHATSAPP_ALERT_20260925.md`.

## 2026-09-25 — Scalper V2 tentative CE/PE WhatsApp references

- Live Scalper V2 now posts fresh, completed five-minute three-instrument EMA9
  tentative references to an authenticated API; the API validates direction,
  CE/PE identities, volume confirmation, current IST date and event freshness.
- An additive outbox uses a server-derived event key, bounded retry and stale
  suppression. The existing `scalper-entries` scheduler sends through the
  current WhatsApp gateway/token and configured `WA_MYSELF_CHAT_ID` used for
  OIIS. Alert includes setup snapshot time in IST and explicitly says it is not
  an order or executed trade. Replay views do not send.
- No synthetic WhatsApp message was broadcast. API tests validate acceptance,
  deduplication, stale rejection, and direction/volume guards; Python formatter
  fixture verifies snapshot time and non-execution wording. Web tests **283/283**,
  API tests **274/274** (new route **2/2**), both typechecks/builds, Python
  compile, Compose config and canonical gate passed. Production anonymous POST
  is rejected with 401; outbox drain checked clean with zero queued rows. The
  scheduler and dashboard are healthy with zero restarts; WA is enabled, token
  mounted and group matches OIIS. Code `1580791` was merged/pushed to master
  `6af2812`; deployed image hashes and remaining live-delivery caveat are in
  the evidence report. A real end-to-end delivery awaits a genuine fresh setup.
- Evidence: `docs/trading-analytics/SCALPER_V2_TENTATIVE_WHATSAPP_ALERT_20260925.md`.

## 2026-09-23 — Home and Scalper V2 stable hydration repair

- Removed automatic build-version reloads from active workspaces. A new release
  now produces an explicit Apply update notice on every route, so Home and
  Scalper are never replaced underneath the user.
- Home now mounts one stable root/viewport before overview data and reserves the
  final 3Month and Futures preview envelopes while their requests complete.
  Scalper market-context and chart loaders own the same remaining viewport and
  internal scroll contract as the hydrated terminal.
- The authenticated delayed-response regression passed 11/11: Home root stayed
  connected, navigation counts stayed fixed after mount, the 3Month panel was
  exactly 369px before/after hydration, the Scalper canvas did not collapse,
  and both pages had zero runtime errors.
- No data, polling interval, strategy, chart calculation, route, export, alert,
  authentication or order behavior changed. Evidence and rollback:
  `docs/uiux/HOME_SCALPER_STABLE_HYDRATION_20260923.md`.
- Web typecheck, 274/274 tests and production build passed; API typecheck,
  264/264 tests and build passed; canonical repository gate passed. Production
  browser checks passed 11/11 for delayed hydration, 7/7 for explicit app
  update, 11/11 for Home/Screener refresh retention, and a 70.6-second Scalper
  observation retained one document and the same three native chart roots.
- Pushed/merged `master` commit `d4050f7`; deployed dashboard image
  `sha256:a4c2f183fce46d2dc58917e4163fdeb9951b8eccbe592581525a02c10c52ab65`
  is healthy with zero restarts and serves `/n50/assets/index-BL9T2vUl.js`.
  Rollback tag:
  `trading-stack-n50-dashboard:before-stable-hydration-20260923`.

## 2026-09-23 — Scalper V2 index-option expiry rollover data repair

- Confirmed that expiry resolution was correct (`2026-09-29`) and current OI
  evidence was present, while the selected 29 September CE/PE had zero valid
  regular-session price candles. The underlying had 762 retained bars and the
  expiry had 1,523 cumulative OI snapshots at the diagnostic cutoff.
- Root cause: index options subscribed only to expiry rank zero on Tuesday, so
  the 29 September ladder was not warm before the 22 September expiry rolled
  off.
- Collector selection now keeps the current and following listed index-option
  expiry warm, including across month boundaries, without raising SmartAPI's
  fixed 3,000-token ceiling. A rollover regression covers both complete CE/PE
  ladders.
- No historical price/OI was invented. Missing Tuesday history remains an
  honest gap unless the provider returned an exact candle. A bounded 1 request
  per second recovery restored 14,960 provider price/volume bars for 42 exact
  NIFTY 29 September contracts around ATM; it did not write OI. The selected
  23,350 CE/PE now each expose 75 completed five-minute bars in production.
- Authenticated production browser verification showed expiry `2026-09-29`,
  populated NIFTY/CE/PE readouts, no freshness alert and no JavaScript error.
  Screenshot evidence: `/tmp/scalper-v2-expiry-rollover-recovered-20260923.png`
  (operational host artifact, intentionally not committed).
- Evidence and commands:
  `docs/trading-analytics/SCALPER_V2_INDEX_EXPIRY_ROLLOVER_DATA_20260923.md`.
- Production collector is healthy with zero restarts on image
  `sha256:9843dc14fb12e9b65955c8cdaf3bccfca2feb1cbadafa25db8f387acedb9eef7`.
  NIFTY has 162 active 29 September and 162 active 6 October option
  subscriptions inside the unchanged 3,000-token ceiling. Rollback tag:
  `trading-stack-novius2-collector:before-index-expiry-rollover-20260923`.

## 2026-09-20 — Scalper V2 ΔOI panel restored and reordered

- Removed the dedicated bid–ask-spread chart from the Scalper V2 workstation.
- The right strike column now renders, in order: OI, signed ΔOI with
  `PE ΔOI − CE ΔOI`, Strike Structure, and Strike × Time Positioning.
- Preserved the cumulative timestamp charts' X-width alignment with the price
  panes, all missing-value/sign semantics, hover linkage and expanded evidence.
- Web typecheck, 247/247 tests and build passed. Authenticated local browser
  regression passed 46/46. Evidence and rollback guidance:
  `docs/trading-analytics/SCALPER_V2_DELTA_PANEL_ORDER_20260920.md`.
- Release `56ca456` was pushed to remote `master` and deployed by recreating
  only `n50-dashboard`. The container is healthy with zero restarts on image
  `sha256:3fa7002513bcf4adea9eac79144a559694ff16852b5733fa7b8dfd52b1d776aa`;
  routed asset `/n50/assets/index-CeF0EzFt.js`. Authenticated deployed-container
  checks passed 46/46 for Scalper V2 and 11/11 for Home/Screener in-place
  refresh, including forced refresh failures with no DOM remount or page
  navigation. Rollback tag:
  `trading-stack-n50-dashboard:before-scalper-v2-delta-panel-order-20260921`.

## 2026-09-20 — OIIS/OISS consolidated stock-research webhook

- Replaced the three direct Claude/Qwen/DeepSeek research calls and three
  provider-specific WhatsApp messages with one final-only request to
  `http://100.120.233.3:8012/query/final` and one durable WhatsApp brief per new
  `(trade_date, symbol)` evaluation.
- The request fixes `include_chatgpt=false`, Claude consolidation and high
  effort. HTTP 200 plain text is required; JSON/error bodies cannot become
  alerts. The 600-second timeout and single default research attempt follow the
  endpoint's browser-backed/no-idempotency contract. WhatsApp delivery retains
  its independent outbox retries.
- The additive schema admits `CONSOLIDATED`; new evaluations create only that
  row. Historical Claude/Qwen/DeepSeek evidence and 683 delivered/22 dead
  delivery records were preserved without replay. Strategy selection, paper
  trading, orders, OIIS/OISS and collectors were unchanged.
- Focused pytest passed 21/21; Ruff, Python compile, Compose config and canonical
  repository gate passed. A real Tailscale final request returned HTTP 200,
  `text/plain; charset=utf-8` and `Cache-Control: no-store`. Production
  heartbeat is `OK` with `provider_work.CONSOLIDATED=false` when idle, zero new
  sources/evaluations and zero deliveries.
- Pushed master `23570f2`; deployed only `ai-stock-research`, healthy with zero
  restarts on image
  `sha256:324442335f044d33a340d521c89cf36b54c74420162ac2c177ae38cc55d28e15`.
  Rollback tag:
  `trading-stack-ai-stock-research:before-consolidated-webhook-20260920`.
- Evidence:
  `docs/oiis-live/AI_STOCK_RESEARCH_CONSOLIDATED_WEBHOOK_20260920.md`.

## 2026-09-20 — Compact Scalper V2 OI hover repair

- Suppressed only the large floating tooltip cards in the three narrow
  strike-side charts so they no longer cover the plotted OI/structure view.
- Preserved strike/time hover propagation, selected-strike highlighting and
  full tooltips in the expanded Analytics dock.
- Web typecheck, 247/247 tests and production build passed; API typecheck,
  262/262 tests and build passed; the canonical repository gate passed.
  Authenticated production Scalper V2 regression passed 44/44.
- Deployed dashboard image
  `sha256:b232ade2b5a7826fd3361784ccd47ce6e2fb6047e15a7c20f1922140980fb7ac`;
  public asset `/n50/assets/index-BxXB5rMD.js`. Rollback tag:
  `trading-stack-n50-dashboard:before-scalper-v2-compact-oi-hover-20260920`.

## 2026-09-20 — Screener D−1 Close and Scalper V2 volume EMA

- Branch `fix/screener-d1-volume-ema-options-20260920` adds a compact, explicitly
  unscored `D−1 C` context cell to both Home MWHD rank boards. Exact values are
  available in the drawer and CSV; MWHD gates, weights, readiness and ranks do
  not change.
- Scalper V2 now renders native volume for the selected CE and PE as well as the
  existing underlying source. Each pane overlays volume EMA20 on 1m/5m and EMA5
  on 15m/1h, using a complete-SMA seed and preserving missing-volume boundaries.
- No new feed, broker request, strategy calculation or order capability was
  introduced. See
  `docs/trading-analytics/SCREENER_D1_AND_SCALPER_V2_VOLUME_EMA_20260920.md`.
- Web typecheck, 246/246 tests and production build passed; API typecheck,
  262/262 tests and build passed; canonical gate passed. Authenticated
  production browser checks passed 24/24 for the Home board and 44/44 for
  Scalper V2, including exact CE/PE volume plus EMA20 at 5m and EMA5 at 15m.
- Dashboard deployment is healthy with zero restarts on image
  `sha256:b6ad9aa1d2c56a9e10aaab07c82c38a60fc02bfe267e17e6dd71998dedad3eaa`;
  public asset `/n50/assets/index-YfWlvBgq.js`. Rollback tag:
  `trading-stack-n50-dashboard:before-d1-volume-ema-20260920`.

## 2026-09-20 — Home and screener live-refresh repair

- Home and the current-month screener now retain their last successful data
  during a failed background poll instead of replacing the hydrated surface.
- Added visible/accessibility alerts for failed or late refreshes, source
  timestamps, 10-second/60-second cadence disclosure and in-place Retry.
- Progression refresh revalidates on focus/reconnect; strategy formulas,
  ranking, data collection, exports, notifications and order permissions are
  unchanged.
- Added deterministic refresh-health unit coverage and the authenticated,
  failure-injection browser regression
  `tools/playwright/home-screener-live-refresh.mjs`.
- Web typecheck, 240/240 tests and build passed; API typecheck, 262/262 tests
  and build passed; the canonical gate passed. An isolated production-image
  browser run passed 11/11, including real 10-second and 60-second polling,
  retained DOM nodes/rows, visible failure alerts and in-place recovery.
- Merged/pushed master `4ae6be8` and deployed only `n50-dashboard` on image
  `sha256:2b255b6d2f4d4eebb2a1f81c9ea3e1e1d8373689e709d39c9d09fc95a744ddc2`;
  public asset `/n50/assets/index-DZ_39ee6.js`. Public health is ready and the
  authenticated production failure-injection regression passed 11/11.
- Report: `docs/uiux/HOME_SCREENER_LIVE_REFRESH_20260920.md`.

## 2026-09-20 — Scalper V2 parent-header reduction

- Hid the redundant `Trading Analytics · Scalper V2`, `NIFTY strategy`,
  `Health`, `Formula` and `Conditions` items on Scalper V2 only.
- Preserved the remaining compact toolbar controls and every other Trading
  Analytics view.
- Web checks passed (typecheck, 236/236 tests, build); API checks passed
  (typecheck, 261/261 tests, build). Authenticated local browser regression
  passed 39/39.
- Release is pushed and deployed. The dashboard is healthy on image
  `sha256:1e540e0fca96e106020c149e53accb1b1d3f0a369bcfca25bcfffec3bede81b4`;
  asset `/n50/assets/index-BqkN37tE.js`. Authenticated production Playwright
  passed 39/39. Rollback tag:
  `trading-stack-n50-dashboard:before-scalper-v2-parent-header-20260920`.
- Report:
  `docs/trading-analytics/SCALPER_V2_PARENT_HEADER_REDUCTION_20260920.md`.

## 2026-09-20 — Scalper V2 timeframe tabs

- Restored direct `1m`, `5m`, `15m` and `1h` buttons in the Time command group.
  They reuse the existing interval URL/API contract and active-state styling.
- Authenticated local browser validation passed 39/39, including an actual
  5m to 15m to 5m switch. No strategy, order, contract-selection, cursor,
  drawing, measurement or refresh rule changed.
- Web checks passed (typecheck, 236/236 tests, build); API checks passed
  (typecheck, 261/261 tests, build); preservation gate passed. Authenticated
  production Playwright passed 39/39.
- Deployed dashboard is healthy on image
  `sha256:f80d2fef4430a3e3c704d6b59e46c5bc49c14236948d389566f8dffbadbbbe93`;
  asset `/n50/assets/index-De0qqYnF.js`; rollback tag
  `trading-stack-n50-dashboard:before-scalper-v2-timeframe-tabs-20260920`.
- Feature branch `fix/scalper-v2-timeframe-tabs-20260920` and merged `master`
  are pushed. Production deployment completed successfully.
- Report: `docs/trading-analytics/SCALPER_V2_TIMEFRAME_TABS_20260920.md`.

## 2026-09-20 — Scalper V2 option premium and spread repair

- Replaced the permanently unavailable ΔIV strike panel with exact retained
  option premium by strike. Active NIFTY evidence is 0/20 for IV/Greeks but
  20/20 for LTP, bid and ask; no IV is inferred or borrowed.
- Replaced the rejected lower-right volume chart with bid-ask spread by strike
  (`ask - bid`). Both charts retain CE yellow, PE blue, PE-minus-CE comparison,
  NIFTY strike guide and linked strike hover.
- IV, Greeks, volume and depth remain available in the selected-pair evidence
  and exports when supplied. No collector, strategy, order, OI or chart-cursor
  contract changed.
- Report:
  `docs/trading-analytics/SCALPER_V2_PREMIUM_SPREAD_REPAIR_20260920.md`.
- Release `7fc7fa8` is pushed and deployed. The dashboard is healthy on image
  `sha256:307b4d9b2da72e87935598725335106bd3c8acfeb09643c0cb85fd0d0402ee75`;
  asset `/n50/assets/index-C5vtlmWO.js`. Authenticated production Playwright
  passed 35/35. Rollback tag:
  `trading-stack-n50-dashboard:before-scalper-v2-premium-spread-20260920`.

## 2026-09-20 — Morning View latest cash and Outlook colour

- Branch `fix/morning-view-cash-outlook-colors-20260920`; report:
  `docs/trading-analytics/MORNING_VIEW_LATEST_CASH_AND_OUTLOOK_COLOUR_20260920.md`.
- Fixed the exact-date coupling that made Cash unavailable when the latest NSE
  cash report lagged the latest derivatives report. Current retained evidence
  is derivatives 2026-09-18 and cash 2026-09-17.
- Morning View now uses the latest NSE-only cash report on or before the active
  date and discloses both source dates. The top Outlook uses green for bullish,
  red for bearish and amber for neutral/unavailable results.
- The original six-row matrix, raw signs, strategy logic, orders, collectors
  and stored data are unchanged.
- Release `fef0397` is pushed to `master` and deployed. The scoped dashboard
  container is healthy on image
  `sha256:fd4048a59e29bdf61e01107196bdaac5a1563438462fadb9843d3f4b8ff9ef53`;
  entry asset `/n50/assets/index-BpKb3D1W.js`. Rollback image tag:
  `trading-stack-n50-dashboard:before-morning-cash-outlook-20260920`.
- Authenticated live browser evidence passed using
  `tools/playwright/morning-view-latest-cash-outlook.mjs`; screenshot and JSON
  are under `output/playwright/morning-view-latest-cash-outlook/`.

## 2026-09-20 — Scalper V2 shared cursor repair

- Removed self-suppression from the physically active NIFTY/CE/PE chart. Only
  receiver charts updated by `setCrosshairPosition` are feedback-suppressed.
- Added a V2-local direct cursor coordinator so native canvas receivers update
  in the source pointer frame instead of waiting for a whole-page React render.
- Shared canonical time continues through all three native price charts and
  both OI-history charts; own-instrument values, global clear and locked-time
  semantics are preserved.
- Contract and validation details:
  `docs/trading-analytics/SCALPER_V2_SHARED_CURSOR_REPAIR_20260920.md`.

## 2026-09-20 — Scalper V2 OI history source repair

- Confirmed the live option-chain watcher is healthy and stores native OI plus
  provider change OI. The 17–18 September NIFTY gap was caused by calendar rows
  arriving only after those sessions; the collector now preloads future dates.
- Added additive `public.scalper_oi_history` and an idempotent materialiser for
  genuinely missing native sessions. SmartAPI underlying-unit OI is divided by
  exact lot size; derived delta uses each token's last pre-session capture.
- Backfilled 75 complete five-minute points on each of 17 and 18 September for
  the 22 September expiry. Native session data always wins; missing legs remain
  null. The API reads the small indexed table instead of rebuilding raw history
  on each request.
- Exact evidence, commands and source semantics:
  `docs/trading-analytics/SCALPER_V2_OI_HISTORY_SOURCE_REPAIR_20260920.md`.

## 2026-09-20 — Scalper V2 OI history layout repair

- Restored the V2 top workspace to the underlying plus exact selected CE and PE
  only; removed the obsolete strike-chart grid child and its reserved column.
- Removed the PE-minus-CE OI line pane from the underlying native chart, keeping
  source volume and the three automatic reference lines: Today open, Yesterday
  close and Yesterday high.
- Added separate half-width tracked-chain history charts below for `sum(PE OI)
  - sum(CE OI)` and `sum(PE change OI) - sum(CE change OI)`.
- Added optional time-axis pointer coordination to the shared ECharts surface so
  either history chart drives the existing underlying/CE/PE inspector without
  copying a numerical price between instruments.
- Evidence and exact rerun commands are in
  `docs/trading-analytics/SCALPER_V2_OI_HISTORY_LAYOUT_REPAIR_20260920.md`.

## 2026-09-19 — Scalper V2 stable minute refresh

- Release `bc3e42b`; branch `fix/scalper-v2-stable-refresh-20260919` merged and
  pushed to master. Report: `docs/trading-analytics/SCALPER_V2_STABLE_REFRESH_20260919.md`.
- Removed moving response timestamps from live query keys, which previously
  emptied the cache and unmounted charts every context refresh. Selected chart
  and context poll once per minute. Inactive intervals no longer prefetch;
  price-strength history loads only when viewed. Explicit replay stays scoped.
- V2 deployment updates now require the visible Apply update button. No forced
  page reload interrupts the workstation. Exchange-calendar freshness shows
  missing/delayed exact-contract candles and optionally sends browser alerts.
- Required web/API typechecks, builds, 221 web tests, 252 API tests and repository
  gate passed. Live 70-second browser test retained all three native charts,
  produced zero reloads and no repeated candle hydration. One chart request took
  2.518s during the refresh while existing data stayed visible. Synthetic missing
  candles triggered one mocked notification; actual OS delivery needs granted
  browser permission. Pop-out/cursor/volume preservation passed 14/14 checks.
- Evidence: `/home/novius2/NIFTY50/evidence/scalper-refresh-20260919/` and
  `/home/novius2/NIFTY50/evidence/scalper-refresh-preservation-20260919/`.
- Scoped dashboard deploy is healthy; container `a13b6f8342dc...`, image
  `sha256:7ccc697bf967e09de75f9d25b6b8887d6f564f9fc49fc5847f447b0711b30d8b`,
  asset `/n50/assets/index-DAEIAePK.js`. Rollback source tag:
  `before-scalper-v2-stable-refresh-20260919`. No collector/database/order changes.

## 2026-09-19 — Home stock-selection consensus

- Extended the existing collapsed Home Trading list with direction-specific
  agreement across Manual, completed same-session MWD/MWHD, selected same-date
  OIIS and qualified same-session 3Month evidence.
- Maximum-agreement stocks are displayed first; each source remains separately
  inspectable and stale sessions are disclosed/excluded rather than relabelled.
- Strategy calculations, orders, alerts, permissions and APIs are unchanged.
- Web 220 tests, API 252 tests, both builds/typechecks and canonical gate passed.
- Authenticated production browser regression passed 11/11 desktop/mobile checks.
- Release commit `1dda433`; rollback tag
  `before-home-selection-consensus-20260919`; evidence:
  `/home/novius2/NIFTY50/evidence/home-selection-consensus-20260919-production03`.
- Full contract: `docs/uiux/HOME_SELECTION_CONSENSUS_20260919.md`.

## 2026-09-19 — 3Month Strategy

- New additive read-only `/strategy/three-month` screen for current NIFTY 500
  profile members. Exact ten Month/Week/Day/1H/15m bullish gates plus an OR
  across bearish M-1/M-2/M-3; no invented entry, exit, stop, target or size.
- Completed, gap-free 09:15 IST intraday candles are default; forming mode is
  explicit. Missing/skipped values remain distinct. Dense matrix, exact
  arithmetic drawer, Stock 360 links, status/search filters and CSV are live.
- Current source limitation is visible: instrument profiles contain 268/500
  expected constituents (source 2026-08-23). Session 2026-09-18 has 6 completed
  qualifiers; no claim of complete 500-stock coverage.
- API 252 tests/build/typecheck; web 217 tests/build/typecheck; canonical gate;
  authenticated public desktop/mobile browser suite 23/23. Final live read path
  measured 2.38s daily + 1.49s intraday, down from about 24s cold.
- Evidence and reruns: `docs/strategy/THREE_MONTH_STRATEGY_20260919.md` and
  `/home/novius2/NIFTY50/evidence/three-month-strategy-20260919`.
- Release `c05d0ef` pushed to master/feature; rollback tag
  `before-three-month-strategy-20260919`; dashboard container
  `62ff9d61d74c...` healthy, asset `/n50/assets/index-CUjDGsLd.js`. No schema,
  strategy/order, paper, alert, MWHD or OIIS mutation.

## 2026-09-19 — Scalper V2 OI difference/PCR history and volume pane

- Branch `feat/scalper-v2-oi-delta-pcr-volume-20260919`; existing Scalper V2
  extended without strategy, schema, collector, paper/order or notification changes.
- Total OI dock adds timestamp-aligned `PE OI - CE OI`, independently scaled
  `PE reported change in OI - CE reported change in OI`, and OI PCR history.
- Underlying native chart adds a lower histogram sourced from current-month
  FUTIDX for indices or NSE cash volume for stocks, with exact identity/expiry.
- Missing/incomplete inputs stay null. Fifteen-day retained input supports
  indicator warm-up and sparse chain snapshots while display remains one session.
- Web typecheck/build and 215 tests; API typecheck/build and 247 tests pass.
  Isolated authenticated candidate browser validation passes 14/14. The retained
  16 September chain fixture is used because later price sessions have no matching
  chain snapshot and correctly render OI history unavailable.
- Detailed evidence and rerun commands:
  `docs/trading-analytics/SCALPER_V2_OI_TIME_AND_VOLUME_20260919.md`.
- Release commit `3c8ad52` is pushed to the feature branch and `master`; rollback
  tag `before-scalper-v2-oi-time-volume-20260919` is pushed. The scoped dashboard
  deployment recreated only `n50-dashboard`; container `38a1b856d37e...` is
  healthy with entry asset `/n50/assets/index-CDRAOttn.js`. Authenticated public
  Chromium passed all 14 checks and its 1920x1080 capture was inspected.

## 2026-09-19 — Home trading shortlist

- Branch `feat/home-trading-shortlist-20260919`; additive Home sidebar for same-day
  OIIS selections/complete MWHD routes plus personal Long/Short additions.
- Bull/bear ranks and quote dates remain explicit. Personal storage is scoped to
  user/browser, not cross-device. Auto-hide respects editing/keyboard focus.
- Evidence and release status: `docs/uiux/HOME_TRADING_SHORTLIST_20260919.md`.
- Final application `b16cd88` deployed, dashboard healthy. Web 210/API 245 tests,
  typechecks/builds and canonical gate passed; 8 public browser interactions
  passed. Follow-up guards against prior-session MWHD bars in today's envelope.

## 2026-09-19 — Independent QA/UX audit containment

- Input ZIP extracted/checksummed under `/home/novius2/NIFTY50/UX-v2`.
- Named branch `fix/qa-ux-audit-20260919`; no alternate application checkout.
- Futures invalid-data guard, regime session disclosure, dossier evidence gate,
  OIIS mobile/deep-link/state repairs and restored analytical assumptions.
- Application tests and authenticated candidate screenshots recorded in
  `docs/uiux/QA_UX_AUDIT_IMPLEMENTATION_20260919.md`, with all unclosed findings.
- Do not claim the complete audit passed. No database history or trading rules
  changed. Application `d58180f` pushed to master and deployed to dashboard and
  collector; both healthy. API 245 tests, web 208 tests, Go suite, typechecks,
  builds and canonical gate passed. Public authenticated 14 targeted checks
  passed; 321/430 futures rows had invalid percentages quarantined. Full audit
  remains OPEN/PARTIAL. Production screenshots under
  `/home/novius2/NIFTY50/UX-v2/verification-20260919-production01`.

## 2026-09-19 IST — Predictor workstation

- Branch `feat/predictor-workstation-20260919`; additive `/predictor` top-bar and
  mobile route, NIFTY + same-day OIIS/MWD-qualified stocks only.
- Ridge, 25-neighbour regression, no-change benchmark; immutable morning evidence,
  EOD rankings/conditions and separately labelled chronological historical studies.
- New `market_predictor` schema only. No strategy, order, collector or source edits.
- Initial NIFTY 60-session study: neither learned model beats benchmark MAE;
  do not claim predictive edge. Weekend: zero forward forecasts, next session pending.
- Method, exact checks, deployment/rollback and limitations:
  `docs/PREDICTOR_WORKSTATION_20260919.md`.
- Application `6b58bea` pushed/merged/deployed; healthy image `d462e8053cae...`,
  asset `index-Cn1Oz0NV.js`. Web 206/API 242 pass, builds/gate pass. Public
  login/route/API 200, anonymous API 401; production desktop/mobile and notifier
  17/17 pass. Compiled worker heartbeat verified; real Monday capture/EOD pending.
- Paper automatic-refresh also passes: 88 rows, two refreshes, zero mutations.
  Own temporary Vite listener stopped; unrelated services and reports preserved.
- Follow-up release `5da24e2` fixes a measured shared mobile-menu containing-block
  defect with a body portal: 390px sheet top now 466px, not −295px. Final image
  `bc5f2b262bb1...`, asset `index-DGcHPAJ4.js`, healthy. Expanded production link
  activation/geometry, high-legibility/native cursor and notifier 17/17 pass.

## 2026-09-18 — Paper Trade Analyzer

- Branch `feat/paper-trade-analyzer-20260918`; additive Paper Trading Analyzer
  tab reuses canonical ledger/refresh and trade inspector, no new backend writes.
- Histograms/density, entry-parameter scatter/correlations, group comparisons,
  time-split stability, coverage/exclusions and complete analysis exports.
- Realised net, open gross and hypothetical EOD are deliberately separate.
  No after-outcome scores used as entry predictors; no strategy changes.
- Web 203/API 232 tests and builds pass. Authenticated candidate desktop/mobile
  checks pass after accessible-label repair. Full method, rerun and release
  evidence: `docs/PAPER_TRADE_ANALYZER_20260918.md`.
- Released application `9cfec29` (including density precision correction), healthy
  image `3c8d31d07551...`, asset `index-CTkX7zlD.js`. Final web tests 204/204,
  API 232/232. Production Analyzer desktop/mobile interactions pass with zero
  errors/mutations; public login/route/API 200; notifier 17/17 passes.
- Paper automatic-refresh regression also passes: 88 rows, two refreshes,
  audit metadata retained, zero mutations. Temporary Vite server stopped.

## 2026-09-18 — Daily Data Health dashboard

- Feature branch `feat/data-health-dashboard-20260918`; report and rerun:
  `docs/DAILY_DATA_HEALTH_20260918.md`.
- Additive read-only route/API show real download retention versus parsing,
  symbol observations, plan/subscription coverage and broker request health.
- No collector, database data, strategy or order-permission changes.
- Web 195/API 232 tests, typechecks/builds and canonical gate passed; candidate
  authenticated desktop/mobile filtering/refresh/export checks passed.
- Live status is scoped: observed timestamps do not certify complete candles
  or per-field OI freshness. Archived reports are not parsed data.
- Application `932b899` pushed and deployed; healthy dashboard image
  `82a3701ff804...`, asset `index-B9qWPtCS.js`. Production authenticated
  desktop/mobile tests pass with real API; public login/health 200 and anonymous
  health 401. Paper notifier regression 17/17 passes. Release evidence and
  rollback image are recorded in the report above.
- Paper refresh regression also passes: 88 rows survive two refreshes with
  complete audit metadata and no mutations. Own temporary Vite listener stopped.

## 2026-09-18 — V2-only workstation and collection coverage

- Branch `feat/market-coverage-v2-alerts-20260918`; detailed commands, evidence and
  rollback: `docs/MARKET_WORKSTATION_COVERAGE_20260918.md`.
- Explicit user approval retires original Scalper UI; old links redirect V2.
- Calendar expiry caused stale chart-day selection and NSE scheduler failure;
  rolling verified-2026 calendar refresh fills missing dates without rewriting history.
- Current/next futures, ±10 stock-option strikes, capped streaming/REST overflow,
  contextual data-health alerts and 63-report cash/F&O download catalog.
- Raw archives remain distinct from parsed analytics; safe checksum-based staging
  cleanup. No strategy/order changes or bulk database purge.
- Web 195/API 227 tests, builds/typechecks, focused Go, 10 Python tests and canonical
  gate pass. Authenticated chart geometry/navigation and 500-hover smoke pass.
- Production outcome appended to the report after release; no inferred deployment.
- Released dashboard `f18a48d`, collector `b37e160`, NSE ingestor `173be43`;
  health/public authenticated checks pass. Report health includes manual catch-up.
  September 18 inventory 47/63: 14 parsed, 33 raw archived; 16 remain uncaptured.
  Missing September 17–18 intraday chain snapshots cannot be fabricated. Next
  market-session streaming/REST freshness and measured cursor p95 remain pending.
  Final API 229/web 195/all Go/10 Python pass; paper alerts 17/17, paper refresh and
  production DPR1/2 desktop/mobile geometry +500 fixed-context hover checks pass.
  Existing retention removed 99,559 expired rows on restart; no partitions dropped,
  recovery unverified. Full command/image/rollback evidence is in the linked report.

## 2026-09-18 — Additive OIIS verified capital research

- Branch `feat/paper-verified-replay-20260918`; tab `/paper-trading?tab=verified`.
- Report `docs/OIIS_VERIFIED_REPLAY_20260918.md` describes models, limitations,
  exports and rerun/rollback. Existing ledger/strategy/permissions unchanged.
- All/monthly retrospective/stored-before-entry cohorts, both allocations;
  verified session coverage, independent target challengers, friction stresses,
  capital-lock journey and audit workbook/CSV/JSON/Markdown.
- Pre-release checks: 225 API / 195 web tests, both typechecks/builds and gate PASS.
- Critical source limitation: earliest retained minute session 1 September;
  August and incomplete windows remain CENSORED, not invented full outcomes.
- Browser and deployment outcomes appended after execution; no claim of complete
  historical backtest, executable shadow profits or unrelated feature completion.
- Initial release `56d8006` healthy; browser discovered canonical close button
  obscured by shell header. Follow-up branch `fix/paper-replay-browser-20260918`
  raises only Paper overlay layers; no pointer-force workaround hides the defect.
- Authenticated final surface PASS: 88 rows, seven downloads, desktop/mobile,
  canonical drawer close, two explicit research reads, historical cutoff, zero
  paper writes/no mobile page overflow. 21 monthly retrospective matches; zero
  known-before-entry. None has complete verified 5-/30-session coverage.
- Added timely-candidate-ID metadata regression; final API 226 tests PASS,
  unchanged web 195 PASS. Full evidence/limits in the report; outputs ignored.
- Final application `1f3d7bb` pushed/deployed from master; dashboard healthy,
  image `sha256:b721baab05cf…`, asset `/n50/assets/index-DLvrBmQF.js`.
  Post-release full browser rerun PASS: latest research 18,958 ms, 88/21/0 cohort
  counts, all exports/cutoff/mobile/close checks, zero paper writes. Public 200,
  unauthenticated research 401. 48 capital equity identities reconcile.
- Previous image retained as `trading-stack-n50-dashboard:before-verified-replay-20260918`;
  exact scoped rollback and protected rerun commands in the report. No other
  service or database was recreated/migrated. Pre-existing untracked files kept.

## 2026-09-12 — Scalper V2 30-session strike gauge

- Branch `fix/scalper-v2-30d-strike-gauge-20260912` refines the existing
  underlying reference tracker into a read-only horizontal gauge inspired by
  the MIT `SpinexIO/horizontal_gauge` visual hierarchy; no Flutter dependency
  or copied package source was introduced.
- Gauge endpoints are now the exact observed 30-session low/high. Current NIFTY
  is the prominent value/marker, and every available selected-expiry strike
  inside the range receives an exact labelled tick. Dense/narrow scales scroll
  inside the widget rather than hiding ticks or causing page overflow.
- Daily/weekly/monthly/5-session references remain present, and underlying
  chart lines retain the stricter raw-today-high/low eligibility rule. Missing
  30-session coverage leaves the gauge unavailable rather than inventing an
  envelope. Scalper V1, Delta OI, strategy and order behavior are unchanged.
- Focused web tests pass 3/3, API reference tests pass 2/2, and authenticated
  candidate Chromium passes 7/7 at 1920x1080. Full web typecheck, 193/193 tests
  and production build pass; API typecheck, 212/212 tests and build pass; the
  canonical repository gate passes. Candidate evidence is outside Git under
  `/tmp/scalper-v2-30d-strike-gauge-candidate`.
- Commit `13f4ed8` is pushed on both the named feature branch and `master` and
  was deployed through `ROUTE_PATH=/n50/ bash scripts/deploy_n50_dashboard.sh`.
  The scoped container is healthy with image
  `sha256:6502b0c0753a283a64e351c07439488453b79201356ec03fadc466f32273e856`
  and restart count 0; both routed and public pages return HTTP 200.
- Authenticated production Chromium passes the feature contract 7/7 on the
  routed deployment and 7/7 through the public site. The broader workstation
  passes 20/20 and the Delta-OI-only profile passes 9/9. Production evidence is
  under `/tmp/scalper-v2-30d-strike-gauge-production-20260912`,
  `/tmp/scalper-v2-30d-strike-gauge-public-20260912`,
  `/tmp/scalper-v2-single-workstation-production-20260912` and
  `/tmp/scalper-v2-delta-oi-production-20260912`. Nothing outside the dashboard
  service was restarted or deployed.

## 2026-09-12 — Scalper V2 underlying reference tracker

- Branch `fix/scalper-v2-reference-level-gauge-20260912` changes only the
  existing `view=scalper_v2`. It adds canonical current/day/week/month and
  complete 5/30-session reference values, a compact horizontal reference
  tracker, and matching underlying price lines only when the raw reference is
  inside today's observed high/low.
- References do not participate in candlestick autoscale. Close semantic prices
  reuse the existing label merger. Off-session references remain visible in the
  independent tracker and JSON export without shrinking or stretching the
  chart.
- The signed Delta OI-by-strike overlay remains Delta OI only. Its CE-blue and
  PE-yellow key is compact at rest and expands on pointer hover or keyboard
  focus for sign, coverage and max-pain details.
- Focused API 2/2 and web 2/2 reference tests pass. Full web typecheck,
  192/192 tests and production build pass; API typecheck, 212/212 tests and
  build pass; the canonical source gate passes. Candidate Chromium passes 5/5
  at 1920x1080 with evidence outside Git under
  `/tmp/scalper-v2-reference-levels-candidate`. Deployment identity and
  production browser evidence are pending below this entry.
- Full implementation record:
  `docs/trading-analytics/SCALPER_V2_REFERENCE_LEVEL_GAUGE_20260912.md`.
- Commit `dc727201c05d0987d8570cc63d5d7de0839cb914` was pushed to the
  feature branch and canonical `master`, then deployed with the scoped N50
  dashboard script. Container `5bb7b429e459...` is healthy with zero restarts
  on image
  `sha256:510477ad60739feea429328b11d710c2577bbb09d75560de65f96882b048f1e9`;
  entry asset `/n50/assets/index-qjzAd7rD.js`; home and health return HTTP 200.
- Authenticated production Chromium passes 5/5 for the new reference tracker,
  9/9 for the Delta-OI-only profile regression and 20/20 for the broader
  single-workstation regression. The real 2026-09-11 response exposed 14
  reference values; exactly Today Open and Yesterday Open were inside that
  session's raw high/low and plotted. Evidence is outside Git under
  `/tmp/scalper-v2-reference-levels-production-20260912`,
  `/tmp/scalper-v2-delta-oi-only-production-reference-20260912` and
  `/tmp/scalper-v2-single-workstation-reference-production-20260912`.
  The same focused check also passes 5/5 through the public HTTPS gateway;
  evidence is under `/tmp/scalper-v2-reference-levels-public-20260912` and the
  public `/n50/` route returns HTTP 200.

## 2026-09-12 — Home MWHD top-15 dual-rank boards

- Branch `fix/mwhd-top15-dual-tags-20260912` limits each independent
  `MWHD-BULL RANK` / `MWHD-BEAR RANK` board to 15 visible body rows, with the
  remaining stocks retained in rank order inside that board's scroll area.
- Every stock identity shows separate green `BULL #n` and red `BEAR #n` tags.
  Each board's primary rank column remains its own independently sorted rank;
  no Bull rank is reused as the Bear board rank.
- Visible condition columns are ordered `M−2`, `M−1`, `W0`, `W−1`, `D0`,
  `1H`, `15m`, `5m`. This is presentation-only: M−2 still requires M−1
  sufficiency, and calculations, operands, weights and missing-value behavior
  are unchanged.
- Focused fixtures pass 9/9; web typecheck, 190/190 tests and build pass; API
  typecheck, 210/210 tests and build pass; canonical repository gate passes.
  Authenticated candidate Chromium passes 19/19 at desktop/mobile, with
  evidence under `/tmp/mwhd-top15-tags-candidate/` (not committed).
- Pushed feature/master commit `9bc4425d97ea02d947fac2fc333a48dfe8f6c332`
  and deployed only the N50 dashboard. Container
  `trading-stack-novius2-n50-dashboard-1` is healthy on image
  `sha256:91a0d080d9680d5614bf129957a558b5326fd2770919992aff682ce447fe9dca`,
  started `2026-09-12T08:38:41.30275258Z`, with zero restarts. Routed page and
  API health return HTTP 200; entry asset is `index-DZkFgNFa.js`.
  Authenticated deployed Chromium passes 19/19 with screenshot/results under
  `/tmp/mwhd-top15-tags-production/` (not committed).

## 2026-09-11 — Evening release consolidation and vertical Home progression

- Consolidated the four post-release feature branches that were tested but not
  present together on canonical master: Home intraday progression gates,
  Scalper V2 CE/PE Delta-OI colours, Stock 360 MWD EMA Value, and the FOVOLT
  screener/backfill/historical evaluation.
- Replaced the Home progression branch's 1,120px-wide horizontal condition
  grid with a width-contained vertical table. Each stock retains two monthly
  strategy rows; all seven conditions are stacked with exact actual/reference
  operands and pass/fail/missing state. The widget scrolls vertically only and
  remains above Risk & Anomaly.
- No strategy arithmetic, source values, order permissions, Scalper V1, Trade
  Log, SHAP, monthly history or report evidence was removed by consolidation.
- Final build, deployment and production-browser evidence are recorded after
  the release checks below are completed.

## 2026-09-11 — Home scalper progression adds 1H, 15m and 5m gates

- Branch `feat/home-scalper-intraday-progression` extends the existing Home
  progression table with three additive comparisons: current clock-hour open
  greater than previous clock-hour open, and equivalent 15-minute and 5-minute
  comparisons. The two alternative monthly routes and their strategy formulas
  are unchanged.
- The widget is now a compact two-row-per-stock table above Risk & Anomaly.
  Every gate shows both operands and an explicit pass/fail/missing state. Any
  all-seven-green route sorts first and is highlighted green; failing cells are
  red. Mobile overflow is contained by the widget's horizontal scroller.
- Intraday anchors are derived read-only from canonical NSE `bars_1m` with IST
  clock buckets. Only exactly adjacent bucket starts compare; missing gaps stay
  unavailable. A real database run returned 210 rows and 210/210 comparable
  pairs for each cadence in about 2.9 seconds on this machine.
- API and web typechecks/tests/builds pass (API 200/200; web 162/162).
  Authenticated isolated Chromium passes 12/12 at desktop/mobile sizes;
  evidence is `/tmp/today-scalper-intraday-progression/` and is not committed.
- This branch was validated in an isolated candidate container only. Production
  was not changed by this work; deployment requires a separate authorised
  release action. Full report:
  `docs/uiux/HOME_SCALPER_PROGRESSION_20260911.md`.
## 2026-09-11 — Scalper V2 Delta OI uses CE blue and PE yellow fills

- Branch `fix/scalper-v2-delta-oi-colors` changes both V2 Delta OI renderers:
  the underlying strike-aligned native profile and the separate horizontal
  Change-in-OI chart now use blue-filled CE bars and yellow-filled PE bars.
- Sign remains truthful through the shared zero axis: negative values extend
  left, positive values extend right, and exact values retain `+`/`−`. True
  zero and missing remain neutral. Calculations, baselines and bar geometry did
  not change.
- Focused tests pass 7/7; web typecheck, full 162/162 tests and production build
  pass. Authenticated isolated Chromium passes 21/21, with visual evidence in
  `/tmp/scalper-v2-delta-oi-colours/`.
- Candidate-tested only. Production was not changed; deployment remains a
  separate authorised release action. Full report:
  `docs/trading-analytics/SCALPER_V2_SIGNED_OI_AND_CLEAR_DRAWINGS_20260911.md`.

## 2026-09-11 — Stock 360 MWD EMA Value core drill-down

- The shared `/analytics/stock/:symbol` route now uses the user-supplied MWD
  EMA Value methodology as its only technical chart: current session-aligned
  15m/1H opens, D/W/M/3M/Y opens, PDC, EMA 9/21/50/200 and VWAP-based traded
  value. The previous Bollinger/pivot/RSI technical chart has been removed.
- Eleven exact level rows expose current levels plus previous D/W/M opens with
  Up/Down/Missing state. Selecting a row highlights its line without changing
  calculations. Home progression, Strategy Scalper Dashboard and monthly
  evidence already use this same Stock 360 destination.
- `GET /v1/stocks/:symbol?range=1D` additively returns up to 400 preceding
  canonical one-minute bars as `indicatorWarmup`; those bars seed EMAs and are
  never added to the visible chart session.
- Web checks pass (166/166 plus typecheck/build); API checks pass (201/201 plus
  typecheck/build); authenticated live-backed candidate Chromium passes 17/17
  at desktop/mobile. Evidence is under `/tmp/stock-mwd-ema-value/` and is not
  committed. Full report:
  `docs/analytics/STOCK_360_MWD_EMA_VALUE_20260911.md`.
- This branch is tested but not deployed. All other Stock 360 evidence,
  Scalper V1/V2, monthly strategies, Trade Log, SHAP, Paper Trading,
  authentication, collectors and read-only permissions remain unchanged.

## 2026-09-11 — Last-24-hour N50 feature release deployed and audited

- Production release source: pushed `master` commit
  `4ef2f7ff1735f56acca62acca913c107c7177b65`. This fast-forward includes the
  Scalper V1/V2 independent CE/PE selectors; Scalper V2 geometry, signed
  strike-aligned Delta OI, clear drawings, NIFTY guides, max-pain line,
  cumulative-OI and normalized-option charts; Home progression; Monthly Open
  v3 and Close/Open comparison; Strategy Scalper Dashboard; Morning participant
  heatmap/history; and NSE report health.
- Deployed dashboard container
  `trading-stack-novius2-n50-dashboard-1` uses image
  `sha256:d8c0f0b5f153b569df2c742621910f99f002e905ee21bf2698377278fb9109db`,
  started `2026-09-11T07:43:15.486943175Z`, serves
  `index-DoQWfnmD.js`, is healthy and has zero restarts. Public `/n50/` and
  `/n50/api/health` both returned HTTP 200 after release.
- Deployed rolling-monthly container
  `trading-stack-novius2-rolling-monthly-1` uses image
  `sha256:d5a33edd128f75fed07be144f6405cddaf66e4a638036e7fa63b7627691ac300`,
  started `2026-09-11T07:43:42.835288843Z`, is healthy with zero restarts, and
  reports `absolute_monthly_open_bullish_long_v3` as current.
- Pre-release checks passed: API typecheck/tests/build (`200/200`), web
  typecheck/tests/build (`162/162`), and
  `scripts/verify/canonical-repository-gate.sh`.
- Post-release authenticated production browser evidence:
  - Scalper V2 repair `58 PASS / 0 FAIL / 1 BLOCKED`; only the headed-DPR2
    sharpness check is blocked by the headless runner. Native/host widths
    reconcile, underlying plot body is `601.219px`, CE/PE bodies are
    `267.219px`, 500-move pointer p95 is `17.1ms`, and cached timeframe switch
    is `176ms`. Evidence: `/tmp/last24h-deployed-scalper-v2/`.
  - Signed OI/drawings/max-pain/NIFTY guides/cumulative OI/normalized price
    `20/20`; independent CE/PE V1/V2 `11/11`; Scalper Dashboard `16/16`; Home
    progression `11/11`; Morning participant comparison/history `115/115`.
    Evidence is under `/tmp/last24h-deployed-*` with the corresponding name.
  - SHAP Research `114/114`; Monthly Close/Open comparison `40/40`, including
    v3 identity at desktop/mobile; Trade Log deployment check confirms the
    default `All columns + P&L` preset, 38 headers, all six CE/PE horizon P&L
    columns and its SHAP link. NSE report health returned 17/17 UI/API rows and
    exposes CSV/JSON evidence exports.
- The standard NSE browser harness's `console clean` assertion remains BLOCKED
  by an external resource `ERR_ADDRESS_UNREACHABLE`; its functional assertions
  reached the page successfully, and the application-only rerun passed after
  external analytics resources were isolated. Public DNS also returned one
  transient `EAI_AGAIN` during a redundant test, while direct public root and
  health requests subsequently returned 200.
- Rollback: the prior rolling-monthly image is retained as
  `trading-stack-rolling-monthly:pre-monthly-open-v3-4ef2f7f`. Docker had
  already garbage-collected the exact prior dashboard image content, so the
  nearest known dashboard fallback is retained as
  `trading-stack-n50-dashboard:rollback-pre-last24h-fallback-4ef2f7f`; exact
  one-image dashboard rollback is therefore unavailable and must not be
  claimed. No unrelated service was intentionally recreated.

## 2026-09-11 — Strategy Scalper Dashboard current-month screener

- Added `/strategy/scalper-dashboard` as a separate Strategy destination for
  all 210 currently resolved NSE stock F&O underlyings in the live-backed
  isolated acceptance run.
- The horizontally scrollable ledger includes current price and both open and
  close/as-of values for D0, D-1, W0, W-1, W-2, M0, M-1 and M-2. It supports
  stock/company/sector, score and five per-condition filters plus full Excel
  SpreadsheetML export with raw values, condition states, timestamps and scope.
- Exact indexed symbol joins reduced the real endpoint from 17-30 seconds to
  150-705 ms in the same candidate environment. API/web suites and builds,
  authenticated desktop/mobile browser checks, navigation and repository gates
  pass. Production was not changed. Full report:
  `docs/strategy/SCALPER_DASHBOARD_CURRENT_MONTH_20260911.md`.

## 2026-09-11 — Monthly Open v3 removes the prior-month-open crossover

- Removed only `Previous-month open > two-month open` from Monthly Open.
  Retained and explicitly labelled `Previous-month close > previous-month open
  (green candle)`; Monthly Close and other strategies are unchanged.
- Added version `absolute_monthly_open_bullish_long_v3` and reran 36 months
  additively. v3 produced 2,026 candidates (1,016 positive / 1,010 negative),
  while all 36 v2 runs and 98 v2 candidates remain intact.
- Calculation 28/28, API 198/198, web 153/153, both typechecks and builds pass.
  Authenticated isolated Chromium passes 38/38 for Monthly Open and 40/40 for
  Close/Open comparison at desktop/mobile sizes. Production was not changed.
  Full report:
  `docs/rolling-monthly/MONTHLY_OPEN_V3_GREEN_PREVIOUS_MONTH_20260911.md`.

## 2026-09-11 — Home scalper progression to Monthly Open

- Added a fixed-height, horizontally scrollable progression row below the
  Today page Risk & Anomaly section for all current NSE stock F&O names.
- Each card shows two alternative monthly routes (`month open > previous-month
  close` and `month open > two-months-ago close`) followed by additive latest
  value gates against current-week open, previous-week open and today's open.
  Depth is the deepest contiguous AND stage; missing remains distinct from zero.
- Added an additive read-only reference endpoint using retained daily sources
  and today's instrument state. No strategy, collector, order or database schema
  changed. Desktop/mobile authenticated browser checks pass; production was not
  changed. Full report:
  `docs/uiux/HOME_SCALPER_PROGRESSION_20260911.md`.

## 2026-09-11 — Scalper V2 max-pain line on underlying chart

- The existing V2 underlying candlestick now draws latest retained-snapshot
  max-pain candidate(s) as purple dotted price lines with right-axis labels.
- Session Y stays strict: an outside-session candidate is disclosed without
  stretching the normal price scale. The existing All strikes Y control plots
  it against the retained strike cohort. Tied minima are preserved.
- Web typecheck, 151/151 tests, production build and focused authenticated
  Chromium 5/5 pass. Live-backed evidence plotted max pain 23,500; production
  was not changed. Full report:
  `docs/trading-analytics/SCALPER_V2_MAX_PAIN_PRICE_LINE_20260911.md`.

## 2026-09-11 — Scalper V2 normalised CE/PE price action

- Added a sixth full-width chart to existing `view=scalper_v2`: timestamp in
  IST on X and contract-local normalised price from -100 to +100 on Y.
- Every retained CE/PE strike is plotted. First retained session price is 0,
  observed high +100 and observed low -100. Independently selected CE and PE
  strikes are fully opaque; farther strikes progressively fade.
- Added a read-only exact option-price-history endpoint and included its raw
  scope/evidence in V2 JSON export. Missing timestamps remain gaps; no opening
  price or complete-exchange-chain coverage is fabricated.
- Web 150/150, API 197/197, focused normalisation 2/2 and authenticated
  Chromium 18/18 pass; both production builds pass. Live-backed evidence
  rendered 30 CE/PE strike lines across 192 timestamps. Production was not
  changed. Full report:
  `docs/trading-analytics/SCALPER_V2_NORMALIZED_OPTION_PRICE_20260911.md`.

## 2026-09-11 — Scalper V2 cumulative OI versus timestamp

- Added a full-width fifth analytics chart to existing `view=scalper_v2`:
  timestamp in IST on X, summed provider-native OI on Y, cumulative CE OI in
  blue and cumulative PE OI in yellow.
- The read-only charts API now supplies per-snapshot sums across every captured
  strike with contract/observation counts, source, scope and missingness. This
  is explicitly a cross-strike sum per timestamp, not a temporal running total
  or complete-exchange-chain claim.
- Web 148/148 and API 196/196 tests, both typechecks/builds, authenticated
  Chromium 15/15 and visual inspection pass. Verified retained data contained
  192 complete timestamps and 13 strikes per snapshot for the selected session.
  Production was not changed. Full report:
  `docs/trading-analytics/SCALPER_V2_CUMULATIVE_OI_TIME_20260911.md`.

## 2026-09-11 — Scalper V2 bottom-chart NIFTY current guides

- OI by strike and max-pain payout now render a dotted vertical line at the
  nearest listed strike, with the exact current NIFTY value and nearest strike
  in the label.
- The horizontal Change in OI chart renders a dotted horizontal line at that
  strike because its right Y axis is strike and its X axis is signed Delta OI.
- Root cause of the previously missing line: numeric strikes were supplied to
  categorical ECharts axes and interpreted as category indexes. The repair uses
  resolved indexes without changing financial data or calculations.
- Web typecheck, 148/148 tests and production build pass. Authenticated isolated
  Chromium passes 12/12; visual evidence is under
  `/tmp/scalper-v2-nifty-guide`. Production was not changed. Full report:
  `docs/trading-analytics/SCALPER_V2_SIGNED_OI_AND_CLEAR_DRAWINGS_20260911.md`.

## 2026-09-11 — Scalper V2 signed OI profile and clear drawings

- Fixed the native Delta OI overlay defect that painted both signs on the same
  side. It now has a true centre zero, positive-right/negative-left geometry and
  one maximum-absolute denominator across the complete declared cohort.
- CE bars are blue and PE bars yellow in both the underlying-attached profile
  and the separate Change in OI chart. Signed right-axis values preserve the
  increase/decrease meaning, and the top caption exposes the symmetric scale.
- Added `Clear all drawings` to the Objects sidebar. It clears the full
  symbol-scoped set and is recoverable as one Undo operation.
- Web typecheck, 147/147 tests and production build pass. Authenticated isolated
  Chromium passes 9/9 targeted checks; screenshot and JSON evidence are under
  `/tmp/scalper-v2-signed-oi-drawings`. Production was not changed. Full report:
  `docs/trading-analytics/SCALPER_V2_SIGNED_OI_AND_CLEAR_DRAWINGS_20260911.md`.

## 2026-09-10 — Independent CE and PE selection in both Scalpers

- Existing `view=scalper` and `view=scalper_v2` now expose separate exact CE and
  PE strike selectors under one selected expiry. Legacy `strike=` URLs still
  initialize a same-strike pair; mixed contracts persist as `ceStrike=` and
  `peStrike=`.
- API lookup, cache keys, headers, inspector, ladder, selected-strike guides,
  measurement locks and exports preserve both exact identities. V7 and the
  canonical A-open/B-close calculation were not changed.
- Browser testing also found and fixed a fast-selection overwrite race and a V2
  empty-contract crash. A selected contract with no retained candles now stays
  selected and shows unavailable instead of borrowing another contract.
- Follow-up: the V2 horizontal Change in OI chart right Y-axis now prints every
  retained strike together with its signed CE and PE ΔOI values. Category-label
  auto-skipping is disabled; missing remains `—` and observed zero remains `0`.
- Verification: web 147/147 and API 196/196 tests, both typechecks/builds,
  focused helper/API tests, candidate image build, and authenticated isolated
  Chromium 11/11 PASS. Production was not changed. Full report:
  `docs/trading-analytics/SCALPER_INDEPENDENT_CE_PE_20260910.md`.

## 2026-09-10 — Monthly Open v2 removes the previous-close gate

- User-authorised rule revision: Monthly Open now has six eligibility gates;
  only `Signal open > previous-day close` was removed. Monthly Close and every
  other strategy remain unchanged.
- New additive version `absolute_monthly_open_bullish_long_v2` preserves v1
  rows. The 36-month canonical-data replay produced 98 candidates versus 92 in
  v1, with 60 positive / 38 negative and +3.3706% average end return. September
  is developing.
- Calculation commit `a6cb683` and final inspector correction `612d8d2` are on
  `master` and
  `feat/monthly-open-remove-previous-close`. Dashboard and rolling worker are
  deployed and healthy. The inspector displays exactly six eligibility checks
  and keeps EMA9 in a separate informational section. Authenticated browser
  checks pass 34/34 and 40/40 at desktop/mobile sizes. Full evidence and
  rollback instructions:
  `docs/rolling-monthly/MONTHLY_OPEN_STRATEGY_2026-09-10.md`.

## 2026-09-10 — Scalper V2 charting-upgrade v2 trendline lifecycle

- Read all three `/home/novius2/NIFTY50/Charting-upgrade` Markdown contracts and
  applied their immediate Stage 2 gate to the existing `view=scalper_v2`.
- Trendlines now have click-by-click native preview/commit, Escape/right-click/
  blur cancellation, endpoint and whole-object drag, CSS-pixel body hit testing,
  exact UTC/price editing and one-command undo. No third terminal was created.
- Pre-release: web 140/140 and API 193/193 tests, both typechecks/builds and the
  canonical gate PASS. Authenticated Chromium passes 51/51 executable checks;
  headed DPR2 remains BLOCKED in the headless environment. Evidence and honest
  remaining-stage inventory:
  `docs/trading-analytics/SCALPER_V2_CHARTING_UPGRADE_V2_20260910.md`.

## 2026-09-10 — Scalper V2 workstation drawings from `new-lib`

- Read both `/home/novius2/NIFTY50/new-lib` specifications completely and
  upgraded the existing `view=scalper_v2`; no third terminal or strategy/order
  change was introduced.
- Added native Lightweight Charts drawing primitives for all specified tools,
  time/price anchors, drag editing, locking/hiding/duplication/deletion,
  styling, object tree, undo/redo, local recovery and JSON export.
- Expanded current-OI leaders to CE1-3/PE1-3 and added incremental
  append/revised-last series updates. V1, V7, exact contracts,
  A-open/B-close, OI/delta-OI axes, Trade Log and SHAP remain unchanged.
- Pre-release verification: web 137/137 and API 193/193 tests, both typechecks
  and builds PASS. Authenticated local Chromium passes 44/44 executable checks
  including drawing create/drag/duplicate/undo/reload persistence, geometry,
  cursor, performance and 20 V1/V2 lifecycle cycles. Headed DPR2 crispness
  remains BLOCKED in the headless environment. Evidence and source limits:
  `docs/trading-analytics/SCALPER_V2_WORKSTATION_DRAWINGS_20260910.md`.

## 2026-09-10 Monthly Open strategy

The canonical Monthly Strategy now distinguishes the unchanged **Monthly
Close** model from additive **Monthly Open** model
`absolute_monthly_open_bullish_long_v1`. Monthly Open retains explicit
red/green candle context, evaluates all cross-period decision gates from known
opens, enters at the signal-session open, and includes same-session post-open
high/low in its research path. It is not the existing gap-aware First Session
variant and is not connected to execution or Paper Trading.

The one-off 36-month canonical-data replay through 10 September 2026 produced
92 candidates across 268 current F&O symbols: 61 positive, 31 negative,
average end return +4.0029%, average maximum profit +9.8919%, worst observed
drawdown -30.7793%, and equal-₹100,000 gross sum +₹368,268.02. September is
developing. Current-universe survivorship bias and gross-before-costs limits
remain explicit. API uses `basis=open`; CLI uses `backfill-absolute-open` and
`export-absolute-open`. Full contract and reruns:
`docs/rolling-monthly/MONTHLY_OPEN_STRATEGY_2026-09-10.md`.

## 2026-09-09 observation option P&L and exact Scalper link

Click stock name / Inspect Overview: underlying/CE/PE entry-high-low-latest,
15m/30m/EOD selector, editable lots, exact NFO master lot quantity, independent
long CE and PE gross/charges/net what-if scenarios. Current Zerodha NSE option
calculator rates; not realised P&L or historical tax/lot reconstruction. Exact
Scalper links carry both symbols/tokens and disable automatic expiry/ATM fallback.
Missing contracts or quantities remain unavailable. No orders or notifications.
See `docs/trading-analytics/OPTION_PNL_20260909.md`.

## 2026-09-09 MANEESH Trade Log readability (deployed)

Feature branch `feat/maneesh-trade-log-readability`. Implements the supplied
`NIFTY50/Dashboards` handover as a read-only observation ledger, NOT paper-order
activation. Monitor, Outcomes, Entries & rules, Indicators and Full evidence;
numeric inspector with conditions, indicators, three horizons, delivery and raw
record; lossless loaded-filtered JSON/flattened CSV plus unchanged Legacy CSV.
Route unchanged, URL scoped `log*` state. `logLayout=legacy` restores old view
without mounting two pollers. Market-context controls remain available explicitly.

Authenticated live read testing found 55 V7 observations; count is not hardcoded.
`entry_end` is next-candle end, not actual fill time. Delivery includes
SUPPRESSED_STALE; outcome MATURE is elapsed time, not complete-source coverage.
Existing signals, collection, notification dispatch, APIs and DB are unchanged.
User subsequently requested the visible UI update; release `a9d4372` was merged
and pushed to master and deployed to the existing n50-dashboard container only.
Public entry asset: `index-CHvGx1Hh.js`; container healthy. Live authenticated
Trade Log acceptance passed 34/34, canonical shell 8/8 and MANEESH-route paper
notifier 17/17. Rollback image is retained as
`trading-stack-n50-dashboard:pre-trade-log-20260909`.
Reruns, evidence and limitations: `docs/trading-analytics/TRADE_LOG_READABILITY_20260909.md`.


## 2026-09-09 NIFTY explainable research dashboards

Additive `/strategy/nifty-context`, four independent URL lenses (direction,
range, validation, audit), training/test evidence export, CPU Python models and
SHAP worker. Existing MANEESH and trading/WhatsApp behaviour unchanged.
Initial real experiment: 13,737 minutes / 28 sessions, 65 eligible occasions,
59 mature occasions, only 16 eligible distinct sessions. Minimum remains 20;
real predictions are withheld as DATA_INSUFFICIENT, not replaced with mocks.
Synthetic test-only model/SHAP tests pass. Do not imply live forecast acceptance.
Detailed commands, data contracts, provenance limitations and further research
gates: `docs/trading-analytics/NIFTY_EXPLAINABLE_CONTEXT.md`.

Acceptance: public browser 78/78 at 1920, 1440, 390; axe zero on real and
test-only populated waterfall views. Web 99/99, API 190/190, Python 7/7;
typechecks/builds and canonical gate passed. Evidence is under
`output/playwright/nifty-context-final/`, including full export reconciliation.
Dashboard application `c59c7e6`; worker has subsequent non-backdating/empty-source
hardening. Forecasting, OI/IV ablations and longer forward validation remain
gated; do not describe this as a validated live prediction system. No alerts,
orders or old market records were modified.

## 2026-09-09 MANEESH IST chart axes

The original aligned Scalper still used Lightweight Charts' UTC default even
though the newer 3×3 matrix had explicit IST labels. Both now share
`tradingAnalyticsTime.ts`, which formats financial-chart ticks and crosshair
labels in `Asia/Kolkata`. A boundary test proves `04:00 UTC` displays as NSE
open `09:30`; source timestamps and candle values are not mutated.

## 2026-09-08 MANEESH multi-timeframe matrix

Trading Analytics has a separate `/strategy/trading-analytics?view=matrix`
workspace showing
NIFTY/selected underlying, exact CE and exact PE in columns and fixed 1m, 5m and
15m rows. It has no interval selector. One hover timestamp drives all nine
crosshairs; 5m/15m panes use the completed candle containing that wall-clock
instant. The production view fits 1920×1080 and 1440×900 without browser scroll.

This release is read-only and preserves the existing Scalper, OIIS/OISS, paper
and broker gates.
Authenticated public acceptance passed 34/34. Evidence and rerun commands:
`docs/trading-analytics/MULTI_TIMEFRAME_MATRIX_20260908.md`. Screenshots/raw
checks: `/home/novius2/NIFTY50/UI/MANEESH_MULTI_TIMEFRAME_MATRIX_ACCEPTANCE_20260908`.

## 2026-09-08 MANEESH chart evidence completion

The Trading Analytics Scalper/Structure/OI/Morning read models now provide
calendar-qualified 1/5/15/60 minute candle/OI coverage, explicit expected
session buckets, independent MR/MS/WR/WS/DR/DS lifecycle evidence,
previous-session/first-session OI baselines, composite fixed-cohort CE/PE OI,
interval/cumulative/current OI paths, a numeric strike price-aligned OI profile,
and prior participant-report deltas. Scalper also has independent manual price
axis lock/reset controls; auto scale remains native and `Fit levels` is
explicit. The browser-only A/B measurement, exact contract identity, 5-minute
and one-day defaults, CSV/JSON evidence, source missingness and all execution
gates remain unchanged.

This is a read-only, policy-incomplete upgrade. It does not create a broker
session, place paper/live orders, change OIIS/OISS calculations, or convert a
missing baseline/source into zero. Known remaining data limits are
per-security/segment calendar-phase provenance, certified OI-unit normalization,
original upstream publication revisions, and a stock delivery provider.
Implementation and validation detail:
`docs/trading-analytics/UI_CHART_UPGRADE_20260908.md`.

Production evidence after deployment: authenticated Scalper regression passed
30/30 at 1440×900 and 390×900 (5m default, 1m request, session coverage, OI
profile, levels, no overflow, browser errors or axe violations). The healthy
deployment returned 12 calendar sessions and 879 retained buckets for the
current NIFTY/CE/PE selection. Runtime evidence is ignored under
`output/playwright/scalper-evidence-20260908-retest/`.

## 2026-09-07 scalper visual measurement

Browser-only fixed-pair A/B rectangles and synchronous price deltas/long-pair
hypothetical P&L, editable 65-unit default. Underlying RSI/MACD display mirrors
existing indicator conventions, no signal/order/database changes. See
`docs/trading-analytics/SCALPER_MEASUREMENT_20260907.md` and browser harness.

## 2026-09-07 temporary MANEESH header shortcut

Direct shortcut to `/strategy/trading-analytics?view=scalper`, solid accessible
pink/white with no gradient/animation, including mobile status-row access.
Canonical Trading Analytics menu/route and all execution/data gates retained.
See `docs/trading-analytics/MANEESH_HEADER_20260907.md` for release evidence.

## 2026-09-07 SmartAPI today/OI correction

See `docs/trading-analytics/SMARTAPI_TODAY_DIAGNOSTIC_20260907.md`.
Today's FII report manually pulled/loaded without truncation (16 activity,
5 participant OI, 5 volume). Additive SmartAPI OI lens reads the existing
collector's FULL quotes because the SmartAPI chain archive covers OPTSTK only.
Collection time and exchange-close timestamps remain separate; no second login,
no source blending, no paper/live orders. Calendar-completed daily candle included.

## 2026-09-07 Trading Analytics read-only vertical slice

New independent `/strategy/trading-analytics` journey and NIFTY option/scalper
lenses; no OIIS/OISS rule changes or order submission. See
`docs/trading-analytics/IMPLEMENTATION_REPORT.md` and release validation for exact
coverage, commands and unfinished stages. Additive source provenance migration
057; verified source importer preserves all original counts and conflicts.
Existing Python FII parser corrected for first-row loss and missing products.
No new SmartAPI session owner. Production release must use pushed master only.
Deployed application commit `f65d37d`: API 157/157, web 69/69, Python 5/5;
local and public authenticated Playwright each 108/108 assertions. All eight
lenses captured at four viewports. Exact-contract history loading remains
approximately eight seconds; scheduled immutable morning bundles, full historical
replay and execution policies remain unfinished. See
`docs/trading-analytics/RELEASE_VALIDATION.md` for image digest and evidence paths.

## 2026-08-11 six-workspace UI and ui-2 integration

The deployed dashboard and versioned source now use six visible workspaces:
Today, Markets, Stocks, Strategy Lab, Trading, and Data & Operations. Legacy
routes remain deep-linkable. The ticker is limited to market-relevant
workspaces, administration has a separate shell, and misleading global
freshness/winner/date/heatmap states were corrected.

`ui-2` was integrated into OIIS as separate Opportunity Leaderboard, Execution
Queue, Diagnostics, and All F&O Evidence views. The production universe remains
all active F&O per the latest operational requirement; NIFTY 50 membership and
the intersection count remain visible. No symbol-specific override was added.

Deployment used the verified project name:

```bash
cd /home/novius2/trading-stack
docker compose -p trading-stack-novius2 build n50-dashboard
docker compose -p trading-stack-novius2 up -d --no-deps n50-dashboard
```

Verification: production API/web build passed; stable six-workspace/OIIS
Playwright regression passed 21/21; the broader responsive workflow regression
passed 26/26; Nginx validation and `/n50/health` passed. Evidence and mapping are
in `docs/ui-ux/SIX_WORKSPACE_INFORMATION_ARCHITECTURE_2026-08-11.md`. One
accidental dashboard container created under the default Compose project was
removed without touching volumes; the intended `trading-stack-novius2`
services and PostgreSQL data were not removed. The build still reports 13 npm
dependency findings (8 moderate, 3 high, 2 critical); handle these as a
separately tested dependency change.

**Updated:** 2026-08-02 UTC
**Repository:** `/home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026`
**Branch:** `DEV_PM_CODE`

## Outcome so far

Phase 1's bounded package is installed at `platform/nifty_stratlab`. It qualifies historical CSV input without modifying it, writes deterministic source manifests, and writes a separate quarantine manifest for failed sources. It also profiles the FII/DII workbook and explicitly excludes it from model features until an `available_at` publication-time rule is decided.

The first sequential full run was deliberately interrupted before publication because it was too slow for routine execution. The successful complete eight-worker run is `platform/nifty_stratlab/outputs/full_qualification_20260802T123539Z_workers8/`.

Do not edit or move any source CSV/XLSX under `/home/novius2/data`.

## Implemented files

- `platform/nifty_stratlab/` — controlled Phase 1 overlay.
- `platform/nifty_stratlab/tools/qualify_historical.py` — executable reusable full/pilot qualification runner.
- `platform/nifty_stratlab/src/nifty_stratlab/data/workbook_profiler.py` — FII/DII workbook sheet, header and date-coverage profiler.
- `platform/nifty_stratlab/run_phase1_qualification.sh` — Python 3 wrapper.
- `platform/nifty_stratlab/tests/phase1/test_workbook_profiler.py` — workbook test.
- `platform/nifty_stratlab/src/nifty_stratlab/data/csv_profiler.py` — now accepts interval-specific expected session-bar counts.

## Commands executed

```bash
# Repository and data checks
find /home/novius2 /opt /srv -maxdepth 5 -type d -name .git -print
find /home/novius2/data/nifty-50-minute-data/aaditya555 -type f -name '*.csv' | wc -l
find /home/novius2/data/nifty-50-minute-data/debashis74017 -type f -name '*.csv' | wc -l

# Preserve baseline and create controlled branch
git status --porcelain > /home/novius2/backups/nifty-backtesting/pre_phase1_status.txt
git diff > /home/novius2/backups/nifty-backtesting/pre_phase1_uncommitted.patch
git diff --staged > /home/novius2/backups/nifty-backtesting/pre_phase1_staged.patch
git switch -c DEV_PM_CODE
git branch backup/pre-nifty-phase1-<timestamp>

# Verify and install Phase 1 overlay
python3 APPLY_OVERLAY.py /home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026 --dry-run
python3 APPLY_OVERLAY.py /home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026

# Clean virtual environment, tests, smoke and pilot
cd /home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026/platform/nifty_stratlab
python3 -m venv .venv
. .venv/bin/activate
python -m pip install --upgrade pip
python -m pip install -e '.[dev]'
python -m compileall -q src tools
python -m pytest -q
python tools/phase1_smoke.py
python tools/qualify_historical.py --limit 1 --output-dir /tmp/nifty_phase1_pilot.XXXXXX

# Full qualification (active at this update)
python tools/qualify_historical.py --workers 8 --output-dir outputs/full_qualification_20260802T123539Z_workers8 >outputs/full_qualification_20260802T123539Z_workers8/run_stdout.log 2>outputs/full_qualification_20260802T123539Z_workers8/run_progress.log
```

## Verified results

- Phase bundle manifest verification: **PASS**.
- Overlay dry run: **PASS** (24 planned additions, no overwrites).
- Clean package tests: **6 passed**.
- Phase 1 smoke test: **PASS**.
- Pilot: **3 WARN, 0 FAIL**. It processed one stock CSV, one interval-index CSV, and the FII/DII workbook.
- The FII/DII workbook contains seven sheets. Its main FII/DII sheet covers 2014-01-01 through 2023-07-14. Its `available_at` rule is deliberately pending.
- Full qualification: **781 source files, 15 PASS, 676 WARN, 90 QUARANTINED**.
  The source manifests total **8,807,648,935 bytes**: 100 stock CSVs (4,613,836,603 bytes), 680 index/VIX CSVs (4,191,830,080 bytes), and one workbook (821,252 bytes).
- Of 90 quarantines, 81 are content-quality counter failures. Nine historical sources predate the configured 2000-01-01 session profile and were safely quarantined with `CalendarError` instead of being processed under an invented modern session.

## How to resume or rerun

```bash
cd /home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026/platform/nifty_stratlab
. .venv/bin/activate

# Full estate
./run_phase1_qualification.sh --workers 8 --output-dir outputs/full_qualification_$(date -u +%Y%m%dT%H%M%SZ)

# Small deterministic pilot
./run_phase1_qualification.sh --limit 5 --output-dir outputs/pilot_$(date -u +%Y%m%dT%H%M%SZ)

# Read result counts and quarantines
python - <<'PY'
import json
from pathlib import Path
root = Path('outputs/<run-id>')
print(json.loads((root / 'qualification_report.json').read_text())['summary'])
print(len(json.loads((root / 'quarantine_manifest.json').read_text())['records']))
PY
```

## Remaining release-gate items

- Configure `TRADING_DATABASE_URL` with a read-only role and a separate disposable `TRADING_TEST_DATABASE_URL`; neither was configured, so no PostgreSQL connection or migration was attempted.
- Add authoritative NSE holidays/special sessions before treating missing-minute warnings as source defects.
- Set and document the FII/DII `available_at` rule before using workbook values as features.
- Production migration and point-in-time universe integration remain blocked on absent database DSNs/schema evidence. No production data was written.
- Review and commit the work only after the full report is captured.

## 2026-08-03 derivatives research addition

Added `config/research/nifty_atm_long_straddle_v1.yml` and executable
`tools/audit_derivatives_readiness.py`. The requested NIFTY ATM CE+PE experiment
is deliberately research-only and `BLOCKED` until point-in-time contracts and
observed historical option quotes/premiums exist. Run:

```bash
cd platform/nifty_stratlab
./tools/audit_derivatives_readiness.py --json
```

The live dashboard, PostgreSQL publication and worker changes were implemented in
`/home/novius2/trading-stack`, which is not this Git repository and has no `.git`
metadata. See `/home/novius2/NIFTY50/AGENT_HANDOFF_UI_BACKTESTING_2026-08-03.md`
for the complete implementation, deployment and verification record.

## 2026-08-03 canonical trading-stack import

The complete maintainable source from `/home/novius2/trading-stack` was merged
into this repository on branch `DEV_PM_CODE`. This repository is now the Git
home for the live stack as requested by the owner.

Imported scope includes:

- Go collectors, strategies, storage, backtests and commands
- Docker/Compose topology and operational scripts
- `neon-stock-terminal` Express/Prisma API and React/Vite UI
- PostgreSQL schema/migrations and the analytics/backtesting worker
- service packages, tests, contracts and configuration examples
- governed `platform/nifty_stratlab` research source
- current architecture, dashboard and operations documentation

Deliberately excluded from Git:

- `.env` and runtime credential files
- PostgreSQL/Redis/runtime state and exports
- virtual environments, `node_modules`, build output and caches
- generated backtest artifacts and qualification outputs
- temporary HTML/JSON captures, logs, ZIP exports, screenshots and videos
- local Android build state and `local.properties`

The exclusions are encoded in the root `.gitignore`. Never force-add these
paths. The source import was scanned with Gitleaks and reported no leaks.

Validation commands used:

```bash
cd /home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026
go test ./...

docker run --rm -v "$PWD:/repo:ro" zricethezav/gitleaks:latest \
  dir /repo --redact --exit-code 1 --no-banner --no-color

docker run --rm \
  -v "$PWD/services/nse_analytics_worker:/app" -w /app \
  trading-stack-nse-analytics-worker:latest \
  python -m unittest -v tests.test_backtesting_contracts

cd neon-stock-terminal
docker build --target builder -t nifty-github-import-dashboard-test .

cd ../platform/nifty_stratlab
./.venv/bin/python -m pytest -q
```

Results: Go suite passed; dashboard API/web production build passed; analytics
worker contracts passed (3); StratLab tests passed (29); Gitleaks found no
leaks. The Node production build reports 12 dependency audit findings (7
moderate, 3 high, 2 critical); upgrade them only in a separately tested change.

Live publication at import time:

- Compose project: `trading-stack-novius2`
- dashboard and analytics worker: running, restart count 0
- latest backtesting batch: `247`, published and validation passed
- primary scenario: `nifty_100:capital_16l`
- primary RSI run: 100 symbols, 67 closed trades
- pre-tax net P&L: INR 165,734.6353
- 35% reserve: INR 58,007.1219
- after-tax net P&L: INR 107,727.5134

For future synchronization, review changes from `/home/novius2/trading-stack`
and copy only maintainable source. Run Gitleaks and the relevant tests before
staging. Always use `docker compose -p trading-stack-novius2` for the live
project; omitting `-p` creates an unintended parallel Compose project.

## GitHub publication

- GitHub repository: `PM1288/Nifty-Backtesting_Q2-2026`
- remote: `https://github.com/PM1288/Nifty-Backtesting_Q2-2026.git`
- branch: `DEV_PM_CODE`
- derivatives gate commit: `3e7efbe`
- canonical stack import commit: `4bf4178`
- draft pull request: https://github.com/PM1288/Nifty-Backtesting_Q2-2026/pull/1
- PR base/head: `master` <- `DEV_PM_CODE`

GitHub CLI is installed and authenticated as `PM1288`. Git HTTPS credentials
are routed through `gh auth git-credential`. Future agents should run
`gh auth status`, `git status -sb`, the relevant validations, and Gitleaks before
committing and pushing additional stack changes.

## Live backtesting dashboard ingress repair (2026-08-03)

The backtesting UI is publicly available at:

- overview: `https://n50.nifty50today.co.in/n50/backtesting`
- runs: `https://n50.nifty50today.co.in/n50/backtesting/runs`
- strategies: `https://n50.nifty50today.co.in/n50/backtesting/strategies`
- results: `https://n50.nifty50today.co.in/n50/backtesting/results`
- regimes: `https://n50.nifty50today.co.in/n50/backtesting/regimes`
- stocks: `https://n50.nifty50today.co.in/n50/backtesting/stocks`
- daily summary: `https://n50.nifty50today.co.in/n50/backtesting/daily-summary`
- comparison: `https://n50.nifty50today.co.in/n50/backtesting/compare`

The dashboard and API were healthy locally, but Cloudflare returned `502`
because its remotely managed ingress targets
`http://host.docker.internal:19090` while the connector lacked a Linux
`host.docker.internal` mapping. The `cloudflared50` connector was relaunched
with Docker's `host-gateway` mapping. Do not commit or print the tunnel token.

Safe relaunch pattern (obtain the token from the secret manager or Cloudflare,
never from a tracked file):

```bash
docker rm -f cloudflared50
docker run -d \
  --name cloudflared50 \
  --restart unless-stopped \
  --add-host host.docker.internal:host-gateway \
  cloudflare/cloudflared:latest \
  tunnel --no-autoupdate run --token "$N50_TUNNEL_TOKEN"
```

Verification commands and expected result:

```bash
curl -sS -o /dev/null -w '%{http_code}\n' \
  http://127.0.0.1:19090/n50/backtesting
curl -sS -o /dev/null -w '%{http_code}\n' \
  https://n50.nifty50today.co.in/n50/backtesting
curl -sS -o /dev/null -w '%{http_code}\n' \
  https://n50.nifty50today.co.in/n50/v1/backtesting/runs
```

All three probes returned `200` after the repair. The public runs endpoint
returned latest publish batch `247` with 100-symbol scenarios.

## Latest analysis report, visible run date, and manual-only login (2026-08-03)

The latest analysis is publish batch `247`:

- analysis report: `https://n50.nifty50today.co.in/n50/backtesting/results`
- run and validation audit: `https://n50.nifty50today.co.in/n50/backtesting/runs`
- generated: `2026-08-03T12:46:17.355Z` (`3 Aug 2026, 18:16 IST`)
- market data through: `2026-07-31`

Every backtesting page now shows a `Test run` timestamp in the shared header.
The overview also has a dedicated `Test run date` KPI and direct cards for the
latest analysis report and run audit.

Unsolicited login prompts are disabled by default. Timed prompts,
authentication-required browser events, verification prompts, and session-sync
errors no longer open the modal automatically. The account control can still
open login manually. Set `VITE_AUTO_AUTH_GATE=true` at web build time only if
the automatic gate is intentionally required again.

Build and targeted live deployment commands used:

```bash
cd /home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026/neon-stock-terminal
docker build \
  --build-arg VITE_BASE_PATH=/n50/ \
  --build-arg VITE_API_BASE_URL=/n50 \
  --build-arg VITE_WS_URL=/n50 \
  -t trading-stack-n50-dashboard:latest .

docker compose \
  -p trading-stack-novius2 \
  -f /home/novius2/trading-stack/docker-compose.yml \
  up -d --no-deps --force-recreate n50-dashboard
```

The 12 changed API/UI source files were synchronized to
`/home/novius2/trading-stack/neon-stock-terminal` so a future Compose rebuild
does not revert the deployed behavior. The GitHub repository remains the
reviewable source of truth.

Validation completed:

- Docker production API and web TypeScript/Vite build: passed
- local dashboard and overview API: HTTP `200`
- public overview, results, and runs pages: HTTP `200`
- browser-visible header: `Test run 3 Aug 2026, 18:16 IST`
- browser login-dialog count after 35 seconds: `0`
- dashboard container restart count: `0`
- overview snapshot explicitly refreshed after deployment

## Backtesting visual analytics rebuild (2026-08-03)

The full UI guidance set in `/home/novius2/NIFTY50/UI-CHnages-1` was reviewed, including the Markdown implementation brief, CSV widget catalogue, DOCX UX specification and embedded images, and HTML reference. The implementation record is in `docs/backtesting-ui/README.md`.

The new story order is trust, money, risk, explanation, stability, and action. The overview now explains the closed-book/open-book contradiction. Compare only ranks compatible rows and lets the reviewer select the objective. Strategy detail tells the full rules-to-portfolio journey. Missing OOS, walk-forward, capacity, and parameter-stability evidence is shown as unavailable rather than synthesized.

Primary live review URLs:

```text
https://n50.nifty50today.co.in/n50/backtesting
https://n50.nifty50today.co.in/n50/backtesting/compare
https://n50.nifty50today.co.in/n50/backtesting/strategies/rsi30_willr80_closegtprev_tp125
```

Commands used to compile, synchronize, deploy, and verify:

```bash
cd /home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026/neon-stock-terminal
docker build --target builder -t nifty-backtesting-ui-v2-test .

cd /home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026
rsync -a neon-stock-terminal/apps/web/src/components/visual/EChartSurface.tsx \
  /home/novius2/trading-stack/neon-stock-terminal/apps/web/src/components/visual/EChartSurface.tsx
while IFS= read -r changed_file; do
  case "$changed_file" in
    neon-stock-terminal/apps/web/src/pages/*)
      rsync -a "$changed_file" \
        /home/novius2/trading-stack/neon-stock-terminal/apps/web/src/pages/
      ;;
  esac
done < docs/backtesting-ui/BACKTEST_UI_CHANGED_FILES.txt

docker compose -p trading-stack-novius2 \
  -f /home/novius2/trading-stack/docker-compose.yml \
  build n50-dashboard
docker compose -p trading-stack-novius2 \
  -f /home/novius2/trading-stack/docker-compose.yml \
  up -d --no-deps --force-recreate n50-dashboard

docker exec trading-stack-novius2-n50-dashboard-1 \
  node -e "fetch('http://127.0.0.1:18184/health').then(async r=>console.log(r.status,await r.text()))"
cd /tmp/nifty-playwright-test
node backtesting-ui-acceptance.mjs
```

Final acceptance result: four browser journeys passed with no failed backtesting API requests, no page errors, no modal login dialogs, and no page-level horizontal overflow. Viewports were 1440x1000 for overview, comparison, and strategy detail, plus 430x932 for mobile overview. Results are recorded in `docs/backtesting-ui/BACKTEST_UI_TEST_RESULTS.json`; screenshots are in `docs/backtesting-ui/screenshots/`.

The source files were also synchronized to `/home/novius2/trading-stack/neon-stock-terminal` so the next Compose rebuild retains the UI. Do not use a broad sync that overwrites unrelated stack changes; follow `docs/backtesting-ui/BACKTEST_UI_CHANGED_FILES.txt`.

## Per-strategy CSV persistence (2026-08-03)

Every future successful `refresh-all` or `refresh-backtesting` now exports the published database batch to persistent CSV when `BACKTEST_CSV_EXPORT_ENABLED=1` (default). A manual export command is also available and does not rerun the backtest.

Host path:

```text
/home/novius2/trading-stack/services/nse_analytics_worker/runtime/exports/backtesting
```

Layout and contract: `docs/backtesting-csv/README.md`. Each batch has one folder per strategy. Each strategy folder contains `strategy_summary.csv`, `trades.csv`, `open_positions.csv`, `daily_equity.csv`, `stock_summary.csv`, `regime_summary.csv`, `skipped_signals.csv`, `validation.csv`, and `manifest.csv`. Files carry batch, strategy version, and scenario tags; stock results are rows, not separate files.

Commands used to build, deploy, and export the existing published batch without rerunning it:

```bash
cd /home/novius2/trading-stack
docker compose -p trading-stack-novius2 -f docker-compose.yml build nse-analytics-worker
docker compose -p trading-stack-novius2 -f docker-compose.yml \
  up -d --no-deps --force-recreate nse-analytics-worker
docker compose -p trading-stack-novius2 -f docker-compose.yml exec -T \
  nse-analytics-worker python -m app.cli export-backtesting-csv
```

Initial proof for batch `247`: 3 strategy folders, 252,753 exported data rows, 0 checksum failures. The worker container was healthy with 0 restarts after export. Six focused backtesting/CSV unit tests passed in the production image.

## Backtesting promoted in the primary sidebar (2026-08-03)

The complete Backtesting navigation group was moved directly below Overview in the primary sidebar. It is now visible without scrolling on desktop and appears at the top of the mobile navigation drawer. No route was duplicated or changed. The group retains these eight destinations: Overview, Strategy Leaderboard, Portfolio Results, Regime Analysis, Stock Insights, Daily Summary, Compare, and Run Monitor.

Source changed:

```text
neon-stock-terminal/apps/web/src/components/chrome/AppShell.tsx
```

Commands used to build, synchronize, deploy, and verify:

```bash
cd /home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026/neon-stock-terminal
docker build --target builder -t nifty-sidebar-backtesting-test .

cd /home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026
rsync -a neon-stock-terminal/apps/web/src/components/chrome/AppShell.tsx \
  /home/novius2/trading-stack/neon-stock-terminal/apps/web/src/components/chrome/AppShell.tsx
docker compose -p trading-stack-novius2 \
  -f /home/novius2/trading-stack/docker-compose.yml build n50-dashboard
docker compose -p trading-stack-novius2 \
  -f /home/novius2/trading-stack/docker-compose.yml \
  up -d --no-deps --force-recreate n50-dashboard
docker exec trading-stack-novius2-n50-dashboard-1 \
  node -e "fetch('http://127.0.0.1:18184/health').then(async r=>console.log(r.status,await r.text()))"

cd /tmp/nifty-playwright-test
node sidebar-backtesting-acceptance.mjs
```

Live acceptance passed at `https://n50.nifty50today.co.in/n50/backtesting` on desktop `1440x1000` and a real mobile viewport `430x932`. Both tests found all eight sidebar links exactly once, confirmed Backtesting Overview has `aria-current="page"`, confirmed the group is in the initial viewport, and found zero modal login dialogs. Machine-readable evidence is in `docs/backtesting-ui/SIDEBAR_BACKTESTING_TEST_RESULTS.json`; screenshots are `docs/backtesting-ui/screenshots/sidebar-backtesting-desktop.png` and `sidebar-backtesting-mobile.png`.

## Daily rising oversold intraday strategy (2026-08-03)

Added the research-only Strategy Lab manifest and plugin:

```text
platform/nifty_stratlab/config/strategies/daily_rising_oversold_intraday_v1.yml
platform/nifty_stratlab/src/nifty_stratlab/strategies/reference_equity.py
platform/nifty_stratlab/src/nifty_stratlab/features/technical.py
```

The point-in-time-safe rule is: previous completed daily RSI(14) `< 30` and
greater than both preceding daily RSI values; next session open above the prior
close; then a completed 1-minute bar from `09:30:00` through `12:00:00` IST with
RSI(14) `< 25`, Williams %R `< -80`, and `low > lower Bollinger(20, 2)`. Entry
is the next 1-minute open and RSI `> 70` remains the exit signal. The manifest
preserves the existing `1.25%` target assumption; target/stop execution remains
owned by the simulator, with no broker order authority.

The daily context is shifted before joining to intraday bars, so the current
day's close cannot leak into its own signal. Validation:

```bash
cd /home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026/platform/nifty_stratlab
.venv/bin/python - <<'PY'
from pathlib import Path
from nifty_stratlab.strategy.sdk import load_manifest, instantiate_strategy
m = load_manifest(Path('config/strategies/daily_rising_oversold_intraday_v1.yml'))
print(m.strategy_version_id, type(instantiate_strategy(m)).__name__)
PY
.venv/bin/pytest -q tests/phase2/test_rsi_daily_regime.py
.venv/bin/pytest -q
```

Manifest load passed; focused tests passed (`4 passed`) and the full Strategy
Lab suite passed (`31 passed`). This change was not run across all symbols.

One-symbol execution was then run on the supplied RELIANCE minute CSV:

```bash
cd /home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026/platform/nifty_stratlab
PYTHONPATH=src:tools .venv/bin/python tools/run_daily_rising_oversold_intraday.py \
  --csv /home/novius2/data/nifty-50-minute-data/aaditya555/NIFTY50/RELIANCE.csv \
  --symbol RELIANCE --start 2024-01-01 --end 2025-07-31 \
  --output-dir outputs/daily_rising_oversold_reliance_20240101_20250731
```

Result: `PASS`, 147,205 evaluation bars, 0 entries, 0 closed trades, 0 open
positions, final cash `₹16,00,000`. The zero-trade result is consistent with the
strict daily gate: diagnostic counts found zero daily setup bars for RELIANCE in
this window before the intraday filters were applied. No broker orders were
created. Review artifacts are in
`platform/nifty_stratlab/outputs/daily_rising_oversold_reliance_20240101_20250731/`.

## Relaxed daily RSI gate and RELIANCE rerun (2026-08-03)

The daily condition was relaxed per request. It now requires only:

```text
setup-day daily RSI(14) > immediately preceding day's daily RSI(14)
```

The daily `<30` threshold and comparison against the second prior day were
removed. The opening-gap, 09:30–12:00 intraday RSI/WILLR/Bollinger conditions,
next-minute-open execution, RSI `>70` exit, and target profile are unchanged.

Focused tests and the full Strategy Lab suite were rerun after this change. The
RELIANCE bounded runner should be rerun with the same command above; its new
summary will show whether the relaxed gate creates qualifying signals.

RELIANCE rerun result: `PASS`, 147,205 bars, 2 entries, 2 exits, 2 closed
trades, 0 open positions, final cash `₹15,98,801.77`. Net trade P&L was
`₹173.00 - ₹1,371.23 = -₹1,198.23` after the configured delivery charges. Both
trades exited on the RSI `>70` rule before the target was reached. The detailed
CSV evidence is in
`platform/nifty_stratlab/outputs/daily_rising_oversold_reliance_20240101_20250731/`.

Correction: that first relaxed run incorrectly allowed RSI `>70` to emit an exit.
That behavior has been removed. This strategy is now target-only: the simulator
calculates the target from the actual buy price and configured ticket/target
profile, and a position remains open until the target is reached (or the run
ends). RSI is never an exit condition.

Corrected target-only rerun result: `PASS`, 147,205 bars, 1 entry, 1 closed
trade, 0 open positions, final cash `₹16,02,501.76`. The trade entered at
`₹1,340.25` and exited at `₹1,360.15` with exit reason `target_intraday_hit`;
net P&L after charges was `₹2,501.76`. The previous two-trade RSI-exit result
must not be used for strategy evaluation.

The two-stage target rerun then used `0.3%` same-day and `1.0%` swing targets.
RELIANCE produced 2 target-only trades: 1 same-day target (`₹135.75` net) and
1 swing target (`₹1,519.47` net), for total net P&L `₹1,655.22`. Final cash was
`₹16,01,655.22`; capital was returned to cash after each target exit. Both exits
were `target_intraday_hit`; no RSI exit and no stop exit was used.

## Historical CSV minute importer (2026-08-03)

Added the resumable, non-destructive importer documented in
`docs/csv-minute-import/README.md`. It loads IST regular-session CSV bars into
`public.bars_1m` without overwriting conflicts and stores technical indicators
in `research.security_minute_technical`. `catalog.csv_minute_import` records
SHA-256, requested date scope, counts, timestamps, and status so completed work
can resume safely.

Important design call: historical rows are not copied to
`nse_intraday.raw_security_1m`, because that table is monthly-partitioned and the
operational intraday cleanup job deletes old history. `public.bars_1m` is the
durable raw source used by the existing stack. The dedicated research feature
table avoids deleting/rebuilding live operational feature partitions.

Commands used for validation:

```bash
cd /home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026/platform/nifty_stratlab
.venv/bin/pip install -e '.[postgres,dev]'
.venv/bin/pytest -q tests/phase2/test_csv_minute_import.py
.venv/bin/pytest -q
```

Live bounded proof imported RELIANCE for `2025-07-01`: 375 accepted IST bars,
375 new raw rows, and 375 technical rows. Indicator non-null counts were RSI
361, Williams %R 362, and lower Bollinger 356; earlier nulls are expected
warm-up. Repeating the same source/date scope kept the raw count at 375 and the
audit correctly skipped completed work. No existing raw rows were changed or
deleted. The all-symbol import was not started.

Full-file RELIANCE dry-run proof: 972,529 source rows, 971,871 accepted
regular-session rows, 658 rejected out-of-session rows, 0 invalid OHLCV rows,
and 0 duplicate timestamps. Accepted coverage was `2015-02-02 09:15 IST`
through `2025-08-06 15:29 IST`. Special NSE weekend sessions are deliberately
retained rather than rejected by weekday.

The initial all-symbol run completed 92 full files and recorded 7 token lookup
failures (`DABUR`, `HEROMOTOCO`, `ICICIPRULI`, `INDUSINDBK`, `MM`, `SWIGGY`,
`TATAMOTORS`). The importer was then updated to fall back to
`public.instruments`, with explicit historical aliases `MM -> M&M-EQ` and
`TATAMOTORS -> TMPV-EQ`. A repair run for those seven files is active as of
2026-08-04; its progress is visible in `catalog.csv_minute_import` and its
report is `outputs/csv_minute_import_failed_repair_20250804.json`.

## 2026-08-04 Batch backtest

Created `tools/run_daily_rising_oversold_batch.py`: discovers CSV symbols, excludes TMPV, runs the established target-only RSI/Bollinger strategy with two subprocess workers, writes per-symbol artifacts and a consolidated JSON report.

Command launched:
`nohup .venv/bin/python tools/run_daily_rising_oversold_batch.py --csv-dir /home/novius2/data/nifty-50-minute-data/aaditya555/NIFTY50 --output-dir outputs/daily_rising_oversold_batch_20260804 --start 2015-02-02 --end 2025-08-06 --workers 2 --exclude TMPV --report outputs/daily_rising_oversold_batch_20260804/batch_summary.json`

## 2026-08-04 Host PostgreSQL conflict resolved

The host PostgreSQL 16 cluster was listening on port 5432 and conflicted with the Docker stack. It was stopped and disabled (data/package preserved):

```bash
systemctl stop postgresql@16-main.service postgresql.service
systemctl disable postgresql@16-main.service postgresql.service
```

Docker PostgreSQL remains healthy and verified with:

```bash
docker exec -e PGPASSWORD=CHANGE_ME_POSTGRES_PASSWORD trading-stack-novius2-postgres-1 \
  psql -U trader -d tradingdb -c 'select current_user,current_database();'
```

Docker database endpoint: `172.25.0.21:5432` (container network); hostname `postgres` is valid only from the Docker network.

## 2026-08-04 pgAdmin Tailscale access

Postgres is published only on the Tailscale interface using `trading-stack/compose/compose.base.yml`:
`100.86.108.108:5432:5432`. Verified from the host with `psql -h 100.86.108.108`.

pgAdmin fields:
- Host: `100.86.108.108`
- Port: `5432`
- Maintenance database: `tradingdb`
- Username: `trader`
- Password: `CHANGE_ME_POSTGRES_PASSWORD`
- SSL mode: `Prefer` (or `Disable` for initial LAN/Tailscale test)

## 2026-08-04 — 96-strategy hybrid catalogue setup

Reviewed all supplied artifacts in `/home/novius2/NIFTY50/TEST-STRAt_ALL`, including the MD guidance, DOCX text, machine JSON/CSV and ZIP members. The catalogue contains 96 strategies: Wave 1 = 24, Wave 2 = 36, Wave 3 = 36.

Implemented `platform/nifty_stratlab/tools/setup_hybrid_catalogue.py` and `scripts/strategy_catalogue.sh`. Generated one isolated workset per strategy under `config/workloads/hybrid_catalogue_v1/<STRATEGY_ID>/workload.json`. Every workset uses:

- 2015-02-02 through 2025-08-06;
- all 100 available CSV symbols, with TMPV explicitly excluded if present;
- two workers;
- target-only exit: 0.3% during the entry session, then 1.0% swing target from the original buy price;
- ₹16 lakh/eight concurrent ₹2 lakh positions and unlimited-capital scenarios;
- CSV, JSON, HTML and PostgreSQL reporting requirements.

Commands executed:

```bash
cd /home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026/platform/nifty_stratlab
.venv/bin/pip install -e '.[postgres,dev]'
./scripts/strategy_catalogue.sh validate
./scripts/strategy_catalogue.sh setup
./scripts/strategy_catalogue.sh smoke RELIANCE
.venv/bin/python scripts/baseline_comparison_v1/reference_golden_suite.py
.venv/bin/python scripts/baseline_comparison_v1/validate_suite.py
.venv/bin/pytest -q tests
```

Results: 96/96 workload contracts passed; RELIANCE source exists for all 96; nine existing reference manifests passed golden next-bar signal/fill checks; full test suite passed 35 tests. The full ten-year run was not launched. Only nine catalogue strategies currently map to existing reference manifests, and D2/D3 strategies require aligned point-in-time market/sector/VIX/cross-sectional inputs. `full_run_authorized` remains false to comply with the source package's fail-closed stop conditions. See `docs/HYBRID_CATALOGUE_IMPLEMENTATION_COMPLETION.md` and `docs/HYBRID_WAVE1_LIMITATIONS.md`.

### Assumption-backed completion after trading-stack review

The operator authorized explicit assumptions for missing/ambiguous rules. Reviewed the authoritative trading-stack source-of-truth, backtesting architecture, intraday intelligence contract, recommendation-engine feature contract, StratLab handoff and live database schema. Located historical files:

- `/home/novius2/data/nifty-50-minute-data/debashis74017/NIFTY 50_minute.csv` — 1,048,738 data rows, 2015-01-09 onward;
- `/home/novius2/data/nifty-50-minute-data/debashis74017/INDIA VIX_minute.csv` — 1,048,338 data rows, 2015-01-09 onward;
- daily NIFTY 50 and India VIX histories in the same directory;
- `public.index_constituents` — 100 rows/99 tokens/17 sectors at inspection;
- 100 stock CSV files for the synchronized panel.

Added `hybrid_narrative_assumptions_v1`, a deterministic feature builder and narrative-rule compiler. Frozen assumptions include current-panel survivorship bias, static sectors, beta=1 residual proxy, NIFTY proxy for unavailable sector indexes, first signal per symbol/session, 8 bps estimated round-trip same-day costs and 22 bps swing costs. Added the consolidated runner `tools/run_hybrid_catalogue.py`.

Real smoke command:

```bash
cd /home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026/platform/nifty_stratlab
./scripts/strategy_catalogue.sh smoke-run RELIANCE
```

Result: SUCCESS; 22,980 RELIANCE bars, 96/96 detectors executed, 87 produced signals, 96 per-strategy report folders, 1,763 closed smoke trades and 73 open positions across the 96 independent strategy studies. Actual NIFTY 50 and India VIX minute history are aligned into the smoke features. These aggregate trade counts must not be interpreted as one portfolio. Full tests: 36 passed. Shell/Python syntax passed. Full-run gate correctly exits 2 without approval.

Operator-approved full launch command (do not run before explicit go-ahead):

```bash
CONFIRM_FULL_HYBRID_RUN=YES ./scripts/strategy_catalogue.sh full
```

## 2026-08-04 — Full 96-strategy run started

Operator gave the go-ahead. Started the full 100-symbol run with four parallel symbol workers; each worker evaluates all 96 strategies sequentially for its symbol:

```bash
cd /home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026/platform/nifty_stratlab
CONFIRM_FULL_HYBRID_RUN=YES ./scripts/strategy_catalogue.sh full
```

Run range is 2015-02-02 through 2025-08-06, excluding TMPV. First two completed symbols were `ADANIGREEN` and `ADANIENSOL`, both with return code 0 and no errors. The process remains active in the terminal session; final consolidated reports are written after all symbols complete under `outputs/hybrid_catalogue_v1_full`.

### Full run completion

The run completed at `2026-08-04T21:06:34Z` with `SUCCESS`: 100 symbols, 96 strategies, four workers, requested period 2015-02-02 through 2025-08-06, and TMPV excluded. All 96 strategy report folders were produced. Across independent strategy studies there were 2,107,930 total trade rows, 2,100,150 closed trades and 7,780 open swing positions. The sum of independent-study net P&L was ₹856,501,092.34 and the sum after the 35% positive-profit tax assumption was ₹556,725,646.97.

These sums are not a single investable portfolio: each strategy was evaluated independently and the run intentionally has no cross-strategy capital netting. Use each strategy's `summary.json`, `trades.csv` and `symbol_summary.csv` for review; finite-capital portfolio replay and dashboard publication remain separate reconciliation work.

## 2026-08-05 — Analysis ZIP

Packaged the complete full-run output into:

`/home/novius2/NIFTY50/hybrid_catalogue_v1_full_20260804.zip`

Archive verification passed (`unzip -tq`). It contains 386 files and 309,168,233 uncompressed bytes. ZIP size is approximately 61 MB. SHA-256:

`6a16bf06b79825041d418c960b042e81993a4297266d7e314b958bff0aa52032`

Recreate/verify commands:

```bash
cd /home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026
apt-get update -qq && apt-get install -y -qq zip
zip -r -q /home/novius2/NIFTY50/hybrid_catalogue_v1_full_20260804.zip \
  platform/nifty_stratlab/outputs/hybrid_catalogue_v1_full
sha256sum /home/novius2/NIFTY50/hybrid_catalogue_v1_full_20260804.zip
unzip -tq /home/novius2/NIFTY50/hybrid_catalogue_v1_full_20260804.zip
```

## 2026-08-06 — Strategy Evaluation Rules of Engagement v1.0

### What was reviewed

Reviewed every artifact in `/home/novius2/NIFTY50/Rules-of-engegemnt`:

- `CODEX_IMPLEMENT_STRATEGY_EVALUATION_RULES_OF_ENGAGEMENT_V1.0.md` — 1,471 lines;
- `NIFTY_STRATEGY_EVALUATION_RULES_OF_ENGAGEMENT_V1.0.docx` — 1,468 extracted paragraphs;
- `Nifty_50_Event_Regime_Analysis_Master_2016_2026.xlsx` — all nine sheets;
- `NIFTY_STRATEGY_EVALUATION_RULES_AND_CODEX_IMPLEMENTATION_V1.0.zip` — integrity tested and every member reviewed.

The ZIP Markdown and DOCX are byte-identical to the standalone copies. The workbook contains 52 events, 208 event-window records and 30 registered sources. The source workbook has nine sheets; the Rules document's 24 sheets are the mandatory generated strategy evidence workbook.

Integrity commands:

```bash
cd /home/novius2/NIFTY50
unzip -t Rules-of-engegemnt/NIFTY_STRATEGY_EVALUATION_RULES_AND_CODEX_IMPLEMENTATION_V1.0.zip
sha256sum Rules-of-engegemnt/*
```

Source hashes used by the live policy:

- Rules Markdown: `24f3b2a7504fbb05e15917f6abda5ad56c9c1e77c595c9c1eaf2830e14eefdbf`
- Event workbook: `1ea6a94fab4977d8eb6ea26e25a0396643a1a89ff859036ee8bac470ba857bf7`

### Critical interpretation

The prior 96-strategy target-only run must not be described as a true or rankable backtest. Under `NIFTY-SEROE-V1.0`, no loss exit plus no timeout means `OPPORTUNITY_SCAN`, `NOT_RANKABLE`, rating `NR`, regardless of eventual target hits or aggregate P&L. This correction is implemented in code and UI.

All validation dimensions remain independent. Any failed hard gate blocks a score. Current published runs fail one or more of point-in-time universe, complete MFE/MAE path evidence, effective-dated cost certification, untouched out-of-sample evidence or independent reproduction. Therefore no current run receives an A-E quality rating.

### Code and schema added

- `db/sql/020_strategy_evaluation_roe.sql` — additive `strategy_eval` schema with 17 tables plus latest-evaluation view;
- `platform/nifty_stratlab/config/evaluation/strategy_evaluation_roe_v1.json` — versioned thresholds, ladders, capital/tax mandate and weights;
- `platform/nifty_stratlab/src/nifty_stratlab/evaluation/roe.py` — pure result taxonomy, trend and rankability rules;
- `platform/nifty_stratlab/tools/import_strategy_evaluation_roe.py` — transactional workbook/regime/evaluation importer;
- `platform/nifty_stratlab/tools/export_strategy_evaluation_pack.py` — exact 24-sheet workbook and CSV/MD/JSON/checksum exporter;
- `platform/nifty_stratlab/docs/STRATEGY_EVALUATION_RULES_INTEGRATION.md` — architecture, formulas, limits and operations;
- API response enrichment in `neon-stock-terminal/apps/api/src/lib/backtestingPublished.ts`;
- strategy-detail UI evidence banner, gate grid and suitability story;
- migration ownership/order and per-section README/runbook updates.

### Regime semantics and live coverage

Stock and NIFTY are classified independently from returns available through that date. Primary trend uses 21 sessions, falling back to 5 then 1 only during warm-up. The classifications are `UPWARD`, `DOWNWARD`, `SIDEWAYS`, `TRANSITION`, or `INSUFFICIENT_DATA`. Realized 20-session volatility plus same-date India VIX create the market zone.

Live committed rows:

- 19,730 `strategy_eval.market_regime_daily` rows;
- index coverage: NIFTY 50, Bank NIFTY and India VIX, `2021-03-08` to `2026-08-05`;
- stock coverage: 100 symbols, `2025-11-10` to `2026-08-05`, from latest published batch 255;
- event coverage: `2016-02-29` to `2026-08-04`.

All 52 historical events currently have `point_in_time_eligible=false`. This is intentional: workbook event outcomes and inferred post-event regimes are retrospective and the source review status does not certify them as trading-time features.

### Import and evaluation commands

Always test rollback first:

```bash
cd /home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026/platform/nifty_stratlab
DATABASE_URL='postgresql://trader:<password>@100.86.108.108:5432/tradingdb' \
  .venv/bin/python tools/import_strategy_evaluation_roe.py \
  --workbook /home/novius2/NIFTY50/Rules-of-engegemnt/Nifty_50_Event_Regime_Analysis_Master_2016_2026.xlsx \
  --rules /home/novius2/NIFTY50/Rules-of-engegemnt/CODEX_IMPLEMENT_STRATEGY_EVALUATION_RULES_OF_ENGAGEMENT_V1.0.md \
  --dry-run
```

Committed execution is the same command without `--dry-run`. The verified result was:

```text
events=52 event_windows=208 sources=30 regime_rows=19730 evaluated_runs=15 committed=true
```

Current evaluation counts:

```text
OPPORTUNITY_SCAN / NOT_RANKABLE / NR = 5
TRUE_BACKTEST_ISOLATED / NOT_RANKABLE / NR = 2
TRUE_BACKTEST_PORTFOLIO / NOT_RANKABLE / NR = 8
```

Opportunity-scan regime slices are always `UNKNOWN`, never `GOOD` or `AVOID`, because a target-only close set is mechanically winner-only evidence.

### Evidence pack

Generated default portfolio pack:

`platform/nifty_stratlab/outputs/evaluation_packs/rsi30_willr80_closegtprev_tp125/nifty_100_capital_16l`

It contains seven files: `strategy_evaluation.xlsx` with all 24 mandatory sheets, `trades.csv`, `slice_metrics.csv`, `stock_performance.csv`, Markdown/JSON summaries and `checksums.sha256`. The workbook ZIP structure passed `unzip -tq`. Every file is registered in `strategy_eval.artifact_manifest`.

Recreate:

```bash
DATABASE_URL='postgresql://trader:<password>@100.86.108.108:5432/tradingdb' \
  .venv/bin/python tools/export_strategy_evaluation_pack.py \
  --strategy-id rsi30_willr80_closegtprev_tp125 \
  --scenario nifty_100:capital_16l \
  --output-dir outputs/evaluation_packs/rsi30_willr80_closegtprev_tp125/nifty_100_capital_16l
```

### Tests completed

```bash
cd /home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026/platform/nifty_stratlab
.venv/bin/python -m py_compile tools/import_strategy_evaluation_roe.py tools/export_strategy_evaluation_pack.py src/nifty_stratlab/evaluation/roe.py
.venv/bin/pytest tests/phase1 tests/phase2 tests/phase3/test_rules_of_engagement.py
# 24 passed

cd ../../neon-stock-terminal
npm ci --no-audit --no-fund
npm run prisma:generate --workspace=apps/api
npm run build --workspace=apps/api
npm run build --workspace=apps/web
# both production builds passed
```

The image build reported 13 npm audit findings in the pruned dependency tree (8 moderate, 3 high, 2 critical). These were not auto-fixed because dependency-major changes are outside this feature and require a separate compatibility/security change.

### Docker deployment and smoke proof

Runtime source was mirrored to `/home/novius2/trading-stack`, and only the dashboard image/service was rebuilt:

```bash
cd /home/novius2/trading-stack
docker compose -p trading-stack-novius2 build n50-dashboard
docker compose -p trading-stack-novius2 up -d --no-deps --force-recreate n50-dashboard
docker compose -p trading-stack-novius2 ps n50-dashboard
```

During the first replace, Docker encountered a transient temporary-container ID/name race. Rerunning the scoped `--force-recreate` command resolved it. No database or other service was stopped.

Smoke endpoint:

```bash
curl -fsS 'http://127.0.0.1:19090/n50/v1/backtesting/strategies/rsi30_willr80_closegtprev_tp125?scenario=nifty_100%3Acapital_16l'
```

Verified response: `OPPORTUNITY_SCAN`, `NOT_RANKABLE`, `NR`, `FAIL`, zero `goodWhen`, zero `avoidWhen`, and 20 `watch` slices. Confirmed Oversold Recovery correctly returns `TRUE_BACKTEST_PORTFOLIO`, still `NOT_RANKABLE / NR`, with controlled-backtest suitability slices.

The strategy page is available at:

`http://100.86.108.108:19090/n50/backtesting/strategies/rsi30_willr80_closegtprev_tp125?scenario=nifty_100%3Acapital_16l`

## 2026-08-06 — Single-stock governed acceptance and complete regime context

The requested one-strategy/one-stock acceptance used Confirmed Oversold
Recovery on RELIANCE, scenario `single_stock:capital_16l:RELIANCE`, from the
latest validated published batch `255` (backtest run `90786`). The partial test
did not replace the full production dashboard batch.

The audit found and fixed two gaps: exact single-stock scenarios could not be
selected by the evaluator, and per-trade context omitted Bank NIFTY. Migration
`db/sql/020_strategy_evaluation_roe.sql` now additively stores stock/NIFTY
persistence and volatility plus Bank NIFTY trend, persistence, volatility and
market zone. Full regime records are retained in `context_json`. Eight slices
are produced: stock trend/zone, NIFTY trend/zone, Bank NIFTY trend/zone,
stock/NIFTY matrix and VIX regime.

Reusable command:

```bash
cd /home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026/platform/nifty_stratlab
DATABASE_URL='postgresql://trader:<password>@100.86.108.108:5432/tradingdb' \
  .venv/bin/python tools/accept_strategy_single_stock.py \
  --strategy-id rsi_reclaim30_willr_reclaim80_greenclose_tp200_sl200_max10 \
  --symbol RELIANCE --capital-mode capital_16l
```

Acceptance result: `PASS` across all five gates. The run has one closed trade,
zero open positions and complete stock, NIFTY 50, Bank NIFTY and India VIX
context. Regime coverage was RELIANCE 158 rows (2025-11-10 to 2026-08-05), and
1,314 rows each for NIFTY 50, Bank NIFTY and India VIX (2021-03-08 to
2026-08-05).

The strategy verdict remains `TRUE_BACKTEST_ISOLATED / NOT_RANKABLE / NR` because
Rules-of-Engagement evidence gates fail. Pipeline acceptance does not override
strategy-quality governance.

Artifacts are under:

`platform/nifty_stratlab/outputs/acceptance/rsi_reclaim30_willr_reclaim80_greenclose_tp200_sl200_max10/RELIANCE_capital_16l/`

This folder contains the 24-sheet workbook, three CSVs, strategy and acceptance
JSON/Markdown, and checksums. All files are registered in
`strategy_eval.artifact_manifest`.

During deployment verification the dashboard background scheduler showed Prisma
pool timeouts with the old default of two connections and five seconds. The
Compose defaults for the N50 API processes were raised to eight connections and
a 15-second pool timeout. The live dashboard was force-recreated with those
values and produced no further pool-timeout messages during the post-deploy
monitoring window. No database restart was required.

## 2026-08-06 — OIIS Phase-A three-year replay implementation

Reviewed every file in `/home/novius2/NIFTY50/TEST-OISS`: 951-line integration
prompt, 995 non-empty DOCX paragraphs/tables, database-mapping CSV, both PNG
diagrams, all ZIP entries, canonicalisation JSON and QA/readme files. The ZIP
passed `unzip -tq`; duplicate DOCX, Markdown and CSV copies are byte-identical
to the standalone files.

Critical interpretation: OIIS is a multi-engine framework, not a plug-and-play
single indicator. Six source conflicts remain owner/quant approval items. For
research only, `OIIS-CASH-DAILY-RESEARCH-V1.0` freezes the detailed documents'
nine-component OFactor and XFactor definitions. Live orders, options, futures,
probabilities and unapproved risk claims remain blocked.

Implemented:

- `platform/nifty_stratlab/src/nifty_stratlab/oiis/engine.py`: numeric DQ,
  independent LONG/SHORT OFactor, daily setup state, XFactor, structural
  penalties and hard-gate-first decisions;
- `platform/nifty_stratlab/config/oiis/formulas/oiis_cash_daily_research_v1.json`;
- guarded three-year workload
  `config/workloads/oiis_cash_daily_research_v1.json`;
- `db/sql/021_oiis_research.sql`: immutable `oiis` formula/run/decision/outcome/
  performance/artifact schema;
- `tools/run_oiis_cash_daily_replay.py`: current-panel Nifty 100 EOD feature
  construction, four-worker-ready replay, next-open controlled LONG outcomes,
  PostgreSQL persistence and consolidated reports;
- `scripts/oiis.sh`: no-agent validate, preflight, replay and verify commands;
- deterministic golden tests and full documentation under `docs/oiis`.

The Rules-of-Engagement regime importer was corrected to source current-panel
stock closes from `nse.fact_eod_prices` instead of the short latest backtest
feature batch. Committed live coverage is now 125,429 calculated rows: 121,484
stock rows for 100 symbols plus 3,945 index rows for NIFTY 50, Bank NIFTY and
India VIX. Stock coverage begins 2021-03-08 and covers the requested three-year
window.

Commands executed:

```bash
cd /home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026
chmod +x scripts/oiis.sh platform/nifty_stratlab/tools/{run_oiis_cash_daily_replay.py,validate_oiis_config.py,verify_oiis_replay.py}
bash -n scripts/oiis.sh
./scripts/oiis.sh validate-config
platform/nifty_stratlab/.venv/bin/pytest -q platform/nifty_stratlab/tests/phase3/test_oiis_cash_daily.py

cd platform/nifty_stratlab
DATABASE_URL='postgresql://trader:<password>@100.86.108.108:5432/tradingdb' \
  .venv/bin/python tools/import_strategy_evaluation_roe.py \
  --workbook /home/novius2/NIFTY50/Rules-of-engegemnt/Nifty_50_Event_Regime_Analysis_Master_2016_2026.xlsx \
  --rules /home/novius2/NIFTY50/Rules-of-engegemnt/CODEX_IMPLEMENT_STRATEGY_EVALUATION_RULES_OF_ENGAGEMENT_V1.0.md \
  --evaluation-strategy-id rsi_reclaim30_willr_reclaim80_greenclose_tp200_sl200_max10 \
  --evaluation-scenario single_stock:capital_16l:RELIANCE

cd ../..
DATABASE_URL='postgresql://trader:<password>@100.86.108.108:5432/tradingdb' ./scripts/oiis.sh preflight
DATABASE_URL='postgresql://trader:<password>@100.86.108.108:5432/tradingdb' \
  ./scripts/oiis.sh replay --symbol RELIANCE --start 2023-08-06 --end 2026-08-05 --workers 1
./scripts/oiis.sh verify platform/nifty_stratlab/outputs/oiis_cash_daily_research_v1/04374697-c11e-4568-b0af-082eeeed5120
```

Acceptance run `07f2f31f-17d3-4f2e-8204-6fafe5bb3412` succeeded for RELIANCE:
718 daily decisions from 2023-08-07 through 2026-08-05, one enterable decision,
one target exit, ₹3,376.1881 after-tax net P&L and 100% win rate. This single
trade proves the pipeline only; it is not statistical evidence that OIIS works.
All 718 decisions have non-null stock, NIFTY 50, Bank NIFTY and VIX regimes.
Observed classes include four stock, four NIFTY, four Bank NIFTY trends and
three VIX regimes. Five artifact checksums passed.

OIIS replay runs are explicitly stored as
`TRUE_BACKTEST_ISOLATED / NOT_RANKABLE / NR`. The future all-symbol output is a
collection of isolated stock studies, not a disguised ₹16L/max-eight portfolio;
finite-capital cross-symbol replay remains a separate evaluation.

Two failed replay attempts remain in `oiis.replay_run` as deliberate audit
evidence. The first exposed an untyped nullable PostgreSQL filter; the second
exposed NaN JSON. Both were fixed. A final missing exact-date index session was
fixed with a backward-only, maximum-seven-day as-of join, never future data.

Acceptance artifacts:

`platform/nifty_stratlab/outputs/oiis_cash_daily_research_v1/07f2f31f-17d3-4f2e-8204-6fafe5bb3412/`

The guarded full replay was subsequently run and completed successfully:

```bash
CONFIRM_FULL_OIIS_REPLAY=YES \
DATABASE_URL='postgresql://trader:<password>@100.86.108.108:5432/tradingdb' \
  ./scripts/oiis.sh replay --start 2023-08-06 --end 2026-08-05 --workers 4
```

Full replay evidence (`e0c2ceab-7d88-47a2-9ea9-9a876fd58d16`) covers 99 eligible
current-panel symbols (TMPV excluded), 68,743 daily decisions and 23 isolated
LONG trades from 2023-08-07 through 2026-08-05. After-tax net P&L is
₹-50,181.8842 and win rate is 39.1304%. All persisted decisions have stock,
NIFTY, Bank NIFTY and India VIX regime context (zero missing values). Five
artifact checksums pass. The run is deliberately classified
`TRUE_BACKTEST_ISOLATED / NOT_RANKABLE / NR`: each stock is evaluated
independently, without ₹16L/max-eight finite-capital netting, and the result is
not evidence of profitability. The consolidated artifacts are at
`platform/nifty_stratlab/outputs/oiis_cash_daily_research_v1/e0c2ceab-7d88-47a2-9ea9-9a876fd58d16/`.

During the requested monitoring window the replay process was active at high
CPU with `oiis.replay_run` still `RUNNING` and no error; it then completed and
atomically persisted the database rows and reports. No restart was required.

The full query enforces the workload's TMPV demerger exclusion; the expected
eligible current-panel count is 99, not 100.

Every result is consolidated by run and includes symbol columns; the runner
does not create hundreds of per-stock folders. Dedicated OIIS API/UI/P-Diagram
pages remain Phase B and are explicitly recorded as not implemented in
`reports/oiis/OIIS_UI_RECONCILIATION.json`.

## 2026-08-06 — Common target-only exit correction

The preceding OIIS V1.0 result is superseded for comparison. It incorrectly
allowed OIIS to replace the programme's shared exit mandate with a structural
stop, 2R target and ten-session timeout. Database run
`e0c2ceab-7d88-47a2-9ea9-9a876fd58d16` is retained but its governance JSON now
contains `comparison_status=SUPERSEDED_EXIT_POLICY`.

The governing interpretation is now frozen in `docs/common-exit-contract/`.
Every long-equity strategy defines entry only. The actual exit is +0.30% during
the entry session; if not filled, the position becomes swing and exits only at
+1.00% from the original buy price. There is no stop-loss, indicator exit,
timeout, forced close or run-end sale. Adverse ladders, MAE and marked
liquidation value record risk without releasing capital.

Implemented formula `OIIS-CASH-DAILY-RESEARCH-V1.1`, shared evaluator
`evaluation/common_exit.py`, OIIS/hybrid integration, upward tick rounding,
entry-bar target evaluation, open-position accounting, target/adverse CSVs and
nullable/open outcome persistence. Phase 2 and Phase 3 tests pass 31/31.

Persisted RELIANCE acceptance run `51140c91-82f6-4437-92ad-555279108f74`
evaluated 718 decisions and one enterable position. It entered at ₹2,685.90 and
filled I030 at ₹2,694.00 at 09:28 IST on 2024-01-25. Quantity 74 produced
₹599.40 gross, ₹159.0053 proxy costs, ₹154.1382 tax reserve and ₹286.2566
after-tax realised P&L. MAE was -0.3463%; no stop or timeout field is populated.
All seven checksummed artifacts pass. The result remains
`OPPORTUNITY_SCAN / NOT_RANKABLE / NR` and is pipeline evidence only.
Its evidence-bound run hash includes the exact minute CSV SHA-256.

The corrected 99-symbol V1.1 replay is documented below. It completed with a
data warning for two symbols without minute CSV evidence.

## 2026-08-06 — Corrected full-universe replay

The corrected full run completed as
`37409597-ffd7-499c-b56f-885ec4d748bd` using formula V1.1 and the common
target-only exit. It evaluated 99 eligible symbols and 68,743 decisions. There
were 23 enterable decisions and 18 accepted positions with available minute
data; 15 closed at I030 and 3 closed at S100. All 18 closed positions released
capital only after target fill. After-tax realised P&L was ₹7,406.4913, gross
P&L ₹15,104.90, proxy costs ₹3,710.30 and tax reserve ₹3,988.11. No stop-loss,
timeout, indicator or forced-close exit occurred.

The best realised trade was VEDL at ₹1,020.5044 after tax. The lowest realised
winner was HAL at ₹281.4240. The worst observed path risk was VEDL MAE of
-22.3906%; that drawdown was recorded and did not trigger an exit. M&M and
MAXHEALTH lacked minute CSV evidence, accounting for five enterable decisions
not accepted. The run is therefore `SUCCEEDED_WITH_DATA_WARNINGS`, not a
complete all-source claim. No daily fallback or synthetic exit was used.

Artifacts:
`platform/nifty_stratlab/outputs/oiis_cash_daily_research_v1/37409597-ffd7-499c-b56f-885ec4d748bd/`
# 2026-08-06 — Full-path ladder V2 correction

The complete correction requested in `/home/novius2/NIFTY50/Fix-strategy`
is documented under `docs/full-path-ladder-v2/`. Start with its `README.md` and
source review. The important architecture rule is: the entry-path evaluator
scans all reward and adverse ladders through D+5 without early termination;
the separately named execution scenario may sell and release capital without
changing that evidence.

Canonical implementations:

- `evaluation/full_path_ladder.py`: six reward rows, six adverse rows and six
  checkpoints per accepted entry; no P&L or exit authority.
- `simulation/execution_scenarios.py`: no-stop/no-timeout I030-else-S100
  execution economics.
- `evaluation/common_exit.py`: compatibility facade only.
- migrations 022 and 023: normalized evidence plus old-run governance.

Commands executed from repository root:

```bash
git rev-parse --show-toplevel
git status --short
git branch --show-current
git remote -v

platform/nifty_stratlab/.venv/bin/python -m pytest \
  platform/nifty_stratlab/tests/phase3/test_full_path_ladder_v2.py \
  platform/nifty_stratlab/tests/phase3/test_common_exit_contract.py -q
platform/nifty_stratlab/.venv/bin/python -m pytest platform/nifty_stratlab/tests -q
./scripts/oiis.sh validate-config

# Migration 022 was applied twice to a disposable database, its four tables
# were inspected, and the disposable database was dropped. Production changes
# were then applied only after that check.
docker exec -i trading-stack-novius2-postgres-1 \
  psql -U trader -d tradingdb -v ON_ERROR_STOP=1 \
  < db/sql/023_full_path_ladder_run_governance.sql

# For local replay, read only the three PostgreSQL keys from the stack .env,
# strip CRLF, and build a libpq conninfo string. Do not source the whole file:
# its unquoted browser user-agent line is not shell syntax.
db_user="$(sed -n 's/^POSTGRES_USER=//p' /home/novius2/trading-stack/.env | head -1 | tr -d '\r')"
db_password="$(sed -n 's/^POSTGRES_PASSWORD=//p' /home/novius2/trading-stack/.env | head -1 | tr -d '\r')"
db_name="$(sed -n 's/^POSTGRES_DB=//p' /home/novius2/trading-stack/.env | head -1 | tr -d '\r')"
export DATABASE_URL="host=100.86.108.108 port=5432 dbname=$db_name user=$db_user password=$db_password"

./scripts/oiis.sh replay --symbol RELIANCE --start 2023-08-06 --end 2026-08-05 --workers 1
./scripts/oiis.sh replay --symbol VEDL --start 2023-08-06 --end 2026-08-05 --workers 1

CONFIRM_FULL_OIIS_REPLAY=YES ./scripts/oiis.sh replay \
  --start 2023-08-06 --end 2026-08-05 --workers 4

./scripts/oiis.sh verify \
  platform/nifty_stratlab/outputs/oiis_cash_daily_research_v1/53b5bb32-6a33-470f-9884-8613fa18ad21
```

Acceptance sequence:

- 63 repository tests passed, including 12 required synthetic ladder cases.
- RELIANCE V1.3 acceptance: `26803207-5b90-4cdd-8ca9-f59601245291`.
  Its one entry reached all I030/I050/I070/S100/S200/S500 rungs even though
  the selected execution sold at I030.
- VEDL V1.3 late-exit acceptance: `3dc1de20-9d49-4a1b-bef9-91f85f06a137`.
  It reached no S target by D+5 but later sold at S100. This proves D+6 does
  not rewrite D+5 evidence and D+5 is not a hidden execution sale/timeout.
- Five-symbol V1.2 path pilot passed for RELIANCE, VEDL, PFC, WIPRO and HAL;
  V1.2 execution economics are nevertheless superseded because that adapter
  incorrectly ended at D+5.
- Canonical full V1.3 run: `53b5bb32-6a33-470f-9884-8613fa18ad21`.
  It has 99 symbols, 68,743 decisions, 23 enterable signals, 18 accepted
  positions, 108 reward rows, 108 adverse rows and 108 D0-D+5 checkpoints.
  All 18 paths passed coverage and monotonic invariants. Fifteen executions
  sold at I030 and three at later S100; realised after-tax P&L is ₹7,406.4913.

Correct full-run reach counts:

```text
Reward:  I030=15 I050=12 I070=10 S100=15 S200=11 S500=6
Adverse: A050=18 A100=17 A200=14 A500=6 A1000=1 A_GT1000=1
```

The old full V1.1 run `37409597-ffd7-499c-b56f-885ec4d748bd` and every other
V1.1 replay are now marked
`SUPERSEDED_EARLY_EXIT_TRUNCATED_LADDER / NOT_COMPARABLE_WITH_FULL_PATH_V2`.
V1.2 runs are marked as having valid V2 path labels where successful but
non-comparable D+5-truncated execution economics. V1.3 succeeded runs are
`CANONICAL_FULL_PATH_V2`.

Known data warning: minute CSV evidence is absent for `M&M` and `MAXHEALTH`.
The runner skipped their five enterable signals instead of fabricating paths.
The canonical result remains `OPPORTUNITY_SCAN / NOT_RANKABLE / NR`; it is not
a finite-capital portfolio result, a profitability claim, or order authority.
# Low trade-count diagnostic workbook

The all-stock V1.3 run had 68,743 daily decisions, 23 enterable signals and
18 accepted paths. This is expected from the strict OFactor/XFactor, setup,
reward-risk, liquidity and minute-data gates. Generate the review workbook with:

```bash
platform/nifty_stratlab/.venv/bin/python \
  platform/nifty_stratlab/tools/create_oiis_diagnostic_workbook.py \
  platform/nifty_stratlab/outputs/oiis_cash_daily_research_v1/bc8b50e8-a3b5-4424-bea0-8bb06cbcf6be
```

The workbook is `oiis_diagnostic_review.xlsx` in that run folder. It includes
decision/gate counts, near-threshold rows, per-symbol frequency, all trades,
all reward/adverse ladder rows, regime slices and the two missing minute-data
symbols (`M&M`, `MAXHEALTH`). Do not relax thresholds based only on trade count;
review the `NearThreshold` and `GateFailures` sheets first.
# 30-session swing potential analysis

For each of the 18 accepted paths in run
`bc8b50e8-a3b5-4424-bea0-8bb06cbcf6be`, the maximum minute high over the next 30
available trading sessions was calculated. The result is
`swing_30_session_potential.csv` and the `Swing30DayPotential` sheet in
`oiis_diagnostic_review.xlsx`.

The first exploratory calculation was rejected because duplicate rows in
`nse.fact_eod_prices` can select a wrong instrument for a symbol/date and create
impossible prices. The final calculation uses the continuous minute series
anchored to the actual entry price; it is a hindsight potential measure, not a
guaranteed executable profit.

Final range: best ADANIPOWER +44.96% (gross position potential ₹89,745.55;
2024-06-03); lowest maximum-upside path VEDL +1.61% (₹3,214.78; 2024-07-05).
Median maximum upside was +13.245% across 18 entries.

# H30 V3 formal 30-session opportunity extension (2026-08-07)

The exploratory minute-high calculation above is retained as history but is
superseded for governed comparison by H30 V3, which uses canonical official
daily close. Begin at `docs/h30-v3/README.md`; the contract, code map, exact
commands and acceptance evidence are split into four low-context documents.

Implemented evaluator/ranking/report/database/API/UI and upgraded the OIIS
adapter to `OIIS-CASH-DAILY-RESEARCH-V1.4-H30`. The H30 evaluator is separate
from execution, receives no exit input, and always scans D0..D+29 when mature.
It cannot release capital or rewrite the D0/D+5 path.

Commands executed:

```bash
platform/nifty_stratlab/.venv/bin/pip install -e 'platform/nifty_stratlab[postgres,dev]'
platform/nifty_stratlab/.venv/bin/pytest \
  platform/nifty_stratlab/tests/phase3/test_h30_opportunity_v3.py \
  platform/nifty_stratlab/tests/phase3/test_full_path_ladder_v2.py \
  platform/nifty_stratlab/tests/phase3/test_common_exit_contract.py -q
npm --prefix neon-stock-terminal run --workspace @app/api typecheck
npm --prefix neon-stock-terminal run --workspace @app/web typecheck
npm --prefix neon-stock-terminal run --workspace @app/api build
npm --prefix neon-stock-terminal run --workspace @app/web build
docker exec -i trading-stack-novius2-postgres-1 psql -U trader -d tradingdb \
  -v ON_ERROR_STOP=1 < db/sql/024_h30_opportunity_v3.sql
./scripts/oiis.sh verify \
  platform/nifty_stratlab/outputs/oiis_cash_daily_research_v1/91992dfe-b09b-4c65-b409-d0a2c13fbece
```

Migration 024 was applied twice successfully. Final one-stock acceptance run
`91992dfe-b09b-4c65-b409-d0a2c13fbece` succeeded with one mature H30
observation and exactly 30 checkpoints. Its actual execution sold at I030 on
D0, while H30 continued to its maximum official close on D+27. All six reward
rungs remained true and the inherited ladder invariant remained PASS.

Artifacts are under:
`platform/nifty_stratlab/outputs/oiis_cash_daily_research_v1/91992dfe-b09b-4c65-b409-d0a2c13fbece`.
The UI route is `/backtesting/h30`; API is
`/v1/backtesting/h30/latest`. A one-stock result must remain
`PROVISIONAL_BLOCKED`, never final-ranked.

Validation: 69/69 Python tests passed; Node API/web typechecks and production
builds passed; OIIS verifier reconciled 22 checksummed files. The unrelated
full Node API suite is 56/57 because its `analyticsEventContext` test has a
calendar fixture that treats April 2026 as upcoming even though current date is
August 2026. This existing time-sensitive fixture was documented, not hidden.

# Full OIIS H30 re-evaluation started (2026-08-07)

The all-symbol updated-rule replay is running as
`3f6695e6-e55f-4d12-a672-9208039558e9` with four workers, requested range
`2016-01-01` through `2026-08-05`, and no symbol filter. It was started from
the repository root with:

```bash
dashboard_dsn="$(docker inspect trading-stack-novius2-n50-dashboard-1 \
  --format '{{range .Config.Env}}{{println .}}{{end}}' | sed -n 's/^DATABASE_URL=//p')"
host_dsn="${dashboard_dsn/@postgres/@100.86.108.108}"
host_dsn="${host_dsn%%\?*}"
CONFIRM_FULL_OIIS_REPLAY=YES \
  platform/nifty_stratlab/.venv/bin/python \
  platform/nifty_stratlab/tools/run_oiis_cash_daily_replay.py \
  --database-url "$host_dsn" --start 2016-01-01 --end 2026-08-05 --workers 4
```

Initial monitoring confirmed a CPU-active worker and PostgreSQL reads with
status `RUNNING`; no error was recorded. The runner persists atomically after
all symbols, so intermediate decision/path counts remain zero until commit.
When complete, read the printed `output_dir`, run `./scripts/oiis.sh verify
<output_dir>`, and compare H30 ranking status, coverage, ladder invariants,
charts and the PostgreSQL summary before promoting any strategy.

Completion status for run `3f6695e6-e55f-4d12-a672-9208039558e9`:

- `SUCCEEDED`; requested 2016-01-01 through 2026-08-05.
- 99 symbols, 121,316 daily decisions, 27 accepted paths/trades.
- 27/27 H30 observations mature with 30 checkpoints each.
- Full-path ladder invariant `PASS`; after-tax execution P&L ₹13,026.2505.
- H30 diagnostic score `56.0429`; final rank correctly remains
  `PROVISIONAL_BLOCKED` because certified cost/sector/corporate-action gates
  and the 100-mature-entry gate are not met.
- Missing minute evidence remained limited to `M&M` and `MAXHEALTH`; these
  symbols were skipped rather than given fabricated execution paths.
- Output directory:
  `platform/nifty_stratlab/outputs/oiis_cash_daily_research_v1/3f6695e6-e55f-4d12-a672-9208039558e9`
- `./scripts/oiis.sh verify <output_dir>` passed all 22 checksums and required
  H30 artifacts.

# OIIS low-trade diagnosis (2026-08-07)

Detailed gate analysis is in
`docs/oiis/OIIS_LOW_TRADE_DIAGNOSIS_2026-08-07.md`. The key result is 121,316
decisions → 32 enterable signals → 27 executable paths. The dominant primary
rejections were `NO_OPPORTUNITY` (104,622; 86.24%) and `DO_NOT_CHASE` (12,136;
10.00%). Overlapping gate evidence shows `OFACTOR_BELOW_MINIMUM` on 107,295
rows and `NO_VALID_SETUP` on 101,770 rows. Five enterable signals lacked
usable minute coverage: M&M and MAXHEALTH have no file, while PFC,
SHRIRAMFIN and VEDL signals are after the 2025-08-06 minute-file endpoint.
The generated workbook is `oiis_diagnostic_review.xlsx` in the completed run
folder.

Exact live entry criteria, formulas, thresholds, and decision precedence are
documented in `docs/oiis/OIIS_ENTRY_GATE_CRITERIA.md`. It also records the
important distinction between thresholds present in the JSON configuration and
thresholds that are currently enforced by the engine.
## Numeric OIIS decision flow

The detailed indicator definitions, threshold sequence, actual full-run funnel counts, accepted-signal medians, execution coverage, and ladder/exit interpretation are documented in [OIIS_DECISION_FLOW_NUMERIC_2026-08-07.md](docs/oiis/OIIS_DECISION_FLOW_NUMERIC_2026-08-07.md).
## Three entry-only strategy integration

The supplied EMA61 reclaim, ICE accumulation, and monthly/weekly reversal strategies are integrated through `platform/nifty_stratlab/tools/run_three_entry_only_replay.py`. Their rules, shared exit mapping, smoke result, and full-run command are documented in [THREE_ENTRY_ONLY_STRATEGIES_INTEGRATION.md](docs/strategies/THREE_ENTRY_ONLY_STRATEGIES_INTEGRATION.md).

## NIFTY 50 daily Yahoo regime ingestion (2026-08-08)
- Script: `platform/nifty_stratlab/tools/ingest_nifty50_yfinance_regime.py`
- Migration: `db/sql/025_nifty50_yfinance_daily_regime.sql`
- PostgreSQL table: `strategy_eval.nifty50_daily_regime` (one row per NIFTY trading date).
- Excel/CSV outputs: `platform/nifty_stratlab/outputs/nifty50_yfinance_regime/`.
- Run: set `DATABASE_URL` (or `TRADING_DATABASE_URL`) and execute the script; it is idempotent/upsert-based and never deletes existing rows.
- Rules and examples: `platform/nifty_stratlab/docs/NIFTY50_YFINANCE_REGIME_INGESTION.md`.

## NIFTY 500 stock daily Yahoo regime ingestion (2026-08-08)
- Script: `platform/nifty_stratlab/tools/ingest_nifty500_yfinance_regime.py`.
- PostgreSQL table: `strategy_eval.stock_daily_regime`, keyed by `(stock_name, trade_date)`.
- The current NSE NIFTY 500 list is fetched from the NSE archive and symbols are mapped to `<SYMBOL>.NS`.
- Excel is split into `DAILY_1`, `DAILY_2`, etc. because a single Excel sheet cannot exceed 1,048,576 rows.
- `--csv-input <file>` reloads an existing CSV into PostgreSQL without refetching Yahoo data.
- Detailed rules: `platform/nifty_stratlab/docs/NIFTY500_YFINANCE_REGIME_INGESTION.md`.

## Global market daily regimes (2026-08-08)
- Script: `platform/nifty_stratlab/tools/ingest_global_yfinance_regime.py`.
- Table: `strategy_eval.global_market_daily_regime`, keyed by `(instrument_name, trade_date)`.
- Instruments: `CRUDE_OIL`, `GOLD`, `USD_INR`, `DOW_JONES`, `INDIA_VIX`.
- Outputs: `platform/nifty_stratlab/outputs/global_yfinance_regime/`.
- Detailed ticker/rule reference: `platform/nifty_stratlab/docs/GLOBAL_MARKET_YFINANCE_REGIME_INGESTION.md`.

## Universal Strategy Evaluation V2 (2026-08-08)

- Governing source reviewed completely: `/home/novius2/NIFTY50/Universal-Evalaution/UNIVERSAL_STRATEGY_EVALUATION_MASTER_PROMPT_V2.0.md` and its usage guide.
- Main evaluator: `platform/nifty_stratlab/tools/evaluate_strategy_universal.py`.
- Future-run wrapper: `platform/nifty_stratlab/tools/run_with_universal_evaluation.py`; this runs the backtest first and creates the universal artifacts only after a zero exit code.
- Policy: `platform/nifty_stratlab/config/evaluation/universal_strategy_evaluation_v2.json`.
- Database migration: `db/sql/028_universal_strategy_evaluation.sql`.
- Operating guide: `platform/nifty_stratlab/docs/UNIVERSAL_STRATEGY_EVALUATION_V2_IMPLEMENTATION.md`.
- Default output is one detailed Excel workbook and one consolidated `<STRATEGY>_Trades.csv` for all stocks in the run. Do not create per-stock trade-report folders.
- Use `--authoritative-exit` only when the supplied `exit_reason` is owned by the versioned strategy. Never use it for entry-only/shared-RoE scenario exits.
- Smoke command:
  `platform/nifty_stratlab/.venv/bin/python platform/nifty_stratlab/tools/evaluate_strategy_universal.py --input-dir platform/nifty_stratlab/outputs/OIIS_49_FACTOR_ANALYSIS_BUNDLE_2026-08-07/results/o70_x70 --strategy-name OIIS_O70_X70 --strategy-version 2026-08-07 --archetype ENTRY_ONLY --output-dir platform/nifty_stratlab/outputs/universal_evaluation_v2/OIIS_O70_X70`
- Validated output: `platform/nifty_stratlab/outputs/universal_evaluation_v2/OIIS_O70_X70/`; 137 trade rows, 25 Excel sheets, DOCX, JSON, CSV, charts, SHA catalogue and ZIP.
- Correct fail-closed result: `NOT_SCORABLE_METHOD_FAILURE`. Exit authority, finite-capital daily equity and chronological OOS evidence were not supplied, so no numeric score or portfolio-return claim is allowed.
- Tests: `platform/nifty_stratlab/.venv/bin/python -m pytest platform/nifty_stratlab/tests/phase3/test_universal_evaluation.py platform/nifty_stratlab/tests/phase3/test_full_path_ladder_v2.py platform/nifty_stratlab/tests/phase3/test_h30_opportunity_v3.py platform/nifty_stratlab/tests/phase3/test_rules_of_engagement.py` -> 24 passed.

## OIIS component DOE and regime integration (2026-08-08)

- Extracted and reviewed `OIIS-DOE/OIIS_FACTOR_DOE_COMPLETE_DELIVERY_V1.0.zip`; archive integrity passed. Governing matrix contains 147 registered trials.
- Do not call the prior 49 O/X threshold combinations factors. Component DOE covers the nine actual OFactor and nine actual XFactor components. FFactor remains undefined.
- Engine update: `src/nifty_stratlab/oiis/engine.py` accepts governed fraction/percentage mixture weights and returns component weights plus weighted contributions.
- Runner: `platform/nifty_stratlab/tools/run_oiis_component_doe.py`.
- Database migration: `db/sql/029_oiis_component_doe.sql`.
- Full implementation and runbook: `platform/nifty_stratlab/docs/OIIS_COMPONENT_DOE_V1_IMPLEMENTATION.md`.
- Regime joins use `strategy_eval.stock_daily_regime`, `strategy_eval.nifty50_daily_regime` and `strategy_eval.global_market_daily_regime`; retained indicator positions include RSI14, volatility, 21-day return, trend score and distance from SMA20/SMA50.
- Default output remains one consolidated `trades.csv` across stocks/trials, plus `component_event_scores.csv` and one detailed Excel workbook in the same run folder.
- Successful acceptance run: `platform/nifty_stratlab/outputs/oiis_component_doe_v1/5a4494f1-4737-43ec-87fa-989fbb9e1835` for RELIANCE, 2024-01-01 through 2025-12-31, baseline + O_MRS ablation + X_SIS ablation.
- Acceptance counts: 3 trials, 498 decisions/trial, 40,338 component-event rows, 3 scenario trades; PostgreSQL status `SMOKE_SUCCEEDED`.
- The test is not factor-ranking evidence: only one accepted trade per treatment. Proceed to Stage 0 multi-stock baseline reconciliation before the 147-trial DOE.

### Full-universe DOE launch (2026-08-08)

- Runner now supports `--all-stocks` (all symbols in `strategy_eval.stock_daily_regime`) and `--all-trials` (all 147 governed matrix rows), with consolidated per-run CSV artifacts rather than per-stock folders.
- Validation command launched:
  `pw=$(grep '^POSTGRES_PASSWORD=' /home/novius2/trading-stack/.env | cut -d= -f2- | tr -d '\r'); export DATABASE_URL="postgresql://trader:${pw}@100.86.108.108:5432/tradingdb"; platform/nifty_stratlab/.venv/bin/python platform/nifty_stratlab/tools/run_oiis_component_doe.py --all-stocks --start 2024-01-01 --end 2025-12-31 --max-trials 3`
- Live validation output folder: `platform/nifty_stratlab/outputs/oiis_component_doe_v1/dfc02ea6-27cc-4ad1-b8fc-0512a5869662`; process is monitored by the active terminal session. It writes consolidated `component_event_scores.csv`, `trades.csv`, target/adverse events, decision component events, trial summary, factor effects and regime performance.
- Actual minute CSV inventory is 100 files under `/home/novius2/data/nifty-50-minute-data/aaditya555/NIFTY50`; the PostgreSQL daily regime universe is 500 symbols. All 500 receive daily/component DOE evaluation; minute-level path evidence is available only where a matching CSV exists and is never fabricated.
- After validation completes without errors, launch the full matrix with `--all-stocks --all-trials` using the same command and archive the run folder. Full component-event output is intentionally large.
- Code commit pushed to `DEV_PM_CODE`: `877d948`.
# Current OIIS DOE milestone

The corrected OIIS baseline and complete 18-component screening workflow is documented in [docs/nifty-stratlab/OIIS_18_COMPONENT_SCREENING_RUNBOOK.md](docs/nifty-stratlab/OIIS_18_COMPONENT_SCREENING_RUNBOOK.md). Use `./scripts/oiis_doe.sh status` before starting or resuming work. Do not optimise weights or O/X aggregate thresholds in this milestone.

## 2026-08-08 completed OIIS screening execution

- Branch: `DEV_PM_CODE`.
- Recovery branch: `recovery/pre-oiis-18-component-screening-20260808`.
- Experiment: `OIIS18_20260808T171037Z`.
- Output: `platform/nifty_stratlab/outputs/oiis_complete_screening_v2/OIIS18_20260808T171037Z`.
- Stable handoff ZIP: `OIIS_COMPLETE_18_COMPONENT_SCREENING_HANDOFF_FINAL.zip` in the experiment output directory. The timestamped authoritative source path, exact size and SHA-256 are stored in `state.json` under `steps.export`; verify again with `sha256sum` and `unzip -tq` after any metadata refresh.
- Frozen feature evidence: 226,575 stock-date decisions, 497 symbols, 2024-01-01 through 2025-12-31.
- Minute evidence: 100 files and 89,243,241 rows; 99 admitted and HDFCLIFE rejected under the >=1% malformed-OHLC policy. Admitted-source common range is 2024-11-13 through 2025-08-06.
- Corrected baseline: deterministic hash `db2c379fefed9e8cb15fb206a15c2e42f1cc7b9496edd9f0cde00392dc26585e`; 28,300 O-qualified, 120 enterable, 22 executed, INR 8,560.9558 total NLV P&L, 40.9091% clean I030-before-A050 and 95.4545% D+5 success.
- Baseline mode A: INR 8,560.9558 NLV P&L and -2.3280% daily total-NLV maximum drawdown.
- Baseline mode B: INR 8,560.9558 NLV P&L and -1.4565% daily total-NLV maximum drawdown.
- D+5 diagnostic portfolio: INR -19,504.3074, clearly separated from the authoritative target-only exit.
- Completed: 18 primary ablations, 13 material neutral-at-50 sensitivities and 3 focused double-off factorial cells; 35 governed trial rows total.
- MRS: `RETAIN_PROVISIONALLY`, primary influence 54.7247/100, net benefit 59.7504/100 and evidence confidence only 2.75/100.
- SIS/TCS: `UNRESOLVED`; their single-ablation economics are identical and the 2x2 interaction has only 15 effective paths.
- CCS, TSQ and IOQ: `NOT_ESTIMABLE`; each is static in the full 226,575-row component event table.
- O-LTS/X-LSQ: identical on 100% of decisions with correlation 1.0; redundancy remains a hypothesis, not removal authority.
- Chronology: zero valid outer folds; one descriptive non-compliant block; final holdout not validly evaluable and prospective 60-session shadow pending.
- Promotion blockers: one repeated historical constituent panel (`BLOCKED_LEAKAGE`) and corporate-action facts beginning only 2026-02-20 (`BLOCKED_DATA`).
- Tests: all `platform/nifty_stratlab/tests` passed (91 tests); focused Phase 3 suite passed (58 tests).
- Disposable database: migration `db/sql/030_oiis_doe_v2.sql` applied idempotently to `oiis_doe_test`; export persisted 35 trials, 108 factor-effect rows and 375 artifact catalogue rows.

Commands used are reproduced in the ZIP at `18_RUN_COMMANDS.md`. The latest live logs are under the experiment `logs/` directory. Do not promote, optimise weights, or optimise aggregate O/X thresholds until point-in-time universe and corporate-action blockers are repaired and the study is rerun.

## OIIS all-signal O=0/X=1 diagnostic capture (2026-08-08)

- Purpose: create an uncensored dataset for later OFactor/XFactor threshold and component-sensitivity analysis. `O=0` and `X=1` are diagnostic floors, never a proposed live configuration. FFactor is not defined in the accepted engine, so the user's “F=1” instruction is represented by the execution/XFactor floor.
- Run ID: `22808cf7-c0b3-4beb-9420-6b9e2b40f7ac`.
- Output: `platform/nifty_stratlab/outputs/oiis_all_signal_capture_v1/22808cf7-c0b3-4beb-9420-6b9e2b40f7ac`.
- Requested period: 2023-01-01 through 2026-08-07. Actual signal coverage: 2023-01-02 through 2026-08-06.
- Universe: 499 eligible stocks from the 500-stock PostgreSQL regime universe. TMPV remains excluded because of the previously governed demerger exception.
- Source: 536 files/20 GiB at `/home/novius2/data/algo-trading-data-nifty-100-data-with-indicators`; 496/499 symbols resolved to base `_minute.csv` files. CIEINDIA, JSWDULUX and PFOCUS retain daily/H30 evidence but carry `MINUTE_FILE_NOT_FOUND` for minute paths.
- Result: 388,240 stock-date observations and 242 columns. Minute path status: 353,822 complete, 31,594 absent entry sessions, 1,592 missing minute sources, 733 incomplete entry sessions and 499 no-next-session rows.
- Master artifacts: `OIIS_ALL_SIGNAL_MASTER.parquet` (274 MiB), `OIIS_ALL_SIGNAL_MASTER.csv.gz` (249 MiB), `OIIS_ALL_SIGNAL_EXECUTIVE_SUMMARY.xlsx` and `OIIS_ALL_SIGNAL_REGIME_SUMMARY.csv`.
- Indicator fields include RSI14, Williams %R14, EMA61 and close distance, Bollinger 20/2 levels and position, stochastic FastK/SlowK, volume/SMA20/EMA20/EMA60 and ratios, MACD line/signal/histogram, all long/short O and X component values and weighted contributions, gates, Nifty/Bank Nifty/VIX and CRUDE_OIL/DOW_JONES/GOLD/INDIA_VIX/USD_INR context.
- Outcomes independently retain intraday +0.3/+0.5/+0.7, D0-D5 +1/+2/+5, H30 +1/+2/+5/+10/+20, the full adverse ladder, timing, MFE/MAE, and Nifty-relative returns. These are path diagnostics with no early exit and no realised-P&L claim.
- PostgreSQL: `oiis_research.all_signal_run`, partitioned parent `oiis_research.all_signal_observation`, 44 monthly `all_signal_observation_YYYYMM` partitions and latest-run view `oiis_research.all_signal_latest`. Exactly 388,240 production research rows reconciled after an 866-row disposable database smoke.
- Warm-up gaps are not fabricated: RSI14 1,375 nulls; Williams %R14 1,276; EMA61 6,132; MACD 2,464. Use `data_quality_score`/`data_permission` and explicit null checks in analysis.
- Validation: RELIANCE smoke produced 866 rows/242 columns and 800 complete minute paths. Full uniqueness, observation-hash completeness, target-ladder monotonicity and PostgreSQL reconciliation passed. Entire project suite: 94 passed.
- Implementation: `platform/nifty_stratlab/tools/run_oiis_all_signal_capture.py`; wrapper `scripts/oiis_all_signal_capture.sh`; migration `db/sql/031_oiis_all_signal_capture.sql`; detailed guide `platform/nifty_stratlab/docs/OIIS_ALL_SIGNAL_CAPTURE_V1.md`; tests `platform/nifty_stratlab/tests/phase3/test_oiis_all_signal_capture.py`.

Exact commands:

```bash
./scripts/oiis_all_signal_capture.sh init --start 2023-01-01 --end 2026-08-07
./scripts/oiis_all_signal_capture.sh run --workers 1 --symbol RELIANCE --start 2023-01-01 --end 2026-08-07
./scripts/oiis_all_signal_capture.sh run --workers 12 --start 2023-01-01 --end 2026-08-07
./scripts/oiis_all_signal_capture.sh consolidate
POSTGRES_DB=oiis_doe_test ./scripts/oiis_all_signal_capture.sh load-db
./scripts/oiis_all_signal_capture.sh load-db
./scripts/oiis_all_signal_capture.sh status
platform/nifty_stratlab/.venv/bin/python -m pytest platform/nifty_stratlab/tests -q
```

The first disposable COPY exposed and then verified fixes for a column-count mismatch and a missing terminal-row hash. The failed COPY transactions rolled back; no partial database evidence survived. Consolidation initially exposed Arrow null/string inference across sparse new-listing fragments; the final typed pandas union corrected it without rerunning or altering source paths.

## Universal PostgreSQL paper-trading service (2026-08-09)

- Versioned source: `services/paper_trading`; stack overlay: `compose/compose.paper-trading.yml`; runtime copy: `/home/novius2/trading-stack/services/paper_trading`.
- This is PAPER-only. Startup requires `PAPER_TRADING_ONLY=true`, the public API rejects `environment=LIVE`, and there is no broker adapter or dormant live execution path.
- Architecture: one image with `paper-api`, `paper-monitor-worker`, `paper-webhook-worker`, `paper-scheduler`, and one-shot `paper-migrate`. PostgreSQL is both system of record and durable work queue.
- Source market contract verified on the live database: `public.bars_1m(ts, exchange, symbol_token, open, high, low, close, volume, source, created_at, oi)` and `public.instruments`. Paper state is additive and isolated in schema `paper_trading`.
- Live migration: `001_init`; 56 tables/views are present. The application records requests, idempotency, groups/legs, orders/fills, positions, independent targets, 5/30-session observations, ledgers, audit events, cursors, summaries, outbox attempts and dead letters.
- Strategy integration: POST the universal schema in `services/paper_trading/schemas/inbound/trade-intent-v1.schema.json` with bearer auth and a stable `Idempotency-Key`. Start with `examples/requests/01_oiis_long_stock.json`; details are in `README.md` and `docs/api-contracts.md`.
- Actual execution and analytical evidence are separate. Intraday 0.3/0.5/1% and swing 1/3/5% tracks are independently evaluated; all targets crossed in a bar are retained; analytical tracks continue after the actual position closes; 5- and 30-session paths record MFE, MAE, drawdown and censoring.
- Cash equities and atomic or incrementally assembled multi-leg options are supported. A group closes only after every leg has zero remaining quantity and no active orders; option group valuations require synchronous valid marks and an explicit percentage denominator.
- Decimal/NUMERIC financial logic separates gross P&L, itemised costs, net-before-tax, the configurable 35% positive-profit management provision and net-after-tax. Analytical profits are marked hypothetical and never summed as realised portfolio profit.
- Webhooks use a transactional outbox, CloudEvents payloads, HMAC-SHA256, Basic authentication, retry/backoff, dead letters and replay. The configured production URL currently returns n8n 404: `POST codex-paper-trade` is not registered/active. Import and activate `services/paper_trading/n8n/workflows/paper-trading-events-v1.json`; configure Basic auth and `PAPER_WEBHOOK_SIGNING_SECRET`; then replay retained events.
- Live services: `trading-stack-novius2-paper-api-1`, `-paper-monitor-worker-1`, `-paper-webhook-worker-1`, and `-paper-scheduler-1`. API binds only to `127.0.0.1:18088`; PostgreSQL exposure was not changed.
- Runtime secrets are in `/home/novius2/trading-stack/.env.paper-trading`, mode 0600, and must never be committed or echoed. The repository contains only `.env.example` and deterministic test credentials.
- Start/update commands:
  `cd /home/novius2/trading-stack && docker compose -p trading-stack-novius2 -f docker-compose.yml -f compose/compose.paper-trading.yml --profile tools run --rm --no-deps paper-migrate`
  then `docker compose -p trading-stack-novius2 -f docker-compose.yml -f compose/compose.paper-trading.yml up -d --build --no-deps paper-api paper-monitor-worker paper-webhook-worker paper-scheduler`.
- Verify commands: `curl -fsS http://127.0.0.1:18088/health/ready`; `docker compose -p trading-stack-novius2 -f docker-compose.yml -f compose/compose.paper-trading.yml exec paper-api papertrade reconcile --account paper-main`; query `paper_trading.v_open_trade_groups`, `v_trade_execution_performance`, `v_target_track_results`, `v_webhook_delivery_health`, and `v_data_freshness`.
- Test command: from `services/paper_trading`, start its disposable PostgreSQL with `docker compose up -d postgres mock-n8n && docker compose run --rm paper-migrate`, then run `TEST_DATABASE_URL=postgresql://paper:paper-test-only@127.0.0.1:15432/papertrade ./scripts/test.sh`.
- Verified gates: 18 tests passed against PostgreSQL 16, Ruff passed, mypy passed, 84% overall meaningful coverage, dependency audit found no known vulnerabilities, Docker image build passed, internal API readiness passed, monitor-once passed, and live reconciliation found zero invalid closed groups.
- Benchmark: 187,500 bars for 500 symbols and 562,500 target evaluations completed in 0.7735 seconds on the local CPU (242,420 bars/sec; 727,260 target evaluations/sec; 449,180 KiB maximum RSS). This is a compute benchmark, not a production PostgreSQL soak test.
- Least-privilege role guidance is in `services/paper_trading/migrations/roles.example.sql`. Review and set passwords out-of-band before applying; do not replace the deployed database role without a coordinated credential rotation.

### n8n activation and replay verification (2026-08-09)

- The production n8n endpoint is now active and accepted a signed paper event with HTTP 200.
- Replay initially exposed an abandoned-lease/attempt-number defect. `papertrade replay-dead-letters` now preserves delivery history; the webhook worker requeues expired `PROCESSING` leases and chooses the next unused attempt number.
- After rebuilding the API and webhook worker, all four retained events were reclaimed as attempt 2 and delivered HTTP 200. The live outbox is fully `DELIVERED` with no stuck rows.
- The service regression gate remains green: 18 PostgreSQL-backed tests, Ruff, mypy and 84% coverage.

## Deployed trading-stack source reconciliation (2026-08-09)

- `/home/novius2/trading-stack` is the deployed runtime directory and is intentionally not a Git checkout. Its canonical, secret-free source is this repository on branch `DEV_PM_CODE`.
- Reconciled the previously runtime-only NIFTY LargeMidcap 250 SmartAPI collector, three-year resumable daily backfill, F&O plan, monthly `YYYY_MM` partitions and consolidated equity webhook forwarder into Git.
- Never copy runtime `.env`, `.env.collector.runtime`, `.env.paper-trading`, `config/config.yaml`, `state/OpenAPIScripMaster.json`, logs, caches or generated data into Git. Only `config.example.yaml` and documented placeholders are versioned.
- Universe evidence: 250 active equities and nine indices. Current active subscriptions are 250 EQUITY, 379 FUT, 162 OPTIDX and 2,200 OPTSTK. The latest derivative plan contains 2,953 rows: 2,575 active and 378 capacity-dropped rows retained for REST rotation.
- Daily-history evidence: 198,852 rows for 259 distinct tokens from 2023-01-09 through 2026-08-07. Backfill resumes per token via `LatestBar1DDate`.
- Storage evidence: 33 current monthly child relations use readable `_YYYY_MM` names. The migration preserves recovery originals and validates row counts before cutover.
- Collector webhook is configured only through ignored `STOCK_WEBHOOK_URL` and `STOCK_WEBHOOK_ENABLED`. It sends one symbol-sorted, equity-only JSON batch after a successful primary quote cycle; failures never roll back database persistence.
- Relevant implementation files: `cmd/collector/stock_webhook.go`, `cmd/collector/tasks.go`, `internal/config/config.go`, `internal/store/partitions.go`, `scripts/update_nifty250_universe.py`, and `scripts/migrate_timeseries_monthly_partitions.sql`.
- Full operations and evidence: `docs/worklogs/nifty250-smartapi-cash-fno-history.md`, `docs/worklogs/stock-quote-webhook-forwarding.md`, `docs/adr/ADR-013-nifty250-smartapi-cash-fno-history.md`, and `docs/adr/ADR-014-readable-monthly-timeseries-partitions.md`.
- Verification run: `go test ./...` passed; the universe refresh script compiled; base/core and paper Compose configurations parsed; collector, PostgreSQL and all four paper-trading services were healthy; collector restart count was zero; paper API readiness and migration `001_init` passed.
- Repeat validation:
  `cd /home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026 && go test ./... && python3 -m py_compile scripts/update_nifty250_universe.py`
  and from `/home/novius2/trading-stack`: `docker compose --env-file .env -p trading-stack-novius2 -f compose/compose.base.yml -f compose/compose.core.yml config --quiet`.

## OIIS Live daily selection, paper entry and dashboard (2026-08-09)

### Authoritative outcome

- Accepted source: `/home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026`, branch `DEV_PM_CODE`; deployed mirror: `/home/novius2/trading-stack`.
- Reviewed every supplied file under `/home/novius2/NIFTY50/OLLS-LIVE`: the implementation prompt, JSON policy, DOCX methodology and XLSX watchlist fixture.
- Policy ID: `OIIS_DAILY_SELECTION_INTRADAY_ENTRY_V1.0`. HIGH/MEDIUM/LOW is daily screening only. Automatic trade permission additionally requires canonical O>=74 and X>=76.
- Daily operational admission requires DQ>=85, `FULL` permission and no unresolved hard gate. An initially over-broad implementation omitted the hard-gate check and produced 489 recent candidates. That evidence is superseded, not deleted. The corrected regression exactly reproduces 18 rows for 3–6 August: 1 HIGH, 11 MEDIUM, 6 LOW; INTELLECT and OLAELEC are the two canonical rows.
- No minute source contains INTELLECT or OLAELEC for those signal dates. Both recent execution paths are explicit `ENTRY_DATE_AFTER_SOURCE_END` skips. Never convert them into assumed entries.
- Fresh 7 August evaluation covered 500 stocks and selected zero valid daily candidates after the correction. The generated 10 August watchlist is therefore empty. The UI may add a monitor-only row or an explicit paper-only operator override; it must not invent an automatic candidate.

### Entry and exit contract

- The worker runs at/after 08:40 Asia/Kolkata on weekdays and catches up after restart. It chooses the latest completed daily evidence and stores the list for that trade date.
- The collector merges every active OIIS list symbol into its priority subscription set. Current OIIS subscription count is zero because the corrected 10 August list is empty.
- A permitted row enters only on the first completed one-minute observation where RSI(14)<30 and Williams %R(14)<-80, filled at the next eligible minute open.
- `UNIQUE(policy_id,trade_date,symbol)` plus paper API idempotency guarantees one entry per stock per day across restarts/workers. The same stock may open a separate position on a later date.
- Actual exit remains I030 (+0.30%) on D0; if missed, S100 (+1%) begins on D+1. There is no stop, forced close, D+5 timeout or run-end liquidation.
- Paper migration `002_target_lifecycle` stores `INTRADAY` versus `SWING` on execution target rules. The monitor filters by lifecycle, so S100 cannot execute on D0.
- Diagnostic I030/I050/I070, S100/S200/S500, adverse, D+5 and H30 paths remain independent and continue after actual close.

### Data and schema

- Additive migration: `db/sql/032_oiis_live.sql`; runner `scripts/db_migrate_all.sh` now includes SQL 025–032.
- Durable schema: `oiis_live.policy_version`, `selection_run`, `daily_candidate`, `watchlist_item`, `intraday_evaluation`, `entry_claim`, `command_queue`, `service_heartbeat`, `error_outbox`, `historical_run`, `historical_trade`, plus `v_current_watchlist` and `v_service_diagnostics`.
- Source coverage verified: `nse.fact_eod_prices` 2021-03-08 through 2026-08-06; `strategy_eval.stock_daily_regime` through 2026-08-07 for 500 stocks; `public.bars_1m` through 2026-08-08.
- Do not expose a Docker socket to the UI. `/strategy/oiis-live` shows application heartbeats, source watermarks, durable queue counts, paper states and error delivery. Use `./scripts/oiis_stack_status.sh` for privileged container status.

### Three-year corrected review

- Final artifacts: `reports/oiis-live/20260809/full-history/` and `recent-week/`; primary narrative: `reports/oiis-live/20260809/EXECUTIVE_REVIEW.md`.
- Requested 2023-08-01 through 2026-08-07: 2,485 daily candidates, 130 canonical candidates, 115 triggered paths, 97 traded symbols, 106 I030 actual closes and 9 later S100 closes; no open path at the available end.
- Current-cost-profile scenario: gross ₹83,142.02; charges ₹33,611.03; net before provision ₹49,530.99; 35% management provision ₹17,335.85; net after provision ₹32,195.14. This is unconstrained path economics, not a finite-capital return.
- Independent hit rates: I030 92.17%, I050 87.83%, I070 79.13%, D+5 S100 93.91%, S200 84.35%, S500 57.39%.
- Median H30 MFE 11.13%; maximum 57.86%. Median H30 MAE -6.76%; worst -33.79%. Median actual holding is 10 minutes; maximum is 41 trading sessions. These drawdown/capital-lock findings are essential because the strategy has no stop or timeout.
- Nifty regimes are present for all 115 trades: 58 SIDEWAYS, 37 TRANSITION and 20 UPWARD. VIX: 88 LOW, 24 NORMAL and 3 HIGH; HIGH is insufficiently sampled. Historical stock-regime mapping is missing for 93 trades, so stock-regime attribution is not estimable and is never fabricated.
- Final Postgres evidence run: `49657e90-ba0e-4cfa-b295-da96a3d2949b`; 115 rows; result hash `80f588ab1763d2aa666ba75e0f0c8eea1bdcc56ce4a4e8394b2a4a08a8c4f267`.
- `run_oiis_live_backtest.py --persist-existing` provides restart-safe artifact-to-Postgres persistence after an export succeeds. It normalises missing regimes to JSON null and rejects non-standard NaN JSON.

### UI, collector, paper and alerts

- UI/API: `/strategy/oiis-live`, `/v1/oiis-live/dashboard`, CRUD `/watchlist`, and durable `/commands`. Authentication remains mandatory. A real authenticated create/patch/delete monitor-only smoke returned 201/200/204; the soft-deleted smoke row is hidden from the active list.
- OIIS container: `services/oiis_live`; Compose overlay `compose/compose.oiis-live.yml`; non-root, read-only filesystem, PAPER-only, separate health check and retrying error outbox.
- SmartAPI dynamic list: `internal/store/postgres.go` and `cmd/collector/subscriptions.go`. Generated rows and manual active rows are collected even when entry is disabled, so evidence exists before permission changes.
- Error hook contract is Mattermost-compatible: top-level `text`, structured evidence under `props.oiis_error`. The synthetic `SyntheticVerification` event was durably stored and reached `DELIVERED` in one attempt.
- The paper API is live/ready with migration `002_target_lifecycle`. Current queue: zero pending paper webhooks and zero pending OIIS errors. Historical paper dead letters from earlier endpoint testing are preserved for audit.

### Verification actually executed

- OIIS unit tests: 7 passed.
- OLLS supplied regression: exact 18 candidates, exact 1/11/6 level split, exact two canonical symbols.
- Paper unit regression: 12 passed; disposable PostgreSQL integration: 4 passed. These specifically include independent target ladders and D+1 swing lifecycle.
- Collector: `go test ./internal/store ./cmd/collector` passed; live collector healthy and its consolidated stock webhook continues returning HTTP 200.
- API and web TypeScript production build passed. Authenticated dashboard smoke returned 200 with trade date 2026-08-10, freshness and queue payloads. Unauthenticated access returned the expected 401.
- OIIS image and N50 image builds passed. Live OIIS, collector, PostgreSQL and paper API are healthy; paper monitor/webhook/scheduler are running; N50 `/health` reports `ok=true`, `ready=true`, DB connected.
- OIIS error delivery passed. Paper reconciliation has no duplicate OIIS entries and no accepted entry without a group.
- NPM reported 13 dependency advisories (8 moderate, 3 high, 2 critical). Do not run an unreviewed major-version `npm audit fix`; schedule a separate dependency-upgrade branch and full UI regression.

### Exact safe operations

```bash
cd /home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026
./scripts/db_migrate_all.sh
docker build -t trading-stack-oiis-live:1.0.0 -f services/oiis_live/Dockerfile .
./scripts/oiis_stack_status.sh

docker compose -p trading-stack-novius2 --env-file /home/novius2/trading-stack/.env \
  -f /home/novius2/trading-stack/docker-compose.yml \
  -f /home/novius2/trading-stack/compose/compose.paper-trading.yml \
  -f /home/novius2/trading-stack/compose/compose.oiis-live.yml \
  up -d --no-build oiis-live

docker exec trading-stack-novius2-oiis-live-1 \
  oiis-live select --signal-date 2026-08-07 --trade-date 2026-08-10
docker exec trading-stack-novius2-oiis-live-1 oiis-live monitor-once --trade-date 2026-08-10 --no-submit
docker exec trading-stack-novius2-oiis-live-1 oiis-live reconcile
```

Always pass `-p trading-stack-novius2`. Omitting the project name creates a different Compose identity. One attempted deployment demonstrated this and failed safely on the occupied PostgreSQL port; only its newly created stopped containers were removed. The corrected deployment reused the existing named volume and the database reconciled normally.

## N50 dashboard base-path incident and durable fix (2026-08-09)

- Symptom: `/n50/strategy/oiis-live` returned HTML, but the browser could not
  start the application because the HTML referenced `/assets/index-*.js`.
- Root cause: `trading-stack-n50-dashboard:latest` had been rebuilt with a
  direct `docker build`.  That bypassed the Compose arguments
  `VITE_BASE_PATH=/n50/`, `VITE_API_BASE_URL=/n50` and `VITE_WS_URL=/n50`.
- Runtime recovery command:

```bash
docker compose -p trading-stack-novius2 \
  --env-file /home/novius2/trading-stack/.env \
  -f /home/novius2/trading-stack/docker-compose.yml build n50-dashboard
docker compose -p trading-stack-novius2 \
  --env-file /home/novius2/trading-stack/.env \
  -f /home/novius2/trading-stack/docker-compose.yml \
  up -d --no-deps --no-build n50-dashboard
```

- Durable command: run `./scripts/deploy_n50_dashboard.sh` from the accepted
  repository.  It performs the correct Compose build/deploy, waits for health,
  requires the main asset to use `/n50/assets/`, and fetches that asset through
  the nginx route before returning success.
- Post-recovery verification: container health was `healthy`; `/health`
  reported ready; `/n50/strategy/oiis-live`, the main `index-*.js` bundle, the
  lazy `OiisLivePage-*.js` chunk and its CSS all returned HTTP 200.
- The currently verified public route is
  `https://n50.nifty50today.co.in/n50/strategy/oiis-live`; its HTML and all
  three application assets above returned HTTP 200 through Cloudflare.
- Never use a direct production `docker build` for `n50-dashboard`.  An internal
  health check alone cannot detect this client-side base-path failure.

## OIIS dashboard anonymous-read 401 repair (2026-08-09)

- After the asset-path repair, an unauthenticated browser could render the
  application shell but `GET /n50/v1/oiis-live/dashboard` returned
  `401 AUTH_REQUIRED`.  The OIIS dashboard route had been registered after the
  global `/v1` authentication middleware.
- `registerOiisLivePublic` now registers only the read-only dashboard endpoint
  before the global guard and explicitly emits `Cache-Control: no-store`.
- POST/PATCH/DELETE watchlist operations and POST operational commands remain
  registered after the guard.  Anonymous mutation probes still return 401 and
  create no database row.
- Rebuilt and redeployed with `./scripts/deploy_n50_dashboard.sh`.  The
  following probes all passed through both local nginx and the public
  Cloudflare hostname:

```bash
curl -fsS http://127.0.0.1:19090/n50/v1/oiis-live/dashboard
curl -fsS https://n50.nifty50today.co.in/n50/v1/oiis-live/dashboard
curl -fsS https://n50.nifty50today.co.in/n50/strategy/oiis-live
```

- Verified response: HTTP 200 with policy
  `OIIS_DAILY_SELECTION_INTRADAY_ENTRY_V1.0`.  The dashboard container is
  `healthy` with zero restarts.
- API TypeScript type-check and production build passed.  The full API suite
  passed all 57 tests after replacing a stale hard-coded April 2026 “upcoming”
  event fixture with deterministic dates relative to test execution.

## Stock Selection decision workspace redesign (2026-08-09)

- The public route is
  `https://n50.nifty50today.co.in/n50/strategy/oiis-live`; the sidebar route is
  **Backtesting > Stock Selection**.
- The old page appeared empty because the endpoint returned only selected
  watchlist rows.  It now also returns the full selection funnel, the top 15
  near misses, rejection-reason counts and the latest completed historical run.
- Current verified decision evidence for trade date 2026-08-10: 500 evaluated,
  500 data-quality passes, 40 OFactor passes, 21 XFactor passes, zero hard-gate
  clears and zero selected.  This is a governed `NO TRADE DECISION`, not missing
  data.
- The page and its surrounding header/sidebar use a coherent light theme on
  this route.  It includes the funnel, near-miss table, rejection pressure,
  actionable watchlist, operator tools, three-year context and system health.
  Anonymous users see read-only data and a sign-in callout; mutations remain
  protected.
- A mobile overflow defect caused by the 900px evidence table was fixed by
  containing horizontal scrolling inside the table panel.  The final iPhone 12
  capture is 1170 physical pixels wide rather than the erroneous 2868 pixels.
- Matomo is disabled unless its base URL and site ID are explicitly configured.
  Runtime production/stage Matomo variables were cleared because no configured
  Matomo container is running.  Clarity and Cloudflare telemetry endpoints were
  added to CSP.  No secret or `.env` content was committed.
- Verification run:

```bash
cd /home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026/neon-stock-terminal
npm run typecheck --workspace apps/api
npm run typecheck --workspace apps/web
npm run build --workspace apps/api
npm run build --workspace apps/web
cd /home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026
./scripts/deploy_n50_dashboard.sh
cd tools/playwright
PLAYWRIGHT_BASE_URL='https://n50.nifty50today.co.in/n50' \
PLAYWRIGHT_OUTPUT_DIR='output/playwright/oiis-live-verified' \
PLAYWRIGHT_ROUTES_JSON='[{"slug":"oiis-live","path":"/strategy/oiis-live"}]' \
node smoke.mjs
```

- Final browser audit passed desktop, laptop, tablet and iPhone 12 with zero
  console warnings/errors.  Screenshots and metadata are under
  `tools/playwright/output/playwright/oiis-live-verified/` and are local review
  evidence, not source-control artefacts.  The deployed container is healthy.
- `npm test --workspace apps/api` passed 57/57.  One preceding invocation added
  the unsupported Node-test argument `--runInBand`; npm treated it as a file and
  exited before running tests.  No code or state changed, and the correct
  command above passed immediately afterwards.

## Interactive strategy-testing lab and preservation proof (2026-08-09)

### Outcome

- New light-theme route: `/n50/backtesting/lab` (stage:
  `/n50-stage/backtesting/lab`). It is directly below Backtesting Overview in
  the sidebar and allows an authenticated user to select a governed strategy,
  edit bounded levels, choose a stock/universe/date/capital scenario, submit a
  durable run, cancel it, inspect results and download one consolidated CSV.
- Read-only run evidence is guest-accessible. Create/cancel remains protected by
  the existing session and CSRF controls. Anonymous POST returns JSON 401 and
  the frontend does not force the login popup.
- The worker is research/paper-only. It accepts only three allow-listed existing
  strategy versions and has no SmartAPI or broker-order path.
- Execution results remain separate from diagnostic opportunity paths. It
  evaluates every I030/I050/I070, D+5 S100/S200/S500, adverse and H30 level;
  no ladder stops after the first target.

### Database safety

- Recovery tag: `pre-modernisation-20260809-143440`.
- External Git bundle:
  `/home/novius2/backups/trading-stack-modernisation/pre-modernisation-20260809-143440.bundle`.
- Verified external database backup:
  `/home/novius2/backups/postgresql/trading-stack/20260809T144133Z`.
- `tradingdb.dump` size: 13,039,461,367 bytes.
- Network-isolated PostgreSQL 16 restore PASS: 519/519 restore-catalogue
  relations, no ports, correct owner. Deeper comparison reconciled 424/424
  relations, 352/352 partitions, 43/43 sequences and all monitored objects.
- Additive migration: `services/nse_analytics_worker/sql/060_strategy_lab.sql`.
  It was applied twice on disposable PostgreSQL 16 before production.
- Pre/post live comparison PASS: 424→431 relations (exactly seven lab tables),
  352 partitions unchanged, no missing relations and no decreased critical
  exact counts. See `docs/modernisation/data-preservation-comparison.json`.

### Real smoke runs retained for audit

- `473807d7-7735-4f8a-be74-afc1246e461b`: RELIANCE unconstrained diagnostic,
  one signal/trade and 15 independent ladder rows. This is not a portfolio
  return.
- `65600ee3-d5e6-4d21-8fba-135931f506a4`: RELIANCE finite ₹16 lakh scenario,
  ending ₹16,05,543.4795, +0.3465%, max drawdown -0.5708%, 159 equity rows.
- Consolidated CSV is under
  `services/nse_analytics_worker/runtime/exports/strategy-lab/<run-id>/trades.csv`
  and is served by the API after path-containment and file checks.
- Actual feature source batch 258 covers 2025-11-10 through 2026-08-06 and 100
  stocks. The UI reports this actual coverage; it does not claim three years
  are available from this published feature batch.

### Verification commands

```bash
cd /home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026

bash -n scripts/db/*.sh
docker run --rm --network none \
  -v "$PWD/compose/nginx/nginx.conf:/etc/nginx/nginx.conf:ro" \
  nginx:alpine nginx -t

docker run --rm --network host \
  -e DATABASE_URL="postgresql://..." \
  -v "$PWD/services/nse_analytics_worker:/app" \
  trading-stack-nse-analytics-worker:modernisation-test \
  /opt/venv/bin/python -m pytest -q \
  tests/test_strategy_lab.py tests/test_backtesting_contracts.py

cd neon-stock-terminal
npm test --workspace apps/api
npm run typecheck --workspace apps/api
npm run typecheck --workspace apps/web
npm run build --workspace apps/api
npm run build --workspace apps/web

cd /home/novius2/trading-stack
docker compose -p trading-stack-novius2 --env-file .env \
  -f docker-compose.yml config --quiet
docker compose -p trading-stack-novius2 --env-file .env \
  -f docker-compose.yml ps nse-analytics-worker nse-strategy-lab-worker \
  n50-dashboard n50-dashboard-stage nginx postgres redis
```

Always pass `-p trading-stack-novius2`. The first stage-only start omitted it,
failed closed because PostgreSQL/Redis were not resolvable on the isolated new
network, and was removed without touching any existing service or volume. The
corrected start reused the deployed project network and passed.

### Safe deploy and rollback

```bash
cd /home/novius2/trading-stack
docker compose -p trading-stack-novius2 --env-file .env \
  -f docker-compose.yml build nse-analytics-worker nse-strategy-lab-worker \
  n50-dashboard n50-dashboard-stage
docker compose -p trading-stack-novius2 --env-file .env \
  -f docker-compose.yml up -d --no-deps nse-analytics-worker
docker compose -p trading-stack-novius2 --env-file .env \
  -f docker-compose.yml up -d --no-deps nse-strategy-lab-worker \
  n50-dashboard n50-dashboard-stage
docker compose -p trading-stack-novius2 --env-file .env \
  -f docker-compose.yml up -d --no-deps --force-recreate nginx
```

Normal rollback is application/image rollback only. Retain the additive lab
tables; do not downgrade by dropping them and never remove the PostgreSQL
volume. The runtime source files before this batch are preserved at
`/home/novius2/backups/trading-stack-runtime/20260809T163000Z/`.

### Known limitations

- Browser HTTP/assets/API smokes passed through Nginx, but Chromium was not
  installed for a screenshot-based responsive audit in this turn.
- The full Nifty100/three-year load benchmark was intentionally not run; only
  bounded one-stock validation was authorised for this implementation step.
- Nginx reports absent optional `watchlist`, `matomo` and `rsi-willr-monitor`
  upstreams. N50 production and staging routes are unaffected.
- The public production route and catalogue return HTTP 200. The local stage
  route returns HTTP 200 through Nginx, but the external
  `stage.nifty50today.co.in` hostname returns Cloudflare 502. The stage tunnel
  ingress is remotely managed and was not changed in this safe application
  batch.
- NPM reports 13 dependency advisories. Do not run an unreviewed major-version
  audit fix in this behavioural batch.

## UI/UX V2 redesign handoff — 2026-08-09

### What changed

- Source authority: every document in the untracked user-supplied
  `UI-REDESIGN/` folder was reviewed. The folder was not edited or staged.
- Home (`/`) is protected: it uses the original groups/theme and has no
  `data-ui-generation="trading-v2"` attribute.
- All active non-home screens now use a scoped light workspace with the supplied
  V2 palette, a navy 216/72 px navigation rail, compact mobile drawer and a
  PAPER/page/data/feed/user context strip.
- Active navigation is grouped by product domain and contains only real routes:
  Market, OIIS, Stocks, Backtests, Options, Research/DOE and Operations.
- `/dashboard/*` aliases were added for implemented screens. Paper Trading,
  Futures and Administration were not faked; they remain documented blockers
  until governed API/UI vertical slices exist.
- Shared `StatusPill`, `EnvironmentBadge`, `FeedFreshnessBadge`,
  `ContextIdentityStrip`, `ValidationGateStrip` and `FailurePanel` primitives
  were added without adding a dependency.
- The browser remains a presentation layer. No P&L, strategy, regime, ladder,
  paper-trade or validation semantics changed.

### Commands executed

```bash
cd /home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026/neon-stock-terminal/apps/web
npm run typecheck
npm run lint
npm run build

cd /home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026/tools/playwright
PLAYWRIGHT_BASE_URL=http://127.0.0.1:4190/n50 \
  PLAYWRIGHT_OUTPUT_DIR=output/playwright/ui-v2-regression-local \
  node ui-v2-regression.mjs
PLAYWRIGHT_BASE_URL=http://127.0.0.1:19090/n50-stage \
  PLAYWRIGHT_OUTPUT_DIR=output/playwright/ui-v2-regression-stage \
  node ui-v2-regression.mjs
PLAYWRIGHT_BASE_URL=https://n50.nifty50today.co.in/n50 \
  PLAYWRIGHT_OUTPUT_DIR=output/playwright/ui-v2-regression-production \
  node ui-v2-regression.mjs

cd /home/novius2/trading-stack
docker compose -p trading-stack-novius2 -f docker-compose.yml build n50-dashboard-stage
docker compose -p trading-stack-novius2 -f docker-compose.yml up -d --no-deps n50-dashboard-stage
docker compose -p trading-stack-novius2 -f docker-compose.yml build n50-dashboard
docker compose -p trading-stack-novius2 -f docker-compose.yml up -d --no-deps n50-dashboard
curl http://127.0.0.1:19090/n50/health
```

### Verification and rollback

- TypeScript/build PASS; 2,448 modules built.
- Browser scope/overflow matrix PASS 20/20 locally, 20/20 on stage and 20/20
  on public production across 430/1024/1440/1920 px.
- Health PASS: HTTP 200, `ready=true`, PostgreSQL connected.
- Public `/n50/backtesting/lab` and
  `/n50/dashboard/strategy-lab/quick` return HTTP 200.
- Lint exposed the existing 36 errors/39 warnings in unrelated legacy files.
  Do not hide them; remediate in a separate compatibility-tested batch.
- Pre-deploy runtime UI backup:
  `/home/novius2/backups/ui-v2/20260809T181329Z`.
- Rollback by restoring those source files, rebuilding only the two dashboard
  images and recreating those services with the same Compose project. Do not
  remove volumes or restart PostgreSQL.

## Universal light UI and operational dashboards — 2026-08-09

- The user expanded V2 scope to every route, including Home. `AppShell` now always applies `trading-v2` and the light workspace theme.
- Removed the global audience/language/digit/feedback/disclaimer clutter. The product header contains navigation, identity, page title, authentication, ticker and feed context only.
- Added `/paper-trading`, `/futures`, `/market/nifty-500` and `/control-plane` pages. Their read-only APIs are in `apps/api/src/routes/workspace.ts` and use existing PostgreSQL schemas.
- The local administrator signs in with username `admin`; its password remains only in `/home/novius2/trading-stack/.env`. Normal users continue through Firebase. The control-plane endpoint enforces the trusted admin session server-side.
- External Cloudflare handling returns 502 for literal `/admin` paths, so the administrator screen deliberately uses `/control-plane`.
- Production dashboard was rebuilt/recreated under Compose project `trading-stack-novius2`. The staging dashboard container was stopped and removed. PostgreSQL and trading workers were not restarted or modified.
- Verification commands:

```bash
cd /home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026
npm --prefix neon-stock-terminal/apps/web run typecheck
npm --prefix neon-stock-terminal/apps/api run typecheck
npm --prefix neon-stock-terminal/apps/api test
npm --prefix neon-stock-terminal/apps/web run build

cd /home/novius2/trading-stack
docker compose -p trading-stack-novius2 build n50-dashboard
docker compose -p trading-stack-novius2 up -d --no-deps --force-recreate n50-dashboard
```

- Never commit `.env` or the administrator password. Never use `--remove-orphans` because paper/OIIS services are currently managed as compatible project services outside the dashboard Compose file.

## Production authentication and light-theme repair — 2026-08-09

### Faults found and corrected

- Reproduced the administrator failure in a real browser. The API rejected the
  production browser origin with `ORIGIN_MISMATCH` because the Compose default
  allowed the older `m.nifty50today.co.in` host but not
  `n50.nifty50today.co.in`. The production and legacy hosts are now both in the
  default origin allowlist.
- Authentication is now a hard application boundary. Until a valid local-admin
  or verified Firebase session exists, `AppShell` renders only the sign-up/log-in
  modal: no main content, sidebar, dashboard request, or dismiss button exists.
- The local admin remains server-validated and the normal user path remains
  Firebase email/password with email verification. The Firebase Web API key is
  configured only in the runtime `.env`; it is intentionally absent from Git
  and from this handoff.
- The page canvas now uses the light colour scheme at `html` and `body` level.
  The three home index cards and their animated overlay are explicitly white or
  transparent, removing the residual grey blocks without changing market data.
- Nifty 500, Paper Trading, and Administration were tested through their real
  `/n50/...` browser routes after login. Their APIs rendered data without
  `AUTH_REQUIRED`, `ORIGIN_MISMATCH`, or generic API errors.

### Validation evidence

```bash
cd /home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026
npm --prefix neon-stock-terminal/apps/web run typecheck
npm --prefix neon-stock-terminal/apps/api run typecheck
npm --prefix neon-stock-terminal/apps/api test

cd /home/novius2/trading-stack
docker compose -p trading-stack-novius2 --env-file .env \
  -f docker-compose.yml build n50-dashboard
docker compose -p trading-stack-novius2 --env-file .env \
  -f docker-compose.yml up -d --no-deps --force-recreate n50-dashboard
```

- Web and API type checks: PASS.
- API tests: 60/60 PASS.
- Production health: HTTP 200, `ready=true`, PostgreSQL connected.
- Anonymous browser checks on Home, Nifty 500, and Paper Trading: modal present;
  `main=0`, `aside=0`, dismiss button absent.
- Administrator browser login: PASS using the runtime secret and production
  origin.
- Authenticated browser checks: Nifty 500 rendered 30 rows, Paper Trading 3
  rows, Administration 6 rows; zero relevant failed API responses.
- Firebase disposable-user sign-up and email-verification gate: PASS. The test
  Firebase identity, Realtime Database nodes, and matching PostgreSQL signup
  profile were deleted after validation.
- Browser-computed home card backgrounds are `rgb(255,255,255)` and page canvas
  is `rgb(246,248,252)`.

### Runtime notes

- Authoritative URL prefix is `/n50`; direct routes such as
  `/n50/market/nifty-500` support SPA refresh. Paths without `/n50` are not app
  routes.
- Staging remains disabled. No database, paper-trading, OIIS, collector, or
  Nginx service was restarted. Do not use `--remove-orphans`.
- Never record the administrator password or Firebase Web API key in Git,
  screenshots, reports, or command examples.

## Compact light-dashboard consolidation — 2026-08-10

### What changed

- `AppShell` is now the only application header. It combines product identity,
  PAPER mode, current route, data age, feed freshness and authenticated-user
  state; the ticker follows immediately below it.
- Removed the repeated page header/subtitle/audience/sub-tab band from analytics
  pages and removed the separate context strip.
- The desktop navigation rail is 72 px by default and expands to 216 px on
  pointer hover or keyboard focus. The desktop hamburger is hidden; the mobile
  drawer remains available at narrow widths.
- Removed static indicator teaching, threshold glossary, assumptions, next-step
  panels and other generic instructional widgets from the visible dashboards.
  Current status, live/database-derived metrics, evidence charts, strategy
  results and stock tables remain.
- Normalised strategy evaluation, market state, data quality, run monitor,
  leaderboard, backtesting lab, RSI/WILLR/change heatmaps, candlesticks,
  oscilloscopes, ECharts tooltips and home stock tiles to a white/light palette.
  Market direction is represented with accessible red/green text and borders,
  not dark filled cards.

### Verification and deployment

```bash
cd /home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026
npm --prefix neon-stock-terminal/apps/web run typecheck
npm --prefix neon-stock-terminal/apps/web run build
git diff --check

cd /home/novius2/trading-stack
docker compose -p trading-stack-novius2 build n50-dashboard
docker compose -p trading-stack-novius2 up -d --no-deps --force-recreate n50-dashboard
```

- TypeScript type check: PASS.
- Vite production build: PASS, 2,448 modules transformed.
- Production dashboard: recreated and healthy under
  `trading-stack-novius2`; no database, collector, paper-trading or OIIS
  service was changed.
- Playwright checked Home, Market State, Strategy Evaluation, Data Quality, RSI
  heatmap, Strategy Leaderboard, Run Monitor, Indicator RSI, Backtesting Lab,
  Nifty 500, Paper Trading and Administration.
- On all 12 routes: zero dark rendered surfaces, zero duplicate page headers,
  zero duplicate context strips, zero horizontal overflow, zero visible static
  indicator sections, zero API-error text and zero failed `/n50/` responses.
- Guest application content remains blocked (`main=0`). Desktop sidebar measured
  72 px at rest and 216 px on hover; no desktop menu button was visible.
- Do not commit the runtime `.env`, administrator secret, or the untracked
  `UI-REDESIGN/` and extracted `OIIS-DOE/` source-reference directories.

## F&O five-year daily technical dataset — 2026-08-10

- Added the repeatable exporter
  `platform/nifty_stratlab/tools/export_fno_daily_technical_dataset.py` and its
  indicator/breadth regression tests.
- Final external dataset:
  `/home/novius2/data/fno_daily_technical_5y_20210810_20260810`.
- Exported 270,353 rows and 81 columns for 219 current stock F&O underlyings,
  NIFTY 50, India VIX and ten available sector indices from 2021-08-10 through
  the latest available trading date, 2026-08-07.
- The folder contains 219 equity CSVs, 12 market CSVs, one consolidated CSV,
  advances/declines, one consolidated Excel workbook, coverage/universe files,
  logs, manifest and checksums. Total size is approximately 703 MB.
- All current F&O symbols exported. Twenty renamed-symbol histories were filled
  using their current Yahoo ticker and explicitly tagged. TMPV remains
  post-demerger only. LTIM retains local history and has one non-blocking Yahoo
  availability warning.
- Validation passed: zero blocking failures, duplicates or unclassified
  sectors; breadth totals reconcile; Excel contains all 270,353 rows; the XLSX
  archive and every SHA-256 checksum validate.
- Full implementation, data policy, indicator catalogue, limitations and rerun
  commands are in `docs/worklogs/fno-daily-technical-five-year-export.md`.

## OIIS live rejection explanations — 2026-08-10

- Added a dynamic `Gate definitions` table to
  `neon-stock-terminal/apps/web/src/pages/OiisLivePage.tsx`.
- The table maps each live rejection reason to its meaning, exact threshold or
  formula, indicator fields and evidence tables. Counts are read from the
  selected date's `oiis_live.daily_candidate.reason_codes` aggregation.
- Documented that rejection counts overlap, and that RSI14/WILLR14 are
  intraday trigger context while daily OIIS setup/liquidity gates run first.
- Verification: `npm run build` in `neon-stock-terminal/apps/web` passed.

## OIIS Live V2 tiered screening and full evidence — 2026-08-10

### Delivered behaviour

- Universe is now only the refreshed union of unexpired SmartAPI stock F&O
  underlyings and official NSE NIFTY 50 members. NIFTY 500 membership alone is
  not sufficient. The verified universe is 208 symbols, including 50 NIFTY 50
  members.
- OFactor tiers are LOW 54, MEDIUM 64 and HIGH 74. A LOW result passes the
  OFactor gate and retains its tier throughout PostgreSQL, API and UI.
- Absolute directional-edge tiers are LOW 6, MEDIUM 7 and HIGH 8.
- Comparable 90-session volume-percentile tiers are LOW 20%, MEDIUM 30% and
  HIGH 50%. During live sessions, partial volume is compared with volume
  accumulated by the same IST time on prior sessions.
- Extension/ATR profiles are LOW 1.2, MEDIUM 1.4 and HIGH 1.5; values above
  1.5 block. Stop width remains recorded but is non-blocking. Trigger
  confirmation has been removed completely.
- Every symbol has a detail row. Missing inputs produce an explicit
  `DATA_INSUFFICIENT` row with null metrics rather than disappearing.
- The ten best evaluable rows are always recommendations, ordered by blocking
  gate count, total failed gates, OFactor, directional edge and data quality.
  Recommendations do not receive paper-entry permission unless all blocking
  gates pass.
- The dashboard includes Summary and All stock details views. The detail view
  expands each stock into raw OHLC, current/D-1/D-2/20-day/90-day volume,
  volume percentile, SMA20/SMA50/EMA61, ATR14, RSI14, Williams %R, MACD,
  reward/risk, extension, risk/ATR, complete long/short OFactor components and
  per-gate formula/actual/source evidence.
- Selection slots are 08:30, 09:30 and 15:00 Asia/Kolkata on governed trading
  sessions, with deterministic run-slot identity and restart catch-up.

### Database and API

- Additive migration: `db/sql/033_oiis_live_tiered_evidence.sql`.
- New table/view: `oiis_live.universe_member` and
  `oiis_live.v_latest_daily_candidate`.
- Extended candidate evidence fields include `ofactor_level`,
  `directional_edge_level`, `extension_level`, `volume_level`,
  `volume_percentile_90`, failure counts, recommendation fields,
  `feature_values`, `gate_evidence` and `universe_flags`.
- Read endpoints:
  - `GET /n50/v1/oiis-live/dashboard`
  - `GET /n50/v1/oiis-live/candidates?tradeDate=YYYY-MM-DD`

### Verified final run

```text
run_id: a6744eb7-af21-4ca0-8ffe-b892801722cf
run_slot: MANUAL_V2_FINAL
signal_date: 2026-08-07
trade_date: 2026-08-10
evaluated: 208
evaluable data: 190
explicit DATA_INSUFFICIENT: 18
OFactor LOW/MEDIUM/HIGH: 73 / 34 / 7
OFactor below/not estimable: 76 / 18
recommendations: 10
qualified for intraday revalidation: 2
fully selected/entry-enabled: 0
TRIGGER_CONFIRMATION_MISSING rows: 0
volume percentile range: 0.0000 to 0.7941, 21 distinct rounded values
result_hash: 677ac36993ce7dad485a6fd1c0474a5c4a0088b7b5a86b84bebb652c129027bc
```

Top recommendations were ASIANPAINT, IRFC, RECLTD, MPHASIS, NAUKRI,
DRREDDY, BAJFINANCE, MUTHOOTFIN, KALYANKJIL and IDFCFIRSTB. They are research
recommendations only; none cleared every blocking gate on this snapshot.

### Commands and evidence

```bash
cd /home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026
python3 -m compileall -q services/oiis_live/src platform/nifty_stratlab/src
npm --prefix neon-stock-terminal/apps/api run build
npm --prefix neon-stock-terminal/apps/web run build
docker build -t trading-stack-oiis-live:1.0.0 \
  -f services/oiis_live/Dockerfile .
docker run --rm -u 0 --entrypoint sh \
  -v "$PWD/services/oiis_live/tests:/tests:ro" \
  trading-stack-oiis-live:1.0.0 \
  -c 'pip install -q pytest==8.4.1 && pytest /tests -q'

cd /home/novius2/trading-stack
docker compose -p trading-stack-novius2 \
  -f docker-compose.yml -f compose/compose.paper-trading.yml \
  -f compose/compose.oiis-live.yml up -d --no-deps --force-recreate oiis-live
docker compose -p trading-stack-novius2 up -d --no-deps \
  --force-recreate n50-dashboard
```

Results: Python service tests 8 passed; API TypeScript build passed; web
TypeScript/Vite production build passed with 2,448 modules. Migration 033 was
applied successfully. OIIS and dashboard containers were healthy. The routed
dashboard API returned 208 candidates and ten recommendations. One accidental
duplicate dashboard container under the wrong Compose project was immediately
removed; the production `trading-stack-novius2` container and all database
volumes remained intact.

Full formulas and evidence-map documentation:
`docs/worklogs/oiis-live-rejection-gate-definitions-2026-08-10.md`.

## Complete 10 August per-stock OIIS calculation report — 2026-08-10

- Generated the exhaustive Markdown evidence report at
  `docs/reports/OIIS_LIVE_COMPLETE_CALCULATION_REPORT_2026-08-10.md`.
- The report is 40,559 lines / approximately 2.18 MB and contains exactly 208
  numbered per-stock sections.
- Each calculable stock contains the exact scoring-engine input vector,
  additional live/volume inputs, data-quality inputs, all nine LONG OFactor
  component scores/weights/contributions, all nine SHORT equivalents, applied
  penalties, raw/final scores, all nine XFactor scores/weights/contributions,
  setup/stop/risk/reward/extension values, every gate's actual JSON values,
  rule, fields, source table, blocking flag, condition matrix and final
  selection explanation.
- The 18 unavailable-data symbols remain present and are explicitly marked
  `NOT ESTIMABLE`; the report does not invent their O/X or indicator values.
- Global sections document the formulas, thresholds, data sources, time
  semantics, six-run ledger for 10 August, aggregate tier/direction/failure
  counts, ten-row ranked watchlist and compact all-stock comparison table.
- Reusable exporter:
  `services/oiis_live/tools/export_daily_evidence_report.py`.
- Verification: 208 stock headings, 190 calculable candidates, 18 data-
  insufficient candidates, and maximum LONG O, SHORT O and X score-
  reconciliation residuals all equal zero.
- Report SHA-256:
  `6c490300007b1703c0e3b1c90ae5b7512631c30bc632879370a3dece57d58ffa`.

Recreate it without exposing the database credential:

```bash
cd /home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026
docker run --rm -u 0 \
  --network trading-stack-novius2_default \
  --env-file /home/novius2/trading-stack/.env \
  -v "$PWD:/workspace" \
  --entrypoint python trading-stack-oiis-live:1.0.0 \
  /workspace/services/oiis_live/tools/export_daily_evidence_report.py \
  --trade-date 2026-08-10 --run-slot MANUAL_V2_FINAL \
  --output /workspace/docs/reports/OIIS_LIVE_COMPLETE_CALCULATION_REPORT_2026-08-10.md
```

## UXs3 research-workstation integration — 2026-08-10

Reviewed both files in `/home/novius2/NIFTY50/UXs3/` completely and implemented the supported product requirements in the accepted React/Vite, API, PostgreSQL, and Nginx stack. The detailed plan is `docs/ui-ux/UXS3_IMPLEMENTATION_PLAN_2026-08-10.md`; the evidence report is `docs/ui-ux/UXS3_IMPLEMENTATION_REPORT_2026-08-10.md`.

The homepage was a protected boundary. Neither `LandingPage.tsx` nor `LandingPage.module.css` changed. The navigation command palette is unavailable on `/`, including its keyboard shortcut.

Implemented:

- five-stage Explore/Research/Backtest/Compare/Paper journey in the strategy lab;
- input-versus-result currency (`CURRENT`, `STALE`, `NO RESULT`) and input restoration;
- Overview, Ladders, Trades, and Inputs & audit result views;
- immutable run provenance, parameters, hashes, validation, and event history;
- accessible non-home `Ctrl/Cmd+K` route/stock navigation with no order authority;
- PostgreSQL-backed paper execution, position, P&L, target-track, webhook, mark-freshness, and incident summaries;
- dynamic state/source strips for Paper, NIFTY 500, Futures, and Admin workspaces;
- Nginx CSP correction for the existing Google/Clarity browser telemetry endpoints.

No migration, data mutation, strategy change, exit change, or live-order action was performed.

Verification:

```bash
cd /home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026
npm --prefix neon-stock-terminal/apps/web run typecheck
npm --prefix neon-stock-terminal/apps/web run build
npm --prefix neon-stock-terminal/apps/api run build
npm --prefix neon-stock-terminal/apps/api test
git diff --check
PLAYWRIGHT_BASE_URL=http://127.0.0.1:19090/n50 \
  '<set-in-shell>' \
  PLAYWRIGHT_OUTPUT_DIR=output/playwright/uxs3-final \
  node tools/playwright/uxs3-regression.mjs
```

Results: web typecheck/build PASS; API build PASS; API tests 60/60 PASS; prior route/viewport regression 44/44 PASS; UXs3 mobile/desktop regression 26/26 PASS; final browser console clean; no horizontal overflow on checked home, lab, or paper pages. Visual evidence is reproducible under `output/playwright/uxs3-final/`.

Deployment used the existing project only:

```bash
cd /home/novius2/NIFTY50/Nifty-Backtesting_Q2-2026
docker compose -p trading-stack-novius2 build n50-dashboard
docker compose -p trading-stack-novius2 up -d --no-deps n50-dashboard
docker compose -p trading-stack-novius2 up -d --no-deps --force-recreate nginx
curl -fsSI http://127.0.0.1:19090/n50/
```

The dashboard is healthy and the routed page returns HTTP 200. Never use `--remove-orphans`; the paper-trading and OIIS containers are valid services assembled through separate Compose files. Never use `down -v`.

Known pre-existing failures: the full web lint reports 49 errors/40 warnings in legacy files; API lint cannot start because its existing ESLint config is loaded with the wrong module mode; the image build reports 13 existing npm audit findings (8 moderate, 3 high, 2 critical). These were not hidden or represented as passing, and dependency upgrades require a separately tested compatibility change. Roll back by reverting the UXs3 commit and rebuilding/recreating only `n50-dashboard` and Nginx; no database rollback is involved.

## OIIS Live directional-integrity correction — 2026-08-10

Implemented and deployed policy version 3.3 after verifying the user's diagnosis against the deployed V2 package and PostgreSQL evidence. V2 and short-lived V3 validation runs remain immutable; policy 3.3 is authoritative.

Corrected:

- eligible universe is active NIFTY 50 membership intersected with active F&O eligibility;
- YFinance fallback is scoped by that same universe at pre-open;
- scheduled backfills use exact 08:30, 09:30 and 15:00 IST `decision_as_of` cutoffs, separately from physical execution time;
- minute bars use completed-bar point-in-time cutoffs and semantic completeness checks;
- zero/missing cumulative volume cannot receive FULL permission; coverage below 95%, freshness beyond two minutes, or non-positive volume fails closed;
- MoveATR uses session open and previous completed daily ATR, while VWAP-distance ATR is persisted separately;
- daily structural bias and current-session direction are stored separately and resolved explicitly;
- one immutable setup object feeds both XFactor and hard gates;
- SMA20 is no longer a fallback stop and reward/risk is never manufactured as 2.0;
- O=54/64 remain research cohorts, while canonical permission remains O>=74 and X>=76;
- opportunity ranking is independent of execution-readiness ranking and no longer sorts primarily by failure count;
- first 15 opportunities remain on the review surface, while entry permission stays fully governed;
- API/UI expose structural, session and resolved direction, setup identity, coverage, corrected formula and both ranks.

Additive migration:

`db/sql/034_oiis_live_directional_integrity.sql`

It adds run identity/timing, direction, setup, coverage and rank columns; indexes; and recreates the PostgreSQL latest-candidate/current-watchlist views so additive columns are visible. Pre/post live row counts for existing evidence were `selection_run=6`, `daily_candidate=1486`, `watchlist_item=23`; immediately after migration they were unchanged. Later counts increased only through explicit V3 validation runs and recommendation upserts.

Safety backup before live migration:

`/home/novius2/backups/oiis-live-directional-fix-20260810/`

Both the custom-format schema dump and schema SQL pass their stored SHA-256 verification. The backup is outside Git with mode 0600.

Authoritative V3.3 scheduled run evidence:

| Slot | Cutoff IST | Evaluated | Selected | Result hash |
|---|---:|---:|---:|---|
| PREOPEN_0830 | 08:30 | 50 | 0 | `c58628a28e33c4a462b3b13aecd2ce81502f87458e2bb3a5a3adcf940a27c807` |
| OPEN_0930 | 09:30 | 50 | 0 | `6ad0f98a6378921ca9b8540f70393d96987ee911fd604f42d18d9ffd0cbf130a` |
| AFTERNOON_1500 | 15:00 | 50 | 0 | `e70f2758c06c429eebd1dc4f2486a385280c979a7c2036fb62a983b24ff61a19` |

The manual 15:00 parity run produced the identical afternoon hash. The final API exposes 50 intersection stocks and 15 opportunity-review rows. Corrected named-symbol outcomes at the available 15:00 cutoff are TITAN LONG, SHRIRAMFIN LONG, GRASIM LONG and SBIN SHORT with `COUNTER_TREND_SHORT`. All four correctly have `DATA_INSUFFICIENT` because the captured minute source is only about 46% complete; none was authorised for entry.

Detailed implementation record:

`docs/worklogs/OIIS_LIVE_DIRECTIONAL_INTEGRITY_FIX_2026-08-10.md`

Corrected 50-stock evidence report:

`docs/reports/OIIS_LIVE_CORRECTED_CALCULATION_REPORT_2026-08-10.md`

Report SHA-256: `2ff8df40f77d38417f65329da6f0db890f38dd40051d86339b66fd84da271988`.

Verification executed:

- migration 032+033+034 on disposable PostgreSQL: PASS;
- Python compile/AST and `git diff --check`: PASS;
- OIIS regression/service tests: 24/24 PASS;
- dashboard API tests: 60/60 PASS;
- API and web TypeScript checks: PASS;
- API and Vite production builds: PASS;
- frontend production bundle: 2,450 modules built;
- direct dashboard/candidates API smoke: PASS;
- scheduled/manual result-hash parity: PASS;
- `oiis-live` and `n50-dashboard` containers: healthy;
- existing V1/V2 candidate counts remain 500/986.

The build continues to report the pre-existing npm dependency audit findings (8 moderate, 3 high, 2 critical). No live order was placed. No exit policy was changed. No Docker volume or historical evidence was removed.

### Generic opportunity UI follow-up

The summary originally rendered the execution-readiness near-miss table above the actual opportunity list. This could visually hide high-OFactor candidates when their live execution evidence was incomplete. The prominent summary table now renders `dashboard.recommendations` from the latest completed database run, ordered by `opportunity_rank`, and shows resolved/structural/session directions plus the separate execution rank and data status. The hero reports the dynamic opportunity count separately from authorised entries. No symbol is hard-coded.

Headless browser verification through the authenticated Nginx route confirmed 15 dynamic rows, including `#7 TITAN`, `#9 GRASIM` and `#11 SHRIRAMFIN`, with no browser-console errors. The UI remains generic: future runs replace the symbols, counts, directions and ranks from PostgreSQL automatically.

## F&O two-gate volatility signal service — 2026-08-10

Implemented and deployed the paper-only `FNO_VOLATILITY_TWO_GATE` version 1.0.0 service. It reuses the protected SmartAPI collector and PostgreSQL rather than opening another broker session.

- Stage A snapshots all active stock-option underlyings at 08:30 IST and scores completed-day movement features with no same-day EOD leakage.
- Stage B runs at 09:30, 09:45 and 10:00 IST before an 11:00 cut-off, calculates opening evidence, generates only actual listed CE/PE structures, derives IV from two-sided quotes, and performs deterministic scenario repricing.
- Every option-value gate uses CE/PE asks for entry, bids for valuation, exchange-source quote timestamps for freshness and fail-closed semantics.
- Additive schema `fno_volatility` contains immutable strategy configuration, run identity, complete universe snapshots, movement predictions, option candidates, signals and service heartbeats.
- UI route: `/n50/options/volatility-signals`; API route: `/v1/fno-volatility/dashboard` behind the existing authentication guard.

10 August evidence: 186 stock-option underlyings, 185 with sufficient daily history, 2,200 active contracts (1,100 CE and 1,100 PE), 15 pre-market candidates and five post-close diagnostic candidates. The result was correctly `NO_TRADE`: zero actionable signals because the exchange session was closed and source quotes were stale. No paper or live order was submitted.

Tests: seven Python financial/model tests pass; Ruff passes; web and API TypeScript checks pass; Vite production build passes; all 60 existing API tests pass; disposable PostgreSQL migration and repeat migration pass; authenticated API returns 200; Playwright route regression passes with 191 rendered rows and no console errors. `fno-volatility` and `n50-dashboard` are healthy under Compose project `trading-stack-novius2`.

Operations and limitations: `docs/fno-volatility/README.md`. Current run report: `docs/fno-volatility/2026-08-10-signal-report.md`. Automatic paper submission remains intentionally disabled pending actual-option walk-forward validation; current movement and IV-change layers are explicitly labelled transparent proxy models, not promoted ML models.
# SmartAPI rate-safe archival integration (2026-08-10)

- Added additive migration `025_smartapi_archive`: permanent daily instrument-master snapshots, partitioned sampled WebSocket ticks, derived best-five depth metrics, internally built SmartAPI option-chain snapshots, WebSocket health, CAS fields and API retry metadata.
- Preserved the existing raw `public.option_chain_snapshots` table by naming the new normalized archive `public.smartapi_option_chain_snapshots` after a production preflight exposed the collision. The first incompatible DDL attempt rolled back; the corrected migration applied successfully.
- Collector remains the sole SmartAPI session/call gateway. No order submission code was added; deployed `disable_live_orders` remains true.
- Added independent bounded Black-76 implied-volatility and Greek calculations. Broker and local Greeks are stored separately.
- Updated the live market close to 15:40 IST for NFO/BFO and added explicit CAS/session-phase storage.
- Production collector now uses host port 18080 because GLPI owns 127.0.0.1:18081. Runtime `.env` and `.env.collector.runtime` were updated consistently.
- Verification: `go test ./... -count=1` passed; Docker image built; disposable PostgreSQL migration reached 025 with nine partitions; production migration reached 025; collector healthy as non-root `appuser`; API audit observed 152 quote and 5 aggregate calls over ten minutes with zero throttles.
- Data preservation check before/after: `bars_1m=24,119,679`, `instruments=450,511`, `option_greeks=18,604`; pre-existing raw option-chain table retained 4,897 rows. Daily instrument snapshot captured 152,044 master rows.
- Operational contract: `docs/SMARTAPI_RATE_SAFE_DATA_ARCHIVE.md`.

## OIIS all-F&O universe evidence — 2026-08-11

OIIS policy version 3.4 now uses `ALL_FNO` rather than the prior NIFTY50/F&O intersection. The immutable manual point-in-time run `2db45c08-bc36-45c6-ba56-16fc4b7792c7` evaluated all 208 active stock F&O underlyings: 162 had FULL evidence, 46 were explicitly data-insufficient, 15 were recommended for research review, four qualified for intraday revalidation, and zero received final automatic-entry permission. Individual futures and option contracts remain separately collected and are not counted as additional stocks.

Complete 45,272-line per-stock evidence report:

`docs/reports/OIIS_LIVE_COMPLETE_ANALYSIS_ALL_FNO_2026-08-11.md`

The report includes the run ledger, formulas, thresholds, source tables, aggregate failure counts, active watchlist, all-stock decision table, and every persisted feature, LONG/SHORT OFactor contribution, XFactor contribution, data-quality input, setup, gate and final reason for all 208 stocks. Export validation confirmed exactly 208 per-stock sections, the expected run ID and `ALL_FNO` scope, with no detected DSN, bearer-token or Firebase-key pattern. No live broker order was placed.

## OIIS 30-minute trading-session schedule — 2026-08-11

Policy 3.5 schedules immutable all-F&O snapshots every 30 minutes from 09:30 through 15:00 IST on governed NSE trading sessions: `OPEN_0930`, `INTRADAY_1000`, `INTRADAY_1030`, `INTRADAY_1100`, `INTRADAY_1130`, `INTRADAY_1200`, `INTRADAY_1230`, `INTRADAY_1300`, `INTRADAY_1330`, `INTRADAY_1400`, `INTRADAY_1430`, and `AFTERNOON_1500`. Restarts catch up due slots idempotently; weekends and calendar holidays remain excluded by `paper_trading.trading_sessions`.

The dashboard and candidate APIs now resolve one explicit latest completed `ALL_FNO` run, prefer the newest policy version, and query all aggregates/details using that same run ID. The UI displays the actual policy version, run slot, IST cutoff, evaluated F&O count, and 30-minute engine cadence; the details heading and universe label no longer claim a NIFTY50 intersection.

Verification: 23 OIIS tests passed; API TypeScript and web TypeScript/Vite production builds passed in Docker; OIIS and N50 dashboard containers are healthy; through-Nginx dashboard and candidate endpoints returned HTTP 200, policy 3.5, `ALL_FNO`, identical run IDs, 208 evaluated/candidate rows, 15 recommendations, and 12 schedule slots. The first persisted production run was `ca3fe494-88d3-451f-a641-52c72fd0c9c3` (`OPEN_0930`, 208 evaluated). PostgreSQL and all volumes were left untouched; no live broker order was placed.

## OIIS evidence UI and sidebar behaviour — 2026-08-11

- Restored the dynamic sector heatmap on Home and renamed the primary research workspace to `OIIS Lab`.
- The desktop sidebar expands on deliberate hover and collapses immediately after a route selection; the mobile overlay behaviour is unchanged.
- OIIS opportunity and all-F&O evidence rows sequence by descending `OFactor + XFactor + Data Quality`. LONG is green, SHORT is red, and strict O/X row bands are green above 70, yellow above 50, orange above 40 and gray otherwise.
- Every symbol links to Stock 360. The page now exposes the latest OIIS rules and actual values, liquidity/VWAP/volume/ATR/range/pivots, a one-year candlestick/Bollinger/pivot/volume/RSI chart, and stored SmartAPI option bid/ask, depth, OI, IV and Greeks. Missing data remains explicit.
- Added authenticated `GET /v1/oiis-live/candidates/:symbol/context`; it reads the latest immutable candidate and `public.smartapi_option_chain_snapshots` without inventing broker data.
- PostgreSQL connection exhaustion was corrected without changing data location: verified volume `trading-stack-novius2_pgdata` remains mounted, `max_connections` is 80, PostgreSQL memory is 2 GiB and the dashboard Prisma pools are four connections each. After recreation of only PostgreSQL, dashboard/dispatcher and option-chain watcher, PostgreSQL reported 35 active connections and the affected services recovered.
- API/web production builds passed. The focused authenticated browser regression passed 30/30 with no console errors; evidence is `output/playwright/oiis-ranking-stock-detail-2026-08-11-stable/results.json` with screenshots beside it. The broader desktop/mobile regression passed 26/26 at `output/playwright/oiis-sidebar-broad-2026-08-11/results.json`. No live order was placed and no Docker volume was removed.

## Home live-index tick direction — 2026-08-11

The rotating NIFTY 50, BANK NIFTY and INDIA VIX prices now compare each newly received quote with that index's immediately previous quote. Rising digits are green, falling digits are red and a same-price update is dark text. Tracking uses each quote's own timestamp, so an update for one index does not reset another index's state. The production API/web image built successfully (2,452 Vite modules) and `n50-dashboard` was recreated without dependencies or volumes. A mocked authenticated WebSocket regression passed 12/12 assertions across all three indices and all three direction/colour states.

## Sidebar click-collapse repair — 2026-08-11

The desktop sidebar now blurs a selected link, closes immediately for internal and external destinations, suppresses hover expansion during the width transition and rearms hover only after a genuine pointer exit. This removes both stuck-open `focus-within` behaviour and stuck-collapsed icon-click behaviour. The production build passed with 2,452 Vite modules. An authenticated browser regression passed 8/8 for center clicks, icon clicks, pointer movement inside the collapsed rail, pointer exit and subsequent hover re-entry. The dashboard was recreated without dependencies or volumes and remained healthy.

## OIIS run history and automatic paper entry — 2026-08-11

- Added additive migration `035_oiis_live_run_history_auto_paper.sql`; no table was deleted or renamed. Before applying it, a schema-only OIIS backup and exact table counts were stored outside Git at `/home/novius2/backups/oiis-live-20260811-1438/` with mode 0600.
- Policy 3.6 retains the 09:30–15:00 half-hour schedule. Completed time slots are recognised across policy versions so deployment does not recalculate eleven already-completed slots and delay the current run.
- Every new run links to its preceding run. `oiis_live.candidate_run_change` durably stores current/previous OFactor, XFactor, data quality, their deltas, total score/delta, direction, rank movement, threshold crossing and paper selection.
- Automatic eligibility requires all three values and strict `OFactor + XFactor + Data Quality > 185`. Only the highest scoring eligible candidate is considered per run. Current bar, direction and 10-minute freshness guards apply; stale catch-up runs are persisted but cannot trade.
- `entry_claim` remains unique by policy/date/symbol. Failed transport claims can now retry the same idempotency key. Paper API correlation IDs were corrected to deterministic UUIDs.
- New public read endpoint: `GET /v1/oiis-live/run-history`. New UI: `/strategy/oiis-live/history`, linked as **Run History** within OIIS Lab. It shows data cutoff IST, actual execution IST, completion, top candidate, paper action and symbol-level deltas.
- Production verification: migration backfilled 5,748 candidate quality scores without row loss; a stale 09:30 v3.6 catch-up recorded 208 changes, 85 above-threshold candidates and zero submissions. The existing RSI/Williams PFC paper claim retried successfully after the correlation fix, opened paper group `c8308fa3-dbad-4602-bb9c-308ddb2bc56c`, and five related outbox events were delivered. No live broker order was placed.
- API and web TypeScript checks passed, production Vite/Docker builds passed, the run-history and dashboard APIs returned HTTP 200 through container Nginx, and the OIIS/Paper/Dashboard services remained healthy. Full behaviour is documented in `docs/oiis-live/RUN_HISTORY_AUTO_PAPER.md`.

The first current scheduled auto-paper proof completed at the 15:00 IST cutoff. It evaluated 208 stocks, found 166 complete sums above 185, selected LTM LONG at 268.0268 and submitted exactly one paper group, `aa904f70-0d9d-42b3-8b7c-3f7f36919c89`. The group filled 41 shares at ₹4,839.60 and became OPEN. Its accepted, pending-entry, leg-opened and group-opened events were all delivered through the webhook outbox. The 15:00 ledger contains 208 current-versus-14:30 comparisons and one selected row.

This fill also exposed and resolved a pre-existing paper-monitor constraint defect: `data_quality_incidents` previously permitted only one historical `RECOVERED` row per instrument. Additive paper migration `003_data_quality_incident_history` replaces that with a partial unique index allowing only one `OPEN` stale incident while retaining unlimited recovery history. A schema/count backup is at `/home/novius2/backups/paper-trading-20260811-1510/`; the normal `paper-migrate` job reapplied all idempotent SQL successfully, the disposable-schema migration integration test passed 1/1, the monitor resumed, and no business row was deleted. Focused OIIS tests passed 25/25.

## Paper Trading UI workspace — 2026-08-11

Paper Trading is now a separate primary sidebar workspace rather than a child of the general derivatives area. Its first data surface is a typed open-position table joined from paper groups, legs, instrument snapshots and positions. Authenticated operators can add a single-leg NSE equity or active NFO option PAPER intent through the UI; the server resolves the instrument from `public.instruments`, enforces session and CSRF checks, keeps the service token in a read-only Docker secret, and forwards the canonical intent to `paper-api`. The browser never receives the internal token and no broker path exists. OIIS gate definitions were also moved behind tier/failure evidence at the end of its Overview.

Verification: API/web TypeScript checks passed, API tests passed 60/60, the Docker production build passed, `n50-dashboard` is healthy, the Paper page returned HTTP 200, unauthenticated mutation returned 401, authenticated malformed mutation returned the expected 400 without creating a trade, and the authenticated portfolio query returned two open-position rows. No live or test trade was created during verification.

## Twelve-hour login session — 2026-08-11

Dashboard login sessions now use a 43,200-second idle timeout, 43,200-second absolute timeout and 43,200-second secure cookie lifetime. Redis remains authoritative, CSRF protection and explicit logout are unchanged, and sessions cannot extend past 12 hours. API typecheck and all 60 API tests passed; the rebuilt dashboard is healthy and a real local-admin login emitted `Max-Age=43200`.

## Paper stock lifecycle, valuation and concise webhooks — 2026-08-11

- Paper positions are now marked from every eligible post-entry one-minute bar. `positions.last_mark`, `last_mark_at`, `unrealised_pnl`, valuation snapshots, MFE and MAE update durably in PostgreSQL.
- Monitoring starts at the actual fill timestamp. Migration `004_position_valuation_and_standard_ladders` retained corrupt pre-entry horizon rows as `INVALIDATED_PRE_ENTRY`, reset only affected open observations and replayed eligible bars without deleting the immutable processed-bar ledger.
- Equity analytical ladders are standardised to intraday `0.3% / 0.5% / 1%` and swing `1% / 3% / 5%`. Actual execution exits remain separate. Five- and 30-session outcomes now store closing return, hypothetical after-cost P&L and one-time 35% profit-tax provision.
- `/paper-trading` now leads with open stock cards: buy/short time, entry, mark, quantity, live P&L/return, MFE/MAE, both target ladders and 5-/30-session progress. The manual PAPER-only form remains below the position book.
- Default webhook delivery excludes internal pending/group-opened noise. Accepted and filled events remain distinct; lifecycle, target, horizon, summary, data-quality and critical events expose concise top-level `title` and `message` fields plus the complete structured CloudEvent payload.
- Production proof: LTM was marked at ₹4,850 with ₹426.40 unrealised P&L and one-session observation state. PFC correctly closed via its configured paper execution target while its 5-/30-session observation continues; its pre-entry outcomes were retained but invalidated.
- Verification: 20/20 paper tests passed against disposable PostgreSQL with 85% overall coverage; Ruff and mypy passed; API/web TypeScript and production builds passed; authenticated browser regression passed 11/11 with no overflow or console errors. Screenshot: `output/playwright/paper-trading/paper-trading-stock-lifecycle.png`. Pre-change backup and count manifests: `/home/novius2/backups/paper-trading-20260811-logic-fix/`; no table lost rows.
# SmartAPI collector hardening and operations dashboard (2026-08-11)

- Critically reviewed `/home/novius2/NIFTY50/smarapi`, the Go collector, PostgreSQL archive evidence and the deployed `trading-stack-novius2` runtime. Full evidence and limitations are in `docs/smartapi/SMARTAPI_COLLECTOR_CRITICAL_REVIEW_2026-08-11.md`.
- Hardened candle throttling to 2/sec and 120/minute, made WebSocket TLS verification mandatory, blocked order/GTT endpoints unconditionally, stabilised five-minute option subscription replanning, corrected per-socket allocation health, corrected false exchange-sequence gap accounting, and added liveness/readiness/metrics endpoints.
- Raw tick persistence now uses PostgreSQL COPY with an idempotent conflict fallback. Post-restart WebSocket health shows three real 1,000-token socket allocations, zero sequence anomalies and zero archive drops.
- Added SmartAPI collector coverage, REST rate usage, freshness and socket health to the authenticated Admin Control Plane. Replaced partition-wide freshness scans; authenticated response improved from about 19.7 seconds to 312 ms.
- Verification: `go test ./... -count=1` passed; TypeScript checks passed; dashboard API tests passed 60/60; production dashboard and collector images built and deployed; both services are healthy. No live order was placed.
- Explicit limitation: all three SmartAPI sockets are full and 363-365 lowest-priority requested option-wing subscriptions are capacity-dropped. Deployment was after market close, so a full 09:15-15:40 live-session soak remains required.

## Homepage all-F&O real-data uplift (2026-08-11)

- Implemented `homepage-upflit/REAL_DATA_WIRING.md` as a real-data acceptance contract while retaining the established homepage sector canvas.
- The overview now renders all 208 mapped F&O stock underlyings, exposes 1D/5D/relative-volume/RSI/Williams/OIIS/30-day lenses, keeps live ordering stable by default and marks the latest OIIS-selected stocks with a persistent purple border.
- The API evaluates all 36,343 genuine active NSE F&O contracts from the contract master and separately reports current-session observation coverage. At verification: 3,898 observed today, 2,158 anomalies, 246 big asks, 158 big bids, 1,412 excess moves and 895 wide spreads.
- Added an above-fold anomaly flash that guarantees promotion of an available big-ask and excess-move contract, plus a full 36-row radar diversified to no more than two promoted contracts per underlying. Missing quotes remain unavailable rather than becoming zero.
- Re-enabled the existing Dow Jones, Brent crude and other supporting global/commodity metrics on Home.
- API/web TypeScript checks passed, API tests passed 60/60, and the deployed authenticated Playwright regression passed 20/20 with no application request failure, console error or horizontal overflow. Dashboard is healthy with zero final-deployment restarts.
- Evidence and formulas: `docs/ui-ux/HOMEPAGE_REAL_DATA_UPLIFT_2026-08-11.md`. Screenshot: `output/playwright/homepage-real-data/homepage-all-fno-1920x1080.png`.

## Paper Trading Command Center uplift (2026-08-11)

- Replaced the open-position-only screen with a decision-led paper signal-quality command center. It explicitly separates actual execution P&L from analytical target potential and keeps closed executions visible while their D+5/D+30 observation continues.
- Added four clocks: D0 intraday `+0.3/+0.4/+0.5/+1%`, D+1…D+5 swing `+1/+3/+5%`, five-session MFE/MAE and thirty-session MFE/MAE. Developing evidence is not counted as a failed mature outcome.
- Added an explainable quality projection, actual-versus-opportunity summary, reward/pain atlas, target/adverse conversion, complete trade matrix, keyboard search/filters/sorts and a Journey/Targets/Evidence/Audit drawer backed by bounded one-minute bars and immutable events.
- Additive migration `005_evaluation_rules_and_intraday_040.sql` created the versioned evaluation rule set and added only two expected +0.4% definitions/tracks. All trade, fill, position, observation, event and outbox counts were preserved. External backup and count manifests are at `/home/novius2/backups/paper-trading-command-center-20260811T1330Z`.
- Added a deterministic standalone prototype at `/home/novius2/NIFTY50/Paper-Trade-UI/NIFTY50_Paper_Trading_Command_Center_Uplift.html` and detailed implementation/report docs under `docs/paper-trading/`.
- Verification: API tests 63/63; paper tests 22/22 with Ruff, mypy and 85% coverage; TypeScript and production builds passed; migration repeatability passed; deployed Playwright passed 30/30 on desktop, responsive layout, all drawer tabs and the standalone prototype. Screenshots/results are under `output/playwright/paper-trading-command-center`. No live order was placed.
# Options Intelligence workspace (2026-08-11)

- Reviewed the complete `/home/novius2/NIFTY50/Option-Chain-Prediction-UI` guide and rendered HTML reference before implementation.
- Added the authenticated `/options/intelligence` route and a new Options sidebar item. The workspace uses live PostgreSQL evidence rather than mock rows.
- Added `/v1/options-intelligence/summary` and `/v1/options-intelligence/candidates/:symbol`; sources are `fno_volatility.*` decision tables plus coherent snapshots from `public.smartapi_option_chain_snapshots`.
- Decision-time chain quality is frozen at/before `decision_as_of`; current chain monitoring has a separate timestamp and cannot rewrite the stored decision.
- UI exposes the full funnel, ranking, DQS/MRS/LCS/VES/CQS/FRS anatomy, hard reasons, current spot/future path, OI/volume chain, selected structure economics, detailed bid/ask/OI/IV/Greeks/depth rows and provenance.
- Verified real archive at implementation time: 79,508 normalized chain rows, 186 stock-F&O underlyings, latest 15-name movement shortlist, five live structure tests and zero valid trades. `NO_TRADE` was preserved.
- Added three score/gate regression tests. API suite 66/66 passed; API/web typechecks and production image build passed.
- Deployed only `n50-dashboard`; container healthy. Playwright `tools/playwright/options-intelligence-regression.mjs` passed 13/13 at desktop and tablet sizes. Evidence is under `output/playwright/options-intelligence/`.
- Full implementation/audit record: `docs/options-intelligence/OPTIONS_INTELLIGENCE_IMPLEMENTATION_2026-08-11.md`.

## n8n paper-trading low-noise notifications (2026-08-11)

- Audited every `/home/novius2/NIFTY50/n8n` document, the active workflow, recent executions, the PostgreSQL event/outbox history and paper event/monitor/webhook code.
- Replaced the active recursive formatter with `Paper-Trade-Outgoing-Low-Noise-v3` while retaining the authenticated `/webhook/codex-paper-trade` endpoint.
- Today's 83-event replay would send 9 decision-relevant messages and suppress 74 chat notifications, including 68 transient stale/recovered flips; all events remain stored in PostgreSQL.
- Added concise stock/OIIS, actionable F&O, accepted, filled, analytical-target, partial/full-close, horizon and summary messages. Unknown/heartbeat/poll/mark, non-actionable F&O and duplicate single-leg lifecycle events are silent.
- Added an explicit actionable/suppressed branch and `lastNode` response mode. Immediate duplicate and transient-stale tests return 200 without calling the gateway; actionable gateway failures can now be retried by the backend outbox.
- Moved the outbound `X-API-Token` from inline node parameters into n8n Header Auth credential storage. The historically exposed gateway token and the API key supplied in chat still require operator rotation.
- Verification: 15/15 local policy tests passed; production smoke executions for equity, F&O, analytical target, actual close, dedupe, stale suppression, credential-backed summary and an explicit non-trade delivery test succeeded; outbox had zero pending and zero dead.
- Code and tests: `services/paper_trading/n8n/`; implementation record: `services/paper_trading/docs/n8n-low-noise-alert-plan.md`; protected rollback export: `/home/novius2/backups/n8n/2026-08-11-paper-low-noise-v3/workflow-before.json`.
- A later exact production-shape audit found that n8n treats `application/cloudevents+json` as binary. Embedded strict mode removed the Code node's binary-helper context, producing controlled failed execution 143. The workflow builder/live patcher now omit strict mode only from embedded n8n source; standalone code remains strict. Execution 144 then returned HTTP 200 and WhatsApp gateway status `sent` (result 4871). The message explicitly said delivery test and no paper trade was created or changed. Historical red executions 114/115 were separate gateway 429 burst failures and remain immutable audit records.

## FII/DII trend and source-freshness upgrade (2026-08-12)

- Upgraded `/institutional/flow` into a visible `FII / DII & Participant Flow` view while preserving all existing participant-positioning evidence.
- Added an official NSE-only cash-flow chart with daily FII/FPI and DII net activity in ₹ crore plus cumulative FII/FPI and DII trend lines. The chart reads `institutional_flow.normalized_nse_fii_dii`, retains nulls as missing, supports zoom, and is explicitly labelled as daily/post-close rather than live intraday flow.
- Added source-level status for NSE cash FII/DII, normalized participant derivatives OI, NSDL daily FPI trends, NSDL fortnightly sector exposure, and the legacy detailed participant report. Each source shows cadence, data-through date, lag, row count, last refresh when recorded, and CURRENT/DELAYED/STALE/MISSING state.
- Added recent-session cash coverage against the Nifty trading-date series and lists missing dates instead of silently filling them. At deployment the cash source was current through `2026-08-11` with 16/20 recent sessions; `2026-07-20` through `2026-07-23` were honestly identified as missing. The detailed participant charts remained stale through `2026-03-30`, so the page-level state remains degraded rather than falsely current.
- Added a user-triggered `Refresh data` action that re-queries the canonical API/PostgreSQL sources. It does not invent reports or start an unscheduled external ingestion job.
- Corrected all seven ECharts on this page from zero-height canvases to responsive 420px/340px desktop and 320px mobile surfaces, and aligned the page with the canonical light workstation tokens.
- Validation: API route tests 2/2, API/web TypeScript checks passed, live API returned 46 cash trend points, dashboard container healthy, and targeted Playwright passed 2/2 at 1920x1080 and 390x844 with chart height assertions, no horizontal overflow, no failed application requests, and no console errors. Evidence: `output/playwright/fii-dii-flow/`.
- Follow-up decimal audit covered all seven FII/DII charts. Every plotted numeric series is display-rounded to at most two decimal places, and every numeric value axis, tooltip, heatmap label, percentage, percentage-point and ₹-crore formatter now uses the same two-decimal maximum. Near-zero negative values normalize to zero, eliminating floating-point axis strings such as long `-25,526.000000000...` labels. Type checking, API tests and the deployed desktop/mobile Playwright suite remained green after the change.

## Global UI decimal precision enforcement (2026-08-12)

- Extended the two-decimal display rule from FII/DII to the entire authenticated application. The shared number/currency/percentage formatters now clamp requested fraction precision to two places while leaving underlying calculations and stored values unchanged.
- The common ECharts surface now rounds rendered series data, value-axis labels, visual-map labels, default/custom tooltip values and custom tooltip text to at most two decimals. Negative zero is normalised to zero.
- A live route audit found and fixed direct-render bypasses in the Market Story stock snapshot, Backtesting Run Monitor validation JSON, Simulator charge rates and fractional quantities, plus the explicit four-decimal MACD cell.
- Added deterministic formatter/chart tests and `tools/playwright/ui-decimal-precision-regression.mjs`. The final deployed audit passed 42/42 legacy routes with no visible numeric value above two decimal places; canonical desktop/tablet/mobile validation passed 24/24; FII/DII desktop/mobile validation passed 2/2. Evidence is under `output/playwright/ui-decimal-precision-final/`, `output/playwright/ui-decimal-canonical-final/` and `output/playwright/ui-decimal-fii-dii/`.
- Web tests pass 13/13, focused ESLint passes, TypeScript/build passes, and `trading-stack-novius2-n50-dashboard-1` is healthy. The repository-wide lint remains blocked by inherited unrelated errors and was not misreported as passing.

## Paper SHORT accounting and one-F&O-lot sizing (2026-08-11)

- Confirmed and regression-locked the paper domain invariant: a SHORT opens with `SELL`, closes with `BUY`, and P&L is `(entry sell price - buy-to-close price) × quantity`. A ₹100 → ₹90 SHORT profits; ₹100 → ₹110 loses.
- Every new OIIS equity paper entry and authenticated manual equity paper entry now resolves the nearest active `FUTSTK` contract from `public.instruments` and uses exactly one current F&O lot in shares. Missing lot metadata fails closed instead of reverting to one share or a rupee ticket cap.
- The paper matrix now has a Qty column, labels LONG as `BUY → SELL` and SHORT as `SELL → BUY`, keeps per-share P&L as the primary row value, and shows total position P&L only below it in brackets. The detail drawer carries the same semantics.
- Historical fills were not rescaled or rewritten. Rows whose recorded quantity differs from the current F&O lot are explicitly labelled `Legacy size`, preserving their immutable order/fill/ledger history.
- Verification: financial-domain tests 10/10, API paper projection tests 5/5, OIIS trade-contract tests 4/4, API/web typechecks and production build passed. The public authenticated Playwright regression passed with two PostgreSQL-backed trades including the PFC SHORT; screenshot: `tools/playwright/output/playwright/paper-trading-lot/paper-trading-quantity-and-short-pnl.png`. `trading-stack-novius2-n50-dashboard-1` and `trading-stack-novius2-oiis-live-1` are healthy. No live broker order was placed.

## Responsive workspace navigation — 2026-08-11

- Reviewed the complete `/home/novius2/NIFTY50/responsive-sidebar` implementation prompt and HTML references. The legacy left sidebar and hamburger drawer were retired from the rendered DOM and from the shared-shell CSS.
- Desktop/tablet widths above 720px now use one sticky, seven-workspace horizontal dock: Today, Markets, Stocks, OIIS Lab, Paper Trading, Derivatives and Data & Operations. Narrow desktop/tablet widths scroll the dock horizontally without reducing touch targets.
- Widths at or below 720px now use a fixed five-item bottom dock: Today, Markets, Stocks, Paper and More. More opens a non-persistent, focus-trapped bottom sheet with secondary workspaces, Commands, Presentation, Settings & feedback and admin-only controls.
- The sheet closes on X, backdrop, Escape, destination choice, route change, a downward swipe over 72px, blocking surfaces and resize above 720px. Body scroll is locked only while it is open; ordinary close restores focus to More. Mobile content reserves safe-area-aware space for the dock.
- Added canonical route metadata in `workspaceRoutes.ts`, kept workspace secondary tabs and all dashboard data/content intact, connected More to the existing command palette, and corrected an OIIS grid min-content issue that caused table overflow on phones.
- Verification: web production build and targeted ESLint passed. The deployed authenticated Playwright suite passed 118/118 across 360x800, 390x844, 430x932, 720x900, 768x1024, 1024x768, 1280x720, 1440x900 and 1920x1080, including all seven route states and 25 repeated sheet cycles. `trading-stack-novius2-n50-dashboard-1` is healthy. Evidence: `tools/playwright/output/playwright/responsive-navigation/results.json`, `wide-1920x1080-today.png`, `mobile-390x844-today.png` and `mobile-390x844-more-sheet-actual.png`.

## Isolated market status and OIIS WhatsApp V1 — 2026-08-11

- The earlier prototype `market-notifier` is retired and its n8n workflow was replaced in place
  with the strict, inactive `Market-Status-Outgoing-WhatsApp-v1` export. The route is
  `/webhook/codex-market-status-v1`; it requires dedicated credentials before activation.
- Migration `037_market_status_notifications_v1.sql` adds the isolated `market_status` schema:
  exchange-session calendar, effective NIFTY50 universe, job ledger, transactional outbox,
  delivery-attempt ledger, membership state, watermark and service heartbeats. Migration 036 is
  retained as inert historical audit; no destructive rollback was attempted.
- Three independent services are deployed: scheduler, evaluation worker and delivery worker. All
  are healthy but `DISABLED`; safe defaults are notifications false and dry-run true.
- Open is due 09:16:05 with an 09:18 cutoff; movers are due 09:20:05 with a 09:22 cutoff and
  require 50/50 unique mapped/fresh NIFTY50 constituents; final close is gated at 15:42 and can
  catch up only until 18:00. Special sessions require explicit calendar times.
- OIIS reads only committed canonical runs, uses strict full-precision X > 70 and O > 70, chooses
  at most three per direction, and suppresses empty, rank-only, score-only, unchanged and
  in-flight-equivalent memberships. Successful state advances only after a real 2xx delivery.
- Live database proof captured exactly 50 symbols and 50 unique cash tokens. Concurrent scheduler
  runs left one row per slot. A shadow run consumed OIIS run
  `bf4308d7-91d3-4092-b21c-77b8c0f41c07`, generated one schema-valid combined LONG event and
  dry-delivered it as `DRY_RUN_NO_NETWORK`; no successful membership state was advanced.
- Market-status tests pass 28/28, Ruff passes, n8n formatter/contract tests pass, Compose validates,
  all three services are healthy, and the outbox has no pending/retry/dead rows. Paper tests remain
  17 passed/6 integration skips; 93 paper-owned files match their pre-assignment SHA-256 hashes.
- The active paper workflow remains `LRFbVccpU3w0B03S`, route `/webhook/codex-paper-trade`. Its formatter-only production-shape repair was applied at `2026-08-11T19:20:03.929Z`; webhook and credentials were preserved.
- Operations, rollout and rollback: `docs/notifications/MARKET_STATUS_WHATSAPP_V1.md`.

### Market-status production activation — 2026-08-12

- Root cause for missing daily webhook messages: the isolated services were healthy but deliberately
  configured `MARKET_STATUS_NOTIFICATIONS_ENABLED=false`, `MARKET_STATUS_DRY_RUN=true`; n8n workflow
  `xPrJ9eh7RXtBopUh` was inactive and still referenced placeholder credentials.
- Created dedicated n8n inbound Basic Auth and outbound Header Auth credential records, activated
  `Market-Status-Outgoing-WhatsApp-v1`, and moved gateway/destination lookup away from unsupported
  `$vars` into runtime static data. No reusable token or destination was added to the checked-in export.
- Verified inbound auth/schema/formatter with HTTP 200 `TEST_ONLY`, then sent one clearly labelled
  end-to-end WhatsApp delivery test. n8n execution `175` completed successfully through the gateway
  and delivery-record node for event `8759b4fb-c8c6-4a20-adea-f6d5e19871ef`. The temporary send-test
  branch was restored to ordinary suppression immediately afterwards.
- Enabled the backend and disabled dry-run. Scheduler, evaluation worker and delivery worker are
  healthy/OK with zero pending, retry or dead outbox rows. Today's late-start open/movers jobs were
  correctly suppressed as `MISSED_NOTIFICATION_DEADLINE`; no backlog burst was sent.
- Replaced the example inbound values with a dedicated generated Basic Auth credential. The final
  production-client probe from the delivery container returned HTTP 200 with `TEST_ONLY`, and the
  active workflow retains its runtime gateway/destination configuration with no temporary
  configuration or send-test branch.
- Market-status tests pass 28/28 with Ruff; focused paper non-regression tests pass 12/12; n8n
  formatter contract passes. The active paper workflow and route were not modified.

## NSE daily 07:55 ingestion and missing-file WhatsApp alerts — 2026-08-12

- Reviewed the complete `/home/novius2/NIFTY50/nse-csv-ingest` package and mapped it against the
  deployed `services/nse_ingestor`, institutional-flow/FII services, SmartAPI collector, PostgreSQL
  tables and n8n estate. The existing ingestor remains canonical; no duplicate collector was added.
- Replaced weekday/07:30 orchestration with an exchange-calendar-aware 07:55 IST scheduler. It
  resolves the previous official session, uses a PostgreSQL advisory lock and enforces one
  `nse.daily_job_run` per job date.
- Every enabled report now produces an attempt record. Missing files are `unavailable`, make the
  run `PARTIAL`, and create one deduplicated `nse.daily.files.missing.v1` event rather than one alert
  per file. Delivery uses an isolated durable outbox and retry worker; paper trading is untouched.
- Added and activated n8n workflow `NSE-Daily-Ingest-WhatsApp-v1` at
  `/webhook/codex-nse-daily-ingest-v1`, with Basic Auth, an explicit event whitelist and concise
  WhatsApp formatter.
- Production proof for source session 11 August: 17 expected, 5 available/already loaded and 12
  unavailable; one outbox event was sent with HTTP 200. n8n execution `227` ran the gateway and
  delivery-record nodes. Repeated scheduler ticks were `ALREADY_CLAIMED`.
- Corrected migration startup behavior by adding `nse.schema_migrations`; pre-existing SQL is
  baselined rather than rerun, and the analysis query pack is no longer executed during restarts.
- Both containers are healthy. Container tests pass 5/5, the n8n workflow contract passes, Compose
  validates and `git diff --check` passes. Runbook:
  `docs/nse-reports/DAILY_0755_INGEST_RUNBOOK.md`.

## Master UI/UX transformation integration and release evidence — 2026-08-11

- Added the mandatory evidence ledger under `docs/ui-ux-transformation/` and mapped all 42 legacy routes to seven canonical workspaces plus a separate Admin shell.
- Retained the full all-F&O Home sector canvas (208 stocks, 19 sectors), while delivering the horizontal desktop/tablet workspace dock, five-item mobile bottom dock and explicit More sheet. No persistent left sidebar remains in the rendered DOM.
- Added canonical light tokens and typed workspace primitives; separated transport, freshness and analytical readiness; added WebSocket sequence-gap recovery and serial/de-duplicated startup snapshots to avoid Prisma pool exhaustion.
- Centralised backtesting presentation acceptance so negative-return or low-sample strategies cannot be presented as successful winners. Stored calculation outputs and strategy logic were not changed.
- Completed the final accessibility remediation: named/focusable scroll regions, valid landmarks/tab semantics, accessible form/dialog names and AA text contrast. Deployed axe result is 16/16 scans with zero violations and zero affected nodes.
- Final deployed evidence: Web 11/11; API 68/68; Paper disposable-PostgreSQL suite 23/23; Home 21/21; OIIS/Stock/Admin 33/33; Paper UI 31/31 plus SHORT/lot/P&L proof; Derivatives 14/14; canonical workspaces 24/24; responsive navigation 118/118.
- Canonical screenshots are in `/home/novius2/NIFTY50/ui-ux-transformation-evidence/phase-15-canonical-workspaces/`; responsive evidence is in `phase-12-responsive/`; accessibility JSON is in `phase-14a-accessibility/`.
- The production `trading-stack-novius2-n50-dashboard-1` image was rebuilt and is healthy. No live broker order was placed, SmartAPI collector logic was not replaced by the UI work, and no production record was deleted.
- Open gates are recorded rather than hidden: Home replay/wallboard automation, one physical selected-run Backtesting consolidation, multi-hour heap/soak and cross-engine p95 measurements, manual screen-reader/forced-colour/400% review, and inherited npm dependency findings.

## Paper WhatsApp trade-context repair — 2026-08-12 07:05 UTC

- Confirmed against production event rows that the active formatter received fill/P&L fields but
  not first-class symbol, strategy, original quantity, entry/exit or target-level context. Closed
  events also reconstructed quantity from `remaining_quantity`, producing the hidden `0 units`
  defect.
- Enriched new immutable CloudEvents with symbol, BUY/SELL side, original units, F&O lot size,
  entry/exit prices and strategy identity. Target events now retain target price, observed price,
  hit time and current mark; close events retain entry, exit, quantity and close time. No fill,
  target, cost, tax or P&L calculation changed.
- Reworked the event-specific WhatsApp copy to show stock, LONG `(BUY -> SELL)` or SHORT
  `(SELL -> BUY)`, strategy, entry/target/observed/exit levels, one-lot context, execution state,
  MFE/MAE and actual P&L. Execution closure remains explicitly separate from 5D/30D analytics.
- Updated active n8n workflow `LRFbVccpU3w0B03S` in place; it remained active and retained its
  existing webhook path and credential bindings. Pre-change backup is mode 0600 under
  `/home/novius2/backups/n8n/2026-08-12-paper-context-v4/`.
- Rebuilt/restarted only the four paper services with image
  `sha256:908152741e33f5f712ccaf327c2fbbbdc4b2238dc6b0a02154bfa40c9ff3aa26`;
  API is healthy and all workers have restart count zero. Outbox verification: 237 delivered,
  zero pending/retry/dead-letter rows.
- Verification: notification policy 16/16; focused Python tests 12/12; runtime integration tests
  correctly skipped 2/2 without `TEST_DATABASE_URL`; controlled n8n/WhatsApp delivery test
  returned HTTP 200 and gateway status `sent` with result ID 4910. The test created no trade.

## Paper Trading typography uplift — 2026-08-12 08:36 UTC

- Raised every explicit Paper Trading Command Center text declaration below 10px to a 10px
  minimum, including the previously 6px target timestamps, 7px matrix metadata, 8px target chips
  and conversion labels, and 9px chart/table support text. Headings and financial values retain
  their larger hierarchy.
- Rebuilt and deployed `trading-stack-n50-dashboard:latest` as image
  `sha256:99a4c6622551`; the authenticated dashboard is healthy with restart count zero.
- Extended the Paper Playwright regression with computed-style typography-floor checks and a
  390x844 mobile run. Result: 34/34 checks passed; 538 visible desktop text nodes and 537 mobile
  nodes have a computed minimum of 10px, with no body overflow at 1920, 768 or 390 widths.
- Evidence: `/home/novius2/NIFTY50/ui-ux-transformation-evidence/paper-font-uplift-2026-08-12/`
  contains desktop, tablet, mobile and full-page screenshots plus `results.json`.

## Complete live PostgreSQL catalog and freshness report — 2026-08-12 08:42 UTC

- Generated `docs/database/POSTGRES_COMPLETE_SCHEMA_AND_FRESHNESS_2026-08-12.md` directly from the
  live PostgreSQL 16 `tradingdb` catalogs. It covers 24 application schemas, 455 ordinary tables,
  16 partitioned-table parents and 56 views (527 relations total; 29,736 Markdown lines).
- Every relation includes columns/types/nullability/defaults, constraints, indexes, ownership,
  partition relationship, estimated live/dead rows, heap/index/total size, scan/write counters,
  maintenance evidence, observed update cadence and latest timestamp evidence when estimable.
- Added executive schema totals, 50 freshest-table ranking, 50 largest-relation ranking and an
  exact direct-`MAX()` spot-check of ten leading live candidates. Report distinguishes heartbeat
  freshness, data freshness, ANALYZE estimates and contractual scheduling rather than treating
  PostgreSQL connection health as proof that all data is current.
- Added reproducible generator `scripts/generate_postgres_schema_inventory.py`; Python compile and
  `git diff --check` pass. No schema or production data was changed.
# Email authentication and Clarity delivery repair (2026-08-12 UTC)

- Reproduced Firebase verification failure: the automatically generated N50 `continueUrl` was rejected with `UNAUTHORIZED_DOMAIN`.
- Changed the client to send a continue URL only when explicitly configured; blank now uses Firebase's hosted verification completion page.
- Added optional `N50_FIREBASE_AUTH_CONTINUE_URL` and stage equivalent to the dashboard build contract.
- Confirmed Mailpit is not applicable to the current hosted Firebase email path and did not add a misleading unused SMTP dependency.
- Added `https://t.clarity.ms` to API and ingress `connect-src`; live Clarity collection now returns HTTP 204.
- Deployed the dashboard and reloaded Nginx. API tests 70/70, web tests 13/13, both typechecks passed, auth/Clarity Playwright regression 8/8.
- Evidence: `docs/ui-ux/AUTH_EMAIL_AND_CLARITY_FIX_2026-08-12.md` and `output/playwright/auth-email-clarity/`.

## Paper Trading admin-only durable comments — 2026-08-12 UTC

- Added idempotent migration `008_admin_trade_comments` and deployed `paper_trading.trade_comments` with trade FK, administrator identity, 2,000-character validation and trade/time index.
- Added an administrator-only comments column to All Paper Trades and a Comments tab with durable history and CSRF-protected creation. Ordinary users receive no comment metadata/content and cannot call the endpoints.
- Successful creation is audited as `PAPER_TRADE_COMMENT_CREATE`; no execution, P&L, target, observation, webhook or broker-order path changed.
- Validation: canonical API 71/71 and web 13/13 tests, both typechecks, disposable migration 1/1, authenticated Playwright 65/65, unauthenticated GET/POST both HTTP 401. Dashboard and paper services remained healthy.
- Evidence and contract notes: `docs/paper-trading/ADMIN_TRADE_COMMENTS_2026-08-12.md` and `tools/playwright/output/playwright/paper-trading-command-center/`.

## Rolling Monthly independent research strategy — 2026-08-12 23:30 UTC

- Reviewed every artefact in `/home/novius2/NIFTY50/Monthly-Strat`, including the complete V2
  methodology, JSON factor contract, ten-sheet workbook, DOCX report and 23,069 scored-trade rows.
- Implemented an isolated `rolling_monthly` PostgreSQL schema, V2 factor engine, canonical-data
  runner/daemon, authenticated API and separate `Rolling Monthly` workspace at
  `/n50/strategy/rolling-monthly`. It does not import OIIS and has no Paper Trading/broker path.
- The first real run evaluated 219 active F&O underlyings for the 11 Aug signal / 12 Aug entry:
  13 LONG and 29 SHORT scanner matches, 0 High, 0 Medium, 42 Low, with complete 50/50 NIFTY breadth.
  The UI correctly reports NO TRADE and presents only the closest rejected matches for diagnosis.
- Validation: Python 6/6; API 71/71; web 13/13; API/web type checks; production build; deployed
  Playwright 28/28 at 1920x1080 and 390x844; repeat-run candidate identity stable; runner and
  dashboard containers healthy.
- Full implementation and evidence paths are in
  `docs/rolling-monthly/IMPLEMENTATION_REPORT_2026-08-12.md`.

## Navigation, interaction and strategic-journey upgrade — 2026-08-12 23:58 UTC

- Deployed a compact seven-workspace shell, universal `Ctrl/Cmd+K` command palette, central
  shortcut/focus registry, permission-aware live entity search, strategic URL context and browser
  Back scroll restoration. Removed workspace subtitles and moved Sign out into the user menu.
- Added shared Page Header, Return to Source, Related Journey, Source Freshness and collapsed
  Learn-about-analysis components to the priority Home -> Stock -> OIIS -> Paper -> Backtest ->
  Data Quality journey. OIIS formulas are now below current evidence.
- Preserved all legacy routes and the independent Rolling Monthly dashboard; it is discoverable
  through Commands/mobile More without becoming an eighth primary workspace.
- Validation: web tests 17/17, interaction Playwright 25/25, responsive navigation 118/118,
  Paper Trading 65/65 and final Axe 16/16 with zero violations. Production dashboard is
  healthy. No broker order, collector, strategy formula, Paper calculation, schema or data changed.
- Evidence: `docs/ui-ux-transformation/NAVIGATION_INTERACTION_UPGRADE_2026-08-12.md`.

## Complete backend OpenAPI documentation package — 2026-08-13 UTC

- Audited the complete repository for Express/Fastify, FastAPI, Go ServeMux and WebSocket HTTP
  surfaces. Generated a separate documentation package at
  `/home/novius2/NIFTY50/backend-openapi-documentation-2026-08-13`.
- Documented 276 unique operations across 17 services. The package includes an aggregate catalogue,
  YAML and JSON per-service specifications, source-linked endpoint reference, route inventory,
  authentication/safety guides, request examples, multi-service Swagger UI and reproducible tools.
- Captured the authoritative OpenAPI emitted by seven running FastAPI services, including the full
  Paper Trading schema, and used source-derived contracts for Express, Fastify, Go and WebSocket
  endpoints. No credential values were read into or written to the deliverable.
- Validation: 18 specifications parsed as OpenAPI 3.1; 552 aggregate plus per-service operations
  checked; unique operation IDs, path parameters, internal schema references and source paths all
  pass. No runtime service, database record, API contract or deployment was changed.

## OIIS selected-list daily rollover — 2026-08-13 04:27 UTC

- Made the OIIS watchlist strictly trade-date scoped. At the first OIIS loop after IST midnight,
  earlier rows are deactivated and entry-disabled with `updated_by=oiis-live-day-rollover`; no
  candidate, run, claim, paper-trade or audit evidence is deleted.
- Dashboard and candidate APIs now default to the current IST date instead of falling back to the
  latest prior run. Manual creation is rejected for a non-current date, and prior-date rows cannot
  be edited or reactivated through the watchlist mutation endpoints.
- Deployed the OIIS worker and N50 dashboard. Startup expired 48 stale active rows from 10–12 Aug;
  the 15 current 13 Aug rows remained active. Live API returned trade date `2026-08-13` with all
  15 watchlist rows belonging to that date.
- Tightened the SmartAPI collector's dynamic OIIS subscription query from a yesterday-to-tomorrow
  window to the exact current Asia/Kolkata date. The deployed refresh selected 15 current OIIS
  tokens and no prior-date rows, preventing stale daily lists from consuming token capacity.
- Validation: OIIS Python tests 26/26, API tests 74/74, API typecheck and production dashboard
  build, and Go store/collector tests passed; OIIS, dashboard and collector containers are healthy.
  A non-canonical duplicate OIIS container that could not resolve its database was stopped; the
  canonical `trading-stack-novius2` worker remains running.

## SmartAPI derivatives archive recovery watch — 2026-08-13 06:17 UTC

- Diagnosed the all-stock F&O option-chain archive as a database materialisation backlog rather
  than an absent UI feed. The old snapshot used partition-spanning per-contract LATERAL history
  lookups for roughly 2,584 contracts; REST logs also contained SmartAPI 403/rate-limit responses.
- Reworked the archive to use the collector's existing canonical `instrument_state` cache for
  quotes, volume and OI, preserving the existing WebSocket connection and adding no broker calls.
  A stale watch, 45-second attempt timeout, three bounded attempts and exponential 5/10-second
  database-only retries are active. Stale/terminal failure notifications use the existing
  rate-limited collector alert path.
- Added explicit archive watch status, snapshot age and fresh/stale/missing contract counts to the
  Options Intelligence API and UI. `Rolling 60 Day` is now a command-search alias for the governed,
  independent `Rolling Monthly` route `/strategy/rolling-monthly`; no second strategy was invented.
- Deployed collector and dashboard. Two consecutive snapshots completed on the first attempt in
  8.5s and 9.7s. The 06:17:06 UTC snapshot contains 2,584 contracts across 187 underlyings, 2,570
  fresh contracts, 13 stale contracts and 2,583 two-sided quotes. Collector, dashboard and Rolling
  Monthly containers are healthy; both public routes return HTTP 200.
- Validation: Go collector/store/config tests pass, TypeScript API/web typechecks pass, web tests
  17/17 pass, and both production images build successfully. No orders, paper-trade behavior,
  strategy formula, database schema or production records were changed.

## Strategy navigation and Rolling Monthly backtest history — 2026-08-13 07:12 UTC

- Replaced the desktop `OIIS Lab` workspace label with an extensible `Strategy` navigation menu.
  Hover/focus exposes separate `OIIS Lab` and `Rolling Monthly` destinations; mobile More retains
  both destinations. Their routes, calculations and runtime services remain independent.
- Added a `Backtest history` tab to Rolling Monthly backed by additive PostgreSQL evidence tables:
  16 High/Medium/Low band summaries, 40 condition pass/fail comparisons, 50 descriptive indicator
  correlations and 23 annual High/Medium summaries covering 1 Oct 2021 through 31 Jul 2026.
- The UI reports actual successful/failed counts, clean +1/+3/+5 outcomes, adverse 2% events,
  MFE/MAE, profit factor, yearly stability, condition uplift and correlation evidence. The governed
  success definition is clean +3% by D+5 before a 2% adverse event under the daily-OHLC stop-first
  model; correlation is explicitly descriptive rather than causal.
- Applied migration `db/sql/039_rolling_monthly_backtest_evidence.sql`, rebuilt and deployed the
  N50 dashboard, and confirmed the container healthy. Validation: web tests 18/18; production
  Playwright 41/41 at 1920x1080 and 390x844, including hover menu destinations, API record counts,
  both directions/all bands, outcome counts, evidence sections, zero console errors and no body
  overflow. Screenshots are under `tools/playwright/output/rolling-monthly/`.

## Rolling Monthly last-Tuesday expiry journey — 2026-08-13 08:42 UTC

- Added a separate `Expiry journey` view anchored to the last Tuesday of each month, not the first
  trading day. If that Tuesday is not a valid exchange session, the signal resolves to the latest
  available session on or before it; the entry remains the next valid session open.
- Added additive `rolling_monthly.expiry_run` persistence and an idempotent `backfill-expiry`
  runner command. Six completed expiries from February through July 2026 were reconstructed from
  canonical daily bars. The daemon refreshes only the latest completed expiry, avoiding repeated
  historical work and opening no new SmartAPI connection.
- The dashboard exposes original expiry-close quality, score, mandatory-gate state and full captured
  conditions; entry/current cash-equity price; current direction-normalised return; MFE/MAE; and a
  D+5 SUCCESS/FAILED/PENDING outcome. SUCCESS is clean +3% before a 2% adverse event; same daily-bar
  target/adverse is conservatively adverse-first.
- Added six-expiry performance cards with successful/failed counts, High/Medium/Low mix, pending
  count, success rate and current mean return. Production API returns six months and 289 candidate
  observations. Rolling Monthly remains independent of OIIS and disconnected from Paper Trading.
- Validation: Rolling Monthly Python tests 7/7, web tests 18/18, API/web typechecks, production
  builds, migration and both containers healthy. Authenticated production Playwright passed 51/51
  at 1920x1080 and 390x844 with no console errors/body overflow. Evidence is under
  `tools/playwright/output/rolling-monthly-expiry/`.

## Rolling Monthly Month–Year stability — 2026-08-13 09:00 UTC

- Replaced the annual stability presentation with a true Month–Year history. The backtest view now
  groups the supplied five-year research observations by signal month, direction and High/Medium
  quality band, ordered newest first; the independent last-Tuesday expiry journey is unchanged.
- Added additive table `rolling_monthly.backtest_monthly_summary` through migration
  `db/sql/041_rolling_monthly_backtest_monthly_summary.sql` and a reproducible standard-library
  generator. It contains 118 side/band cohorts across 49 distinct months from October 2021 through
  July 2026.
- Each Month–Year row exposes episodes, successful/failed counts, clean +3%/+5%, 2% adverse rate,
  T5/S2 mean, profit factor and median MAE. The previous annual evidence table remains available
  for audit compatibility but is no longer used by this dashboard section.
- Rebuilt and deployed the `/n50` dashboard. API/web typechecks, 18/18 web tests and 2/2 Rolling
  Monthly API tests pass. Authenticated production Playwright passed 53/53 at 1920x1080 and
  390x844; screenshots are in `tools/playwright/output/rolling-monthly-expiry/`.

## Rolling Monthly data-integrity and entry-timing correction — 2026-08-13 09:55 UTC

- Reconciled the supplied August review against current canonical PostgreSQL bars instead of
  hard-coding its stock list or conclusions. The old research CSV genuinely loses most equities
  from 12 June through 17 July and ends on 7 August, but the current `bars_1d` estate has repaired
  those sessions. The current confirmed scanner finds 15 reviewed names on 3 August, HYUNDAI on
  4 August and BOSCHLTD on 5 August; MANAPPURAM remains correctly rejected.
- Upgraded Rolling Monthly to factor version `2.1.0-research` with exchange-session completeness
  gates for monthly, weekly, previous-session and next-session inputs. Missing signal-time data
  blocks qualification. Missing next-session entry data leaves the valid signal visible with a
  non-executable missing-entry state instead of deleting it.
- Persisted explicit model provenance: `CONFIRMED_CLOSE_NEXT_SESSION_OPEN`, information cutoff at
  signal-session close, and next-valid-session-open entry. A separate month-end-only strategy was
  deliberately not invented or combined with these results.
- Added additive evidence governance and data-driven exchange-calendar recovery through migration
  `042_rolling_monthly_evidence_governance.sql`. The old five-year quality evidence is now
  `BLOCKED_DATA_QUALITY_REBUILD` and the Backtest History UI labels it quarantined.
- Replayed the research engine to
  `/home/novius2/NIFTY50/monthlystrat/reviewed-output/rolling_monthly_5y_20260807_20260813T094228Z`.
  It produced 21,858 trade rows and 40,688 occurrences, detected 22,682 incomplete symbol-session
  records and generically identified probable LTIM/LTM duplicate lineage across 799 sessions. The
  output remains an audit artefact, not approved performance evidence.
- Detailed findings and remaining release blockers are in
  `docs/rolling-monthly/DATA_INTEGRITY_STRATEGY_REVIEW_2026-08-13.md`. Validation: service tests
  10/10, research tests 13/13, API route tests 2/2, web tests 18/18 and authenticated production
  Playwright 57/57 at desktop/mobile. No Paper Trading connection or broker order was added.

## OpenAPI documentation refresh for Rolling Monthly — 2026-08-13 10:05 UTC

- Regenerated the complete backend OpenAPI package after the Rolling Monthly integrity changes.
  Both existing endpoints remain unchanged, but their response contracts are now typed rather than
  represented as generic objects.
- The dashboard schema documents factor version 2.1, confirmed-close/next-session-open provenance,
  live-candidate versus matured-evidence separation, evidence-governance status and the
  non-executable `MISSING_ENTRY` state. Candidate history, `signalDate` date validation and symbol
  validation are also explicit.
- Added safe request examples and `CHANGELOG.md`, regenerated YAML/JSON/catalogue/inventory files,
  and validated all 18 specifications: 552 catalogue-plus-service operations, zero validation
  errors. Refreshed package:
  `/home/novius2/NIFTY50/NIFTY50-backend-openapi-documentation-2026-08-13.zip`.

## NSE Intelligence production integration — 2026-08-13 11:20 UTC

- Corrected the prior planning-only handoff by implementing the real-data NSE Intelligence
  dashboard at `/institutional/nse-intelligence`, with `/nse-intelligence` compatibility redirect.
  It appears in the Data & Operations header and Search & Commands.
- Added authenticated overview/reports/health APIs backed by `nse.daily_job_run`,
  `nse.ingest_run_reports`, `nse.file_registry`, `nse.fact_bhavcopy_udiff` and
  `nse.fact_text_events`. No prototype market arrays or synthetic values were copied.
- The UI separates scheduler outcome from analytical readiness. Production currently reports a
  `PARTIAL` job but `DEGRADED` usable cash intelligence: 5/5 core inputs, 5/17 total reports,
  46,057 rows loaded, and exact missing-file reasons. Official 12 August EQ breadth reconciles to
  976 advancers, 1,451 decliners and 32 unchanged across 2,459 securities.
- Command Centre, normalized Events and all 17 Reports & Health rows are live. Sector and
  stock-level F&O views fail closed with explicit prerequisite reasons instead of static/zero
  widgets. No new broker connection, database mutation, Paper Trading action or order path exists.
- API/web typechecks pass; API tests 74/74 and web tests 18/18 pass. Production build and container
  health pass. Authenticated Playwright passed 21/21 at 1920x1080 and 390x844; evidence is under
  `output/playwright/nse-intelligence/`. Implementation detail:
  `docs/nse-reports/NSE_INTELLIGENCE_IMPLEMENTATION_2026-08-13.md`.

## Rolling Monthly next-expiry cohort reports — 2026-08-13 12:00 UTC

- Added separate July 2026, June 2026 and May 2026 tabs to the independent Rolling Monthly
  `Expiry journey`. Each report includes every six-condition base-scanner match and separately
  states whether the V2 quality model considered it entry-eligible.
- Added direction-normalized cash-equity performance from next-session entry through the following
  monthly expiry: final return, maximum favourable move, maximum drawdown, dates of both extremes,
  observed sessions and `MATURED`/`DEVELOPING`/`INCOMPLETE`/`NO_DATA` state.
- June and May are matured. July is intentionally developing through the latest 12 August bar toward
  the projected 25 August last-Tuesday expiry; it is not presented as a final outcome.
- Production averages are documented in
  `docs/rolling-monthly/EXPIRY_COHORT_REPORTS_2026-08-13.md`. The two matured cohorts have a combined
  trade-weighted average expiry return of approximately -1.09%; all three including developing July
  are provisionally -1.12%.
- API tests pass 74/74, web tests pass 20/20, API/web typechecks pass, production build/container
  health pass and authenticated desktop/mobile Playwright passes 24/24. The OpenAPI Rolling Monthly
  expiry contract and ZIP were regenerated. No Paper Trading or broker-order integration was added.

- Follow-up: stock symbols in the cohort table now open an actual weekly OHLCV candlestick dialog.
  Candles are aggregated server-side from canonical `bars_1d`; purple vertical lines mark calendar
  months, and signal/next-expiry dates remain visible. The additive authenticated chart endpoint is
  `/v1/rolling-monthly/expiry-candidates/{candidateId}/chart`. Production Playwright now passes
  28/28 including desktop/mobile open-render-close coverage.

## Paper Reward vs Pain closed-execution border — 2026-08-13 13:45 UTC

- Reward vs Pain bubble fill continues to encode the analytical grade. A distinct 5px green border
  now identifies execution positions whose `remaining_quantity <= 0`; this does not imply the 5D or
  30D analytical observation has finished.
- Added explicit explanatory copy and accessible open/closed state to each bubble. Production
  verification found 9 closed and 3 open bubbles, confirmed the closed stroke as `rgb(11, 122, 83)`,
  and found no product console errors. Web typecheck and all 21 web tests pass.

## Independent Long-Only Options Router v2.0 — 2026-08-13 17:30 UTC

- Extracted and reviewed the complete package at
  `/home/novius2/NIFTY50/Long-derivatives/Long_Only_Options_Implementation_Package_v2.0`.
- Added the independent Strategy-menu route `/strategy/long-options`. It reads canonical
  `fno_volatility` movement and exact option-structure evidence, not OIIS or Rolling Monthly.
- Enforced PAPER-only, BUY-to-open/SELL-to-close safety. ATM straddles and delta strangles are the
  only PAPER routes; calls and puts remain shadow-disabled. No paper-trade write or live broker
  order endpoint was connected.
- Hard gates fail closed for stale/crossed quotes and unavailable sequence, event, depth, delta or
  tail evidence. The production response contains 14 real structures across five underlyings and
  correctly reports zero READY after the quote window expired.
- Added three authenticated APIs and regenerated the backend OpenAPI YAML/JSON/catalogue. API and
  web typechecks/builds pass, policy tests pass 5/5, production container is healthy and
  authenticated Playwright passes 25/25 at desktop/mobile.
- Implementation and remaining promotion blockers are documented in
  `docs/long-options/LONG_OPTIONS_IMPLEMENTATION_2026-08-13.md`.

## Rolling Monthly current and historical entry annotations — 2026-08-13 17:42 UTC

- Current candidate stock buttons and historical expiry-cohort stock buttons now open the same
  weekly evidence chart.
- The API returns canonical current/past qualification events for the selected symbol. Purple dots
  mark condition-met sessions; blue diamonds and solid blue vertical lines mark actual entry price
  and week. The selected entry is labelled, while past entries remain visible without label clutter.
- An evidence list states each signal date, entry date, entry price, direction and eligibility.
  Events are sourced from `rolling_monthly.candidate`, not inferred from candles.
- API/web typechecks pass, Rolling Monthly route tests pass 3/3, production container is healthy,
  and authenticated desktop/mobile Playwright passes 34/34. Detail:
  `docs/rolling-monthly/ENTRY_MARKERS_2026-08-13.md`.
# Stock Long Options funnel and NIFTY Weekly Options (2026-08-13)

- Corrected the stock Long Options presentation to expose the complete governed funnel rather than making the five-name live shortlist look like the available universe.
- Added independent dashboard `/strategy/nifty-weekly-options` and API `/v1/nifty-weekly-options/summary` for the nearest persisted NIFTY weekly expiry.
- The new strategy evaluates a BUY ATM straddle and BUY approximately 30-delta strangle using actual bid/ask, IV, delta, volume, OI and the effective NIFTY lot size.
- It is intentionally `SHADOW_NO_TRADE`: `TARGET_PROBABILITY_NOT_CALIBRATED` prevents Paper Trading or live execution.
- Implementation rationale: `docs/long-options/FNO_FUNNEL_AND_NIFTY_WEEKLY_2026-08-13.md`.

## NIFTY option-chain session retention and weekly-strategy OI context — 2026-08-14

- `option-chain-watcher` now reads `public.trading_calendar` and suppresses NSE polling and
  persistence outside the effective Asia/Kolkata exchange session. Holidays and unavailable
  session times fail closed.
- During the session, unchanged exchange-native snapshots are suppressed. Capture time and locally
  decaying Greeks are excluded from the fingerprint; an OI, OI-change, price, volume or bid/ask
  change still persists a new snapshot.
- Before cleanup, 1,793 out-of-session snapshots and 46,618 child legs were exported as gzipped CSV
  and checksum-validated. The exact 1,793 snapshots were then deleted in one transaction; cascading
  deletion removed their legs. The database retains 582 in-session snapshots and 15,132 legs, with
  zero calendar-invalid snapshots.
- Recoverable exports and manifest:
  `/home/novius2/NIFTY50/backups/option-chain-watcher/2026-08-14-out-of-session-cleanup/`.
- The independent NIFTY Weekly Options API/UI now shows OI coverage, CE/PE totals, PCR, day OI
  change, call/put walls, same-session change and per-strike OI change. This remains descriptive
  `SHADOW_NO_TRADE` evidence and does not create a Paper Trading or broker-order path.
- Watcher tests pass 4/4; NIFTY weekly API tests pass 5/5; API/web typechecks pass; production builds
  are healthy; authenticated desktop/mobile Playwright passes 41/41.
- OpenAPI was regenerated and validated: 18 specifications, 572 aggregate operations, zero errors.
  Updated ZIP: `/home/novius2/NIFTY50/NIFTY50-backend-openapi-documentation-2026-08-13.zip`.

## NIFTY Weekly & Monthly Options V2 — 2026-08-14 04:05 UTC

- Reviewed the complete `/home/novius2/NIFTY50/Niftyoptiknv2` prompt, HTML, architecture,
  API, policy, migration template, cost model, events and n8n reference.
- Canonical route is now `/strategy/nifty-options`; `/strategy/nifty-weekly-options` remains a
  compatible deep link. The Strategy menu label is `NIFTY Options`.
- The existing NSE watcher now collects distinct W0 and M0 surfaces during exchange sessions using
  one expiry-registry lookup and one request per distinct expiry. If W0=M0 it stores once. Dedupe is
  expiry-specific and the existing out-of-session suppression remains active.
- Production captured W0 2026-08-18 and M0 2026-08-25, each with 13 strikes / 26 two-sided legs.
- Added authenticated `/v1/nifty-options/summary` and `/v1/nifty-options/expiries` APIs and six UI
  views: Command Centre, Weekly, Monthly, Chain & Surface, Paper Book, Validation & Health.
- Remains `SHADOW_NO_TRADE`: uncalibrated scores render `—`; Paper Book is isolated and empty;
  no Paper Trading or live broker write path was added. Every opening leg remains BUY.
- Watcher 6/6, API 84/84, web 21/21, production build and service health pass. Authenticated
  desktop/mobile Playwright passes 53/53. OpenAPI validates 18 specs / 576 aggregate operations.
- Full implementation record:
  `docs/derivatives/NIFTY_OPTIONS_V2_IMPLEMENTATION_2026-08-14.md`.
# 2026-08-14 — Versioned Paper/Backtest trade-quality scoring

- Added leakage-safe `n50-trade-quality@1.0.0` scorer in `neon-stock-terminal/apps/api/src/lib/tradeQuality.ts`.
- Cash weights are 55 process / 45 outcome; Options are 60 / 40. Confirmed hard fails override profit.
- Missing historical entry evidence remains `NOT_ESTIMABLE` with coverage; it is not silently rated zero.
- Paper Trading includes `/paper-trading?tab=quality`, row/detail scores, and required forward plan/risk fields.
- Backtest trade projections now expose `tradeQuality`; old snapshots without the required entry-time evidence remain honest partials.
- Additive migration: `services/paper_trading/migrations/009_trade_quality_assessments.sql`.
- Historical durable checkpoint: `cd neon-stock-terminal/apps/api && npm run trade-quality:backfill` after migration.
- Full report: `docs/paper-trading/TRADE_QUALITY_SCORING_IMPLEMENTATION_2026-08-14.md`.
- Validation and deployment: API 89/89, API/web typecheck, web build, disposable PostgreSQL migration and authenticated desktop/mobile Paper plus Backtesting Playwright passed.
- Live migration `009_trade_quality_assessments` is applied. Twenty-one trade groups have durable snapshots; current visible legacy trades remain honestly `NOT_ESTIMABLE` because the original entry evidence does not exist.
- Runtime evidence and rollback are in the full report. Updated OpenAPI archive: `/home/novius2/NIFTY50/NIFTY50-backend-openapi-documentation-2026-08-14.zip`.

## Paper Trading loading incident — 2026-08-14 08:40 UTC

- The Paper workspace was delayed by an unused Weekly Performance query that remained after its UI widget was removed. It generated weekly correlated valuation/P&L/NIFTY lookups and took 8.410 seconds during reproduction under database load.
- Removed that dead read query from `GET /v1/workspace/paper-trading`; no paper write, execution, calculation, notification or stored observation changed.
- Added a three-second slow-load explanation plus a safe 20-second timeout and retry action so the page cannot remain on an indefinite spinner.
- Post-deployment authenticated API response time is 0.079–0.151 seconds across three requests, down from 8.670 seconds. API 89/89, typechecks, build and authenticated desktop/mobile Playwright pass.
- Full incident record: `docs/paper-trading/PAPER_LOADING_INCIDENT_2026-08-14.md`.

## Paper Trade Quality Matrix and durable reviews — 2026-08-14 12:58 UTC

- Reviewed and safely adapted `/home/novius2/NIFTY50/trade--quality/trade_quality_matrix_ui_bundle` into Paper Trading → `What good looks like`.
- Added server-authoritative process/outcome matrix, per-trade criterion evidence, 12 cash and 16 options hard-risk overrides, and admin-only versioned reviews.
- Migration `010_trade_quality_reviews` is live. Reviews are append-only, CSRF-protected and audited; process ratings require explicit confirmation that evidence existed at or before entry.
- Backfill evaluated all 24 paper trade groups. Latest results remain 24 `NOT_ESTIMABLE` because legacy process evidence was not captured; no false zero or demo score was created.
- API 90/90, focused 11/11, API/web typechecks, production build, disposable/live migration, Chromium desktop/mobile and CSRF-negative regression pass.
- Full report: `docs/paper-trading/TRADE_QUALITY_MATRIX_IMPLEMENTATION_2026-08-14.md`.
- Updated validated OpenAPI ZIP: `/home/novius2/NIFTY50/NIFTY50-backend-openapi-documentation-2026-08-14.zip`.
## 2026-08-25 — One-repository consolidation

- Canonical source and sole deployment checkout: `/home/novius2/trading-stack`.
- Release branch: `master`; remote: `https://github.com/PM1288/Nifty-Backtesting_Q2-2026.git`.
- Full consolidation evidence and rollback instructions: `docs/REPOSITORY_CONSOLIDATION_2026-08-25.md`.
- The 82 GB strategy artifact tree was moved under the canonical ignored `platform/nifty_stratlab/outputs/` path; `n50-dashboard` now mounts that path and has no dependency on the retired checkout.
- Restored NSE scheduler/outbox/delivery implementation and tests from the former delivery tree. Kept the newer canonical mobile dispatcher rather than restoring the superseded Firebase implementation.
- A final whole-tree scan also restored migrations `044` and `049`, audit generators, UI/UX and Paper workflow regressions, and the non-binary technical documentation corpus. Large generated evidence is retained in the canonical ignored archive rather than Git.
- Validation: web 29/29, API 122/122, NSE ingestor 5/5 and Go tests passed; Compose/source gates passed; rebuilt dashboard and NSE ingestor images; dashboard, scheduler and delivery containers healthy; public home and auth-session endpoints returned HTTP 200.
- Current performance caveat: concurrent browser suites can drive a market-universe SQL query above 70 seconds. Run critical Playwright suites sequentially pending query optimisation.

## 2026-08-25 — Strategy and Paper Trading performance repair

- Removed the full `/v1/overview` analytical workload from the shared application shell. The permanent header ticker now uses authenticated `GET /v1/overview/header`, a three-index query measured at approximately 0.10 seconds.
- Made `/health` and `/ready` constant-time probes and moved expensive database/snapshot/statement diagnostics to the explicit admin-only `/health/details` endpoint.
- Disabled the in-process analytical snapshot scheduler in production; snapshot-backed routes retain on-demand stale-while-revalidate behavior.
- Monthly Strategy now renders its four sources progressively, requests the compact selected-entry Absolute Monthly payload first, and loads the all-stock rejection ledger only when requested.
- Strategy ledgers render 250 rows at a time while filtering, counts and CSV export continue to operate on the complete loaded population.
- Rolling Strategy progressively paints the newest 250 opportunities before hydrating the complete 5,078-row historical ledger; the complete API remains available by omitting `historyLimit`, and export waits for full hydration.
- Replaced the full-overview per-underlying lateral instrument scan with a normalized instrument-universe pass and profile join.
- Restored PostgreSQL to the canonical 2 CPU / 2 GiB / 80-connection runtime profile without replacing the persistent volume. Verified 57 durable paper trade groups after recreation.
- Measured authenticated production improvements: Paper Trading 29.9 s under contention to 3.25 s; Absolute Monthly 18.6 s / 20.2 MB to 2.05 s / 3.1 MB; health up to 3.95 s to 0.05–0.10 s.
- API tests 122/122, web tests 45/45, both typechecks/builds and the canonical preservation gate pass. Full evidence and rollback: `docs/worklogs/strategy-paper-performance-repair-2026-08-25.md`.
- A subsequent three-day feature-preservation audit passed the notifier/voice controls, monthly and rolling rejection ledgers, Paper Workbench and market book, fixed-capital/swing simulations, parallel evidence export, logos, native/target cursor, Trendlyne, Long Options, NIFTY Options, command palette and responsive navigation. Stale Playwright timing/calendar assumptions were updated; no production feature was removed to satisfy a test.

## 2026-08-25 — Paper Trading progressive loading

- Removed the browser's terminal 60-second abort for the canonical Paper evidence request.
- Added fast authenticated `/v1/workspace/paper-trading/bootstrap`; portfolio counts and accounting totals render first while complete paths, targets, quality evidence and simulations continue in the background.
- Slow/full hydration cannot erase the valid summary. Failures retain usable information and expose a detailed-evidence retry.
- Applied additive read indexes in `db/sql/054_paper_workspace_read_indexes.sql`; the per-trade OIIS entry-evidence lookup improved from about 1.35 seconds to 0.19 seconds for the current ledger.
- No trading data, formulas, execution semantics or paper/live permissions changed. Full evidence: `docs/worklogs/paper-progressive-loading-2026-08-25.md`.

## 2026-08-25 — Configurable low-noise WhatsApp adapter and entry evidence media

- Replaced the default Paper outbox's external n8n hop with a direct adapter in the independent
  `paper-webhook-worker`; trading calculations and database writes never wait for notification delivery.
- Standardised the configurable destination variables as `WA_GATEWAY_URL`,
  `WA_GATEWAY_API_TOKEN_FILE` and `WA_MYSELF_CHAT_ID`. The secret is Docker-mounted and never stored
  in Git; changing a group requires deployment configuration only.
- Routine acknowledgements, pending/tick/horizon chatter and transient stale/recovered flaps remain
  durable but are suppressed from WhatsApp. Entry, target, partial/full exit, reject, summaries,
  critical failures and sustained/broad data outages remain enabled.
- Paper entries render a 1080 x 1080 PNG from time-valid NSE one-minute candles with an entry line,
  RSI panel and O/X factor evidence. Media lookup/rendering is fail-soft, so text delivery remains.
- Gateway and rollback contract: `services/paper_trading/docs/whatsapp-gateway-v4.md`.

## 2026-08-25 — WhatsApp Paper evidence V5

- Paper entry copy now bolds company name and symbol, rounds O/X/RSI to two decimals, adds
  time-valid 52-week high/low/range position and summarises up to three Trendlyne BUY reports from
  the prior 30 days. An explicit no-suggestion state is shown when no BUY exists.
- Removed the repetitive simulation/no-live-order footer and MFE/MAE from WhatsApp messages; the
  `PAPER ENTRY`, `PAPER TARGET` and `PAPER EXIT` headings remain explicit.
- Entry PNG is now 1080 x 1350 with candlesticks, Bollinger 20/2, entry and clipped 52-week
  reference lines, volume, RSI 14 and MACD 12/26/9.
- The existing 16:00 Paper summary now includes open, opened/closed, intraday hit/missed, swing
  hit/open, total target hits and net realised P&L. Existing 09:16 NIFTY and 09:20 movers jobs were
  verified delivered and retained; O/X market-status formatting now uses two decimals.
- Trendlyne continues its durable new-report-only delivery and now bolds company plus symbol.
- Release `9a1f1a4` was pushed to canonical `master` and deployed to `paper-webhook-worker`,
  `paper-scheduler`, and `trendlyne-scraper`. The Paper outbox reconciled at 1,622 delivered and
  zero pending/retry/processing/dead rows immediately after deployment.
- A single labelled format test used the latest durable IDEA paper entry without creating or
  replaying a trade. The gateway accepted media message 6075 (HTTP 200), built from 120 one-minute
  bars with a 55,037-byte PNG. The live evidence resolved Vodafone Idea Ltd., O/X/RSI to two
  decimals, 52-week ₹15.34/₹6.46 and 98.99% range position, with no Trendlyne BUY in the prior
  30 days.
- The Trendlyne startup incremental run inserted exactly one new report, delivered its new-report
  WhatsApp alert, refreshed 2,611 recommendation evaluations, and completed successfully.
- Validation: Paper 23 passed / 6 database-only skipped, Trendlyne 3 passed, market-status 28
  passed, low-noise policy 16 passed, market workflow tests passed, Ruff and mypy passed, Compose
  parsed, and the canonical source gate passed. Today's 09:16 market-open and 09:20 movers events
  were independently confirmed `SENT`; the 16:00 IST Paper scheduler is enabled in the deployed
  container.

## 2026-08-25 — WhatsApp target-hit timing and profit V6

- Target-hit alerts now show target lifecycle, elapsed time, direction-normalised profit per share,
  and gross target profit. Intraday elapsed time uses `HH:MM`; swing elapsed time uses rounded whole
  calendar days.
- Profit is calculated from the configured target price rather than the later observed bar price,
  preventing a gap or overshoot from overstating the target milestone. Gross profit uses the durable
  paper quantity. Long and short trades have separate tested direction handling.
- MFE and MAE remain excluded from both the direct WhatsApp adapter and portable n8n formatter.
- Release `4cd6603` was pushed to canonical `master` and deployed to `paper-webhook-worker`; rollback
  image `trading-stack-paper-trading:rollback-pre-target-v6-20260825` preserves the prior renderer.
- Production-backed render reconciliation passed without sending or replaying events: OFSS intraday
  +1% rendered `01:26`, `+₹116.04/share` and `+₹11,604.00` gross; ETERNAL swing +1% rendered `1 day`,
  `+₹3.27/share` and `+₹7,939.45` gross. Both used target price rather than the higher observed price.
- Validation: Paper 24 passed / 6 database-only skipped, portable notification policy 16 passed,
  Ruff and mypy passed, and the canonical repository gate passed.

## 2026-08-25 — Permanent header stock ticker restoration

- Root cause: the lightweight `/v1/overview/header` performance endpoint returned only NIFTY 50,
  BANK NIFTY and INDIA VIX as `tickerTape`, replacing the former stock tape with index rows.
- Restored a stock-only ticker rail containing the 30 largest absolute current movers from the
  profiled NIFTY-500/F&O equity universe. Index quotes remain in the dedicated header context and
  are no longer repeated as ticker items.
- The focused stock query reads `instrument_profiles`, indexed NSE cash instruments and
  `instrument_state`; production `EXPLAIN ANALYZE` measured 32.687 ms cold for 268 eligible stocks
  and 30 returned rows. The expensive full overview query is not restored to the shared shell.
- Validation: API 123/123 including a dedicated stock-only ticker contract, web 45/45, both
  typechecks and production builds passed.
- Release `60e71e6` was pushed to canonical `master` and deployed as dashboard image
  `sha256:26ccc40a150991eb0dbb5d93079f6fa3e2ff0e5be5d1efe20e895622842a12b3`; rollback image
  `trading-stack-n50-dashboard:rollback-pre-stock-ticker-20260825` preserves the prior build.
- Authenticated public verification returned 30 stock rows in 78.9 ms, beginning with IDEA,
  PAYTM, ANGELONE, IREDA and ADANIENT. All rows had positive prices and numeric percentage
  changes; NIFTY50, BANKNIFTY and INDIAVIX were absent from `tickerTape` as required.

## 2026-08-25 — Additive Paper Trading Simple View

- Added `/paper-trading?tab=simple` as a third Paper Trading view without replacing Portfolio &
  trades or What good looks like. It reuses the existing filter context and canonical trade drawer.
- The fixed-height compact table shows stock identity, IST entry date/time, entry price, O/X
  factors, D0 high, D0 low and direction-normalised maximum drawdown, plus current price and P/L.
- Open trades label current P/L as open actual gross. Closed trades label the latest price path as
  hypothetical gross, preventing current counterfactual evidence from being presented as booked P/L.
- CSV and Excel-compatible exports contain the visible fields as separate columns with two-decimal
  numeric precision. Missing evidence remains blank rather than becoming zero.
- Live ledger validation found 44/44 trades populated for every requested source field. Web
  typecheck, production build, 50/50 web tests, targeted lint and the canonical source gate passed;
  the repository-wide lint remains blocked by 193 pre-existing errors outside this change.
- Browser acceptance is implemented in `tools/playwright/paper-simple-view-regression.mjs`; it checks
  the additive tab, all requested columns, contained scrolling, canonical drawer and both downloads.
- Releases `2e9ba28` and export-precision follow-up `bd206fb` were pushed to canonical `master`.
  The dashboard is deployed healthy as image
  `sha256:2909ded08fbe5eb8862d64fab3769395f2bdffbf9f416c153083ac19a6ff4e34`; rollback image
  `trading-stack-n50-dashboard:rollback-pre-paper-simple-view-20260825` preserves the prior release.
- Authenticated production Playwright passed 19/19 checks and generated valid UTF-8 CSV and
  Excel-compatible `.xls` downloads. Evidence is in
  `output/playwright/paper-simple-view-live-20260825-final/` (ignored runtime output).
- The Max Price cell and exports additionally show direction-normalised P/L in rupees and percent
  at the entry-session high, matching the Low / Max Drawdown cell's price-plus-economics layout.
- Release `ec13201` was pushed to canonical `master` and deployed healthy as dashboard image
  `sha256:6977621dc9f98479ce8883b06d77193c225aa3c205e532a45a3a15a8e0633642`; rollback image
  `trading-stack-n50-dashboard:rollback-pre-simple-high-pnl-20260825` preserves the earlier Simple View.
- Authenticated production Playwright again passed 19/19 checks. The downloaded CSV reconciled the
  first IDEA row at a ₹15.29 session high to +₹2,859 and +0.26% for its captured quantity.

## 2026-08-25 — Simple View entry-month path, column sorting and filters

- Extended `/paper-trading?tab=simple` without changing the Portfolio or quality workbenches. Each
  row now exposes the raw maximum price and direction-normalised maximum drawdown from the actual
  buy timestamp through the end of that calendar month. An unfinished entry month is explicitly
  labelled `TRACKING_TO_DATE`; a past entry month freezes as `MONTH_END_COMPLETE`.
- The API combines post-entry `public.bars_1m` evidence for D0 with indexed `public.bars_1d` rows for
  later sessions in the same calendar month. It does not reuse D+30, include pre-entry prices or stop
  observing when the governed execution closes.
- Added captured-quantity gross P/L and percentage values for the month high and maximum drawdown,
  plus observed-through/session metadata. CSV and Excel-compatible exports contain these fields and
  export only the currently filtered and sorted rows.
- Every data header now sorts ascending/descending and has a compact per-column filter. The existing
  shared search, stock-universe filters, sticky header, contained scrolling and canonical trade
  inspector remain available.
- Validation: API 124/124, web 51/51, both production builds and typechecks, targeted ESLint and the
  canonical repository gate passed. Authenticated production Playwright passed 21/21 checks with 44
  rows, working header filtering/sorting, contained scrolling, drawer inspection and both downloads.
- All 44 production rows had populated entry-month high, adverse price, P/L, drawdown and state in
  the downloaded CSV. PETRONET independently reconciled at entry ₹286.35 × 1,900 shares: month high
  ₹296.80, +₹19,855.00 (+3.65%), adverse price ₹286.35 and ₹0 drawdown across five sessions.
- Release `2ff99df` was pushed to canonical `master` and deployed healthy as dashboard image
  `sha256:fd7ce5faffb1798615d8724f02014fd008c3b6b78215dbe578898e03e2e92df9`.
  Rollback image `trading-stack-n50-dashboard:rollback-pre-simple-month-path-20260825` preserves the
  previous Simple View. Browser evidence is under
  `output/playwright/paper-simple-view-month-path-20260825/` (ignored runtime output).

## 2026-08-25 — Automatic client refresh after UI deployments

- Added a build-version guard to the shared web entry point. Production clients fetch
  `/n50/app-version.json` at startup, every 30 seconds, and when the tab becomes visible, focused or
  returns online. A different Vite entry fingerprint triggers an accessible update notice followed
  by a same-route reload, so query parameters, selected tabs and filters remain intact.
- The API derives the version from the built `index.html`; no release number is hard-coded. The
  version endpoint and SPA HTML are explicitly non-cacheable while hashed assets remain immutable.
  `BroadcastChannel` propagates a detected release between open tabs.
- Reload-loop protection retries a still-mismatched release after two minutes, allowing recovery
  from a transient failed reload without continuously refreshing a healthy client. Version-check
  network failures never interrupt the existing screen.
- API 126/126 and web 54/54 tests passed, along with both typechecks, production builds and targeted
  ESLint. Live Playwright regression passed 6/6 checks, including a simulated deployment mismatch,
  automatic reload, loop suppression and preservation of `tab=simple&period=30D`.
- Releases `74f68da` and retry follow-up `0ea065d` were pushed to canonical `master`. The final
  dashboard is deployed healthy as image
  `sha256:abb029c6b58bb11cccad0830b763144f00b3dcec3fb095ba6390545c12074653`; rollback image
  `trading-stack-n50-dashboard:rollback-pre-ui-auto-refresh-20260825` preserves the prior release.
- Browser evidence is under `output/playwright/app-version-regression-20260825-final/` (ignored
  runtime output). A browser tab loaded before this guard existed cannot execute code it never
  downloaded; it needs one navigation or manual refresh to join the new baseline. All subsequent UI
  deployments are then detected automatically.

## 2026-08-25 — Independent OISS v1.202608 strategy and evidence workbench

- Added `OISS_V1_202608` as an independent, additive strategy. Existing OIIS source tables, routes,
  schedules and paper behavior were not renamed or modified. OISS reuses immutable governed OIIS
  snapshots and persists its own versioned run/candidate/sector/change/outcome records under schema
  `oiss` using migration `055_oiss_v1_202608.sql`.
- Deployed the dedicated `/strategy/oiss-v1-202608` workbench with 13 URL-addressable lenses: Now,
  Market, Sectors, Radar, Entry, Options, Carry, Rejected, Risk, Open Positions, Changes, Backtest
  and Audit. CSV, JSON and multi-sheet Excel exports operate on the complete persisted run.
- Bootstrap replay covers 11–25 August 2026: 132/132 governed scans, 27,456 stock observations,
  208 symbols, 11 actionable observations, 27,439 rejected/no-chase/data-insufficient observations,
  27,456 forward-outcome rows and 5,782 point-in-time option selections. Validation found zero
  source-time leakage violations and zero duplicate run/symbol rows.
- OISS unit tests passed 6/6 with Ruff clean; API passed 128/128 tests plus typecheck/build; web
  passed 54/54 tests plus typecheck/build; the canonical preservation gate passed. Authenticated
  production Playwright passed 25/25 checks and verified all lenses, the 31-section contract,
  populated radar, execution inspector, API history and JSON/Excel downloads. Evidence is under
  `output/playwright/oiss-v1-live-20260825-final/` (ignored runtime output).
- Release `c21bb2d` was pushed to the feature branch and canonical `master`, then deployed. Dashboard
  image `sha256:e691e3dfecfac71051e055f3ad072552b08172e91bbc40bf63807f0b3ed43a8f`
  and OISS image `sha256:b3b4b099bb5aff8600d899d8ec282621561371dc3b270a4f5ec701707e2de039`
  are healthy. Rollback image `trading-stack-n50-dashboard:rollback-pre-oiss-v1-202608-20260825`
  preserves the prior dashboard.
- Safety state: scheduler, paper intent emission, assisted mode and live-candidate mode remain OFF.
  Production OISS is intelligence/shadow only until the documented shadow-validation period and
  paper-risk reconciliation pass. There is no real broker-order path in this release.
- Known evidence limits remain explicit: point-in-time F&O membership is unavailable (possible
  survivorship bias); macro event snapshots are unavailable; current outcome bootstrap has daily
  D+1..D+5 closes and daily MFE/MAE but not a complete 15/30/60-minute or intrabar target-before-stop
  reconstruction. These states are not replaced with zero.

## 2026-08-26 — OISS current-state documentation and database export handoff

- Added `OISS_CURRENT_STATE_AND_LIMITATIONS_2026-08-26.md` beside the existing OISS documents. It
  distinguishes working, partial, unavailable, disabled and not-yet-implemented capabilities and
  records exact source coverage as of the handoff.
- Exported eight canonical CSV datasets into `docs/strategy/oiss-v1-202608/`: latest run, latest
  208-stock radar, sector rotation, scan changes, 132 historical runs, 27,456 decision snapshots,
  27,456 separate outcomes and a grouped status/maturity summary.
- Validated every CSV with Python's CSV parser. All 55,492 data rows matched their header width;
  database reconciliation remained 132 runs, 27,456 decisions and 27,456 outcomes.
- Added `OISS_EXPORT_MANIFEST_2026-08-26.md` with row/column counts, byte sizes and SHA-256 hashes.
  CSVs are runtime evidence and are locally Git-excluded in accordance with repository policy.
- Created `/home/novius2/trading-stack/OISS_V1_202608_HANDOFF_2026-08-26.zip`: 24 files plus its
  directory entry, 24 MiB, SHA-256
  `3fd2fbeae767b53dc117385ecd998f3dacf36b9fb2bbce18a9608f8a8b67e7f9`.
  `unzip -tq` passed and duplicate archive-name count was zero.

## 2026-08-26 — Compact UI Standardisation V5

- Implemented the Compact V5 presentation system behind `VITE_UI_COMPACT_V5`: a 95 px desktop shell, semantic density tokens, compact lens/context/status/KPI primitives, dense evidence grids and accessible information surfaces.
- Migrated the annotated Home, OIIS, Trendlyne, Monthly, Rolling, Long Options and Paper Trading routes. Paper Overview now mounts only current-state evidence; Factor, Path, Reward/Pain, Capital, Scenario and Audit remain URL-addressable independent lenses. Simple View and all Full Evidence data/exports remain intact.
- Generated the V5 audit package under `docs/uiux/v5/`: all 19 transcribed PDF pages, 55 rendered route dispositions, density baselines/results, field/chart/table preservation manifests, route sign-off, accessibility, export and performance evidence. The source PDF itself was absent and is explicitly marked `UNVERIFIED`.
- Validation passed: web 54/54, API 128/128, both typechecks, Storybook build, canonical repository gate, 220/220 local canonical route/viewport checks, 21/21 lens/deep-link checks, all 32 public core render/API/overflow checks, corrected public mobile accessibility checks and 23/23 public Paper Simple View/export checks.
- Releases `ccf5f7c`, `d9ce119` and `bff1e20` were pushed to canonical `master`. Production is healthy on bundle `index-C386_BEo.js`, image `sha256:43dddbb4dfe22356ef07afd8b03bf3c74cfe990b6e9a1190477e970ae0ea2876`; rollback is `trading-stack-n50-dashboard:rollback-pre-compact-v5-20260826`.
- No strategy, ranking, target, P&L, paper lifecycle, API meaning, database value or ingestion logic changed. Remaining material limits: missing source PDF, two pre-existing explicit H30 artifact 404 states, pre-existing repository lint/dependency-audit debt, and pending independent three-user human UAT.

## 2026-08-26 — Concise paper speech and ticker-free header

- Browser speech now defaults ON when no preference exists while continuing to respect an explicit user mute. Entry speech contains only the canonical company/stock name, entry price and governed target price; target speech contains only `Target hit` and the company/stock name. The client derives this concise phrase from structured fields and does not read verbose notification bodies or strategy names.
- `/v1/paper/notifications` now returns `stockName`, `entryPrice` and `targetPrice`. Company names are resolved from the durable event payload or `public.instrument_profiles`; absent data remains absent rather than inferred. Existing popup text, event history and deep links remain unchanged.
- Removed the stock ticker rail from the shared shell on every dashboard while retaining the compact NIFTY 50 level and percentage mark. Search, speech and user controls now have bounded header dimensions; the narrow layout shows search, NIFTY, speech and user icons without overlap.
- Validation passed: web 57/57, API 128/128, both typechecks, targeted ESLint, canonical repository gate, 60/60 authenticated production header/speech checks, and 8/8 production mobile core route/Axe checks. The regression script is `tools/playwright/header-speech-regression.mjs`.
- Code releases `255b1e7` and `ffab283` were pushed to canonical `master`. Production is healthy on bundle `index-C1xhASNP.js`, image `sha256:1062868f88e10cd45039bb7bb7f309b0704a4def61dc9a54ebf724f30cf4a555`; rollback is `trading-stack-n50-dashboard:rollback-pre-header-speech-20260826`.

## 2026-08-26 — Header dropdown stacking over frozen filters

- Corrected the shared stacking hierarchy so the fixed application header, primary workspace
  navigation, Strategy flyout and user menu remain above secondary workspace tabs and page-level
  frozen filter bars. The hierarchy now uses semantic tokens rather than unrelated route-local
  `z-index` values.
- Removed the 721–1260 px navigation scroll container that clipped absolutely positioned flyouts.
  The seven navigation items now share the available width at tablet/compact-desktop sizes while
  retaining visible dropdown overflow.
- Extended `tools/playwright/header-speech-regression.mjs` with hit-testing at the top, centre and
  bottom of both dropdowns on the Monthly Strategy route. This verifies that the menu itself is the
  topmost element where it overlaps sticky page controls.
- Validation passed: web 57/57, production build, ESLint, and 66/66 authenticated production
  Playwright checks at 1920x1080, 1440x900, 1024x768 and 390x844. Screenshots and machine-readable
  results are under `output/playwright/header-dropdown-z/` (ignored runtime evidence).
- Release `dae2707` was pushed to canonical `master` and deployed healthy as image
  `sha256:d5245b31cf9fa2c63e650cd2cf848c98b9ec48b2c67bba85f2dc141a96ebace4`.
  Rollback image `trading-stack-n50-dashboard:rollback-pre-header-dropdown-z-20260826` preserves
  the prior dashboard release.

## 2026-08-26 — OISS evidence-fitness and gate-attribution experiment

- Ran the isolated `OISS-EXPERIMENT-20260826` against 27,456 decisions, 27,456 outcomes, 132 runs,
  208 symbols and 1,160,984 exact-universe one-minute bars. The experiment did not update OISS
  tables, Formula/Config `.0`, scheduler state, paper state or broker integrations.
- Confirmed the execution-critical inconsistencies: 11/11 BUY NOW rows have zero lots and occur in
  run DQ F; 1,943/5,782 selected options exceed a decimal 3% spread gate; all 5,782 selected options
  are OTM; 405/805 comparable option-risk rows exceed full premium; and 1,296 MATURE_D5 rows lack
  required values. Only one of the 11 actionable planned entries was touched after its decision.
- Collapsed the 11 actionable scan observations into three SWIGGY opportunity episodes. Rebuilt
  1,252 minute paths, 1,190 structural-R:R observations, horizon component coverage, 2,376
  sector/run diagnostics, 132 incomplete market-regime diagnostics and 396 index-level diagnostics.
  All reconstructed policy surfaces remain engineering-only and were not written to production.
- Generated 17 validated analytical CSVs, a 27,456-row/32-column Zstandard Parquet file, five PNG
  charts, raw stock/index bars, source coverage, a manifest and a detailed RED/AMBER/GREEN/GREY
  report under `output/oiss_experiment_20260826/`. CSV width/count validation and Parquet validation
  passed.
- Durable report and reproducibility guidance are under
  `docs/strategy/oiss-v1-202608/experiment-20260826/`; reproducible tooling is
  `tools/oiss_evidence_fitness_experiment.py` with pinned requirements.
- Handoff archive: `/home/novius2/trading-stack/OISS_EVIDENCE_FITNESS_HANDOFF_2026-08-26.zip`,
  41 MiB, 58 archive entries, SHA-256
  `e5dc4f9c366f9a84cd289a999d37dd82f20bd591708405ab1d3cc3e008d6b728`.
  `unzip -tq` passed and duplicate archive-name count was zero.
- Final activation verdict remains **NO-GO**. Scheduler and paper mode remain OFF; no production
  service was rebuilt or redeployed for this research task.
## Paper entry SmartAPI book in drawer and WhatsApp — 2026-08-27

- Canonical branch: `feature/paper-entry-book-whatsapp-20260827`.
- Existing entry capture remains authoritative: `paper_trading.entry_market_evidence`
  freezes the nearest pre-fill SmartAPI quote and top-three bid/ask ladders at
  every new opening fill. No fill, target, quantity or trading rule changed.
- The Paper Trading side inspector now exposes this evidence through a dedicated
  `Market Book` tab. The calculation Evidence tab and all existing drawer tabs
  remain available.
- Direct WhatsApp Paper Entry messages now load the immutable book row by
  `trade_leg_id` and include LTP, last quantity, day volume, total buy/sell,
  best bid/ask, spread, top-three bid/ask price/quantity/order count and quote
  timestamp/age. Missing historical depth is omitted, never backfilled or shown
  as zero.
- Paper Entry WhatsApp copy removes the generic monitoring reason and strategy
  footer. It retains the explicit `PAPER ENTRY` heading and actual entry facts;
  no simulation/no-live-order warning or footnote is emitted. Other lifecycle
  messages are unchanged.
- Delivery commit `f3bd255` was fast-forwarded and pushed to canonical `master`.
  Only `n50-dashboard` and `paper-webhook-worker` were rebuilt/recreated under
  the `trading-stack-novius2` Compose project. PostgreSQL, collectors, Paper API,
  monitor, scheduler and unrelated services were not recreated.
- Validation: WhatsApp formatter 8/8, Paper service 24 passed/6 integration
  tests skipped without a test DSN, web 60/60, API 128/128, Ruff, web/API
  typecheck and builds, canonical repository gate, public login HTTP 200 and
  authenticated entry-book browser regression all passed. Production contains
  six entry-book records; all six are CAPTURED with three bid and ask levels.
- Browser evidence: `/tmp/paper-entry-market-book-f3bd255/desktop-entry-book.png`.

## 2026-08-28 — Option 4 single-line command header

- Replaced the utility header plus second seven-item global navigation rail with one sticky 56 px
  command header. Desktop exposes Today, Markets, Strategy and Paper Trading; Stocks and Derivatives
  are grouped under Markets, and Data/Operations destinations use the three-dot More menu.
- Both desktop menus and the responsive navigation drawer use the same central route configuration.
  Existing page-local Strategy/market tabs, command palette, PAPER/NIFTY/data-quality context,
  concise paper speech, account menu, presentation mode and Paper notifier remain intact.
- Dropdowns are click/keyboard operated, close on outside click or Escape, restore trigger focus and
  render at z-index 1100 above frozen page filters. Tablet uses a side drawer; mobile uses a
  two-row 84 px shell with a 52 px command row and 32 px status row.
- No API, database, strategy, paper-trade, formula, route meaning or permission semantics changed.
  Detailed mapping and rollback are in
  `docs/uiux/OPTION_4_SINGLE_LINE_COMMAND_HEADER_2026-08-28.md`.
- Final delivery commit `14e67c3` is pushed on `ui/single-line-command-header`. Web 64/64 and API
  128/128 tests passed with both typechecks/builds, focused ESLint and the canonical repository gate.
  Authenticated deployed regression passed 125/125 checks at seven viewport sizes; evidence is in
  `output/playwright/option4-command-header-final/`.
- Only `n50-dashboard` was rebuilt/recreated. It is healthy on image
  `sha256:7b133561c4d0ebbe5725a1d1d618a2c6d7afc7399d1c2e1be5469d54593a7b44` and entry bundle
  `index-BvzfpuHB.js`. Rollback is `trading-stack-n50-dashboard:rollback-pre-option4-header-20260828`.

## 2026-08-29 — OIIS/OISS multi-model stock research automation

- Added isolated `ai-stock-research` worker and additive `ai_stock_research` PostgreSQL schema.
  It consumes completed OIIS recommended candidates and OISS selected candidates, stores one
  immutable evaluation per trading date/symbol plus all OIIS/OISS lineage, and invokes Claude,
  Qwen and DeepSeek at Tailscale host `100.120.233.3`. ChatGPT is intentionally excluded.
- Each input includes source/run identity, symbol/company, direction/status, O Factor, X Factor,
  reference price and up to 30 completed canonical daily OHLCV sessions. Fewer than 20 sessions is
  retained as `DATA_INSUFFICIENT` without a provider or WhatsApp call.
- Provider jobs and WhatsApp delivery use separate idempotent queues, leases and capped backoff.
  Only a successful, schema-validated model result can insert into the delivery outbox. Provider,
  gateway and orchestration errors remain in PostgreSQL/structured logs and are never messaged.
- Deployment is non-retroactive from 2026-08-29. The Saturday deployment therefore created no
  Friday replay/flood; the first production candidate acceptance is the next OIIS market session.
  The OISS scheduler remains independently disabled.
- Service is healthy and PostgreSQL heartbeat is `OK`. Claude, Qwen and DeepSeek health endpoints
  return HTTP 200. A real SAIL/30-session probe passed Claude and DeepSeek output validation. The
  remote Qwen stock-query browser agent currently captures `... Skip`; the local worker correctly
  rejects/retries it and sends nothing. Remote Qwen repair needs an approved SSH account/key.
- Validation: 11/11 Python tests, Ruff, Compose config, Git whitespace check and canonical source
  gate passed. Detailed architecture, operations, rollback and test evidence are in
  `/home/novius2/NIFTY50/AI-API-CHECK/DEPLOYMENT_AND_TEST_REPORT_2026-08-29.md` and the service
  `README.md`.

## 2026-08-29 — Paper Trading tracked-stock AI evidence lens

- Added the URL-addressable `Stocks being tracked today` Paper Trading lens at
  `/paper-trading?tab=tracked`. Existing Portfolio, Simple View, quality and analytical lenses are
  preserved.
- Added authenticated read-only endpoint
  `/v1/workspace/paper-trading/tracked-stocks?date=YYYY-MM-DD`. It reads the additive
  `ai_stock_research` schema and returns one row per stock/day with every OIIS/OISS source,
  O Factor, X Factor, reference price, immutable 30-session OHLCV input and separate Claude, Qwen
  and DeepSeek evidence. It does not recalculate decisions or create paper orders.
- The dense table exposes provider status, verdict, confidence, news state, summary and WhatsApp
  delivery state. Its side inspector retains driver, risk, entry view, invalidation, source links
  and all available OHLCV rows. Filtered CSV export keeps provider fields separate and preserves
  numeric zero versus missing data.
- Requested non-trading dates explicitly fall back to the latest recorded session on or before the
  date. Raw model responses, stack traces, credentials and provider error text are not exposed to
  the browser.
- Validation passed: API 130/130, web 66/66, both typechecks and production builds, focused ESLint
  on the new UI modules, JavaScript syntax check, Git whitespace check and canonical repository
  gate. A three-stock authenticated browser regression is
  `tools/playwright/paper-ai-tracked-stocks-regression.mjs`; durable feature details are in
  `docs/paper-trading/AI_TRACKED_STOCKS_TAB_2026-08-29.md`.

## 2026-08-29 — AI research prompt V3 and WhatsApp delivery diagnosis

- Replaced JSON-only prompt V2 with `AI-STOCK-RESEARCH-PROMPT-3.0.0`. Providers now receive a
  concise objective and return deterministic labelled plain-text fields. Legacy JSON remains
  parser-compatible during transition, but raw provider output is never the WhatsApp body.
- WhatsApp is formatted independently into six short evidence lines with provider/source, stock,
  direction, price, O/X, verdict/confidence/news, why, risk and as-of context. JSON, warnings,
  footnotes, retries, logs and error details are excluded.
- Hardened gateway semantics: HTTP 2xx with `ok=false`, a failed status or a non-JSON body is no
  longer marked delivered. It remains retryable in PostgreSQL without producing an error message.
- Validation passed with 16/16 tests, Ruff and compilation. DeepSeek returned and passed the V3
  labelled format; Claude returned the required fields after introductory chatter and remains
  parseable; Qwen still fails closed on the remote `Skip` defect.
- The first real test against the exact shared `/webhook/send` route returned Cloudflare HTTP 530,
  and the 48-hour Paper Trading audit contains 24 matching failures. After the origin resumed,
  the post-deployment authenticated send still timed out after 20 seconds while a plain GET reached
  the origin in 0.10 seconds. The remaining fault is the shared authenticated send/WhatsApp path,
  not the AI formatter. No delivery acknowledgement was received. Full evidence is in
  `docs/notifications/AI_STOCK_RESEARCH_PROMPT_WHATSAPP_V3_2026-08-29.md`.
- Recovery retest: after the gateway was re-enabled, one production-path test from the deployed
  `1.1.0` worker returned HTTP 200 in 496 ms with `ok=true` and `status=sent` (gateway record 6257).
  Both worker enablement flags and container health were verified. The direct transport test did
  not fabricate an AI evaluation or create an outbox row.
- Full-chain controlled replay used genuine OIIS 28 August `OPEN_0930` rank-1 SAIL with 30 immutable
  pre-decision sessions. DeepSeek passed on attempt 1 and Claude on attempt 2; separate WhatsApp
  sends were acknowledged HTTP 200 as gateway records 6258 and 6259. Qwen exhausted five attempts
  (format failures followed by remote HTTP 500/connection timeout), so no Qwen/error message was
  sent and the durable evaluation is correctly `PARTIAL`. The complete prompt, input JSON, provider
  results, receipts, report, checksums and validated ZIP are under
  `/home/novius2/NIFTY50/AI-API-CHECK/FULL_E2E_TEST_20260829_SAIL/` and its sibling ZIP.
- Service `1.1.1` modestly expanded the WhatsApp research body with verified `Driver` and `Entry`
  lines. Tests remain 16/16 plus Ruff, compilation and canonical gate. A new genuine OIIS HYUNDAI
  replay delivered the richer Claude and DeepSeek messages via HTTP 200 (gateway records 6261 and
  6260). Qwen again exhausted five invalid-format attempts and correctly emitted no message. Full
  retest evidence is at `/home/novius2/NIFTY50/AI-API-CHECK/FULL_E2E_RETEST_20260829_HYUNDAI/`.
- Service `1.1.2` expands validated WhatsApp output into a fuller research brief with company and
  strategy context, decision, summary, driver, risk, entry trigger, invalidation, up to three dated
  source links, data quality and history coverage. It remains below WhatsApp limits and still omits
  JSON/logs/errors. The 1,566-character HYUNDAI Claude production retest was acknowledged HTTP 200
  as gateway record 6264. Tests passed 16/16 plus Ruff, compilation and canonical source gate.

## 2026-08-30 — Independent one-year AI research and Qwen recovery

- Prompt V4 (`AI-STOCK-RESEARCH-PROMPT-4.0.0`) asks Claude, Qwen and DeepSeek to research the stock
  independently. Provider-facing input no longer contains OIIS/OISS direction, status, O Factor or
  X Factor. It contains stock identity, reference price and a compact point-in-time one-year OHLCV
  matrix (`date/open/high/low/close/volume`). Strategy fields remain only in the immutable audit
  snapshot and tracked-stock UI for lineage.
- Provider output uses a strict labelled research contract covering verdict/confidence, news,
  technical and fundamental views, catalyst, risk, entry, invalidation, dated sources and data
  quality. WhatsApp receives the validated formatted research brief only; provider reasoning,
  JSON, warnings, footnotes, retries, logs and errors remain excluded.
- The remote Qwen browser service still initially returns its UI `Skip` control for a long prompt.
  Worker `1.2.1` now narrowly detects only that exact placeholder, waits 90 seconds, and retrieves
  the completed answer from the same `chat_id`. It never reads, stores or sends Qwen `thinking`.
  Strict contract validation still fails closed for any other malformed output.
- Genuine OIIS 28 August JINDALSTEL replay proved all three providers end to end. Each received 248
  completed OHLCV sessions in a 13,016-byte prompt with no strategy guidance. Claude returned WAIT
  55%, DeepSeek WAIT 70%, and recovered Qwen WAIT 75%. All three stored structured evidence and
  delivered separate clean WhatsApp messages; Qwen's message was 1,976 characters and contained no
  warning, footnote, traceback, exception, `Skip` or `Thought stopped` text.
- Deployed production code commits are `b83795e` and `4c77be6`; service image reports `1.2.1` and is
  healthy. Validation passed: 18/18 worker tests, Ruff, compileall, web 67/67, API 130/130, both
  frontend/backend typechecks and production builds, and the canonical repository gate. Durable
  implementation evidence is in
  `docs/notifications/AI_STOCK_RESEARCH_PROMPT_V4_ONE_YEAR_2026-08-30.md`.

## 2026-08-30 — V5 fundamental/news/web research contract

- Replaced the active V4 system prompt with user-approved
  `AI-STOCK-RESEARCH-PROMPT-5.0.0`. Providers are explicitly prohibited from
  recalculating RSI/MACD/moving averages, inventing support/resistance or
  producing chart-entry analysis. The compact 248-session OHLCV input is used
  only to assess price/volume alignment with independently researched sentiment.
- V5 requires news and earnings states, web sentiment, verified positive and
  negative evidence, upcoming risk, earnings and market views, price/news
  alignment, catalyst, risk, up to three sources and data quality. The Paper
  tracked-stock inspector, filtering and complete CSV export expose these fields.
  Immutable pre-V5 rows remain readable through clearly labelled historical
  fields and were not rewritten.
- Worker `1.3.0` and the dashboard/API are deployed healthy from pushed commit
  `b7f2d28`. Images are `sha256:cef6a4ccee178fa88a5a422e56adc7beea6876ddc59763e4ace64afcc3726512`
  and `sha256:ed645baf570151f67c5f78dc8aeac7187c1980453e147b5e1f39a43dc1167e39`;
  dashboard rollback is `trading-stack-n50-dashboard:rollback-pre-ai-research-v5-20260830`
  and the prior worker image is `trading-stack-ai-stock-research:1.2.1`.
- Validation passed: worker 18/18, web 67/67, API 130/130, Ruff, compileall,
  both typechecks/builds, canonical gate and an authenticated 25-check browser
  regression. Delivery-disabled live JINDALSTEL research passed Claude, Qwen and
  DeepSeek with all new fields and three sources; Qwen used same-chat recovery
  and stored no thinking. No duplicate WhatsApp message was created by this
  replay. Evidence is in
  `docs/notifications/AI_STOCK_RESEARCH_PROMPT_V5_FUNDAMENTAL_WEB_2026-08-30.md`
  and `output/playwright/paper-ai-tracked-stocks-v5/`.
- Repeat production test used genuine OIIS CROMPTON evaluation
  `0665ce75-379c-4b3a-9928-2e66d383e878` with 248 sessions. Claude, DeepSeek and
  Qwen all passed V5 and stored three sources: WAIT 55% / IMPROVING / MIXED,
  WAIT 72% / MIXED / MIXED, and WAIT 75% / MIXED / MIXED respectively. Qwen
  recovered in the same chat and no thinking or operational noise was stored.
  The shared gateway initially returned HTTP 500
  `Cannot read properties of undefined (reading 'getChat')`; no operational
  error reached WhatsApp. After the session recovered, the same durable rows
  were reopened without rerunning research or creating new delivery identities.
  All three attempt-9 sends returned HTTP 200 and gateway `status=sent`:
  DeepSeek record 6327 at 11:55:13.979 UTC, Qwen record 6328 at
  11:55:21.961 UTC and Claude record 6329 at 11:55:27.187 UTC. Their outbox
  rows are now `DELIVERED`.
- Final authenticated deployed validation passed: login HTTP 200, the
  page-owned tracked-stock request HTTP 200, an authenticated in-page request
  for 2026-08-28 HTTP 200, and CROMPTON appeared with all three providers
  `SUCCEEDED`/`DELIVERED`. Search produced one CROMPTON row; its inspector
  rendered all three Earnings state and Web sentiment fields; console errors
  were zero. Exact delivery IDs, durations and gateway receipts are recorded in
  `docs/notifications/AI_STOCK_RESEARCH_PROMPT_V5_FUNDAMENTAL_WEB_2026-08-30.md`.
# 2026-09-07 — Trading Analytics IO UI

Source review: `/home/novius2/NIFTY50/IO for this`; implementation branch `ui/trading-analytics-io-20260907`. See `docs/trading-analytics/IO_UI_REVIEW_20260907.md` for preservation mapping, source gaps, tests and rollback. Scoped six-lens UI and additive read-only chart views; no ingestion, execution, strategy or ledger changes. API 162/162 and web 72/72 tests, both typechecks/builds and canonical gate pass. Authenticated browser acceptance recorded separately after deployment.

Final acceptance: application `1d85eae` deployed from pushed master, image `sha256:7d4a027b13f4742b82dc5619731e61a66a74b2b2877099472b64ffdf019cc2b0`. API 162/162, web 74/74, public five-size browser 215/215, supplemental deployed-gateway timeframe/collapse 6/6. Forty-six screenshots and raw evidence in `output/playwright/trading-analytics-io-20260907/`; final report above includes source gaps and honest network-inclusive timing comparison. No execution enablement or other-container changes.
# 2026-09-07 — Scalper 5m/day view and preview resistance

Scoped branch `ui/scalper-5m-levels-20260907`; see `docs/trading-analytics/SCALPER_5M_LEVELS_20260907.md`. Defaults: five-minute bars, latest retained IST session. Green/red candles, NIFTY-only 50-point grid, source-backed monthly resistance and configurable daily/weekly lookbacks. Unapproved resistance remains research-only. API 165/165 and web 77/77 tests, typechecks/builds and canonical gate pass before rollout. No trading execution or database changes.

Final deployed acceptance: application `b2077c2`, dashboard image `sha256:58033a33bd2f248854906a2329e9b1c31708ad8499018f5e9d11c27657b36ff3`; authenticated desktop/mobile browser checks 22/22, main-content axe zero violations at both widths. Loaded screenshots, raw levels and results: `output/playwright/scalper-5m-20260907/`. Monthly uses 12 completed months; daily/weekly remain explicit user choices (20/12 in fixtures only). NIFTY ticks anchor on multiples of 50 and enabled R lines fit the axis. Last harness-only change waits for loaded charts before screenshots; no runtime change after deployed application commit.

# 2026-09-07 — Cash FII/DII and OI/Delta axes


Branch `ui/cash-flow-oi-axis-20260907`; report `docs/trading-analytics/CASH_OI_AXIS_20260907.md`. Additive independent cash-history panel in Morning View, full SmartAPI OI/Greek fields, timestamped prior-quote ΔOI and explicit vertical chart axes. No trading or database writes. API 168/168, web 78/78, both typechecks/builds and canonical gate pass. Cash latest retained 3 September (ingest DNS failures); near-ATM Greeks unavailable in retained source (blank symbol collision suspected). These gaps stay explicit, never synthetic zero. Browser/deployment evidence follows in report.

Final application `738934f` deployed from pushed master, image `sha256:343894630f5d029872394aa685eb955d74bd10892ce3f4679de59ec22c054ebb`. Cash/OI public desktop/mobile checks 28/28, main-content axe zero violations; CSV reconciles all 126 retained rows. Supplemental Scalper controls/levels 22/22 on preceding commit (unchanged by OI-only margin fix). Evidence under `output/playwright/cash-oi-20260907/`. Latest cash/Greek source gaps remain documented; no source backfill, collector change or order activation is claimed.

# 2026-09-07 — Read-only retention and reliability review

Trading Analytics F&O extension: see `docs/trading-analytics/FNO_COVERAGE_20260907.md`.
Canonical-master underlying selection now scopes prices/EMA9/R/exact options;
5m defaults shared across API/Scalper/Structure. Existing stock-chain cohorts
provide a labelled fallback where FULL quote OI is absent. Shared PCR/indicative
window max-pain strip, no full-chain/verified-unit or executable-trade claim.
No broker orders, paper permissions, source writes or WhatsApp changes.

Completion follow-up: `docs/operations/retention-review-20260907/COMPLETION_REVIEW.md`.
Found August 9 full PostgreSQL backup and recorded isolated restore proof under
`/home/novius2/backups/postgresql/trading-stack/20260809T144133Z/`; it does not
certify September recovery. Added resumable bounded 15-day archive catch-up,
per-session checkpoints, fail-closed missing/incomplete archive, explicit zero-row
states and local structured retention output. Seven Python unit tests, six daily
PostgreSQL fixture cases and one gated cleanup fixture pass. Bulk cleanup and
broader pending work remain uncompleted; do not blanket-authorize deletion.

Implementation follow-up: branch `fix/retention-reliability-20260907`, report `docs/operations/retention-review-20260907/IMPLEMENTATION.md`. Adds fail-closed per-relation retention evidence gates, bounded/transactional cleanup, non-mutating plan, dedicated-session advisory locking, separate partition provisioning, daily archive and parity-guarded index cutover. Fixes confirmed unhandled Express 4 OIIS rejection and reduces query fan-out; bounded snapshot admission; OISS landmark/contrast/missingness repairs. API173/web78 tests, builds/typechecks pass; isolated PostgreSQL expiry and daily-preservation fixtures plus Python gated-cleanup fixture pass. No production deletion approved; off-volume backup and paper/coverage holds remain blockers. Runtime/deployment acceptance follows in implementation report; do not claim all audit findings resolved.

Deployed follow-up acceptance: dashboard/collector/NSE intraday API+scheduler/analytics worker updated from pushed master; five containers only, zero observed postdeploy restarts, analytics worker now healthy. 7,697 daily archive records preserve 2,639,317 minute bars across 41 nonempty retained sessions; index cutover committed with all six deployed close/high/low columns preserved after guarded rollback/correction. Only two redundant ordinary indexes removed (184 KiB; recreation SQL saved); no historical rows/tables purged, gate table remains empty. Database still ~378.1 GiB. OISS desktop/mobile axe zero, targeted HTTP200, cash/OI regression28/28. Reports/evidence and rollback commands in IMPLEMENTATION.md. Bulk cleanup and multiple P1/P2 recommendations remain incomplete; request a verified backup destination before authorizing table/partition disposal.

Branch `audit/retention-reliability-20260907`, base `9e6b268`. Report: `docs/operations/retention-review-20260907/README.md`; catalog/CSV/screenshots: `output/retention-review-20260907/`. Measured DB 377.84 GiB / 509 physical relations, including 112.43 GiB indexes. Cleanup omits ticks/depth metrics/SmartAPI chains; month-only expiry does not enforce exact TTL. Strong conditional shortlist: old research minute indicators 43.31 GiB plus migration copies 7.24 GiB. Minute deletion blocked by daily-history view dependencies and paper path evidence. No deletions, production configuration changes or deployment performed.

Broad browser review: 65 observations, 49 shell-only passes, 16 review/incomplete; not numerical parity. P2024 pool timeouts, HTTP 502 and dashboard restart at 18:33 UTC observed; stopped extended rechecks to avoid load. Dashboard recovered healthy, OOM not established. API pool 4 / timeout15s, dashboard512MiB and PG2GiB; prioritize bounded queries/failure isolation. Harness now requires explicit target and stops on 5xx. Both audit-tool syntax checks and canonical gate passed. Backup restore, exact daily coverage, external dependencies, full chart/export regression and actual cleanup remain unverified. Do not invoke existing cleanup dry-run for read-only review: it can provision partitions.

# 2026-09-08 — Trading Analytics minute-source audit

Read-only production review recorded in `docs/trading-analytics/DATA_PIPELINE_AUDIT_20260908.md`.
Confirmed SmartAPI WebSocket minute-first flow and completed-bar EMA9/RSI/MACD
calculation. The 7 September completed session had NSE minutes for 208/210
current master F&O-stock underlyings; all 208 subscribed stock-option
underlyings had option minutes and 2,148/2,155 active stock-option contracts had
minutes. NIFTY option minutes exist; BANKNIFTY/FINNIFTY/MIDCPNIFTY option
subscriptions do not. Collector planned 3,755 instruments, activated its 3,000
ceiling and explicitly dropped 755. Report records missing volume in the chart
contract, degraded Greeks, current PCR/max-pain limitations and the required
capacity/coverage work. No strategy, collector configuration, order, database
row or deployed container was changed.

# 2026-09-08 — NIFTY NSE option-chain retention incident

The separate `option-chain-watcher` remained healthy and collected 7 September
W0/M0 NIFTY OI/change-in-OI, but its Tuesday cleanup ignored the configured age
and deleted all 1,291 snapshots at 06:01 IST before the new session. Fix replaces
weekday deletion with a 30-day IST age cutoff and once-per-day scheduling;
date-sensitive expiry tests are deterministic. Report:
`docs/derivatives/NIFTY_OI_WATCHER_INCIDENT_20260908.md`. Source tests 8/8,
build and canonical gate pass. Deleted history was not fabricated or restored;
post-open live repopulation must be verified after deployment.
# 2026-09-08 — MANEESH Trading Analytics chart-first upgrade

- Source reference: `/home/novius2/NIFTY50/ui upgrade/Trading_Analytics_UI_UX_and_Chart_Upgrade_20260908_v1_2.md`.
- Canonical route remains `/strategy/trading-analytics?view=scalper`; the pink/white MANEESH shortcut is unchanged.
- Scoped financial axis mode now avoids generic precomputed extents, candlestick bounds use both low and high, distant R levels no longer flatten Auto price, and Fit levels is explicit.
- Optional NIFTY 50-point round guides no longer force every axis tick or affect option axes.
- Chart/ladder now precede measurement detail, secondary controls, OI and audit evidence; underlying/right-option pane allocation removes the former large gutter.
- Preserved exact pair, A/B, editable units, illustrative P&L, EMA9, RSI/MACD, OI, PCR/max pain context, source tables and exports.
- Validation before deployment: web typecheck passed, web tests 87/87 passed, web production build passed.
- Production deployment: pushed implementation commits through `5ed9730`; rebuilt and recreated only `trading-stack-novius2-n50-dashboard-1` (healthy, zero restarts after validation). Live route/asset smoke passed at `/n50/strategy/trading-analytics?view=scalper`.
- Authenticated responsive Scalper regression passed 22/22 at 1440x900 and 390x900: 5-minute and one-day defaults, real chart response, optional NIFTY grid, explicit lookbacks, no order eligibility, no horizontal overflow, no JavaScript errors and zero axe violations. Evidence: `output/playwright/scalper-5m-20260907/results.json`, `1440-scalper.png`, `390-scalper.png` and matching axe/level JSON.
- Detailed scope and deferred read-model phases: `docs/trading-analytics/UI_CHART_UPGRADE_20260908.md`.

# 2026-09-08 — Scalper OI visibility correction

- The top Scalper candle workspace now defaults to a paired CE/PE interval-change-in-OI pane directly below the NIFTY candles. Its local selector can instead show current OI, cumulative change in OI, RSI or MACD; the detailed OI-through-time chart remains lower in the evidence view.
- Deployed implementation commit: `6a75115`. Authenticated browser regression passed 34/34 at 1440x900 and 390x900, including OI-pane selection, source/API checks, axe, JavaScript-error and overflow checks. Evidence: `output/playwright/scalper-oi-lower-20260908/results.json` and corresponding screenshots.

# 2026-09-08 — Scalper CE / PE top-line and OI & PCR chart order

- Scalper now carries a compact selected-exact-pair strip above its candle workspace: CE and PE LTP, current provider-native OI, latest interval ΔOI, OI PCR and the retained endpoint time. Unknown data remains `—`.
- The existing detailed exact-contract OI-through-time chart remains below the Scalper workspace. SmartAPI OI & Quotes and Option Snapshots now show their OI & PCR strike chart before the complete source table, rather than after it.
- Deployed commits: `95131fc` and accessibility correction `5e5d7b2`. Authenticated production regression passed 42/42 at 1440x900 and 390x900; evidence: `output/playwright/scalper-call-put-oi-verified-20260908/results.json`, paired Scalper/OI-PCR screenshots, and axe results.

# 2026-09-08 — Scalper A-open / B-close measurement semantics

- The browser-only exact pair measurement now takes entry from the selected A candle's completed `open` and exit from the selected B candle's completed `close` for underlying, CE and PE. Markers/table labels make that explicit; temporal matching remains strict and missing bars remain unavailable.
- Deployed commits: `89433a6`, `8adff03`. Authenticated production regression passed 22/22: exact source open-to-close P&L, quantity scaling, chart selection, zoom persistence, reload clearing, desktop/mobile axe, overflow and browser-error checks. Evidence: `output/playwright/scalper-measurement/results.json` and `measurement-desktop.png`.
# 2026-09-08 — MANEESH aligned candlestick terminal V3

- Reviewed the complete `/home/novius2/NIFTY50/UI` Markdown/JSON/image/ZIP source pack and implemented it additively in the canonical repository. Detailed mapping and limitations: `docs/trading-analytics/ALIGNED_TERMINAL_V3_20260908.md`.
- Pushed master commit `650a589`. The Scalper defaults to a lazy-loaded Lightweight Charts 5.2.1 seven-pane terminal: NIFTY, exact CE, exact PE, outstanding OI, signed interval ΔOI, RSI 14 and MACD 12/26/9. The full previous ECharts surface remains available with `renderer=classic`.
- Added a synchronized cursor, compact right evidence rail, provider-native strike/OI profile, strict selected-session level display, indicative max-pain references, green/red candles, orange EMA9, CE-blue/PE-yellow identity, and browser-only A-open/B-close measurement rectangles.
- Added research-only `NIFTY_EMA9_BODY70_NEXT_OPEN_V3` closed-bar references. Exact next scheduled bar is required; missing bars are not skipped; no paper/live eligibility or order path was added.
- Missing exact option bars/OI remain unavailable. During final validation, the selected 15 September expiry had underlying minutes but no exact CE/PE candle minutes; the deployed UI showed this explicitly and did not roll or splice another contract.
- Validation: web typecheck/build and 92/92 tests; API typecheck/build and 187/187 tests; canonical gate passed. Authenticated responsive browser suites passed 4/4 on local Vite, 4/4 on the deployed gateway and 4/4 on the public route at 1920x1080, 1440x900, 1024x768 and 390x844. Runtime evidence is ignored under `output/ui-validation/aligned-terminal-v3{,-deployed,-public}/`.
- Deployment rebuilt and recreated only `n50-dashboard`. Container image `sha256:0c3832a7dfa6974638f45b33ec17acac7af9c32a7213e8d27a0e3d22f630969b` is healthy with zero restarts; local and public route smokes returned HTTP 200. No database, collector, scheduler, paper trade, WhatsApp or broker execution changes were made.

# 2026-09-08 — aligned terminal final critical correction

- Latest user direction overrides the dark reference image: the MANEESH Scalper is now a light, compact workstation that measures exactly 1080px document height in a 1920x1080 production browser.
- Five visible synchronized bands replace the overlong seven-pane stack: NIFTY; exact CE; exact PE; combined outstanding OI/signed interval OI change; combined IV/PCR/RSI/MACD evidence. The last band is verified inside the chart viewport, not merely mounted below a clipped canvas.
- The terminal automatically selects the closest expiry/strike with actual retained paired CE/PE minute coverage. Current-chain ladder rows are not mixed with a different retained historical expiry.
- Browser-only fixed-pair measurement remains A candle open to B candle close, default quantity 65, with synchronized rectangles and illustrative CE+PE P&L.
- Final clean-build dashboard image: `sha256:018e85fdebe4cd2ae7454c6aeae248a31f12a6ee5c462a3da114fa2d9c91e2ed`; container healthy, zero restarts, public HTTP 200.
- Validation: web 92/92, API 187/187, both typechecks; authenticated production browser 33/33; desktop/mobile axe zero; 13 screenshots.
- Full handoff folder: `/home/novius2/NIFTY50/UI/ALIGNED_TERMINAL_ACCEPTANCE_PACKAGE_20260908`. Detailed mapping: `docs/trading-analytics/ALIGNED_TERMINAL_V3_20260908.md`.
# 2026-09-08 — Aligned terminal anomaly correction and reproducible release

- Canonical source: `/home/novius2/trading-stack`, `master`.
- Canonical remote: `https://github.com/PM1288/Nifty-Backtesting_Q2-2026.git`.
- Feature commit: `b7f0e9f0bbd46c45c9a083329c2de36d3c42fc66`.
- Fixed chart-internal table CSS leakage that clipped the fifth pane, removed PCR
  forward-fill, optimized session OI alignment, made pair/chain expiry scope explicit,
  and kept all 1440px command controls visible.
- Validation: web 93/93, API 188/188, production browser 39/39, 14 screenshots,
  desktop/mobile axe 0, runtime errors 0.
- Production service `trading-stack-novius2-n50-dashboard-1` was healthy with zero
  restarts after the scoped deployment.
- Full replication, deployment, acceptance and rollback commands:
  `docs/trading-analytics/ALIGNED_TERMINAL_REPLICATION_20260908.md`.
- Clean-clone verifier: `scripts/verify_aligned_terminal_source.sh`. It runs locked
  install, Prisma client generation, both typechecks and both test suites. A fresh
  GitHub clone passed web 93/93 and API 188/188.
- Acceptance ZIP:
  `/home/novius2/NIFTY50/UI/ALIGNED_TERMINAL_ACCEPTANCE_PACKAGE_20260908.zip`,
  SHA-256 `495ffc6fdc0df39f72ada2c0e69734186dfac324f6dde111cd5f7a003dae7a04`.
- Generated screenshots/runtime research data remain external to Git by canonical
  repository policy. No credentials, database volumes or market-data archives were
  committed.
- Separate known maintenance issue: `npm audit --omit=dev` reports 16 existing
  dependency advisories and needs an isolated compatibility-tested security release.
## 2026-09-09 — NIFTY Model Research missed-window recovery

The isolated `nifty-context` worker now retries missing captures and pending
outcomes every five minutes across the retained 15-day minute-data horizon.
Recovered evidence is idempotent and stores planned cutoff, actual capture,
delay, source rows and explicit `point_in_time_eligible=false`; it is never
presented as an on-time forecast. The read-only API/dashboard expose on-time
versus recovered records. No threshold, SHAP gate, EMA9 rule, order, paper or
notification path changed. Python 9/9, API 190/190 and web 108/108 passed with
typechecks/builds. Deployment evidence is in
`docs/trading-analytics/NIFTY_EXPLAINABLE_CONTEXT.md`.
The first production recovery stored 40 unique captures and 38 outcomes. A
follow-up fixed experiment persistence to reuse those capture IDs and added a
database uniqueness guard; 38 duplicate research-only snapshots from that
first replay were removed after their run links were repointed. No predictions
or outcomes were deleted.

## 2026-09-09 — MANEESH aligned Scalper readability V4

- Branch: `feat/scalper-readable-inspector-v4`.
- Canonical route and all Trading Analytics tabs remain unchanged. The aligned
  Scalper now uses readable minimum pane allocations in a vertically scrollable
  native chart stack; CE/PE retain independent premium scales and the inspector
  remains 360px by default with a 320–460px desktop divider.
- Outstanding OI and signed ΔOI are separate default panes. RSI, MACD and pair
  PCR are independent optional panes. A latest-only IV value remains numerical
  evidence and is never extended into a false history.
- The selected-pair inspector now exposes 28px CE/PE premiums, explicit
  completed-close/snapshot basis and time, current/interval/cumulative/snapshot
  OI rows, pair-PCR endpoint scope, exact OHLC/EMA snapshots, the complete
  ladder, V7 event-state counts, A-open/B-close quantity contributions, levels
  and raw source health.
- Native chart mounting is separated from series refreshes. Cursor movement,
  inspector-divider resize and an unchanged refetch preserve the chart root and
  visible time range. Historical prepend preservation uses timestamps.
- The price-aligned profile follows the actual underlying pane geometry and
  supports Current OI, archived Snapshot ΔOI and composite retained/addition/
  reduction modes. Missing baselines remain missing.
- At <1100px the chart keeps the full width and the inspector opens as a fixed
  sheet; Escape closes it and restores focus.
- No API, database, collector, V7 formula, paper/live order, notification or
  permission change was made. Classic ECharts rollback remains available.
- Validation before release: web typecheck/build and 114/114 tests; API
  typecheck/build and 190/190 tests; authenticated local-Vite/live-API browser
  suite 28/28 at 1920×1080, 1440×900, 1366×768 and 390×844.
- Detailed map and evidence:
  `docs/trading-analytics/SCALPER_READABILITY_V4_20260909.md` and
  `output/playwright/scalper-v4-local-20260909/`.
# 2026-09-09 — Scalper readability V4 full-brief verification

- Canonical branch: `feat/scalper-readable-inspector-v4`.
- Completed the second-pass verification against the full V4 brief: persisted
  presentation/pane geometry, stable layer registry, price/full presets,
  Session/Visible/manual axes, structured pane readouts, ladder metric modes,
  exact snapshot copy/jump, signal inspection, scoped exports, fullscreen and
  compliant TradingView attribution.
- Preserved `FNO_PAIRED_EMA9_POSITION_BODY70_NEXT_OPEN_V7` and exact A-open to
  B-close measurement arithmetic. No API, schema, collector, broker/order or
  alert-delivery changes.
- Validation: web typecheck/build PASS; 117/117 web tests PASS; API
  typecheck/build PASS and 190/190 tests PASS; authenticated live-API browser
  suite 41/41 PASS; canonical repository gate PASS.
- Browser evidence: `output/playwright/scalper-v4-local-20260909/` (ignored;
  operational screenshots are not committed).
- Remaining source limitations are visible, not fabricated: selected-contract
  IV history, comparable interval/cumulative delta OI and bid/ask spread may be
  unavailable in a retained response; max pain remains snapshot/indicative.

## 2026-09-09 — Complete MANEESH UI, Trade Log P&L and SHAP production cutover

- Canonical production source is `/home/novius2/trading-stack`, branch `master`,
  application commit `179ebd5d8711019ffde1e4285c7412891e2cebe7`.
- Trade Log now defaults to `P&L comparison` and places all six requested
  one-lot comparison columns in the main table: CE and PE at 15 minutes,
  30 minutes and EOD. Each cell exposes net P&L, gross P&L, fees, exact premium
  path, observed high/low excursion, quantity and maturity. The unchanged row
  inspector and full evidence exports retain all original conditions,
  indicators, source data and nested fields.
- `SHAP Research` is directly reachable from the MANEESH local navigation and
  from Trade Log at `/n50/strategy/nifty-context?lens=trade-quality`. Every one
  of the 55 live research rows has the CE/PE 15m/30m/EOD comparison payload.
  The current model state remains truthfully `DATA_INSUFFICIENT`: 38 complete
  feature rows but only 1 independent session versus the frozen minimum of 20.
  No probability or SHAP contribution is fabricated before that gate passes.
- The aligned Scalper V4, Trade Log and SHAP research UI are deployed. Runtime
  dashboard image is
  `sha256:42fe99bb5c4406f8d73fe99b4c5cfdaac18bd58a22f2b668df0929f226adbe8c`;
  SHAP worker image is
  `sha256:ec36a37c49af11eb2f72519254b8369e555f9e9b398289d655f87f3a1fb60786`.
  Both containers are healthy with zero restarts. The synchronized trade-quality
  run ID is
  `4ac5f1c496d9f3ed9e881249c74c59de048edc458988e9f9d4cee5f96fae1a9d`.
- Rollback image tags were retained as
  `trading-stack-n50-dashboard:pre-scalper-v4-complete-20260909` and
  `trading-stack-novius2-nifty-context:pre-comparative-pnl-sync-20260909`.
- Final checks: web typecheck/build and 118/118 tests; API typecheck/build and
  190/190 tests; Python worker 16/16 tests; canonical repository gate PASS.
  Authenticated deployed-browser suites: final Trade Log 50/50, NIFTY
  Context/SHAP 114/114 and Scalper V4 41/41.
- Runtime evidence is intentionally outside Git:
  `output/playwright/trade-log-complete-deployed-final2/`,
  `output/playwright/nifty-context-deployed-v2/`, and
  `output/playwright/scalper-v4-deployed-20260909/`.
- Follow-up correction: the default preset is now `All columns + P&L`. It
  retains the original monitor fields, stored entry/rule evidence and all
  underlying/CE/PE RSI-MACD fields beside the six comparison columns. The
  separate `P&L comparison` preset remains for a narrower view. The SHAP page
  now reserves an explicit chart-status panel showing independent-session
  progress instead of leaving an unexplained blank area while the gate is
  locked.

## 2026-09-09 — Current stock-F&O underlying coverage repair

- Branch: `fix/fno-underlying-option-coverage-20260909`.
- Production audit identified a membership mismatch: Trading Analytics exposed
  every current stock-option name from the SmartAPI master, but derivative
  collection only considered equities in the mounted NIFTY LargeMidcap 250 CSV.
- Dated coverage: 210 current stock-option underlyings; 208 had cash bars,
  option bars and an exact CE/PE pair on 9 September. `ATHERENERG` and `SAGILITY`
  had current cash and F&O master identities but no subscriptions/data.
  `IDFCFIRSTB` was healthy under its exact canonical symbol and token `11184`.
- The collector now reconciles current non-expired FUTSTK/OPTSTK names to actual
  NSE cash instruments, excludes synthetic `NSETEST` rows, respects the
  configured stock-underlying cap, adds missing cash subscriptions and seeds
  their prices before initial ATM option selection.
- A bounded startup repair fetches available current-session SmartAPI OHLCV for
  the added names' active cash/future/options through the existing rate-limited
  queue. It is idempotent and does not send WhatsApp noise. Historical option OI
  remains unavailable when it was not captured live.
- No schema, API, dashboard, strategy, V7 rule, paper/live order, permission or
  historical-row mutation is included. Uncaptured historical option OI remains
  explicitly unavailable rather than being fabricated.
- Evidence and rerun commands:
  `docs/worklogs/current-stock-fno-coverage-2026-09-09.md`.
- Deployed application commit:
  `bbe3f799c196f2302f9fd9ebfcd7a1be7ae2fab8`; collector image
  `sha256:e437f7615b657c669f11759f48382700e36fd7a037f55df24d071f4559aee35d`.
  The collector is healthy with zero restarts. Startup repair completed 22/22
  requests with zero failures/throttles and upserted 2,654 available OHLCV
  bars. Post-repair SQL is 210/210 for cash, any option and exact CE/PE-pair
  coverage. Authenticated deployed browser checks for ATHERENERG and SAGILITY
  returned three non-empty panes and no page errors.
- Rollback image retained:
  `trading-stack-novius2-collector:pre-fno-universe-20260909`.

## 2026-09-10 — MANEESH daily 30-day option trade SHAP V2

- Canonical application commit
  `0079da71161818ddd4d2409e85563069d8dfb526` is pushed to `master` and
  deployed. Feature branch: `feat/daily-30d-trade-shap-20260910`.
- The existing read-only Good-trade experiment now selects the latest 30
  calendar days and labels the exact direction-selected option as good only
  when its one-lot 15-minute net P&L is positive after the existing versioned
  Zerodha NSE-option charges. V7 signal logic, exact pair identity, stored
  outcomes, paper/live permissions and notifications are unchanged.
- The former 20-session and 100-training-row gates are removed for this
  trade-quality model only. Eligibility is at least 20 complete labelled trades,
  at least 12 chronological training rows and both outcome classes. The final
  20% (minimum five) complete decision-time groups are held out, simultaneous
  signals cannot straddle the split, and training labels must mature before the
  first test entry. Same-session correlation remains explicitly exploratory.
- The feature boundary expanded from 23 to 32 entry-time values: all existing
  underlying/selected/opposite RSI-MACD values, EMA/body/gap context, precursor
  red/green counts, stored V7 pass states and precursor open/close distance from
  EMA9. Complete original conditions, indicators and all 15m/30m/EOD outcomes
  remain in each evidence row/export. Outcomes are never model inputs.
- Scheduler defect repaired: its durable 16:00 IST trading-day check now runs
  before the capture loop's early return. It catches up later the same day after
  restart and skips an already persisted V2 date instead of relying on process
  memory.
- The SHAP lens now shows a daily mean-absolute held-out feature chart plus the
  signed selected-trade waterfall. It also shows the rolling window, IST
  schedule and exact 15-minute label meaning.
- Live read-only fit: 135 observations, 131 labelled, 65 good, 66 non-positive,
  86 complete, 63 train, 18 held out and SHAP reconciliation error
  `3.387164687618238e-07`. Backfilled 9 September run:
  `feb36d701b6793e4909e6cfc58a9caae229c7f12500d825fe85672524bdafdd8`
  with eight persisted explanations. The 10 September live check remains due at
  16:00 IST rather than being falsely completed early.
- Runtime images: dashboard
  `sha256:8096d0ecd9513f6b1c9f3b5e29b57e460e5a933e47c8276a6941732814854ce2`;
  worker
  `sha256:557170c0b543b93bc9a9f47dd2cc3d9926a75e4532d63af2a68bd33119f05362`.
  Both are healthy with zero restarts. Rollback tags:
  `trading-stack-n50-dashboard:pre-daily-shap-20260910` and
  `trading-stack-novius2-nifty-context:pre-daily-shap-20260910`.
- Checks: web/API typecheck, tests and build PASS; web 118/118; API 190/190;
  Python 20/20;
  canonical repository gate PASS; authenticated deployed browser 114/114 at
  1920/1440/390. Ignored browser evidence:
  `output/playwright/nifty-context-daily-shap-20260910-final/`.

## 2026-09-10 — Scalper load-latency repair

- Branch: `fix/scalper-load-latency-20260910`; canonical route remains
  `/strategy/trading-analytics?view=scalper`.
- Root cause: the browser serially awaited the full Trading Analytics payload
  before starting chart loading. Live pre-fix timings included 8.089s + 3.531s
  for NIFTY and 22.971s + 6.834s for IDFCFIRSTB. The slowest retained option
  context SQL took 15.324s because exchange-time filters lacked an indexed
  collection-time bound.
- Added read-only `/v1/trading-analytics/scalper-context`, lazy full-evidence
  loading for explicit shared drawers, bounded current/prior-session quote
  lookups, an indexed exact-symbol fast path for context/charts, lazy all-stock
  selector loading, and a three-calendar-day default payload for the one-session chart.
  `All retained days` remains the complete 15-day request.
- No schema/index/data mutation, collector, V7 signal, exact-pair, OI,
  A-open/B-close, permission or order change. Rollback needs only the prior
  dashboard image; database rollback is not applicable.
- Pre-deployment checks: web typecheck, 118/118 tests and production build;
  API typecheck, 192/192 tests and production build; canonical repository gate
  PASS. Deployment and authenticated browser timing are recorded by the
  follow-up entry after cutover.
- Detailed evidence: `docs/trading-analytics/SCALPER_LOAD_LATENCY_20260910.md`.
- Final canonical commit `696d904` is pushed to `master` and deployed as
  dashboard image
  `sha256:2c733181c40b540df4435c1d6fe322af99b46e4cb9a4f96c4c6a8d811dcaee1e`;
  container is healthy with zero restarts. Authenticated NIFTY browser
  acceptance passed 41/41 with final server timings 1.004s context + 0.297s
  charts. Authenticated IDFCFIRSTB rendered all five baseline panes and CE/PE
  without page errors in 9.592s total browser time (4.316s context + 0.984s
  charts). Evidence:
  `output/playwright/scalper-latency-deployed-final-20260910/`.
- Rollback tag: `trading-stack-n50-dashboard:pre-scalper-latency-20260910`.

## 2026-09-10 — Additive Scalper V2 three-chart workspace

- Added `/strategy/trading-analytics?view=scalper_v2` without replacing the
  existing Scalper. It renders a large underlying chart beside stacked exact CE
  and PE charts, a value-first selected-pair/chain rail, current-OI CE1/CE2 and
  PE1/PE2, an in-price OI profile, and OI, delta-OI, PCR and max-pain analytics.
- The selected interval loads first; exact-pair 1m/5m/15m/60m payloads then
  prefetch through the existing authenticated chart API and shared query cache.
- V7 rules, exact A-open/B-close arithmetic, source missingness, all existing
  tabs/exports, collectors, permissions and V1 remain unchanged.
- Verification before release: web typecheck/build and 121/121 tests; API
  typecheck/build and 192/192 tests; canonical gate PASS; authenticated
  local-Vite/live-API browser suite 17/17 across 1920, 1440, 1366 and 390 widths.
  Detailed evidence: `docs/trading-analytics/SCALPER_V2_20260910.md` and ignored
  browser artifacts under `output/playwright/scalper-v2-local-20260910-final/`.
- Release `c556858` is pushed to `master` and deployed. Only `n50-dashboard`
  was recreated; it is healthy on image
  `sha256:7b86b3d7f870a59a9e69afeb2184ccf84891353554d18f088e0e793e95f76cfc`.
  Authenticated deployed browser checks pass 17/17; evidence is under
  `output/playwright/scalper-v2-deployed-20260910/`. Rollback image:
  `trading-stack-n50-dashboard:pre-scalper-v2-20260910`.

## 2026-09-10 — Monthly Open strategy and backtest

- Added `absolute_monthly_open_bullish_long_v1` beside the unchanged Monthly
  Close, expiry and first-session strategies. Monthly candle colour still uses
  close versus open; every cross-period selection comparison uses opens, and
  the research entry is the exact signal-session open.
- Canonical route:
  `/strategy/monthly?entryMethod=MONTHLY_OPEN`. Monthly Close and Monthly Open
  are separate local tabs and remain unified in the all-method evidence table.
- A 36-month replay over the current 268-stock F&O universe persisted 92
  candidates: 61 positive, 31 negative, +4.0029% average end return, +9.8919%
  average maximum profit and -30.7793% worst observed drawdown. Results are
  gross and retain the disclosed retrospective-membership survivorship bias.
- CLI/API exports, current-month 15-minute daemon refresh and basis-specific API
  queries are live. The existing Monthly Close default is preserved.
- Release commits `3f35786` and `99a0554` are pushed to `master`. Dashboard
  image `sha256:405fab542954ecf6c2782a106384c2d3edd942b94a5dd7434f928e42f1d084e9`
  and rolling worker image
  `sha256:0146e31635db22fb4a336857aae7733fd397a49276c712cd865c94960ba942d7`
  are healthy with zero restarts.
- Verification: Python 25/25; web 121/121; API 193/193; focused rolling API 9/9;
  both typechecks/builds and canonical gate PASS; deployed authenticated browser
  28/28 at 1440 and 390. Evidence and full rule contract:
  `docs/rolling-monthly/MONTHLY_OPEN_STRATEGY_2026-09-10.md`.
- Rollback tags: `trading-stack-n50-dashboard:pre-monthly-open-3f35786` and
  `trading-stack-rolling-monthly:pre-monthly-open-3f35786` (worker rebuilt from
  pre-feature commit `c556858`).

## 2026-09-10 — Monthly Close vs Open comparison

- Added `/strategy/monthly?compare=close-open` as a separate read-only local
  tab. It compares canonical selected candidates by stock plus calendar month
  and separates In both, Monthly Close only and Monthly Open only.
- The paired table shows both entry dates/prices, end returns, maximum
  profit/drawdown, Open-minus-Close return difference and links to each original
  evidence inspector. Filters and a paired CSV export are included; missing
  outcomes remain missing.
- Live retained-data reconciliation: 1,128 stock-month rows across 267 symbols;
  91 in both, 1,036 Close-only and 1 Open-only. Counts are derived dynamically.
- Existing calculation/API versions remain unchanged. Browser navigation was
  explicitly switched among Close, Open and comparison views without stale
  entry-method state.
- Release commits `34c47b5` and `4a2a9bc` are pushed to `master`. Dashboard
  image `sha256:0bb88be4d6aae374e0c7163802556ce6361a63263a491564ef08e6fe3dee0d1b`
  is healthy with zero restarts; rolling worker was not recreated.
- Checks: web 124/124, API 193/193, both typechecks/builds, canonical gate, and
  deployed authenticated browser 40/40 at 1440/390 PASS. Evidence:
  `docs/rolling-monthly/MONTHLY_CLOSE_OPEN_COMPARISON_2026-09-10.md` and
  runtime-only `/tmp/monthly-comparison-4a2a9bc-final/`.
- Rollback: `trading-stack-n50-dashboard:pre-monthly-comparison-34c47b5`.
## 2026-09-10 — Scalper V2 geometry and linked-inspection repair

- Repaired the existing `/strategy/trading-analytics?view=scalper_v2`; no third
  terminal was added and `view=scalper` remains separately available.
- Confirmed root cause: generic evidence-table geometry reached Lightweight
  Charts' internal table; fixed canvas/card heights cropped time axes; the rail
  had fewer tracks than children; and the OI overlay added its header origin
  twice. V2 now has scoped native-table containment, measured chart bodies and
  one explicit resize owner.
- Added full observed-day fitting, independent OHLC-only price envelopes,
  linked time/range propagation with each instrument's own Y value, real
  Latest/Cursor/Locked numerical readouts, bounded OI geometry, separate strike
  hover, truthful delta-OI/PCR states and render-only V7/A-B evidence.
- V7 calculations and IDs, exact contracts, A-open/B-close arithmetic,
  collectors, API/database contracts, exports, authentication and no-order
  permissions are unchanged. Field map and remaining source limitations:
  `docs/trading-analytics/SCALPER_V2_REPAIR_20260910.md`.
- Verification: web 129/129 and API 193/193 tests, both typechecks/builds,
  canonical gate, local browser 29/29 and deployed browser 29/29 PASS. Deployed
  1920px geometry reconciles host/native widths exactly within subpixel
  rounding; plot bodies are 601px/267px/267px. Production pointer test measured
  17.5ms p95 over 500 moves with zero V2 hover requests; cached interval switch
  was 153ms.
- Release `ed10c9c` is pushed to canonical master. Dashboard image
  `sha256:e46f6f84efed44c406182741395ce0d5df25588d5750850bb24b99653f55eca9`
  is healthy with zero restarts; public `/n50/` returns HTTP 200. Only
  `n50-dashboard` was recreated. Rollback image:
  `trading-stack-n50-dashboard:pre-scalper-v2-repair-20260910`.

## 2026-09-10 — Scalper V2 acceptance completion pass

- Continued the existing V2 repair in place. Added explicit Fit day/Last 30/
  Last 60 X views, Session/Visible/Manual Y modes and Y lock without changing
  any price, indicator or strategy formula.
- A/B selection now captures its original panes, interval, exact pair and
  expiry. Exact time dropdowns are available and display-timeframe changes no
  longer rebind the calculation to new candles.
- The fixed rail now distinguishes Selected and ATM and exposes latest CE/PE
  OI, retained-baseline delta OI, IV and bid-ask spread as numerical cells.
  Strike analytics show a qualified nearest-strike spot guide.
- Browser instrumentation records chart creation, data hydration, visible
  ranges and profile coordinates. Local authenticated browser evidence passes
  37 executable checks with no failures: 500 pointer moves p95 17.3ms, zero
  hover requests, unchanged `setData` counters, 156ms cached switch and stable
  native roots over 20 V1/V2 cycles. Headed DPR2 crispness remains explicitly
  blocked; headless geometry reconciles but exposes 1:1 backing dimensions.
- Web 129/129 and API 193/193 tests, both typechecks/builds and the canonical
  gate pass. Per-check evidence and remaining source prerequisites are in
  `docs/trading-analytics/SCALPER_V2_ACCEPTANCE_MATRIX_20260910.md`.
- Application commit `0b073f3` is pushed to canonical master and deployed as
  dashboard image
  `sha256:4dd54f6b686d9169fd1846cc989e6dfe45209c37239c0a2195b3a707748a4fee`.
  Only the canonical dashboard was recreated; it is healthy with zero restarts
  and public root/health return HTTP 200. Deployed browser checks pass 37/37
  executable checks with the same headed-DPR limitation. Rollback image:
  `trading-stack-n50-dashboard:pre-scalper-v2-acceptance-0b073f3`.

## 2026-09-10 — Scalper V2 OI and delta-OI axis follow-up

- Repaired only the existing V2 analytical panels: OI and signed delta-OI now
  expose permanent Y/X unit strips, compact readable Y ticks, isolated legends
  and a zero reference for comparable signed changes. Raw precision remains in
  tooltips/exports.
- The deployed retained chain has `0/20` comparable delta-OI baselines. The
  panel therefore truthfully displays `Baseline unavailable` and does not draw
  fabricated zero bars; this is a source state rather than a hidden chart.
- Web 130/130 and API 193/193 tests, typechecks/builds, canonical gate, local
  browser checks and deployed authenticated browser checks pass. Deployed run:
  39 executable PASS, zero FAIL, with the existing headed-DPR2 check BLOCKED.
  Axis-label and containment checks both pass; desktop/mobile screenshots were
  inspected. Full record:
  `docs/trading-analytics/SCALPER_V2_OI_AXIS_FIX_20260910.md`.
- Application `04bf049` is pushed to canonical master and deployed as image
  `sha256:4b4bc49b0983b89f8df84374ec503a1f8cad1bc37b495a49c7d68cd1a456320b`.
  Dashboard is healthy with zero restarts and public HTTP 200. Only
  `n50-dashboard` was recreated. Rollback tag:
  `trading-stack-n50-dashboard:pre-scalper-v2-oi-axis-04bf049`.

## 2026-09-10 — Scalper V2 workstation drawings and OI ranks

- Read both specifications in `/home/novius2/NIFTY50/new-lib` and extended the
  existing `view=scalper_v2`; no third terminal was created.
- Added native time/price-anchored drawing primitives for horizontal and
  vertical lines, rays, trends, channels, rectangles, Fibonacci, text,
  measurement and long/short plans. Added selection/dragging, lock, hide,
  duplicate, delete, style controls, object inspector, undo/redo, local
  recovery and complete JSON export.
- Added deterministic CE1/CE2/CE3 and PE1/PE2/PE3 current-OI ranks and an
  incremental native-series update path. OI and signed delta-OI retain their
  own labelled axes; the deployed chain truthfully reports `0/20` comparable
  delta-OI baselines instead of drawing zero bars.
- V1, Trade Log, SHAP Research, monthly views, V7, exact-contract identity,
  A-open/B-close arithmetic, APIs, collectors, database and no-order controls
  are unchanged. Source-limited heatmap/history/position items were not
  fabricated. Full record:
  `docs/trading-analytics/SCALPER_V2_WORKSTATION_DRAWINGS_20260910.md`.
- Web 137/137 and API 193/193 tests, both typechecks/builds and canonical gate
  pass. Deployed authenticated browser regression: 44/44 executable PASS,
  zero FAIL; headed DPR2 crispness remains BLOCKED. Deployed pointer p95 was
  17 ms over 500 moves; cached timeframe switch was 108 ms.
- Application `42404a5` is pushed to canonical master and deployed as image
  `sha256:dfad2f4589b54f2dcd063d029ea00a2e2085794144f92c06547134fcd94c3388`.
  Only `n50-dashboard` was recreated; it is healthy with zero restarts and
  public root/health return HTTP 200. Rollback image:
  `trading-stack-n50-dashboard:pre-scalper-v2-workstation-42404a5`.

## 2026-09-10 — Scalper V2 horizontal delta-OI chart

- Changed only the existing V2 Change in OI panel to grouped horizontal bars.
  Strikes are on the right-side Y axis; signed provider-unit delta-OI is on X
  with a true zero reference. CE/PE identity and positive/negative/zero/missing
  semantics are preserved.
- The production retained chain still has `0/20` comparable baselines, so its
  truthful default remains `Baseline unavailable`; deterministic tests verify
  the bar configuration that renders when comparable values exist.
- Web typecheck/build and 139/139 tests pass. Authenticated deployed browser
  checks through the production local gateway pass 45/45 executable checks
  with zero failures; headed DPR2 remains blocked. Public root/health return
  HTTP 200, while a public-edge headless run was blocked before hydration by
  transient Cloudflare/network-change asset loading.
- Application `adcd713` is pushed to canonical master and deployed as image
  `sha256:fcca73eb1874d6cae4247a5612880f3d4c0654504a28d6de77697b6d70a3a959`.
  Only `n50-dashboard` was recreated; it is healthy with zero restarts.
  Rollback image:
  `trading-stack-n50-dashboard:pre-scalper-v2-horizontal-deltaoi-746b3f0`.
- Follow-up adds the same signed ΔOI bars to the underlying pane's right-edge
  strike-aligned profile, with `Profile OI`/`Profile ΔOI` controls and explicit
  provider-reported versus retained-baseline labels.
- Final application commit `27d393d` is deployed as dashboard image
  `sha256:b5c702addc0ef3515b46ab003858e37980eb118d880bd3ea47335d323222c0cc`.
  Deployed browser checks pass 47/47 executable checks with zero failures;
  headed DPR2 remains blocked.

## 2026-09-10 — Scalper V2 charting-upgrade v2 interaction completion

- Read all three Markdown specifications in
  `/home/novius2/NIFTY50/Charting-upgrade` and implemented their immediate
  staged exit condition in the existing `view=scalper_v2`: a complete native
  trendline lifecycle. Two-click placement now has preview/cancel, endpoint and
  whole-object drag, exact UTC-time/price editing and one-command undo. No third
  terminal, strategy, API, collector, database or order change was introduced.
- The existing right-side strike Y-axis and horizontal signed Delta-OI bars
  remain visible and passed deployed containment/unit checks. The OI profile
  remains price-coordinate aligned; deployed maximum error was 0.005 CSS px.
- Web 140/140 and API 193/193 tests, both typechecks/builds and the canonical
  gate pass. Deployed authenticated browser checks pass 51 executable checks
  with zero failures; headed DPR2 canvas crispness remains BLOCKED. Deployed
  pointer p95 was 16.90 ms over 500 moves, with zero hover API requests; cached
  1m switch was 123 ms.
- Application commit `6b85d04` is pushed to
  `origin/feat/scalper-v2-charting-upgrade-v2` and deployed as dashboard image
  `sha256:d6d8b3d3c1183a98c4c5d07a99a59f2b9458d7338beaf976ce25bf01e44d6a55`.
  The container is healthy with zero restarts and local/public Scalper V2 routes
  return HTTP 200. The first deploy-script probe received a startup-only 502 and
  recovered. Rollback image:
  `trading-stack-n50-dashboard:pre-charting-upgrade-v2-6b85d04`.
- Full evidence and deliberately unimplemented later workstation stages are in
  `docs/trading-analytics/SCALPER_V2_CHARTING_UPGRADE_V2_20260910.md`.

## 2026-09-10 — MANEESH Morning View participant yesterday comparison

- Expanded the existing Morning View with FII, Pro, Client and DII index-option
  comparisons. The summary shows previous/current/change for net calls, net
  puts and options proxy. The open calculation audit shows both reports' raw
  call/put long and short contracts and each formula result.
- The API adds only prior/comparison fields to the existing participant rows.
  Missing prior reports remain null. Client is labelled as the official
  reported class, not verified retail; no position, premium-flow or trading
  claim is inferred.
- Web 140/140 and API 194/194 tests, both typechecks/builds and the canonical
  gate pass. Authenticated deployed browser evidence passes 64/64 checks with
  zero failures. The retained report is 2026-09-09 versus 2026-09-08 and all
  four participant classes are comparable.
- Commit `9d8e20b` is pushed on canonical `master` and deployed as dashboard
  image `sha256:255b3e701f52bbfca959d47c4447eda4debf494f7714986685fcc9997b50ce19`.
  Only the dashboard was recreated; it is healthy with zero restarts and local
  and public Morning View routes return HTTP 200. Rollback image:
  `trading-stack-n50-dashboard:pre-morning-participant-9d8e20b`.
- Full record:
  `docs/trading-analytics/MORNING_PARTICIPANT_YESTERDAY_COMPARISON_20260910.md`.

## 2026-09-10 — Scalper V2 Test package and native strike Delta OI integration

- Reviewed every Markdown and ZIP input in `/home/novius2/NIFTY50/Test` as
  evidence, including the reference code/tests/images and the 89-case v4
  acceptance contract. No reference app or synthetic fixture was copied into
  production.
- Replaced the existing DOM strike profile with a Lightweight Charts series
  primitive attached to the underlying candles. Horizontal Delta OI bars now
  use the native right-side price transform, one 120px/18% bounded lane and the
  full selected cohort denominator. Positive/negative/zero/missing and CE/PE
  identity remain separate meanings.
- Added single-baseline normalization, duplicate exclusion and a structured
  Delta OI profile inspector containing exact current, baseline, signed change,
  source/time/unit evidence. The separate horizontal Delta OI panel keeps
  strike on the right Y axis.
- Focused tests 22/22, reference tests 30/30, web tests/typecheck/build and API
  194/194 tests/typecheck/build pass. Authenticated local browser regression:
  54 PASS, 0 FAIL, headed-DPR2 crispness BLOCKED. Native Y-axis manipulation
  retained 0px profile-coordinate error. Pointer p95 was 17.1ms over 500 moves
  and cached interval switching was 142ms.
- Full evidence and deliberately unclaimed later v4 stages:
  `docs/trading-analytics/SCALPER_V2_TEST_PACKAGE_INTEGRATION_20260910.md`.
- Application commit `5b144a7` is pushed to canonical `master` and the feature
  branch, and is deployed as dashboard image
  `sha256:77b2183295869c04e39dc03cd9f4716f96867183e06d0d1eb15c7a4ab2be4aea`.
  Only `n50-dashboard` was recreated; it is healthy with zero restarts. The
  authenticated deployed browser run has 54 PASS, 0 FAIL and one BLOCKED
  headed-DPR2 visual check. Local production routes return HTTP 200; the public
  edge returned HTTP 502 during final verification and remains an explicitly
  recorded external reachability blocker. Rollback image:
  `trading-stack-n50-dashboard:pre-scalper-v2-native-deltaoi-5b144a7`.

## 2026-09-10 — Scalper V2 explicit all-strikes Y fit

- Re-audited the deployed profile against the retained source cohort. All ten
  supplied strikes were present; the normal observed-session price range
  correctly painted only the two in-view strikes. No source row was lost.
- Added a visible strike count and an explicit `All strikes Y` action. It fits
  the complete cohort on the underlying's real price coordinates without
  changing the safe Session Y default. Session Y restores the readable candle
  range; off-screen strikes are never clamped to chart edges.
- Web 144/144 and API 194/194 tests, both typechecks/builds and the canonical
  gate pass. Authenticated local browser checks have 56 PASS, 0 FAIL and one
  headed-DPR2 visual BLOCKED check. Real retained data changes from 2/10 to
  10/10 visible strikes with 0px coordinate error when All strikes Y is used.
- Application commit `e8d3645` is pushed to canonical `master` and
  `feat/scalper-v2-all-strikes-y-fit`, and deployed as dashboard image
  `sha256:661fe478b3777be70961eb04937c7b3c870e6047263ec91a6a7eff9c0edbce66`.
  Deployed browser checks repeat the same 56 PASS, 0 FAIL and one headed-DPR2
  BLOCKED result. The container is healthy with zero restarts; local Scalper V2
  and public `https://n50.nifty50today.co.in/n50/` return HTTP 200. Rollback:
  `trading-stack-n50-dashboard:pre-scalper-v2-all-strikes-e8d3645`.
# 2026-09-11 — NSE India report download health

- Expanded the existing authenticated NSE Intelligence Reports & Health route;
  no duplicate page, downloader, collector, schema or report source was added.
- The page now shows download/load state, exact file evidence, bytes, SHA-256,
  rows, durations, attempted official URLs, missing reasons and the last 30
  scheduled jobs. Added direct More-menu/search access and CSV/JSON evidence.
- Corrected availability semantics so `SKIPPED`/`REUSED` are visibly already
  loaded, while unavailable/failed/missing remain distinct from zero.
- The isolated candidate read the retained 10 September source session as 5/17
  available, 12 source-unavailable, zero failed and 2.61 MB downloaded. These
  values are runtime-derived and are not production defaults.
- Web/API typechecks, tests and builds pass; API 200/200. Authenticated isolated
  browser regression passes 29/29 at desktop and mobile, including API/UI
  parity and CSV/JSON downloads. Evidence and screenshots are kept under
  `/tmp/nse-report-health-browser` and not committed.
- Production was not deployed and the production container was not changed.
  Full record: `docs/nse-reports/NSE_REPORT_DOWNLOAD_HEALTH_20260911.md`.

## 2026-09-11 — FOVOLT archive backfill and historical evaluation

- Added an independent, bounded FOVOLT previous-report backfill and a read-only
  `/v1/futures-volatility/backtest` screen-outcome study. The dashboard exposes
  an explicit Historical Evaluation section; this is not an executable return
  simulation and does not alter `/options/volatility-signals`.
- A real temporary NSE archive run for 1 June–10 September downloaded 73
  reports, with 26 June explicitly missing. It parsed 16,065 rows and 821 fixed
  rule matches. Runtime evidence remains outside Git under
  `/tmp/fovolt-backtest-20260911-jun-sep/`.
- The run exposed a canonical trading-calendar coverage gap from 21 June through
  19 July. The loader now fails closed with `CALENDAR_COVERAGE_GAP`; it cannot
  jump a report to a distant later session.
- After calendar and target-price exclusions, 9,003 complete observations across
  43 sessions remained: 410 matches and 8,593 same-report nonmatches. Mean
  absolute open-to-close movement was 1.4841% versus 1.1340%; this descriptive
  +0.3502 percentage-point difference is not a profitability claim.
- Full implementation and limitations:
  `docs/futures-volatility/FOVOLT_FUTURES_VOLATILITY_SCREENER_20260911.md`.
- Production migration, data load and deployment remain not performed pending
  the separate authorised release process.

## 2026-09-11 — Evening consolidation, vertical homepage progression and production release

- Audited canonical history from 10 September 20:00 IST onward and consolidated
  the outstanding homepage intraday progression, Scalper V2 CE/PE Delta OI
  colours, stock M/W/D EMA drilldown, FOVOLT screener and FOVOLT historical
  evaluation onto canonical `master`. Earlier same-window monthly-open,
  strategy-screener, participant heatmap/history, NSE report-health and Scalper
  chart changes were already present and remain reachable.
- Replaced the homepage's horizontally scrolling progression cards/wide table
  with a vertical table. Each stock uses two monthly-route rows and each route
  stacks M, W0, W-1, D0, 1H, 15m and 5m conditions with exact actual/reference
  values and explicit pass/fail/unavailable marks. It remains above Risk &
  Anomaly and fits desktop and 390px mobile without horizontal scrolling.
- Fixed the post-midnight IST progression gap: intraday comparisons now use the
  latest observed NSE one-minute session within seven calendar days rather than
  returning all-null values for a new calendar day. The authenticated deployed
  response contains 210 rows and 210/210 comparable 1H, 15m and 5m pairs; its
  latest 5m bucket begins at `2026-09-11T10:35:00.000Z`.
- Applied additive migration `db/sql/058_futures_volatility_screener.sql` and
  loaded 73 production FOVOLT reports from 1 June through 10 September: 16,065
  source rows and 821 fixed-rule matches. The 26 June report remains explicitly
  source-missing. Backtest timing remains `ARCHIVE_TIMING_ASSUMED`; 43
  independently covered sessions contain 410 matches and 8,593 nonmatches.
  The latest 10-to-11 September report had zero target-price coverage at final
  verification because the canonical 11 September EOD rows were not yet
  available; no outcome was fabricated.
- Validation: web typecheck/build and 166/166 tests pass; API typecheck/build and
  208/208 tests pass; report service 39/39 tests pass with one existing Starlette
  deprecation warning; canonical repository gate passes. Authenticated deployed
  browser checks pass homepage 14/14, Scalper V2 signed OI/drawings 21/21 and
  stock M/W/D drilldown 17/17. Deployed FOVOLT synthetic browser checks pass at
  1440x900 and 390x844, while real authenticated APIs report READY/backtest data.
- Canonical `master` is pushed through application commit `a980168`. Dashboard
  image `sha256:60b039d70c643fd6f2f597f8b977a9e20cea727ddf0dfb7b1d5e5ba5bc8e9beb`
  is healthy with zero restarts; report-service image
  `sha256:1b94983f33b9b225ae1002ce05497ba799b8d49e34c220d4eb6148dda2c7227c`
  is running with zero restarts. Only those two scoped services were recreated.

## 2026-09-12 — Futures Volatility navigation and value-state follow-up

- Added Futures Volatility to the shared Strategy menu taxonomy, its desktop
  dropdown, compact/mobile sheet and command catalog. At compact widths the app
  now switches navigation before header actions can move outside the viewport;
  the sheet opens the current Strategy group automatically.
- Verified the live report rather than filling unavailable outcomes: report
  2026-09-11 contains 221 source rows and 9 displayed matches. COCHINSHIP shows
  previous/current daily volatility `0.02564956`/`0.02644490` and delta
  `7.95340000 bp`. Session 2026-09-14 price/outcome values remain correctly
  unavailable with `AWAITING_SESSION`; a visible banner explains this and
  points to Historical evaluation for completed reports.
- Web typecheck, 166/166 tests and production build pass. Synthetic deployed
  navigation/value regression passes at 1920x1080, 1440x900 and 390x844. A
  separate authenticated live regression passes with HTTP 200, the exact menu
  link, 9 report rows and zero fabricated final outcomes.
- Application commit `a78ba10` is pushed on canonical `master`. Dashboard image
  `sha256:52760011af283338b7295518b1d26c7496a293264695bb8c0175b4354a7e7b7e`
  is healthy with zero restarts.

## 2026-09-12 — Stored FOVOLT historical evaluation auto-load

- Removed the user-triggered `Run evaluation` requirement. The historical
  section now loads automatically from the FOVOLT reports and canonical
  next-session EQ prices already stored in PostgreSQL; changing either bounded
  date input refreshes the stored-evidence evaluation automatically.
- Expanded the initial range to six months so all currently retained FOVOLT
  history is represented without a manual action. The deployed authenticated
  view displays 74 reports, 43 independently covered sessions, 410 matched
  observations and 8,593 same-report benchmark observations. It reports mean
  absolute open-to-close movement of 1.48% versus 1.13%, a descriptive +0.35pp
  difference, with the existing archive-timing limitation retained.
- Web typecheck, 166/166 tests and production build pass. Deployed synthetic
  browser checks pass at 1920x1080, 1440x900 and 390x844; authenticated live
  browser evidence confirms the historical values appear without a click.
- Application commit `c1faf40` is pushed on canonical `master`. Dashboard image
  `sha256:45d2a4cd964438f344c71e5a5b97184604b5da247033f629b43c812efb2a98a9`
  was built and the scoped dashboard service recreated.

## 2026-09-12 — FOVOLT 60-day observation table and scatter

- Extended the DB-backed historical endpoint with complete matched observation
  rows. Each row preserves report date, target session, symbol, rank, reported
  previous/current futures volatility, delta basis points, target OHLC and the
  three calculated next-session movement measures. Rows with incomplete or
  invalid target OHLC remain excluded rather than becoming zero.
- Added a visible, scroll-contained historical table plus an ECharts scatter:
  X is reported futures daily-volatility delta in basis points; Y is the exact
  next-session underlying open-to-close percentage. Positive moves are green,
  negative moves red, and tooltips show symbol and both dates.
- Default history is the latest 60 calendar days and loads without a user-run
  action. Authenticated production evidence contains 43 reports, 35 covered
  sessions, 288 matched plot/table observations and 7,027 benchmark rows;
  matched absolute movement is 1.43% versus 1.11%, a descriptive +0.32 pp.
- API typecheck/build and 208/208 tests pass; web typecheck/build and 166/166
  tests pass. Deployed synthetic browser coverage passes at 1920x1080,
  1440x900 and 390x844, and the authenticated live screenshot confirms the
  chart and table render with the same 288 observations.

## 2026-09-12 — Homepage Scalper Progression dense matrix

- Replaced the two-rows-per-stock homepage progression presentation with one
  compact row per stock. Both M−1 and M−2 routes retain the unchanged M, W0,
  W−1, D0, 1H, 15m and 5m calculation objects beneath grouped headers.
- Removed the fixed-height progression viewport. The complete filtered stock
  set participates in page flow; only the wide matrix scrolls horizontally.
  Stock/LTP and Best remain frozen, and the default compact row is 34px.
- LTP is shown once. Gate cells contain pass/fail/pending plus the reference;
  full operands, margins, source labels and timestamps are in accessible
  tooltips and a row-click side inspector. Scores expose contiguous depth and
  pass/fail/pending counts.
- Added qualification-first ordering, dynamic filters/search, three densities,
  route/column visibility preferences, a progress strip and raw-evidence CSV.
- Web typecheck, 167/167 tests and production build pass; API typecheck,
  208/208 tests and build pass; the canonical repository gate passes.
- Authenticated deployed browser regression passes 16/16 across 1440px desktop
  and 390px mobile. It confirms 210 unique stocks in exactly 210 visual rows,
  both route groups, a measured 34px compact row, all rows vertically uncut,
  matrix-only horizontal scrolling, qualification-first ordering and the
  equation drawer. Screenshots/evidence are outside Git under
  `/tmp/today-scalper-progression-matrix-20260912`.
- Application commits `e86606a` and `9c77bfd` are pushed to canonical `master`.
  Dashboard image `sha256:b16662207906bf0c03467aab5c28ff85f1fc2332555a84197e8db944a58bbe3f95c7`
  is healthy with zero restarts. Only `n50-dashboard` was recreated. Rollback:
  `trading-stack-n50-dashboard:rollback-pre-home-progression-matrix-20260912`.
- Full implementation record:
  `docs/uiux/HOME_SCALPER_PROGRESSION_MATRIX_20260912.md`.

## 2026-09-12 — Scalper V2 single-workstation refinement

- Refined only `view=scalper_v2`; the original Scalper remains unchanged.
- Replaced the vertical analytics stack with a compact tabbed dock and default
  Option Structure Matrix. Added a permanent pair/structure snapshot, a
  four-lane native OI/change profile and collision-managed semantic price
  labels.
- Return from Open percent is now the default option-price comparison. Indexed
  100, relative strength and legacy Range Normalised remain available, with a
  complete-chain heatmap and a deliberately limited default line set.
- Change-in-OI now uses an adaptive signed domain; Cumulative OI is renamed
  Total OI vs Time; latest chain metrics remain explicitly separate from a
  historical price cursor.
- V7 and A-open/B-close calculations, independent CE/PE selection, drawings,
  exports, APIs, collectors and permissions were not changed. Full record:
  `docs/trading-analytics/SCALPER_V2_SINGLE_WORKSTATION_20260912.md`.

## 2026-09-12 — MWHD weighted progression ranking

- M−2 now visibly requires the M−1 monthly-start sufficiency check and its
  additional M−2 check before lower-timeframe progression. M−1 remains a
  seven-gate route; M−2 is now an eight-gate route.
- Stock identity is green if either starter passes. If both monthly starters
  fail, the stock identity is red and the row belongs to a collapsed cohort
  that can be expanded without losing its detailed evidence.
- Added one MWHD rank using weights 1/1/2/3/4/5/6/7 for M−1, M−2, current
  week, previous week, day, hour, 15-minute and 5-minute gates. Exact weighted
  scores are shown in the grid, drawer, badges and CSV; pass/fail/pending
  values are unchanged.
- Reused that rank in OIIS, both Scalpers, current and legacy Trade Log, and
  Stock 360. The shared React Query key prevents a parallel collector or a
  separate calculation service.
- Web typecheck, 176/176 tests and production build pass; API typecheck,
  208/208 tests and build pass; the canonical repository gate passes.
  Authenticated production browser regression passes 16/16 at 1440px desktop
  and 390px mobile, including the cumulative M−1 + M−2 sufficiency header,
  one-row-per-stock geometry, 34px rows, contained scrolling, ordering and the
  evidence drawer. Evidence is outside Git at `/tmp/mwhd-production-20260912`.
- The broader deployed Scalper V2 production regression passes 20/20 at
  1920x1080 and 1440x900, including native chart geometry, OI-profile alignment,
  no hover hydration/network, analytics dock, heatmap and original-Scalper
  preservation. Evidence is outside Git at
  `/tmp/scalper-v2-production-20260912`.
- Canonical application commit `358d7c2` is pushed on `master`. Only
  `n50-dashboard` was recreated. Container
  `7b1fa950dbc6f48bc9be686333988a13616379c0934b35539f8f1391159991d5`
  is healthy on image
  `sha256:d1bb8864c15fc2b100a98db2b1a8638ab707d260d6dfa072ab2ee4a173601f85`;
  `/n50/`, Monthly Open, Scalper V2 and OIIS Live routes all return HTTP 200.

## 2026-09-12 — Trading Analytics Positioning & Flow

- Added the separate `view=flow` Trading Analytics dashboard without replacing
  Morning View, OI & PCR or either Scalper. It keeps participant outstanding
  positions, FII daily activity/value and anonymous exact-option strike flow
  explicitly separate; Client remains labelled `Client (reported)`.
- Added the four-participant current-position/change quadrant, previous/current
  rotation, compact participant summaries, descriptive FII/Pro/Client alignment,
  market flow KPIs, one-row-per-strike price/OI/change/volume matrix and signed
  OI/volume bubble view. CE/PE identity and signed direction remain independent.
- Participant history uses four small multiples. The existing API history now
  applies the canonical previous-report comparison to each retained report date,
  enabling descriptive current/change correlations with the next completed
  NIFTY open-to-close session. Historical chain and 30/60-minute outcome gaps
  remain visibly unavailable rather than fabricated.
- Added complete scoped JSON/CSV exports and tests for quadrant states,
  contract-level build-up classification, side shares, baseline missingness,
  alignment and forward evaluation. No collector, broker session, strategy rule
  or order permission changed.
- Web typecheck, 181/181 tests and production build pass; API typecheck,
  208/208 tests and build pass. Authenticated 1920x1080 candidate browser
  regression passes 14/14 with real retained data. Evidence is outside Git at
  `/tmp/positioning-flow-candidate-20260912`.
- Canonical feature commit `739abf4` was pushed to `master` and deployed with
  `scripts/deploy_n50_dashboard.sh`. The scoped release recreated only
  `n50-dashboard`; container `6704d79e40d4...` is healthy on image
  `sha256:d4a86624260b3b8d5e41c5ef47448c2851b06a30a2cad48c97843ebaef79fa59`.
  The deployed entry asset is `/n50/assets/index-DkAMLhvt.js`.
- Authenticated production browser regression passes 14/14 against port 19090;
  evidence is outside Git at `/tmp/positioning-flow-production-20260912`.
  `/n50/`, `view=flow`, Morning View, OI & PCR and Scalper V2 routes all return
  HTTP 200 after deployment.

## 2026-09-12 — Scalper progression Stock-cell qualification correction

- Corrected the Home Scalper Progression matrix so the sticky Stock cell is
  green only when at least one complete M−1 or M−2 route has every condition
  passed. A single passing monthly starter or lower-timeframe gate no longer
  paints the Stock cell green. Both failed starters remain red; partially
  qualified or pending routes remain neutral.
- Added a pure `progressionStockState` contract, unit fixtures for complete,
  starter-pass-but-incomplete and both-starters-failed rows, plus a production
  browser assertion that `complete` Stock styling exactly matches the existing
  full-route qualification flag. Strategy calculations, weights and sorting did
  not change.
- Web typecheck, focused 7/7 tests, full 181/181 tests and production build pass.
  Commit `a9f0e6c` was pushed to the feature branch and `master`, then deployed
  with the scoped dashboard script. Container `4f1d72f0f6c5...` is healthy on
  image `sha256:9db8912602300f279a96e5b1959ffbabba28e8c57fb2a451b12c4f78e4be7630`;
  entry asset `/n50/assets/index-rnnucye0.js`. Authenticated desktop/mobile
  production regression passes 17/17; evidence is outside Git at
  `/tmp/today-scalper-progression-production-20260912`.

## 2026-09-12 — Scalper V2 price-axis profile restricted to ΔOI

- Restricted the underlying chart's strike-aligned side profile to signed Change
  in OI only. The previous Current OI and combined OI + ΔOI overlay choices were
  removed, so Current OI cannot be mixed into the underlying price-axis profile.
  Current OI remains available in the permanent pair snapshot, Option Structure
  Matrix and expanded OI analytics; no source fields or exports were removed.
- The overlay retains the underlying series' native strike coordinates, a true
  zero origin, proportional absolute-ΔOI widths, green/red sign fills and
  blue/yellow CE/PE identity outlines. Missing baselines remain unavailable.
- Web typecheck, focused 9/9 profile/analytics tests, full 181/181 web tests and
  production build pass. Commit `2b344fa` was pushed to the feature branch and
  `master`, then deployed with the scoped dashboard script. Container
  `0810a51168c3...` is healthy on image
  `sha256:adfa97d9a9beb7ca8a3aef888ade95540fad3d549af6f6d78f9391c85a12d76c`;
  entry asset `/n50/assets/index-CqMmX2qw.js` and the Scalper V2 route returns
  HTTP 200.
- Focused authenticated production browser validation passes 9/9, including
  Delta-only geometry, absence of Current/combined overlay controls, bounded
  lane and <=2px strike alignment. Evidence is outside Git at
  `/tmp/scalper-v2-delta-oi-only-production-20260912`. The broader legacy repair
  script did not complete because its unrelated drawing-editor click was
  intercepted by the inspector; no pass is claimed for that broader script.

## 2026-09-12 — Positioning & Flow probable levels

- Added the `Likely Levels` tab and an above-fold zone summary to the existing
  Positioning & Flow view. It scores anonymous CE resistance and PE support
  evidence separately, keeps aggregate participant alignment as a separate
  context, and never attributes a strike to FII, Pro or Client.
- Added the documented 30/25/15/15/10/5 research weighting, side-correct
  price/OI states, added/removed OI, timestamp-derived velocity, structural and
  round-number confluence, adjacent-strike zone merging, market strength and
  confidence. No trading strategy or signal formula changed.
- Reused the existing `market_data.nse_fii_participant_volume` source and
  exposed its current/previous comparison through the read-only API. The UI
  keeps participant volume, outstanding position and option-chain evidence
  separate. The reconciliation TOTAL row is preserved in export but excluded
  from the displayed 4/4 participant count.
- Durable persistence, contract delta-weighted OI and historical level success
  rates remain visibly unavailable because the current response lacks the
  required multi-snapshot history, authorised delta-factor source and frozen
  pre-session predictions. Reach, rejection and two-consecutive-close break
  outcome contracts are fixture-tested, but no fixture result is presented as
  a production probability.
- Web typecheck, 184/184 tests and production build pass; API typecheck,
  209/209 tests and build pass; canonical repository gate passes.
  Authenticated production browser regression passes 18/18 with real retained
  data at 1920x1080. Evidence is outside Git at
  `/tmp/positioning-flow-likely-levels-production-20260912-final`.
- Commits `4606230` and `e56cb08` are pushed to `master`. Deployment used
  `scripts/deploy_n50_dashboard.sh` and recreated only `n50-dashboard`.
  Container `44a162b330d4...` is healthy on image
  `sha256:20c1c6169b4dad977ab1e61cc1064b639bbab5ddd71520c5c752b4fa7d842743`;
  deployed entry asset `/n50/assets/index-B2xqiEqU.js`.

## 2026-09-12 — Positioning & Flow acceptance v1.0 repair

- Audited the complete Positioning Flow acceptance JSON, handover Markdown,
  manifest, sources, ZIP and reference fixtures. The reference package passes
  47/47 tests; its rules now supersede the earlier ad-hoc level weighting.
- Price/OI patterns now use the same archived snapshot for premium and OI while
  session-open return remains separately visible. Same-session cumulative-volume
  counters produce interval volume; counter resets, first observations and
  cross-session endpoints remain unavailable. Net OI/interval-volume ratios
  preserve undefined denominators and flag values above one without clipping.
- Candidate zones use versioned L0 current-OI or L1 40% OI, 30% interval volume,
  30% absolute OI adjustment. Missing L1 inputs fall back exactly to L0 with no
  reweighting. Resistance stays at/above spot, support at/below spot, actual
  strike spacing is used, missing gaps are not bridged and scores are never
  described as probabilities.
- Added participant gross activity, overall/buy/sell-side shares, residual
  caveats, complete quality-aware JSON/CSV exports and a Data Coverage tab.
  Current retained coverage is 25 participant-OI dates, 24 participant-volume
  dates, 25 FII-statistic dates and four NIFTY-chain dates. The 60-session chain
  pilot, RVOL/persistence and leakage-safe historical level study remain blocked,
  not fabricated.
- Unknown participant labels now fail validation instead of being silently
  dropped; the raw report remains referenced by the backfill manifest. The NSE
  reports service passes 40/40 isolated tests.
- Web typecheck, 188/188 tests and production build pass. API typecheck, 210/210
  tests and build pass. The canonical repository gate passes. Authenticated
  production browser regression passes 23/23 at 1920×1080 and 390×844; evidence
  is outside Git at
  `/tmp/positioning-flow-acceptance-v1-production-final2-20260912`.
- Commits through `f0961cd` are pushed to `master` and
  `feat/positioning-flow-acceptance-v1-20260912`. Scoped deployments recreated
  only `n50-dashboard` and `nse-fii-reports-api`. The dashboard is healthy with
  container `bfb7cd43ef64...`, image `sha256:9023d28edc6...` and entry asset
  `/n50/assets/index-CeEP4k9n.js`; report service container
  `7bab001a29a8...` is running and its health endpoint reports no last error.
# 2026-09-12 — Home MWHD Bull/Bear ranking split

- Reworked the existing Home Scalper Progression widget into two compact
  half-width boards: `MWHD-BULL RANK` and `MWHD-BEAR RANK`.
- Preserved the Bull calculation and added Bear as its exact `<` inverse using
  the same source observations, M−1/M−2 sufficiency, gates and weights.
- Removed repeated values from primary gate cells; tables show ticks, weighted
  score and rank. The selected-stock drawer and CSV retain exact equations.
- Every stock receives independent Bull and Bear ranks. Complete Bull stock
  identities are green and complete Bear identities are red; a partial gate is
  insufficient for either highlight.
- Extended the shared MWHD badge used by Stock 360, OIIS, Scalper V1/V2 and
  Trade Log to show both ranks.
- Focused tests pass 9/9. Full web typecheck, 190/190 tests and production
  build pass; API typecheck, 210/210 tests and build pass. The canonical source
  gate passes.
- Authenticated Chromium passes 16/16 at 1440x1000 and 390x844 against both the
  isolated candidate and deployed dashboard. Production evidence is outside
  Git at `/tmp/mwhd-bull-bear-production/`.
- Application commit `0f63944` was pushed to the feature branch and `master`.
  The scoped dashboard deployment is healthy at `/n50/`, container
  `daffb77b5b51...`, image `sha256:a6780db44b68...`, entry asset
  `/n50/assets/index-BrMkAXIL.js`. No API, collector, database or order service
  was recreated.

## 2026-09-18 — OIIS PDF audit, refresh and forward marking

- Canonical branch: `fix/paper-audit-refresh-20260918`; report:
  `docs/OIIS_PAPER_AUDIT_REPAIR_20260918.md`.
- Revised opportunity review takes precedence over original forensic
  interpretation. No target/stop/admission strategy was changed.
- Fixed one-shot paper UI loading through serial revalidation and focus return.
  Summary refresh retains detail rows and reports successful refresh time.
- Added independent forward marks for open positions after tracker completion;
  no order/target/horizon action is part of this path. Invalid OHLC fails closed.
- API provides additive evidence warnings. Historical outcomes are preserved
  and completed legacy horizons are unverified pending qualified-session replay.
- Python suite: 28 passed, 6 skipped (isolated TEST_DATABASE_URL unavailable).
  Do not run destructive integration fixtures against production.
- Web/API checks and deployment/browser outcomes are recorded below after
  execution. Authenticated refresh test is read-only:
  `tools/playwright/paper-audit-refresh.mjs`.
- Pre-release checks: web typecheck/build and 193/193 tests passed; API
  typecheck/build and 215/215 tests passed; canonical gate and diff check passed.
- Before repair, 31 positions remained open; oldest persisted mark was
  2026-09-09 22:35 UTC, newest 2026-09-18 10:38 UTC. These source timestamps
  do not themselves certify continuous-market execution eligibility.
- Release: pushed application commit `51e7e12`, deployed from master via the
  approved dashboard script and existing two-file paper Compose configuration.
  Dashboard healthy, asset `/n50/assets/index-BgQfLh9_.js`; monitor running.
  Only these two services were recreated. All 31 open positions now have
  last_mark_at 2026-09-18 10:38 UTC (latest available canonical bar).
- Authenticated Chromium desktop refresh test PASS: 88 hydrated rows, two
  completed refreshes, zero paper mutation requests, audit metadata on 88 rows.
  Screenshot and result JSON: ignored `output/playwright/paper-audit-refresh/`.
  Initial test harness failures (obsolete selector; wrong extra proxied API URL
  returning 401) were corrected, then the full read-only test rerun passed.
- Playwright ran from temporary `/tmp/paper-audit-browser-20260918`, using
  existing Chromium 1208 and protected `.env` auth in memory only. Set optional
  PLAYWRIGHT_MODULE/PLAYWRIGHT_EXECUTABLE_PATH to repeat without app dependencies.
- Unresolved: historical session/coverage and target reconciliation, challenger
  backtests, borrow/friction realism, six isolated DB integration tests, mobile
  and full UI regression. Build npm audit also reports pre-existing dependency
  vulnerabilities; no lockfile or dependency was changed. See repair report.

## 2026-09-19 — Scalper V2 pop-out and vertical strike comparisons

- Branch: `feat/scalper-v2-popout-structure-20260919`.
- Added a same-origin authenticated `popout=scalper_v2` window that removes
  global chrome but retains the live Symbol, expiry, timeframe, CE/PE, chart
  tool and evidence controls.
- Moved the numerical inspector and 30-session gauge below the main workspace.
  The right column now contains vertically stacked OI and signed change-in-OI
  charts with strike on X, CE/PE bars, and independently scaled `PE − CE`
  lines. Missing either side keeps the difference unavailable.
- Added bounded visible-window polling (30-second active chart, 60-second option
  history; no historical/background polling) and repaired the shared chart-time
  trace without borrowing nearby contract prices.
- Durable implementation and rerun notes:
  `docs/trading-analytics/SCALPER_V2_POPOUT_AND_STRIKE_CHARTS_20260919.md`.
- Authenticated local Playwright evidence is outside Git at
  `/tmp/scalper-v2-popout-structure-20260919/`; the first pop-out load hit a
  transient 90-second data timeout, and the immediate complete rerun passed all
  10 checks.
- Pre-release gates pass: web typecheck, 213/213 tests and production build;
  API typecheck, 245/245 tests and build; canonical repository gate and
  `git diff --check`.
- Release: application commit `f4552e6` was pushed to the feature branch and
  fast-forwarded to pushed `master`; rollback tag
  `before-scalper-v2-popout-20260919` identifies the preceding release. The
  approved scoped dashboard deployment recreated only `n50-dashboard`.
  Container `ba738e4be179...` is healthy and the public entry asset is
  `/n50/assets/index-Bc-XlEAl.js`.
- Authenticated production Chromium passed 10/10 checks on the public route,
  including the minimal pop-out, retained context controls, both vertical
  strike panels and a shared canonical cursor timestamp across NIFTY/CE/PE.
  The live 1920x1080 capture was visually inspected. Evidence is outside Git at
  `/tmp/scalper-v2-popout-structure-production-20260919/`. No API, collector,
  database, strategy or order service was recreated or changed.

## 2026-09-19 — Home MWHD staged funnel and top-ten boards

- Branch: `feat/home-mwhd-funnel-staged-20260919`; implementation report:
  `docs/uiux/HOME_MWHD_STAGED_FUNNEL_20260919.md`.
- Home loads only the top ten Bull and Bear ranks initially; all 210 retained
  rows remain accessible through explicit load controls and the evidence export.
- The Trading shortlist now shows separate Bull/Bear
  `Tracked → MWD → H → 15m → 5m` funnels and up to ten highest-stage stocks per
  direction. Intermediate stages are context, not selected/executed trades.
- Calculation is sequential in UI and SQL: failed MWD skips H/15m/5m, failed H
  skips 15m/5m and failed 15m skips 5m. Skips remain unavailable rather than
  false/zero. Existing comparisons, weights and OIIS selection are unchanged.
- Session resolution uses indexed weekday 09:15–15:30 IST evidence, preventing
  weekend/off-session rows from displacing the latest valid NSE session. The
  inspected payload contained 43 paired hourly, 16 eligible 15m and 12 eligible
  5m observations.
- Production prewarming, request coalescing and stale-while-refresh reduced an
  observed ~12.2–12.6s endpoint wait to 0.012s for the prewarmed request (direct
  cached read 0.006s). Cold recomputation remains database-load dependent at
  roughly 4–8s but is no longer repeated by concurrent consumers.
- Gates passed: web typecheck/build and 216/216 tests; API typecheck/build and
  247/247 tests; canonical repository gate and diff check. Candidate Playwright
  passed 20/20 progression checks and 10/10 shortlist interaction groups.
- Release commit `72df09d` pushed to the feature branch and `master`; rollback
  tag `before-home-mwhd-funnel-20260919`. Scoped deploy recreated only the
  dashboard. Container `771b23bdffc3...` is healthy, image
  `sha256:c5d9138e59e...`, entry asset `/n50/assets/index-DgIc_QJi.js`.
- Authenticated production Playwright passed the same 20 and 10 checks; the live
  screenshot was inspected. Production evidence is outside Git at
  `/tmp/mwhd-progression-production/` and `/tmp/mwhd-sidebar-production/`.

## 2026-09-19 — Home MWHD optional projected-volume confirmation

- Branch: `feat/home-mwhd-volume-confirmation-20260919`; report:
  `docs/uiux/HOME_MWHD_VOLUME_CONFIRMATION_20260919.md`.
- Both MWHD-BULL and MWHD-BEAR boards add a hideable `V20 opt.` cell with the
  exact projected full-session volume multiple versus the prior 20 completed
  daily-session volume SMA. Green starts at 2×; intermediate bands are yellow
  and below-normal pace is red. Missing evidence remains unavailable.
- Projection uses the retained quote observation time and the 09:15–15:30 IST
  375-minute session. Completed retained sessions use actual volume, avoiding a
  wall-clock extrapolation of older evidence.
- The volume signal is optional and non-gating: it does not change Bull/Bear
  comparisons, qualification, weights, scores or independent ranks. Raw/current,
  projected and SMA values remain visible in the drawer and CSV.
- Gates passed: web typecheck/build and 217/217 tests; API typecheck/build and
  248/248 tests; canonical repository gate and diff check. Candidate and
  authenticated production Playwright each passed 23/23 checks; desktop/mobile
  screenshots were inspected.
- Release commit `f23e20c` pushed to feature and `master`; rollback tag
  `before-home-mwhd-volume-20260919`. Scoped deploy recreated only the dashboard.
  Container `5fe5cf35b19a...` is healthy, image `sha256:bf0ff3f314d...`, entry
  asset `/n50/assets/index-BxD2Joco.js`.
- Runtime evidence remains outside Git at `/tmp/home-mwhd-volume-candidate/`
  and `/tmp/home-mwhd-volume-production/`.

## 2026-09-19 — Scalper V2 side OI chart margin repair

- Branch: `fix/scalper-v2-side-chart-margins-20260919`; report:
  `docs/trading-analytics/SCALPER_V2_SIDE_CHART_GEOMETRY_20260919.md`.
- Root cause was fixed ECharts plot gutters of 62px left, 58px right, 48px top
  and 52px bottom inside a 320–380px side column, compounded by card and
  workspace gaps. The charts now use label-aware containment with 2px outer
  grid insets, 2px card padding and a 4px adjacent-chart gap.
- CE/PE bars, PE-minus-CE line, dual axes, exact strikes, signed Change-in-OI,
  missing-value handling and the NIFTY guide are unchanged.
- Gates passed: web typecheck/build and 220/220 tests; API typecheck/build and
  252/252 tests; canonical repository gate. Authenticated production Playwright
  passed 14/14 checks with no page errors.
- Measured live geometry: each 380px side card provides a 374px chart host
  (3px per side). Screenshots and results are outside Git at
  `/home/novius2/NIFTY50/evidence/scalper-v2-side-margin-after-20260919-production01/`.
- Release commit `a0facdf` was pushed to the feature branch and `master`;
  rollback tag `before-scalper-v2-side-chart-geometry-20260919`. Scoped deploy
  recreated only the dashboard. Container `49c72f97555f...` is healthy, image
  `sha256:d5c5e3c059747768abfe268896013f06fdd93fed36357f25463025dd357fe93a`,
  entry asset `/n50/assets/index-BRExCwJn.js`. No strategy/data/order behavior
  changed.

## 2026-09-19 — 3Month Strategy light compact presentation

- Branch: `fix/three-month-light-compact-20260919`; strategy evidence:
  `docs/strategy/THREE_MONTH_STRATEGY_20260919.md`.
- The route `/strategy/three-month` now uses light/white surfaces across the
  page, controls, table and arithmetic drawer. The existing strategy, filters,
  CSV, source data and missingness behavior are unchanged.
- The sticky identity cell displays only the exchange symbol. Company, sector,
  qualification and score are exposed through native hover/focus descriptions;
  exact gate arithmetic remains in the existing cell tooltip and click-open
  drawer. The normal table body row is exactly 30px tall.
- Gates passed before release: web typecheck/build and 218/218 tests; API
  typecheck/build and 252/252 tests; canonical repository gate.
- Authenticated public Chromium passed 29/29 desktop/mobile checks, including
  the computed white page background, 30px row height, absent company line,
  hover details, drawer, policy toggle and CSV. Evidence is outside Git at
  `/home/novius2/NIFTY50/evidence/three-month-light-compact-production-20260919/`.
- Release commit `06b0cea` was pushed to the feature branch and `master`.
  Rollback tag `before-three-month-light-compact-20260919` identifies
  `e40bbcc`, the preceding dashboard release. Scoped deployment recreated only
  `n50-dashboard`; container `4a86bd8c6e78...` is healthy, deployed image
  `sha256:17d726433225be96b5662a958d3aff2b3b6465b357cdc0697e5e160e5398aa90`,
  entry asset `/n50/assets/index-D0n6N1Cp.js`. No API, collector, database,
  strategy or order behavior changed.

## 2026-09-20 — Scalper V2 and market-workstation flow repair

- Branch: `feat/market-workstation-flow-20260920`; durable report:
  `docs/trading-analytics/MARKET_WORKSTATION_FLOW_REPAIR_20260920.md`.
- Scalper V2 underlying semantic price lines are restricted to Today open,
  Yesterday close and Yesterday high. Selected CE/PE, OI profile, ranks,
  max-pain and hover guides no longer occupy the underlying price pane.
- The underlying native chart adds a timestamp-aligned lower pane for total PE
  OI minus total CE OI. It incrementally updates without rebuilding candles.
  OI bars use CE yellow and PE blue; candle/sign colours remain unchanged.
- Morning View inverts heat semantics only for net-put cells: negative puts are
  favourable/green and positive puts adverse/red, while exact signed values are
  preserved.
- Home MWHD adds a staged current/projected 15-minute volume versus prior
  15-bucket SMA confirmation only for the MWD-qualified cohort. It remains
  optional/non-gating. Home also exposes the Morning View cash/futures/options
  and matrix summary in the top lens bar without page reloads. The summary uses
  a narrow report/cash projection and does not invoke the full chain/history
  analytics loader.
- Stock 360 explicitly fits the price axis to visible OHLC with symmetric 5%
  padding; remote M/W/D reference levels remain evidence but cannot flatten the
  candles.
- Web typecheck, 222/222 tests and production build pass. API typecheck,
  253/253 tests and build pass. The canonical repository gate and diff check
  pass. Application commits `3c4aa93` and `dd1db31` are pushed to feature and
  master. The scoped dashboard-only deployment is healthy on image
  `sha256:2dd1d451425ac5385cbd63eb0558e4e40214832adaa7711f8a8391d06402cf81`
  with asset `/n50/assets/index-g19vrKD3.js`. Authenticated production Chromium
  passed 46/46 targeted checks and the 76.6-second no-reload regression; the
  narrow Morning summary returned in 40ms. Evidence is outside Git at
  `/home/novius2/NIFTY50/evidence/market-workstation-flow-20260920/`. Current
  weekend data had zero timestamped OI-total points, so a painted PE-minus-CE
  line remains unverified until such retained history is present. No strategy,
  collector, database or order mutation is part of this repair.

## 2026-09-20 — Stock 360 chart-first daily evidence repair

- Branch: `feat/stock-360-fast-chart-first-20260920`; durable report:
  `docs/analytics/STOCK_360_CHART_FIRST_AUDIT_20260920.md`.
- The Stock 360 route no longer blocks its entire first render on the slow stock
  explainer (12.96 seconds in the PNB production baseline). Canonical 1D OHLCV
  paints first; explainer/market context is deferred, and OIIS/F&O/backtesting
  evidence is loaded only when explicitly expanded.
- The page now leads with compact KPIs and the intraday chart. Its lower pane
  shows volume and traded value. Compact level labels remove redundant `open`
  text while PDC remains explicit.
- A daily candlestick chart adds daily volume, traded value and exchange delivery
  percentage. The existing stock endpoint additively returns `tradedValueCr` and
  `deliveryPct` for daily bars from `nse_app.security_daily_features`; missing
  delivery remains null.
- The former tall signal cards are one dense signal row. TradingView remains
  explicitly not connected because no authorised recommendation source was found.
  No strategy, collector, stored data, authentication or order behavior changed.
- Web typecheck, 225/225 tests and production build pass. API typecheck,
  254/254 tests and production build pass. The canonical gate passes.
  Authenticated production Chromium passed 13/13 desktop/mobile checks. Final
  PNB chart-first paint was 1,402ms; 1D history was 786ms and enriched 1Y daily
  history was 72ms. Screenshots/traces are outside Git at
  `/home/novius2/NIFTY50/evidence/stock-360-audit-20260920/after-indexed/`.
  Production is healthy on image
  `sha256:d53344f4bed21cf8c5b5ba4b3dfa7f560a2d05abd79338cbefa22c892a96b234`.

## 2026-09-20 — Scalper V2 price grid and OI-history split repair

- Branch: `feature/scalper-v2-oi-history-layout-20260920`; durable report:
  `docs/trading-analytics/SCALPER_V2_OI_HISTORY_LAYOUT_REPAIR_20260920.md`.
- Removed only the obsolete PE-OI-minus-CE-OI native subplot from the
  underlying chart. The dedicated compact side pane remains and contains both
  OI by strike and Change in OI by strike. The three price charts are bounded
  to 640px on desktop. Automatic underlying reference lines are restricted to
  Today open, Yesterday close and Yesterday high when eligible in the raw
  session range.
- Added two distinct equal-width charts directly below the price grid for
  tracked-cohort `sum(PE OI)-sum(CE OI)` and
  `sum(PE change OI)-sum(CE change OI)` over snapshot time. Their hover time is
  linked to the underlying/CE/PE inspector; missing history remains explicitly
  unavailable rather than zero-filled.
- Web typecheck, 226/226 tests and production build passed; API typecheck,
  254/254 tests and build passed; canonical gate passed. Local real-data
  Chromium passed 20/20 and deterministic fixture Chromium passed 21/21.
- History-row commit `485e3f0` and corrective side-pane commit `e843aba` are
  pushed to their feature branches and `master`. The scoped
  dashboard deployment is healthy on image
  `sha256:b6d5b03b42c3170c52ca2914c702e4768ceac661aec2da144a8504473937d904`
  with asset `/n50/assets/index-hwv5hmyf.js`. Authenticated production Chromium
  passed 22/22; evidence is outside Git at
  `/home/novius2/NIFTY50/evidence/scalper-v2-side-oi-restored-20260920-production/`.

## 2026-09-20 — Scalper V2 aligned time axes, ΔIV and compact header

- Branch: `feature/scalper-v2-axis-iv-header-20260920`; durable report:
  `docs/trading-analytics/SCALPER_V2_AXIS_IV_HEADER_REPAIR_20260920.md`.
- All timestamp-based OI analytics now use the native price workspace's
  selected session/linked range. The lower OI-difference pair follows the
  56/44 price-grid columns, shares inspected time with native charts and marks
  Day open as a timestamp.
- The strike side pane retains OI and ΔOI and adds truthful exact-contract ΔIV
  versus the prior retained observation. Missing baselines remain unavailable.
- Duplicate status/subtitle rows are removed. Parent navigation, Health,
  Formula, Conditions, OI PCR and Volume PCR share the first header; compact V2
  controls/freshness and the red rightmost Pop out occupy the second.
- Final web typecheck, 231/231 tests and build pass. Final API typecheck,
  256/256 tests and build pass. Canonical repository gate passes. The scoped
  pixel-alignment suite also passed 11/11.
- Production is healthy with zero restarts on image
  `sha256:162b84ec2c53a48eead729bf9798d81f90195f36046e59913c58fb3e9f43a288`
  and asset `/n50/assets/index-BxmOs6_s.js`. Authenticated deployed-container
  Chromium passed 30/30 targeted checks. Evidence is outside Git at
  `/home/novius2/NIFTY50/evidence/scalper-v2-axis-iv-header-20260920-production/`.
## 2026-09-20 — Compact canonical Today outlook in the global header

- Branch: `feature/header-today-outlook-20260920`; implementation report:
  `docs/uiux/HEADER_TODAY_OUTLOOK_20260920.md`.
- The permanent NIFTY quote now sits beside the existing Morning View original
  six-row matrix result. Equity cash, all-index futures and all-index options
  show their exact ₹ crore values plus Buy/Sell/Neutral/unavailable state.
- The server remains the only matrix owner. Missing reports remain unavailable;
  the UI does not infer or zero-fill them. Scope disclosures clarify that index
  derivatives are not NIFTY-only and option reported value is not premium cash
  flow.
- The header brand is compact `N50`; redundant PAPER, market-session, readiness
  words and Speak/Muted words were removed. Paper-only controls, quality state,
  native speech, notifications, authentication and permissions are unchanged
  and remain accessible.

## 2026-09-20 — Scalper V2 option metrics and compact chart alignment

- Branch: `fix/scalper-v2-option-metrics-layout-20260920`; durable report:
  `docs/trading-analytics/SCALPER_V2_OPTION_METRICS_LAYOUT_20260920.md`.
- The selected underlying symbol now starts the V2 command row. The 1m, 5m
  and 15m buttons were removed, while the retained 1h/session/Fit day controls
  continue to use the established chart query contract.
- The API now calculates ΔIV from a prior exact-contract observation for both
  archived NSE chain snapshots and SmartAPI fallback cohorts. A read-only data
  audit confirmed the separate NIFTY Greek feed is incomplete for the active
  displayed cohort, so unmatched IV/Greeks remain unavailable rather than
  being copied from another strike or side. When ΔIV cannot be compared, the
  dedicated IV chart remains visible with an unavailable state; volume never
  substitutes for IV.
- The selected CE/PE table additively exposes retained IV change, volume,
  bid/ask quantities and delta/gamma/theta/vega. Page/card/header margins were
  tightened and strike/cumulative auxiliary charts use matched heights.
- Strategies, signals, independent contract selection, drawings,
  measurements, cursor linkage, exports, order permissions and raw data were
  not changed.
- Pre-release validation: API typecheck/build and 260/260 tests; web
  typecheck/build and 235/235 tests; canonical repository gate; authenticated
  local browser geometry/data-state suite 33/33 at 1920x1080.
- Release `71e1116` is pushed on `master`. Only `n50-dashboard` was recreated;
  container `414f0e3be8b...` is healthy on image
  `sha256:59b94444f25895dbe830cc9eef8e1a85134a434f601e27f7824c17d5d1031c6b`.
  Authenticated production browser validation passed 33/33. Rollback tag:
  `before-scalper-v2-option-metrics-20260920`.
- Follow-up branch `fix/scalper-v2-iv-volume-corner-20260920` keeps ΔIV and
  tracked volume as separate charts. The volume-by-strike chart fills the
  formerly empty lower-right corner and aligns with both 210px cumulative
  panels. Release `820b984` is pushed on `master`; container
  `936d2d65dd4c...` is healthy on image
  `sha256:2a29abfff98cffdd82ba64d67f5543d1ca964b39e8fe26a07dbfe02bc3469702`.
  Web typecheck/build, 235/235 tests, canonical gate and the deployed-container
  browser suite passed 35/35. The public-domain pop-out rerun hit an external
  network error and is recorded separately rather than represented as passing.
  Rollback tag: `before-scalper-v2-separate-iv-volume-20260920`.
## 2026-09-20 — Scalper V2 strike structure and positioning heatmap

- Branch: `feat/scalper-v2-strike-structure-heatmap-20260920`; implementation
  commit `b0944a7` is pushed to the feature branch and `master`.
- The existing OI-by-strike panel remains. Only the lower two right-column
  panels were replaced by a combined strike structure chart and a strike x time
  positioning heatmap. The structure chart exposes CE/PE OI, signed Delta OI,
  premium return, CE1-CE5/PE1-PE5 and contract-local buildup/covering/unwinding
  regimes. The heatmap uses available Delta OI share, premium return, volume
  share and depth imbalance without zero-filling missing evidence.
- The existing option history endpoint additively returns OI/volume/depth. When
  the native chain archive has no matching session it reads already-retained
  SmartAPI FULL quote snapshots at 5/15-minute buckets; no collector, broker
  request, migration or write path was added.
- Web typecheck/build and 239/239 tests passed; API typecheck/build and 262/262
  tests passed; the canonical repository gate passed. Authenticated production
  Chromium passed 41/41 with no page errors. Evidence:
  `/home/novius2/NIFTY50/evidence/scalper-v2-positioning-heatmap-production-20260920-rerun/`.
- Only `n50-dashboard` was recreated. It is healthy with zero restarts on image
  `sha256:d3a7aa00bdb5d20978ef59acea9a1f292d1bb5c481dfa20742cd2ce8e2338891`;
  routed asset `/n50/assets/index-wLpf4BmO.js`. Rollback:
  `trading-stack-n50-dashboard:before-scalper-v2-positioning-heatmap-20260920`.
- V1, signals, drawings, measurement, selected CE/PE, strategy formulas,
  database contents, collectors and paper/live order permissions are unchanged.
# 2026-09-21 — Live Scalper V2 and MWHD refresh repair

- Diagnosed the 09:10 IST report against the live exchange boundary: regular
  candles begin at 09:15; raw one-minute bars and both option-chain collectors
  advanced after open without a restart.
- Reduced Scalper V2 price/context revalidation from 60s to 15s, option-history
  revalidation to 30s, MWHD browser revalidation to 15s, and the shared
  single-flight progression cache from 60s to 30s.
- Preserved stable query keys and incremental chart updates; no page reload,
  chart remount, strategy, order, collector or source-value change.
- Validation before release: web 248/248, API 263/263, both typechecks/builds,
  and canonical repository gate passed. See
  `docs/trading-analytics/LIVE_MARKET_REFRESH_REPAIR_20260921.md`.
- Production image
  `sha256:a550b3c61b1d5b442876a0476b6f69f53d30f3a43643d223e22eea3b38aa2002`
  recreated only `n50-dashboard`; it is healthy with zero restarts. Live
  authenticated evidence showed today’s 09:35 IST candle, 09:34:25 OI history,
  a 09:36:30 screener generation using 09:36:06 quotes, and no page reload.
- Separate blocker: the Tailscale consolidated research API health and provider
  diagnostics respond, but `/query/final` currently fails at the remote Claude
  consolidation step. Local retry/idempotency safeguards remain unchanged.

## 2026-09-21 — Scalper V2 refresh stamps and automatic live Fit Day

- Branch: `fix/scalper-live-session-follow-20260921`.
- Every Scalper V2 chart title now displays its own successful query refresh
  receipt time in IST. The three price panes use the price/context receipt;
  positioning/price-strength views use the option-history receipt.
- Fit Day now re-applies only when the latest completed-candle signature changes.
  Identical 15-second polls do not hydrate unchanged series or reset the view;
  Last 30/Last 60 and replay remain stable.
- The live session advances when the canonical response first contains a newer
  trading day. A manually selected older historical day is not overwritten.
  This deliberately follows source evidence rather than fabricating a 09:00
  session before the first regular-market candle exists.
- Focused validation: web typecheck and 252/252 web tests passed. Full release
  validation also passed the web build, API typecheck/build and 263/263 tests,
  plus the canonical repository gate.
- Release commit `e938c8800597e3d7fdff8975f5d95d4c738e88f9` is pushed on `master`.
  Only `n50-dashboard` was recreated. Container `1067efe0a1da...` is healthy
  with zero restarts on image
  `sha256:fb9606674b3416b20a8a852a52b4a9ee41d3f57e275694b2ba9d2f3e055baf61`.
- Authenticated deployed Chromium observed the refresh stamp advance from
  `09:50:30` to `09:50:48 IST`, session `2026-09-21`, exactly three native
  chart roots, nine visible chart stamps, one initial document request, no
  later page navigation and zero page errors. Screenshot evidence remained in
  `/tmp/scalper-refresh-live.png` and was not committed per repository policy.

## 2026-09-21 — Stable Fit Day and five-minute Scalper evidence archive

- Branch: `fix/scalper-fixed-fit-day-20260921`.
- Fit Day now uses a session-capped stable logical buffer derived from the
  canonical session and active interval. A new candle fills an existing slot
  instead of redefining the right edge and visibly shifting all three charts;
  the buffer extends only after it has been consumed, preserving readability.
- The underlying futures/cash volume series is display-filtered to the same
  selected day as the candles, preventing retained warm-up timestamps from
  shifting the shared native time scale.
- Added `tools/playwright/capture-scalper-v2-fit-day.mjs` and systemd service/
  timer definitions. Every five minutes during 09:15–15:35 IST on weekdays the
  authenticated 5m NIFTY pop-out is captured as a full-page PNG and its matching
  exported JSON under `/home/novius2/NIFTY50/00-Screnshots/YYYY-MM-DD/`.
- Capture failures are explicit `.error.json` records; no credentials, images,
  runtime exports or source data are committed.
- Final validation: web typecheck/build and 254/254 tests plus the canonical
  gate passed. A persistent 1m browser session incrementally updated all three
  panes while their logical bounds remained `[-0.5, 87.5]`; one document load,
  zero page errors. The final 5m capture used `[-0.5, 19.5]` and visually showed
  aligned 09:15 NIFTY/CE/PE panes. The timer-owned service run exited 0 and
  created user-owned PNG/JSON files.
- Final release `6647837` is pushed on `master`; only `n50-dashboard` was
  recreated. It is healthy with zero restarts on image
  `sha256:ca6478905f22312c603d758cf4cbf73e386ec34e56ffb72ebf79b6d4607fb5a0`.

## 2026-09-21 — Scalper V2 Strike Structure calculation guide

- Branch: `docs/scalper-v2-strike-structure-guide-20260921`.
- Added
  `docs/trading-analytics/SCALPER_V2_STRIKE_STRUCTURE_CHART_GUIDE_20260921.md`
  as the implementation-level explanation of the existing Strike Structure
  chart.
- The guide records the exact source precedence, OI/Delta OI/premium axes,
  adaptive signed domain, regime truth table, chart-local CE1-CE5/PE1-PE5
  ranking, missing-data behavior, linked hover and refresh lifecycle.
- Focused web calculation/chart tests passed 14/14, focused API history tests
  passed 2/2 (12 unrelated tests skipped by the name filter), and the canonical
  repository gate passed.
- This was documentation only. No calculation, UI, API, collector, order
  permission or production deployment changed.

## 2026-09-21 — Scalper V2 pop-out scrolling and cumulative context lines

- Branch: `fix/scalper-v2-popout-scroll-cumulative-lines-20260921`.
- Root cause: the shared Scalper route shell applied a fixed viewport height and
  `overflow: hidden` to the pop-out as well as the embedded page. The lower
  analytics existed below the fold, but the pop-out document could not scroll.
  Pop-out mode now has an explicit route attribute and an auto-height,
  visible-overflow shell; the embedded Scalper V2 layout remains unchanged.
- The two OI-history difference charts retain their existing primary arithmetic:
  `cumulative PE OI - cumulative CE OI` and
  `cumulative PE Delta OI - cumulative CE Delta OI`. Each now adds faint dotted
  secondary-axis context lines: CE in yellow and PE in blue, with no area fill.
- The primary difference line preserves its raw numerical value while its
  per-point colour is derived from the observed session range: session low red,
  first observed/open value black and session high green, with separate linear
  interpolation on either side of open.
- Release validation passed: 255/255 web tests, web typecheck/build, 263/263 API
  tests, API typecheck/build, canonical repository gate and `git diff --check`.
- Authenticated production Chromium passed 47/47 checks. The pop-out measured
  `scrollHeight=2160`, `clientHeight=1040` and reached `scrollY=1120`, proving
  the lower charts are reachable. Deterministic OI-history rendering used the
  browser test's labelled synthetic injection; this proves layout/series
  behaviour, not live-source OI-history availability.
- Implementation release commit `8ebab5e` is pushed on `master`. Only
  `n50-dashboard` was recreated. Container `31e72ac51246...` is healthy with
  zero restarts on image
  `sha256:65313ac6f8471ef123f1c6180d4f8dbd33786b933a72c975e5e8ef539d4dace0`.
  Rollback image: `trading-stack-n50-dashboard:before-scalper-v2-scroll-context-20260921`.
- Detailed implementation and rollback notes:
  `docs/trading-analytics/SCALPER_V2_POPOUT_SCROLL_AND_CUMULATIVE_CONTEXT_20260921.md`.

## 2026-09-22 — Scalper V2 embedded-route scroll repair

- Branch: `fix/scalper-v2-embedded-scroll-20260922`.
- Root cause: the normal Trading Analytics Scalper shell intentionally used a
  fixed viewport height and hidden parent overflow, but the direct Scalper V2
  child did not own a vertical scroll path after lower chart rows were added.
  The dedicated pop-out scroll was already correct and remains separate.
- The non-pop-out V2 child now fills the remaining shell row and owns contained
  vertical scrolling. The compact analytics header stays fixed and every lower
  chart/inspector row is reachable; no chart dimensions, data, strategy,
  cursor, drawing, measurement, refresh or order behavior changed.
- Validation passed: web typecheck/build and 255/255 tests, API typecheck/build
  and 263/263 tests, canonical repository gate and `git diff --check`.
- Authenticated production Chromium passed 48/48 checks. The embedded scroller
  measured `2072px` content / `955px` viewport and scrolled `676px` to bring the
  OI-history row into view. The independent pop-out retained `1120px` document
  scroll.
- Release commit `5c10906` is pushed on `master`. Only `n50-dashboard` was
  recreated. Container `af707e03ca52...` is healthy with zero restarts on image
  `sha256:1a14567085b443fe4a8ded1c9671b432a7a66c604a2f0c309a9e7c44905933a2`.
  Rollback image:
  `trading-stack-n50-dashboard:before-scalper-v2-embedded-scroll-20260922`.
- Detailed evidence and rollback:
  `docs/trading-analytics/SCALPER_V2_EMBEDDED_SCROLL_REPAIR_20260922.md`.

## 2026-09-22 — Scalper V2 cumulative context bands and compact range chart

- Branch: `feat/scalper-v2-compact-normalized-context-20260922`.
- The cumulative PE-minus-CE OI and Delta OI charts retain their primary raw
  arithmetic and session heat colouring. Thin dotted CE yellow and PE blue
  context lines now render at 70% visible opacity. A 30%-opacity green band
  marks PE above CE; red marks CE above PE. Missing sides remain gaps.
- The unused lower-right cell now contains an all-contract range-normalised
  time chart using the existing per-contract open=0, observed high=+100 and
  observed low=-100 calculation. CE is yellow, PE blue, selected contracts are
  darkest, distant strikes fade, and the shared time cursor remains linked.
- Compact OI, Delta OI and Strike Structure value-axis labels are hidden to
  reclaim plot width; the positioning heatmap retains its categorical strike
  labels. Compact chart readouts use integer display rounding without changing
  raw data or exports.
- Validation passed: 257/257 web tests, web typecheck/build, 263/263 API tests,
  API typecheck/build, canonical gate and `git diff --check`. Authenticated
  preview and production Chromium each passed 49/49 checks at 1920x1080.
  Synthetic OI history was injected only for deterministic band evidence; it
  does not prove live-source history completeness.
- Release `01d5d21` is pushed on `master`. Only `n50-dashboard` was recreated.
  Container `63efdd643bf7...` is healthy on image
  `sha256:2868e6d2973dc2cfd6fc3ae761f92d65508508a30f265335f58252a90b17b91d`.
  Rollback image:
  `trading-stack-n50-dashboard:before-scalper-v2-cumulative-bands-20260922`.
- Detailed evidence and rollback:
  `docs/trading-analytics/SCALPER_V2_CUMULATIVE_BANDS_AND_COMPACT_RANGE_20260922.md`.

## 2026-09-22 — Paper Trading progressive hydration and load repair

- Branch: `perf/paper-trading-fast-load-20260922`.
- Measured root cause: the complete ledger endpoint took 11.8–17.0 seconds
  (12.8-second median) because the exact ₹6,000 stop simulation scanned roughly
  1,600 one-minute bars for each of 95 trades. Its PostgreSQL sub-plan alone
  read about 85,000 pages and took about nine seconds.
- Added a backward-compatible `detail=core` read which returns the same trade
  identities, positions, marks, targets, horizons, quality evidence and primary
  chart inputs while deferring entry-session/month and stop-path scans. The UI
  now paints census, core rows/charts, then complete evidence; deferred values
  remain unavailable rather than zero. Default API callers still receive the
  full response.
- Background complete-evidence refresh waits 60 seconds after completion rather
  than restarting the costly read after 30 seconds. Manual and focus refreshes
  remain, and no paper mutation is performed.
- Production public-route measurement: FCP 360 ms, heading 535 ms and all 95
  trade rows rendered in 1,341 ms. Core API median was 1,565 ms over three
  samples; complete background evidence median was 6,059 ms over two samples.
- Validation passed 257/257 web tests, 263/263 API tests, web/API typechecks and
  builds, canonical gate, and the authenticated six-viewport Paper Trading
  regression with P/L and target/horizon reconciliation.
- Release `7b850f6` is pushed on `master`; only `n50-dashboard` was recreated.
  Container `790d7f4e951f...` is healthy with zero restarts on image
  `sha256:9081a32d8ecf9a676c14b81c94884c5e3196fbba55a2380ae625a2b4d46ea252`.
  Rollback image:
  `trading-stack-n50-dashboard:before-paper-progressive-hydration-20260922`.
- Full evidence:
  `docs/paper-trading/PAPER_TRADING_PROGRESSIVE_HYDRATION_20260922.md`.

## 2026-09-22 — Scalper V2 tooltip, expansion and direction/OI reference

- Branch: `feat/scalper-v2-tooltips-expand-direction-entry-20260922`.
- Re-enabled compact, confined tooltips on all four right-side and three lower
  analytical charts. All seven can expand into one on-demand viewport chart;
  closing disposes the extra instance. Strike Structure and Positioning expose
  exact calculation dialogs through click/keyboard `i` controls.
- Preserved the existing V7 rule unchanged and added the independent
  `SCALPER_V2_OI_DIRECTION_EMA_CROSS_V1` research reference. It requires a fresh
  aggregate OI zero crossover, same-direction aggregate Delta-OI pressure
  relative to the first session observation, a pure completed-bar EMA9 cross,
  and confirmation against at least one of Today Open/PDC/PDH. Exact selected
  option close is retained or explicitly unavailable; no nearest value is used.
- Validation passed: web typecheck/build and 260/260 tests; API typecheck/build
  and 263/263 tests; canonical gate and `git diff --check`; authenticated
  deployed focused Chromium 9/9 and full Scalper V2 preservation 49/49 on the
  final image.
  Public HTML/current asset and eight functional browser checks passed, while
  the public console-only check retained a disclosed transient
  `ERR_NETWORK_CHANGED` on two runs.
- Feature commit `5b3e942` and chronological signal-order fix `601aa4c` are
  pushed on `master`. Only `n50-dashboard` was recreated. Container
  `61497fdc891c...` is healthy with zero restarts on image
  `sha256:36f20bbef0c009fa2036ff5388ffda829af30ac3438d738fc94e72d5ab37f19d`.
  Rollback image:
  `trading-stack-n50-dashboard:before-scalper-v2-tooltip-direction-20260922`.
- Detailed evidence and rerun commands:
  `docs/trading-analytics/SCALPER_V2_TOOLTIP_EXPANSION_DIRECTION_ENTRY_20260922.md`.

## 2026-09-22 — 3Month Bull/Bear selector and Backtesting Reports

- Branch `feat/three-month-bull-bear-backtest-20260922` introduced exact BULL
  logic and its exact BEAR inverse. All Month/Week/Day/1H/15m pairs are
  mandatory; M-1/M-2/M-3 is one explicit ANY-ONE group. Legacy bullish API
  fields remain backward compatible and additive `bull`/`bear` evidence powers
  the Home selector, full 3Month screen and trading shortlist.
- Added the direct desktop/mobile `Reports` destination at
  `/backtesting/reports`. It serves the latest generated PDF and complete CSV
  through authenticated, whitelisted read-only endpoints.
- Generated `three_month_reversal_20260922`: 500 symbols, 15,042 fresh signal
  transitions, 945-page PDF and complete 6.9 MB CSV. The requested same-day-open
  result is labelled look-ahead; next-day-open is the causal comparison.
- Validation passed: web typecheck/build and 260/260 tests; API typecheck/build
  and 264/264 tests; canonical gate and `git diff --check`; authenticated final
  desktop/mobile report checks with zero page errors.
- Feature commit `8094e98` and direct-header correction `ab496e5` are pushed to
  `master`. Only `n50-dashboard` was recreated; it is healthy on image
  `sha256:3c9a901ed360307fff7a25f5374c25f83876c138e9902e19cf1a97aaaed76e2d`.
  Rollback image:
  `trading-stack-n50-dashboard:before-three-month-reports-20260922`.
- Evidence and rerun details:
  `docs/THREE_MONTH_BULL_BEAR_BACKTEST_20260922.md`.

## 2026-09-22 — Scalper V2 three-instrument EMA potential reference

- Feature branch `feat/scalper-v2-three-instrument-ema-reference-20260922` and
  evidence-state follow-up branch `fix/scalper-v2-ema-evidence-state-20260922`
  were pushed and merged into `master`.
- Added the read-only `SCALPER_V2_THREE_INSTRUMENT_EMA_ALIGNMENT_V1` 5-minute
  rule. CALL requires underlying and selected CE below-to-above EMA9 plus
  selected PE above-to-below; PUT is the exact inverse. Each exact leg crosses
  on the current/prior candle and has at least two source-side closes among the
  five completed pre-cross candles. Candle body/open are irrelevant.
- A yellow potential-reference star renders on all three native panes. New,
  fresh current-day references use the existing opt-in browser voice setting
  and are locally deduplicated. Existing V7/OI rules and all order controls are
  unchanged.
- Missing evidence is distinct from zero references. Production on 22 September
  had NIFTY through 15:30 IST but no retained completed 5m candles for selected
  `NIFTY29SEP2623350CE`/`PE`, so the rule truthfully showed `UNAVAILABLE`.
- Validation: 265/265 web and 264/264 API tests passed before the initial
  release; the final availability addition passed web typecheck and 6/6 focused
  rule tests. Both production builds and the canonical gate passed.
  Authenticated final production regression passed 7/7 with no page errors.
- Master release commit: `aa65d4c`. Only `n50-dashboard` was recreated. Final
  container is healthy with zero restarts on image
  `sha256:89210e74be559e1c07c7d570de1c1b5fbcb4145f9f4c5d75670ae21e05aa920a`.
  Rollback image:
  `trading-stack-n50-dashboard:before-scalper-v2-three-leg-ema-20260922`.
- Detailed rule/evidence:
  `docs/trading-analytics/SCALPER_V2_THREE_INSTRUMENT_EMA_REFERENCE_20260922.md`.
# 2026-09-22 — Scalper V3 compact evaluation workspace

- Added the alternate `view=scalper_v3` workspace without replacing Scalper V2.
  V3 reuses the exact V2 APIs, calculations, cursor coordinator, drawings,
  measurement state, contract selection and missing-data semantics.
- Desktop geometry uses the requested 41/37/22 upper canvas and matching bottom
  boundaries. NIFTY spans 640px, CE/PE split it into matching 318px panes, the
  right rail uses a shared docked strike inspector, and the bottom strip defaults
  to 180px. Repeated panel refresh labels are hidden only in V3.
- Added persistent right-rail and bottom-strip collapse, adjustable bottom height,
  reset layout, a 6px auto-revealing drawing edge and double-click maximize for
  price and analytical panes. The workspace destination row becomes one selector.
- Validation: web 266/266, API 264/264, web/API typecheck and builds PASS;
  canonical repository gate PASS. Authenticated production Chromium 11/11 PASS
  at 1920x1080 plus a 1440x900 screenshot. Exact measured column shares were
  40.97%, 36.98%, 22.05%; CE/PE X/width matched; bottom height was 180px; no
  browser page errors occurred. Evidence: `/tmp/scalper-v3-compact-evaluation/`.
- Production: canonical master `8943a1e`; only `n50-dashboard` recreated; healthy
  with zero restarts on image
  `sha256:cc7fcb625148c28ca4126d153bc8bf05e5d4c9fca2e9ca38ee0e58f278b8561e`.
  Rollback: `trading-stack-n50-dashboard:before-scalper-v3-compact-20260922`.
  No migration, collector, strategy, alert eligibility or order-permission change.

## 2026-09-22 — Scalper V3 linked analytical workspace

- V3-only P1 implementation links NIFTY/CE/PE and every compact time panel,
  adds click-to-pin time and strike, a shared cursor strip, a docked expandable
  strike inspector, Link time/strike controls and honest LIVE/Paused behavior.
- New candles do not force the user back to the right edge after a physical pan.
  The Return live control and `L` key explicitly restore Fit Day.
- Added native pane maximize controls, keyboard help, approved chart/reference
  toggles, Context/Current/All normalized-price modes, heatmap scale control,
  named width presets, density modes and persisted V3 layout state.
- Scalper V2 and all strategy, data, export and order contracts are unchanged.
- Pre-release validation: web 266/266 and API 264/264 tests, both typechecks and
  builds, canonical gate and diff check pass. Deployment/browser evidence is in
  `docs/trading-analytics/SCALPER_V3_LINKED_WORKSPACE_P1_P2_20260922.md`.
- Released on master at `15631ae`. Production container
  `e89d71731a7fee30dc709968b80dc84f6c03254fbbf6e3987cf190c6d30373a9`
  is healthy with zero restarts on image
  `sha256:cf9bc5c5b4a9c8d2a22812a90f8d2eb402e0dfe94864e69e6b25543d1f441b6a`.
- Authenticated production Chromium audit passed 16/16 checks with no page
  errors. Evidence is under `/tmp/scalper-v3-linked-workspace/`; rollback tag is
  `trading-stack-n50-dashboard:before-scalper-v3-linked-20260922`.

## 2026-09-22 — Scalper V3 live cockpit P3

- V3-only live layer adds observation-age feed state, NOW edges, brief
  price-direction flashes, one comparison reference, exact causal A/B deltas,
  keyboard candle/strike navigation, strike velocity, changed-strike pulses,
  ATM shift notice, session progress and What Changed scanning.
- No forming tick or missing historical OI is fabricated. V2, data collectors,
  strategies, alerts, exports, drawings, measurements and order guards remain
  unchanged.
- Full scope, explicit deferrals and release evidence:
  `docs/trading-analytics/SCALPER_V3_LIVE_COCKPIT_P3_20260922.md`.
- Released on canonical master at `0ecf61d`. Only `n50-dashboard` was recreated;
  it is healthy on image
  `sha256:d404058d2c4c7dd2f00602fac28a4d2b2eaa6425b1497b496f2d0ace15017c09`.
  Rollback image:
  `trading-stack-n50-dashboard:before-scalper-v3-p3-20260922`.
- Authenticated production Chromium passed the focused P3 audit 11/11 and the
  linked-workspace regression 16/16 with zero page errors. Evidence is under
  `/tmp/scalper-v3-live-cockpit-p3/` and `/tmp/scalper-v3-linked-workspace/`.
  The run was after market close, so live-session animation cadence remains
  explicitly not run.

## 2026-09-22 — Scalper V3 live-readiness and collector quota repair

- Verified V3 against retained 22 September NIFTY/CE/PE session data. The
  deterministic 15-second refresh test passed with one document navigation,
  three stable native chart roots and incremental updates on all three price
  series; no page errors or database writes occurred.
- Found four SmartAPI live-only aggregate loops continuing after exchange
  close. Option Greeks, gainers/losers, OI buildup and PCR now skip polling
  outside the configured weekday market session and preserve the final stored
  observation.
- Full Go, web and API tests/typechecks/builds and the canonical repository gate
  passed. Released from pushed canonical master commit `c5e3c91`; only
  `collector` was recreated. It is healthy with zero restarts on image
  `sha256:23b7eb33655e01071e403c9a58d117c124ff4434a5b2d2a4f962bdbcba419d62`.
- Post-release logs recorded zero failures from the four suppressed live-only
  endpoints. The active NIFTY option plan contains 162 contracts for
  29 September, strikes 21,350–25,350. The independent option-chain watcher
  remained healthy and was not restarted.
- Report and rerun instructions:
  `docs/trading-analytics/SCALPER_V3_LIVE_READINESS_AUDIT_20260922.md`.
  A real next-session exchange tick remains an explicit open-market acceptance
  check because the release audit occurred after close.

## 2026-09-22 — 3Month Bull/Bear Reversal report redesign

- Re-audited the historical strategy predicate against the live 3Month
  contract. Bull and Bear each require all six Monthly/Weekly/Daily gates plus
  any one of the M-1/M-2/M-3 reversal candles. All 15,042 emitted signals pass
  that contract; `invalidSignals=0`. Historical 1H/15m confirmation remains
  explicitly excluded because year-long intraday history is not retained.
- Rebuilt the PDF as one combined formula/summary page plus one full-page chart
  page per stock. Blue upward triangles mean Bull qualification, yellow
  downward triangles mean Bear qualification, purple is EMA9 and candle
  direction remains green/red. Daily, weekly and monthly candlesticks now use
  dynamic widths, real ticks and substantially more of each page.
- Removed the PDF trade ledger and MFE/MAE/MDD/+3% fields. The summary contains
  only Avg 1D/5D/15D, Max 15D, Min 15D and worst 15-session drawdown. The full
  exact signal/evidence ledger remains in CSV.
- Generated `three_month_backtest_report.pdf` (501 pages, 10,832,853 bytes) and
  `three_month_trades.csv` (15,042 rows, 6,045,431 bytes) under
  `platform/nifty_stratlab/outputs/three_month_reversal_20260922/`.
- Web typecheck/build and 271/271 tests passed; API typecheck/build and 264/264
  tests passed; canonical gate and diff check passed. Authenticated production
  Chromium passed 10/10 checks without page errors. Evidence:
  `/home/novius2/NIFTY50/evidence/three-month-report-redesign-20260922/`.
- Released code commit `3380192` on canonical `master`. Only `n50-dashboard`
  was recreated; it is healthy with zero restarts on image
  `sha256:ad5b09778db6c4f972a0a00787a9b0547f3c58648d4eaeb14a106b612224d446`.
  Rollback image:
  `trading-stack-n50-dashboard:before-three-month-report-redesign-20260922`.

### Direction-clarity follow-up

- Confirmed Bull and Bear are mutually exclusive for the same stock/date:
  `oppositeSameDateSignals=0`. The report contains 1,002 stock-months where the
  still-forming monthly candle crossed its reference opens and qualified in
  opposite directions on different daily closes. This is an intramonth state
  change, not one monthly candle simultaneously satisfying both predicates.
- Removed qualification markers from aggregated Weekly and Monthly charts.
  Blue Bull and yellow Bear markers now appear only on the Daily chart at the
  exact signal date; higher-timeframe charts are explicitly labelled context.
- Added a generator fail-closed invariant for any future same-date Bull/Bear
  collision and extended the authenticated browser regression to require it.
- Released follow-up commit `01b72fe`. Authenticated production Chromium passed
  10/10 checks with no page errors. Only `n50-dashboard` was recreated; it is
  healthy with zero restarts on image
  `sha256:9ce3ef95ffa08bd183e9d8eebd329645b29777cbafe56486e9b6ea3d369f4cdf`.
  Rollback image:
  `trading-stack-n50-dashboard:before-three-month-direction-clarity-20260922`.

## 2026-09-22 — Scalper V3 retired

- Removed Scalper V3 from the Trading Analytics workspace navigation. Scalper
  V2 remains the sole selectable Scalper workstation.
- Historical `view=scalper_v3` and `popout=scalper_v3` bookmarks now
  canonicalize to their `scalper_v2` equivalents while preserving the other
  symbol, expiry, strike, interval and session query parameters.
- Removed V3 from pop-out chrome handling and active-version chart exemptions.
  No data collector, API, strategy, signal, chart calculation, export, drawing,
  measurement, authentication or order-permission contract changed.
- Historical V3 implementation documents remain as an audit record. Current
  scope and rerun instructions are in
  `docs/trading-analytics/SCALPER_V3_RETIREMENT_20260922.md`.
- Pre-release validation: web typecheck/build and 271/271 tests passed; API
  typecheck/build and 264/264 tests passed; canonical repository gate and diff
  check passed.
- Released commit `fa09cb9`. Only `n50-dashboard` was recreated; it is healthy
  with zero restarts on image
  `sha256:92113aa4714728b588f32a1dbc140fc7200e02093d3061198ce1a1688bcde9d2`.
  Authenticated production Chromium passed 6/6 retirement checks without page
  errors. The deployment script's immediate first route probe saw a transient
  502 during gateway reconnection; the route then returned HTTP 200 and both
  legacy normal/pop-out redirect checks passed. Evidence:
  `/home/novius2/NIFTY50/evidence/scalper-v3-retirement-20260922/`.
- Rollback image:
  `trading-stack-n50-dashboard:before-scalper-v3-retirement-20260922`.

## 2026-09-23 — Scalper V2 entry arrows and Strategy evidence

- Diagnosed the missing entry arrows in live production. The exact selected
  pair was `READY` with six valid references and six markers on every pane, but
  the marker adapter forced potential EMA references to circles.
- Potential references now render as yellow directional arrows using each
  pane's real EMA leg: CALL is up on NIFTY/CE and down on PE; PUT is the inverse.
  The calculation itself is unchanged.
- Renamed the right inspector label from Rules to Strategy and added a direct
  `More -> Strategy evidence` action. It displays the closed-bar methodology,
  exact leg evidence, selected-pair retained-data 1/3/6-bar follow-through and
  exact-time NIFTY/CE and NIFTY/PE return correlations. JSON export includes the
  same evidence and sample scope.
- The current retained exact pair contains one shared session and six
  references (3 CALL/3 PUT). Correlations are +0.869 for NIFTY/CE and -0.902
  for NIFTY/PE with n=74. This is explicitly labelled descriptive and not a
  fill, P&L, exit or validated edge.
- Web 274/274 and API 264/264 tests passed; both typechecks/builds, the canonical
  gate and diff check passed. Authenticated production Chromium confirmed the
  six markers on all panes, complete Strategy evidence, no alerts, no API
  failures and no page errors.
- Released application commit `bac238c` on pushed canonical `master`. Only
  `n50-dashboard` was recreated; it is healthy with zero restarts on image
  `sha256:6f9c6354cf0e0d41018a54bda41e8ca4f2311a63c40e74ef89efa660c5bc06d5`.
  Evidence:
  `/home/novius2/NIFTY50/evidence/scalper-v2-entry-arrows-20260923/`.
  Rollback image:
  `trading-stack-n50-dashboard:before-scalper-v2-entry-arrows-20260923`.

## 2026-09-23 — Home 3Month M-3/M-2/M-1 OR-group scoring

- The Home Bull and Bear screeners now show `M-3 OR M-2 OR M-1` together,
  before the current Month/Week/Day/1H/15m columns.
- The three historical comparisons contribute exactly one point. The visible
  score is now out of 11: ten mandatory current timeframe comparisons plus one
  historical reversal group. Multiple passing history months do not inflate
  the score.
- Bull retains `prior close < open`; Bear retains the exact inverse `prior
  close > open`. A passing comparison resolves the OR group even if another
  month is unavailable; otherwise incomplete history remains unavailable.
- Additive API fields expose grouped passed, available and total condition
  counts while legacy raw gate counts remain intact. The full 3Month page and
  CSV use the same score/order; shortlist qualification and execution controls
  are unchanged.
- Unit, typecheck, build, canonical-gate, authenticated browser and deployment
  evidence are recorded in
  `docs/strategy/THREE_MONTH_HOME_OR_SCORE_20260923.md`.
- Released application commit `36e960d` on pushed canonical `master`. Web
  274/274 and API 265/265 tests passed; authenticated production Chromium
  passed 37/37 desktop/mobile checks. The retained response disclosed 268/500
  profiles (53.6% coverage), 2 Bull-qualified and 17 Bear-qualified rows.
- Only `n50-dashboard` was recreated. It is healthy with zero restarts on image
  `sha256:c67d228e35d94fdf82cd379b34ec1d26c5fb8a3c217f0cf5354924b3cb7df0c4`.
  Evidence: `/home/novius2/NIFTY50/evidence/three-month-home-or-score-20260923/`.
  Rollback image:
  `trading-stack-n50-dashboard:before-three-month-or-score-20260923`.

## 2026-09-23 — Scalper V2 tentative triangle and volume confirmation repair

- The three-instrument EMA reference is explicitly tentative. The old
  star/circle presentation is replaced by hollow triangles: CE up/yellow, PE
  down/blue, and underlying direction-aware. They render 60% transparent.
- Both exact option legs must independently have setup-candle volume at least
  95% of their progressively warmed Volume EMA20. Missing evidence cannot pass.
- Volume EMA20 is visible from the first valid candle using a progressive mean,
  becomes an SMA20 seed at candle 20, and uses the standard EMA recurrence
  thereafter. Missing volume starts a new evidence run.
- Calculation and validation detail:
  `docs/trading-analytics/SCALPER_V2_TENTATIVE_VOLUME_CONFIRMATION_20260923.md`.
- Web 275/275 and API 265/265 tests passed; both typechecks/builds, the
  canonical gate and diff check passed. Authenticated production Chromium
  passed 8/8 checks with `READY`, three references on every pane, exact marker
  style metadata, truthful Strategy text and no page errors.
- Released application commit `05d7d64` on pushed canonical `master`. Only
  `n50-dashboard` was recreated; it is healthy with zero restarts on image
  `sha256:f36624d2f9169ccba579491e0c00760327ff1ddf12ee4f617eff395be7dfd814`.
  Evidence:
  `/home/novius2/NIFTY50/evidence/scalper-v2-tentative-volume-20260923/`.
  Rollback image:
  `trading-stack-n50-dashboard:before-scalper-v2-tentative-volume-20260923`.
# 2026-09-23 — Live refresh latency and OI freshness repair

- Cause: the Home overview repeatedly window-ranked full `bars_1d` history for
  the F&O equity universe. A production query exceeded 225 seconds and starved
  the four-connection dashboard pool; Scalper reads then took 25–40 seconds.
- Repair: one bounded 22-row-per-symbol daily dataset now feeds RSI, Williams
  %R, five-day change and average volume. Identical live Scalper reads are
  coalesced/cached for 15/30 seconds, while historical `asOf` reads bypass it.
  The dashboard pool default is eight (matching stage), so a four-query
  overview refresh cannot consume the whole live API pool.
- OI freshness: stale non-null FULL quotes no longer override a current atomic
  NSE option-chain cohort.
- Evidence and rollback:
  `docs/trading-analytics/LIVE_REFRESH_LATENCY_AND_OI_FRESHNESS_20260923.md`.
- No schema migration and no strategy/order/collector permission change.

## 2026-09-23 — Scalper V2 atomic OI / Delta OI consistency

- Cause confirmed: the side profile/selected values could use stale SmartAPI
  FULL OI while strike and cumulative charts used a newer NSE chain snapshot;
  Delta OI definitions also differed.
- V2 now selects one current atomic NSE option-chain cohort for every OI view.
  OI is in contracts and Delta OI is the provider-reported `change_in_oi` from
  that exact snapshot. Missing/stale data remains unavailable rather than zero.
- SmartAPI strike data remains available for broker quotes/depth. Its OI is in
  underlying units and the collector's `oi_change` is a one-minute local
  difference, so neither is silently labelled as NSE contracts/session Delta OI.
- No collector, strategy, signal, order permission or database schema change.
- Released commit `562c730` on canonical `master`. API 269/269 and web 276/276
  passed; both typechecks/builds and the canonical gate passed. The deployed
  API matched the 10:40:25 IST 23,350 CE snapshot exactly: OI 64,845 contracts,
  Delta OI +29,162, `OBSERVED`.
- Only `n50-dashboard` was recreated. It is healthy on image
  `sha256:aaf8256f4389807dbfbe31f843c4cc0ca98c01ee51ffd6c71bc0bbc130d21b38`.
  Rollback: `trading-stack-n50-dashboard:before-scalper-oi-cohort-20260923`.

## 2026-09-23 — Scalper V2 tentative option-marker routing

- Cause: every tentative three-instrument signal was appended to both option
  pane event arrays, so a valid PUT/PE reference also appeared as Tentative CE.
- Repair: underlying keeps both directions; CE receives tentative CALL only;
  PE receives tentative PUT only. Signal calculation and marker styling are
  unchanged.
- Evidence: `docs/trading-analytics/SCALPER_V2_TENTATIVE_PANE_ROUTING_20260923.md`.
# Scalper V2 OI lot-unit display toggle — 23 September 2026

- Added `Contracts` / `× Lot N` to the Scalper V2 command bar.
- The alternate view multiplies OI, signed Delta-OI and every cumulative
  component/difference by the exact common expiry lot size from instrument
  metadata; current NIFTY evidence resolves lot 65.
- Conversion is display-only. Canonical source values, PCR, ranks, heatmap
  shares, max pain and all strategy calculations remain unchanged.
- Mixed lot sizes and provider-native/unverified units block multiplication;
  null remains null.
- Implementation and acceptance contract:
  `docs/trading-analytics/SCALPER_V2_OI_LOT_UNIT_TOGGLE_20260923.md`.
# 2026-09-23 — 3Month report period evidence

- Enhanced `tools/reports/three_month_reversal_backtest.mjs` without changing
  Bull/Bear qualification logic or results.
- Daily charts now show dashed month and dotted week boundaries, plus period
  open and explicitly retrospective final-close lines.
- Weekly and Monthly charts now carry aggregated Bull/ Bear triangles; `×N`
  means dated qualification count, not candle direction.
- CSV exports current/prior Month, Week and Day OHLC references plus M-2/M-3
  opens/closes for every signal.
- Generated artifact:
  `platform/nifty_stratlab/outputs/three_month_reversal_20260923/`.
- Visual evidence:
  `/home/novius2/NIFTY50/evidence/three-month-report-period-evidence-20260923/`.
# 2026-09-23 — 3Month stock-wise trade pages

- The 3Month PDF now repeats a stock-wise Bull/Bear performance summary after
  each chart and adds paginated trade-entry/evidence tables.
- Each row includes both entry bases, causal returns/drawdown, all six M/W/D
  equations, M-1/M-2/M-3 open-close values and individual/group pass states.
- Calculation, signal selection, CSV semantics and order permissions are
  unchanged.
- Current artifact:
  `platform/nifty_stratlab/outputs/three_month_reversal_20260923/`.
- PDF: 1,813 A4 landscape pages (1 overall + 500 stock charts + 1,312 stock
  evidence pages), 73,077,959 bytes. CSV: 15,042 rows, 8,113,744 bytes.
- Every evidence page repeats that stock's Bull/Bear performance summary and
  carries at most 14 rows so the final row is not clipped.
- Authenticated production regression passed 13/13 checks with zero page
  errors. Evidence:
  `/home/novius2/NIFTY50/evidence/three-month-stock-trade-pages-20260923/`.
- Deployed pushed commit `3b94900` on image
  `trading-stack-n50-dashboard:three-month-stock-pages-20260923-3b94900`;
  rollback image is
  `trading-stack-n50-dashboard:before-three-month-stock-pages-20260923`.

# 2026-09-23 — 3Month Strategy page stock-wise evidence

- `/strategy/three-month` now includes the generated report's four-row overall
  summary plus a dense 500-stock Bull/Bear causal-results matrix.
- Selecting a stock loads only that stock's historical entries and displays
  signal-day look-ahead open, next-day causal entry, causal 1D/5D/15D/drawdown,
  all six Month/Week/Day equations, M−1/M−2/M−3 open-close equations and the
  ANY-1 OR result.
- `/v1/backtesting/reports/three-month/evidence` parses the mounted trusted CSV
  once per report ID and caches it in-process. Summary responses do not send the
  complete 15,042-row ledger; `?symbol=...` supplies on-demand detail.
- Live screening, completed/forming intraday policy, PDF/CSV artifacts,
  strategy calculations and order permissions are unchanged.
- Required checks passed: web typecheck, 280/280 tests and build; API typecheck,
  271/271 tests and build; canonical repository gate and `git diff --check`.
- Authenticated production regression passed 20/20 checks with no page errors;
  it reconciled all 500 stock summaries and inspected BANKINDIA's 52 exact
  trade rows. Evidence:
  `/home/novius2/NIFTY50/evidence/three-month-page-stock-evidence-20260923/`.
- Deployed pushed application commit `4b81856`; production image
  `trading-stack-n50-dashboard:three-month-page-evidence-20260923-4b81856`
  (`sha256:7d6ef2e952d4cc17590e5c95610b9f65ea1477b3eca258d775c401166009d4b3`)
  is healthy with zero restarts. Public health reports ready DB and Redis.
- Rollback image:
  `trading-stack-n50-dashboard:before-three-month-page-evidence-20260923`.

# 2026-09-23 — Header Today Outlook two-row containment

- Reflowed the existing Today Outlook header control into two bounded rows.
  The final market-matrix state is prominent on row one; compact
  Equity/Futures/Options activity and crore values are on row two.
- Full report-date, source-scope and options-value disclosures remain in the
  accessible title/label. Morning View calculations and routing are unchanged.
- Required checks passed: web typecheck, 280/280 tests and production build;
  API typecheck, 271/271 tests and build; canonical repository gate.
- Authenticated desktop 1920x1080 and mobile 390x844 regression passed all 28
  checks: final state on row one, two desktop rows, compact second row,
  component containment and no page-level horizontal overflow. Evidence:
  `/home/novius2/NIFTY50/evidence/header-today-outlook-two-row-20260923/`.
- The canonical deploy verifier encountered one transient nginx 502 immediately
  after container recreation; the next routed request succeeded with the new
  `/n50/assets/index-BKfQ7eeF.js` asset. Production is healthy with zero
  restarts, and public health reports ready DB and Redis stores.
- Deployed pushed application commit `f73d22b`; image
  `trading-stack-n50-dashboard:header-outlook-two-row-20260923-f73d22b`
  (`sha256:1e9b2f7247acd54e924f60732f2df276fe5b610e1402cdb65ec5e649353ae11f`).
- Rollback image:
  `trading-stack-n50-dashboard:before-header-outlook-two-row-20260923`.

# 2026-09-23 — 3Month live 5-minute confirmation

- Added one compact `5m` tick after `15m` on both Home Bull/Bear lanes. It is
  backed by two real gates: current 5-minute close versus its own open and
  versus the immediately previous 5-minute open. Both must pass for the Home
  tick to be green; Bear uses the exact inverse comparisons.
- The API now builds session-anchored 5-minute candles from retained 1-minute
  bars. Completed mode requires all five expected observations; forming mode
  labels the current incomplete candle. Missing and skipped data remain neutral,
  never zero or a pass.
- Live qualification is now 12 mandatory comparisons plus the M−3/M−2/M−1 OR
  group counted once, so the score is `/13`. The full strategy table, drawer
  and CSV expose both 5-minute equations. The daily-only historical PDF/CSV was
  not silently reclassified because year-long intraday evidence is unavailable.
- Required checks passed: API typecheck, 272/272 tests and build; web typecheck,
  280/280 tests and build; canonical repository gate and `git diff --check`.
- Authenticated production Chromium passed 37/37 desktop/mobile checks. It
  verified strategy version `three_month_recovery_v2`, 12 exact gates, grouped
  `/13` scoring, completed/forming policy, CSV export, arithmetic drawer and the
  Home 5m pair. At the observed live session the API returned 268/500 profile
  members and 32 intraday-evaluated stocks; counts changed during the run as
  current 5-minute candles completed, which is expected for live evidence.
- Evidence:
  `/home/novius2/NIFTY50/evidence/three-month-five-minute-20260923/`.
- Deployed pushed commit `9054167`; production image
  `trading-stack-n50-dashboard:three-month-5m-20260923-9054167`
  (`sha256:c7cd17b777ffd7a167dec9c403b2eca4228d701ee22afe2b0083112e1763ae64`)
  is healthy with zero restarts. Entry asset:
  `/n50/assets/index-e3q5mZ9X.js`.
- Rollback image:
  `trading-stack-n50-dashboard:header-outlook-two-row-20260923-f73d22b`.

# 2026-09-23 — Scalper V2 axis, space and refresh repair

- Removed the dormant OI/Delta-OI primitive from the underlying candle pane and
  removed its pointer/wheel/resize/data reprojection hot path. Dedicated OI,
  Delta-OI, matrix and time-history views remain intact.
- Native grid lines are dotted. The underlying price scale now receives only
  in-session CE1/CE2/PE1/PE2 guide strikes using the requested opposing label
  convention; canonical option-side ranks remain unchanged elsewhere.
- Timeframe is a compact 1m/5m/15m/1h select. OI x exact lot is the new default
  when exact lot metadata permits it, and the unit control has a visible border.
- Price and strike-chart headers are fixed to one contained row.
- Web 281/281 tests, typecheck and build passed. API 272/272 tests and build
  passed. Authenticated local Chromium confirms in-place 15-second refresh,
  no native-chart remount during refresh, no hover network/hydration and the
  corrected 1920x1080/1440x900 geometry.
- Evidence and implementation detail:
  `docs/trading-analytics/SCALPER_V2_AXIS_SPACE_REFRESH_REPAIR_20260923.md` and
  `/home/novius2/NIFTY50/evidence/scalper-v2-axis-space-refresh-20260923/`.
- The first authenticated production pass exposed an ECharts deferred-pipeline
  race during rapid analytics-tab replacement. Commit `346eac2` applies bounded
  heatmaps synchronously and disables progressive rendering for these small
  datasets. The final authenticated production run passed 23/23 with no page
  errors and retained the signed Delta-OI view.
- Deployed production image
  `trading-stack-n50-dashboard:scalper-v2-axis-space-refresh-20260923-346eac2`
  (`sha256:c13931efb1893b30fcd77ddeeba07597899b792204fb2be734be63611d90df26`)
  is healthy with zero restarts and serves `/n50/assets/index-C99uRvnV.js`.

# 2026-09-23 — Scalper V2 cumulative-difference compact axes

- The two bottom compact cumulative-difference panes (`Cum PE OI − CE OI` and
  `Cum PE ΔOI − CE ΔOI`) now hide both Y-axis names, labels, ticks and axis
  lines. Their compact grid uses a 2px left/right inset, retaining all plotted
  series, zero/day-open guides, linked time cursor, tooltip values and expanded
  chart view while recovering their duplicated scale gutters.
- Web 282/282 tests, web build, API typecheck/build and 272/272 API tests,
  canonical repository gate and diff check passed before deployment.
- Authenticated production Chromium passed 23/23 checks. The screenshot shows
  both cumulative-difference plots filling the recovered width with no visible
  Y-axis gutters: `/home/novius2/NIFTY50/evidence/scalper-v2-cumulative-no-y-axis-20260923/production/`.
- Deployed commit `14d533f`; image
  `trading-stack-n50-dashboard:scalper-v2-cumulative-no-y-axis-20260923-14d533f`
  (`sha256:42345eb0fe80bf1667e00f11388d3641e496f7898d1db107d3fda0dab52a0f30`)
  is healthy with zero restarts and serves `/n50/assets/index-LlsQ237D.js`.
- Rollback image: `trading-stack-n50-dashboard:before-cumulative-no-y-axis-20260923`.
## 2026-09-23 — Scalper V2 OI rate by strike

The former `Strike × time positioning` right-rail heatmap is now an OI-rate-by-strike chart. At the linked cursor time (or latest snapshot if no cursor is active), each CE/PE bar is calculated from its own immediately preceding observed OI point as `(current OI - prior OI) / elapsed minutes`. CE rate uses yellow, PE rate uses blue, and a secondary purple line shows `PE OI rate - CE OI rate` at each strike. Missing predecessors remain unavailable rather than becoming zero. The existing OI display-unit toggle is respected, including `× lot` mode. The chart retains its stable selector `v2-side-positioning-heatmap` for browser-test compatibility while its visible title and aria label describe the new rate view. This changes presentation only; OI rankings, ΔOI baseline semantics, chain collection, strategy logic, exports and order permissions are unchanged.

Released from master commit `280596c` on 2026-09-23. Focused positioning tests passed 4/4; the prior full web/API/typecheck/build/canonical-gate run passed before release. Authenticated production Playwright passed 23/23 after the rolling deployment settled, including geometry, rate-view identification, in-place refresh, zero hover network, no chart remount and no page errors. Evidence: `/home/novius2/NIFTY50/evidence/scalper-v2-oi-rate-by-strike-20260923/production-final/`.
## 2026-09-23 — Scalper V2 connected chart canvas

Scalper V2's active chart workstation is now a continuous canvas rather than a set of rounded cards: outer view padding and card shadows/radii are removed, adjacent panes are separated only by a one-pixel divider, the drawing gutter and lower analytical strip align directly with the chart grid, and the command/context bar directly joins the parent Scalper header. Chart/side headers, command controls and native Lightweight Charts text are compacted to reclaim plot and timestamp space without changing chart data, controls, cursor linkage, ranges, drawing hit targets, OI calculations or strategy behavior. The parent rule applies only to the Scalper route; unrelated analytics routes remain unchanged.

Released from master commit `bfca019` on 2026-09-23. Required web/API test, typecheck, build and canonical-repository gate completed successfully. Authenticated production Playwright rerun passed 24/24 (the earlier run had one scheduled-refresh overlap during the hover timing window, not a hover-triggered request). The release geometry improved to underlying body 838.31×616px, CE/PE bodies 658.69×295.5px, and 26px native time scales. Evidence: `/home/novius2/NIFTY50/evidence/scalper-v2-connected-canvas-20260923/production-rerun/`.

## 2026-09-25 — OISS once-per-stock/day review and alert gate

- OISS discovery selects only the earliest completed selected scan candidate
  per `(trade_date, normalized_symbol)`, skips dates/symbols already recorded
  as OISS sources, and applies a second in-process dedupe guard. PostgreSQL now
  has a partial unique index enforcing one OISS source per daily evaluation;
  source inserts are conflict-safe under concurrent discovery. Existing
  evaluation/provider/outbox uniqueness and WhatsApp idempotency remain intact.
- Focused AI research suite: 23/23 passed; Ruff passed; service Docker build
  passed; canonical repository gate and `git diff --check` passed.
- Deployed pushed `master` commit `97346f9` through
  `scripts/deploy_ai_stock_research.sh`. Additive migration
  `061_ai_stock_research_oiss_daily_source_gate.sql` applied. Only the
  `ai-stock-research` service was recreated; live validation reports healthy,
  zero restarts, provider `/health` HTTP 200, and the new index present. The
  production DB has zero duplicate OISS stock/day rows (and currently has no
  OISS source rows because that scheduler is disabled).
- Live limitation: 28 consolidated provider evaluations for 2026-09-25 were
  `DEAD` after one attempt with `HTTPStatusError`; `/health` is healthy but
  this does not validate `/query/final` or WhatsApp delivery. No live OISS
  end-to-end duplicate test was possible without OISS source rows. No records
  were deleted or reprocessed. Details:
  `docs/oiis-live/OISS_DAILY_ALERT_DEDUPE_20260925.md`.

# 2026-09-25 — Home MWHD 5-minute qualification WhatsApp alert

- Additive alert event from the server's 30-second refreshed Home MWHD
  progression snapshot, covering all stock rows rather than only displayed
  ranks. Requires a complete M−1 route plus green W0/W−1/D0/1H/15m/5m gates;
  M−2 additionally requires M−1 and its own monthly check. Bull/Bear are
  separately checked using the existing strict comparison directions.
- Events include all arithmetic, latest value, detection time, exact 5-minute
  candle start and chosen M−1/M−2 route. Durable idempotency is per trade
  date/symbol/direction/5-minute candle. Delivery is added to the current
  scalper-entry scheduler and uses the configured existing WhatsApp gateway.
- Migration: db/sql/063_home_mw5_qualification_alert_outbox.sql.
- API 277/277 tests, API typecheck/build, Web 283/283 tests, Web typecheck/build,
  Python scheduler-image unittest 1/1, both affected container builds,
  canonical repository gate and diff whitespace check passed. Production
  scheduler inspection confirmed notification enablement, mounted gateway
  token readability and configured destination without printing secrets.
- Pushed/fast-forwarded master commit 8c38193. Migration 063 applied
  transactionally. Dashboard image
  sha256:d3c85504735ede164f1e0cf95ea8af24d5b2ea3571f6b17c78e627fc7c074c98
  is healthy (0 restarts); release route and fingerprinted asset verified.
  Scheduler image
  sha256:e68d5884dfaaee70985fc9c93cf6ce2de4d60ffa4d1c67300b94e611ca36f8ff
  is running (0 restarts), notifier import succeeds, and intraday API health
  returned HTTP 200. The WhatsApp worker is enabled with mounted token and
  configured destination (values not printed). Outbox is empty because release
  was outside NSE hours; no synthetic message was sent, so real gateway
  delivery awaits a live qualification.
- Details: docs/trading-analytics/HOME_MWHD_5M_WHATSAPP_ALERT_20260925.md.

## 2026-10-02 — Real-time ingestion, freshness and dashboard performance

Canonical branch `perf/realtime-ingestion-20261002`: repaired failed-state retention,
source timestamp ordering, holiday readiness, broker socket cancellation/reconnects,
bounded bar/archive retries, shared serial dashboard streams, batched browser updates,
and Redis recovery. Home MWHD query comparison returned the same 210 rows/checksum
in 1.344s versus 10.453s. Added concurrent active-universe read indexes (064).
Collector state flush is one second; PostgreSQL running limits aligned to committed
2 CPU/2 GiB initially without restart; a later controlled database restart restored the committed 80-connection limit. Historical source facts and strategy/order rules retained.
See `docs/trading-analytics/REALTIME_INGESTION_REVIEW_20261002.md` for evidence,
commands, limits and rollback. Holiday validation does not establish live-session
throughput. Production release completed; final evidence is in the linked review.

Follow-up on 2026-10-02: live review found NSE's trading-day-only trigger delayed
prior-session reports over holidays, and Monthly computations held read snapshots
open for minutes. `fix/report-catchup-20261002` runs the report scheduler by the
previous verified source session, deduplicates completed source sessions, exposes
notification suppression for the one-off catch-up, and commits loaded analytical
inputs before CPU evaluation. NSE 12/12 and Rolling 29/29 tests pass. Migration 064
repairs only its own invalid concurrent indexes and uses a bounded longer lock wait.


Final 2026-10-02 release: pushed master c9bb42f (collector/dashboard) and 25f6d16
(NSE/Monthly). All changed services and PostgreSQL healthy; migration 064 indexes
valid. PostgreSQL retained its exact image and data volume, with 80 connections
and 2 CPU/2 GiB. Dependent workers reconnected/restarted automatically during the
controlled database restart. Catch-up loaded 16 reports / 177,488 rows and archived
32 reports for 1 October; 15 external reports returned 404. Outbox stayed at 35,
and a repeat scheduler tick returned SOURCE_ALREADY_PROCESSED. Final authenticated
browser suite passed including Home 5/5 and real 70-second Scalper polling. Full
Go race, API 280, web 283, NSE 12, Rolling 29 checks passed. Open-session tick latency
remains unmeasured (exchange holiday); sampled raw ticks remain bounded/best effort.
Evidence and exact release/rollback commands are in the review document above.

## 2026-10-02 — Follow-up collector shutdown upgrade

Branch `fix/realtime-shutdown-20261002` closes the sampled tick producer channel
and shares a bounded/retrying writer between bars and ticks. Pending archive rows
now drain across batches during a five-second shutdown window; deadline expiry
logs unresolved rows and returns failure. Full Go race suite, canonical gate and
diff check passed. Only collector runtime code changes; existing dashboard and
strategy behavior retained. Release commands, limits and rollback:
`docs/trading-analytics/REALTIME_REDEPLOY_20261002.md`.

Follow-up release complete: runtime commit `1b9de6e`, collector image
`sha256:cc4a1497bd80f1270a087ce0d2746ec24812c0fed848f1697aa7e414867a35a5`,
healthy with zero restarts and 3,000 subscriptions. Realtime browser 4/4 and
canonical preservation 9/9 passed after deployment. First realtime screenshot
attempt timed out waiting for fonts; functional checks passed and the full rerun
passed. Only collector recreated; DB/dashboard/NSE remain healthy. Evidence:
`/home/novius2/NIFTY50/evidence/realtime-redeploy-20261002`.

## 2026-10-02 Stack engineering remediation

Canonical branch `remediation/stack-modernization-20261002`, based on `d49b31b`; release only after pushed master. See `docs/ENGINEERING_REMEDIATION_20261002.md` for architecture, prioritized findings, exact validation/release procedure and limitations. Evidence: `/home/novius2/NIFTY50/evidence/engineering-20261002`. Authenticated NSE streaming, bounded caches/queues/subprocesses, request deadlines, UI accessibility/lazy loading, dependency and image security updates implemented. Preserve all unrelated untracked OIIS reports/tools. Final deployment evidence follows in the report.

## 2026-10-02 — Engineering remediation release verification

- Comprehensive implementation and measurement: `docs/ENGINEERING_REMEDIATION_20261002.md`; advisory/version/exposure inventory: `docs/ENGINEERING_SECURITY_20261002.md`.
- Runtime Python hardening source: pushed `a73ac9c`; final dashboard additionally makes Paper inspector selection URL-authoritative after a browser-exposed close/refresh race. Final dashboard release SHA/image are recorded in the evidence source/runtime files.
- Rebuilt/deployed dashboard, collector and 17 Python services; 36 project services running, none unhealthy. PostgreSQL exact original image and mounts retained; localhost bindings verified. Existing automation configuration was preserved; no manual external notifications were sent.
- Measured monthly rejection payload 20.28 MB → 3.59 MB, single request 20.84 s → 2.25 s; main JS 15.6% smaller; dashboard image approximately 44% smaller. Preserve qualifications in the report.
- API/web 289/286 tests, typechecks/builds, Go race/vulnerability checks and affected Python tests pass. Six-screen axe profile has zero violations; public auth/reconnect/feature/keyboard/monthly/Paper checks recorded. Installed package audits clean; rebuilt image scans have no fixable critical/high findings. Vendor-unfixed OS findings remain.
- Do not claim the aggregate lint gate is clean (119 API / 227 web source errors remain), that GitHub Actions is active (workflow OAuth scope blocked), or that holiday reconnect evidence proves market-open throughput. NSE source gaps remain visible.
- Evidence and exact helper copies: `/home/novius2/NIFTY50/evidence/engineering-20261002`, especially `operations/`, `release-before.json`, `runtime-services-final.json`, security summaries and `browser-after/`. Rollback tags `engineering-rollback-20261002:<service>` are retained; reconstruction limitations are documented. Never rerun the initial backup helper, overwrite those tags, remove Compose orphans, or delete database volumes.
- Disposable test DB/network cleaned up. Untracked OIIS reports and user report generator remain untouched.
- Final visual follow-up: Paper compact headers now stack/wrap on tablet/mobile and relative navigation offsets reset. Geometry checks catch title/fact overlap; browser failures retain screenshots/text. This is an additive responsive fix, preserving desktop layout and all financial behavior.
- Infrastructure scan extension: PostgreSQL/Nginx/Redis receive digest-pinned OS-patched derivative images. This supersedes the earlier exact PostgreSQL image preservation statement; the 16.13 server binary hash, cluster identity and volume must remain unchanged. Nginx/Redis candidate scans are clean; PostgreSQL retains vendor-unfixed libxml2 CVE-2026-6653 (critical) and 61 highs. See security report, `infrastructure-before.json`, fixture/scan evidence and final runtime manifest. No database-format migration is involved.
- Final infrastructure deployment from `f4a36b4` passed health, mounts, server binary/cluster identity and collation checks. Actual deployed scans match candidates (PostgreSQL 1 vendor-unfixed critical/61 highs; Nginx/Redis zero). Dashboard is `a0e2f70`; Python hardening is `a73ac9c`. API diagnostic now fails on non-200; preserve the cutover-time 502 sample separately from post-deployment acceptance. Full final evidence is outside Git; source tree retains only unrelated user untracked files.

## 2026-10-11 — Crypto Scalper

- Adds Trading Analytics `?view=crypto` beside V2 for BTC, ETH, SOL, XRP, ADA,
  DOGE Binance spot USDT pairs. Completed 5m OHLC, EMA9, actual coin/USDT volume,
  trades, UTC timestamps, CSV, responsive charts and stale/gap evidence.
- New authenticated `/v1/crypto-market` uses fixed public Binance klines,
  validates completed observations and shares reads/cache per UTC 5m boundary.
- Handoff, exact rerun/release commands and limitations:
  `docs/trading-analytics/CRYPTO_SCALPER_20261011.md`.
- Retain unrelated user OIIS reports/generator. No database/collector/notification
  configuration changes. Runtime evidence remains outside Git.
- Released pushed application commit `7510c1b`; image
  `sha256:e319752ab4ca99582e3d357356a235880aa8710ac66164839292c7a6a4173b12`.
  Public Crypto 10/10 and canonical 9/9 browser checks pass; 1440/390px Crypto
  accessibility scans show zero violations; health healthy, restarts zero.
  Brief cutover 502 recovered, public page/asset 200 and unauthenticated API 401.
  Receipt/screenshots: `/home/novius2/NIFTY50/evidence/crypto-scalper-20261011-production`.
- Real production boundary acceptance: at `2026-10-11T17:35:05.224Z`, all six
  pairs automatically advanced exactly one completed 5m candle with new actual
  coin/USDT volume and trades. Evidence: `boundary-refresh.json`. No manual
  refresh. Temporary local API/Vite/preview servers were stopped.

## 2026-10-12 — Monthly market-data partition retention

- User authorized deleting September data and recurring cleanup on each seventh.
- `scripts/monthly_partition_cleanup.sh --plan` previews; `--apply` drops only
  allowlisted market-data monthly partitions with matching UTC range bounds.
  The seventh-day boundary retains the current month; before the seventh a
  catch-up run retains the previous month too. Current/future partitions and
  unrelated relations are preserved. DROP RESTRICT, lock/statement timeouts,
  advisory locking and transactional audit protect execution.
- Install the tracked `scripts/systemd/trading-stack-monthly-cleanup.*` units
  into `/etc/systemd/system`, reload and enable the timer. Schedule: seventh at
  02:00 UTC, persistent catch-up, failed runs retry hourly. Audit evidence:
  `operations.monthly_partition_cleanup_log` (relation, cutoff, bytes, time).
- Initial plan: 15 September partitions (~692 GB) and four expired August
  intraday partitions (~2 GB); October retained. No additional backup was made.
- Validation: disposable-DB integration tests cover planning, dependencies,
  pre-seventh catch-up, seventh-day rolling boundary, future-bound protection,
  repeated execution and next-month cleanup. Bash syntax, systemd verification
  and canonical repository preservation gate passed.
- Production execution completed: 19 partitions dropped, 694 GB audited as
  reclaimed; tradingdb 1,056 GB -> 362 GB. Zero `_2026_09` tables remain;
  15 October partitions (295 GB) retained. Host filesystem now 59% used with
  695 GB available. PostgreSQL running/healthy. Enabled persistent timer next
  fires 2026-11-07 02:00 UTC. Service replay completed successfully with no
  remaining candidates, confirming deployed idempotency.

## 2026-10-12 — Current-month operational data retention

- User further authorized removing obsolete prior-month data, retaining current
  work/trade progress and paper purchase times/today's P&L.
- Adds `scripts/current_month_data_cleanup.sh --plan|--apply|--paper-only`.
  Known log/performance/backtest history is pruned by event/session date;
  latest security/instrument master records remain even if originally old.
  Old OIIS research captures now qualify for seventh-day partition retirement.
- Retains authoritative paper purchases, fills, quantities, accounts, costs,
  tax and P&L ledgers/cursors. Historical simulated research is separate from
  actual open paper positions. Paper valuation history retains today's IST
  values plus one previous baseline per open group/account. Candidate evidence
  used by paper purchases and all foreign-key-referenced candidates survive.
- Current signals still need historical daily prices/features (EMA/RSI and
  prior month/week comparisons); these source inputs/configuration are retained.
  No dashboard fields, routes or trading calculations were removed.
- Monthly cleanup service now also prunes/compacts non-partition history.
  A daily 00:30 UTC paper-history timer removes old valuations without rewriting
  active tables; deleted space is reused and compacted in monthly maintenance.
- Each cleanup audits rows and before/after bytes in
  `operations.current_month_cleanup_log`. Session advisory lock, five-second
  lock timeout, restrictive dependencies and retries preserve current execution.
  Pending compaction is retried even if a later run deletes zero additional rows.
- Tests: disposable database exercises planning, current-month preservation,
  latest old master identity, candidate dependencies, entry timestamp/P&L,
  previous-day valuation baseline, monitor dedup/cursor safety, idempotency,
  daily paper-only scope and all-expired research truncation. Extended partition
  tests cover research YYYYMM names alongside market YYYY_MM names.
- Further dependency review adds expired derivative-contract pruning only when
  no subscription, instrument state/universe or paper snapshot uses the token.
  Expired master duplicates and prior-month candidate-change history are pruned
  while paper entry candidates stay. Backtest summaries/validation from batches
  whose data-as-of date predates the cutoff are also retired; current batches stay.
  Fixture tests additionally cover subscribed expired-contract protection,
  unused expired-master removal and old/current backtest-batch separation.
- Review also confirms ladder/path observations only contain entries through
  August 2025 and long-horizon maxima through September 2025. Cleanup retires
  old ladder evidence and long-horizon observations, protecting any entry or
  checkpoint that progressed during the retained month. Tests cover both cases.
- Production cleanup exposed missing indexes on four OIIS candidate-reference
  foreign-key columns. Adds small indexes on selection auto-candidate,
  watchlist candidate, candidate-change candidate and OISS source candidate.
  These bound referential checks during deletion; five-second lock timeout and
  thirty-second index setup timeout protect writers. Fixture tests include setup.

## OIIS equity BUY intraday review, 21 November 2026

Across the 21 NIFTY 50 BUY fills through 20 November, five closed on entry day for INR 22,346.76 net. A same-day liquidation sensitivity gave 12/21 positive gross returns using actual same-day exits and the entry-day closing price for the other 16. Diagnostic touches at +0.3%, +0.4%, +0.5%, and +1% were 18, 16, 15, and 4. These observations do not establish a better target after costs.

Policy 4.0 ranks BUY recommendations before the quota, restricts automatic and monitored entries to BUY, and preserves historical paper ledgers. The monitor uses full-session indicator warmup but requires a fresh completed minute after watch activation. One of 14 linked constituent claims had a completed signal before watch creation. Whole cash shares are sized at signal close up to the configured INR 200,000 ticket and one F&O lot. Market fills remain subject to next-bar gaps. The existing +1%/+3% exits continue.

## OIIS paper runtime, 24 November 2026

The November 23 paper ledger contained three BUY fills. The momentum branch raised 703 timestamp serialization errors and a rolled-back local transaction obscured two accepted paper acknowledgements. The exchange calendar marked November 24 closed. The worker now persists claims before HTTP submission, reuses original retry payloads, recovers confirmed paper acknowledgements by stable IDs, serializes candle timestamps on the wire, and checks the exchange calendar before scans and monitoring. Scan completion uses wall-clock time. Heartbeats report monitor latency, stale feeds and market windows. Docker health checks a fresh worker heartbeat and an active-session monitor heartbeat. Polling batches completed-slot and recent evaluation lookups.

## 2026-11-24 · Installable N50 workspace

The shared dashboard includes a scoped manifest, Apple icons, mobile installation help and a network-only navigation worker with a data-free offline page. The existing release guard keeps active workflows open until the user applies an update. Run tools/playwright/pwa-regression.mjs for mobile and offline checks.

## 2026-11-24 · Browser paper alerts and mobile charts

Apply db/sql/067_browser_paper_alerts.sql before the dashboard release. Paper alerts provides per-device enable, test and disable controls. The dispatcher uses the existing paper event outbox and sends generic lock-screen notifications for recent entries and target hits. Monitor browser_paper_push_delivery and browser_paper_push_poll_failed in the dashboard logs. Mobile chart acceptance covers crypto, strike charts, touch controls and rotation in tools/playwright/mobile-paper-charts.mjs.

## 2026-11-24 · Paper capture and reconciliation

Trade counts exclude legless system summary envelopes. The trade inspector and methodology audit flag fills and target hits outside governed exchange sessions or without calendar coverage. Paper monitoring validates entry, mark and target bars against the exchange calendar. Apply db/sql/068_paper_holiday_incident_correction.sql to classify the November 24 holiday alerts. Recorded executions are preserved for historical review.

## 2026-12-10 · iPhone workspace layout and ledger loading

Phone layouts wrap Home controls and summary text, keep the trading-list action in flow, and use two columns for paper view tabs. Paper navigation waits for the corresponding ledger detail before displaying counts. Validate with authenticated WebKit and the paper reconciliation gate.
