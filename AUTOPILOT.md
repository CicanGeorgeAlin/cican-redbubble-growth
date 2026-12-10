# CICAN GROWTH — DEVELOPMENT AUTOPILOT

## STRATEGY RESET — CELEBRITY EVENT REDBUBBLE ONLY (10 DECEMBER 2026)

This is the active user-approved strategy and supersedes the older general-niche opportunity workflow wherever they conflict.

- The only acquisition strategy is to identify celebrities/public figures with a specific major event happening now or in the future, then research the related search opportunity **inside Redbubble first**.
- Do not use generic niche discovery, unrelated evergreen subjects or Google Trends as the opportunity source.
- Prioritise Redbubble result counts below 100, then below 250, then below 500. Treat 500–999 as secondary. Normally reject 1,000+.
- The research record must include celebrity, specific event, event date, certainty, Redbubble search URL, manually observed result count, observed Redbubble interest signal, evidence note and rights status.
- The engine's 0–100 priority score is a transparent research triage score: competition 30%, observed Redbubble interest 30%, event certainty 25%, timing 15%. It is not a forecast, search-volume metric or ranking guarantee.
- Daily production target: **30 distinct original design briefs** for the selected opportunity. Do not create duplicates or mass-upload near-identical works to manipulate search. Each design must have real creative distinction and pass quality and rights review.
- A celebrity name, likeness, photograph, quote, logo, song lyric, film title, fictional character or related protected property is not automatically usable commercially. Check Redbubble's current Fan Art Program partner list and exact guidelines. Written permission or applicable licence is required where relevant; Fan Art Program submissions may need per-work review and approval. A candidate's presence in the program does not mean every design is automatically approved.
- If the rights route is not documented, keep the candidate in research-only status. Do not create or publish protected celebrity merchandise.
- Redbubble is the marketplace signal source. Do not scrape, automate account activity, claim private competitor sales or invent results. The website records manual public observations and creator-entered performance.
- Promote around confirmed event milestones using original social copy. Respect platform rules and licence limits; some Fan Art Program permissions apply only to Redbubble.
- Redbubble's current hard limit is 30 uploads per day total across all of the artist's Redbubble accounts. Zero search results are not a demand signal; record actual Redbubble interest separately. Never automate uploads or account management: Redbubble prohibits bots, scrapers and scripts. The artist must upload manually.
- Redbubble's current tagging guidance allows up to 15 relevant tags per work, maximum 50 characters each. Avoid irrelevant, repeated, numbered or misleading tags and never use other artists' names.
- High-volume low-effort/repetitive uploads and inaccurate metadata can hurt account classification. Thirty daily briefs must be distinct and quality-reviewed; do not treat 30 as a quota to fill.
- €0 constraint remains locked. GitHub Pages and browser-local storage remain the production architecture. No paid APIs, paid hosting, subscriptions, external databases or paid image-generation service.

## V44 implementation state

- [x] Reframed the website hero and workflow labels around the celebrity/event strategy.
- [x] Added the Celebrity Event Radar form and local candidate shortlist.
- [x] Added manual Redbubble result count, interest signal, event certainty/date and evidence capture.
- [x] Added explainable competition/event/timing priority score and result-count bands.
- [x] Added rights-status capture and visible hold state when no permission route is recorded.
- [x] Added official event source URL and factual event evidence as required candidate fields.
- [x] Added a 30-brief candidate-specific generator gated on a user-attested written commercial licence for name, likeness and event terms.
- [x] Added five creative lanes, unique prompts and product-fit recommendations for each 30-brief batch.
- [x] Added per-candidate batch archive so switching celebrities does not discard unsaved briefs.
- [x] Added six event-timed social campaign drafts with manual copy actions; no automatic posting.
- [x] Added rights-evidence reference requirement for partner/licensed/approved statuses and HTTPS Redbubble URL validation.
- [x] Added listing checks for the current 15-tag / 50-character guidance.
- [x] Added official Redbubble upload, tag-spam and search-visibility policy links to the website and README.
- [x] Removed Google Trends as a research-source shortcut; Redbubble is the primary marketplace.
- [x] Included radar candidates in browser backup/export and restore.
- [x] Run the full browser regression suite: **62 passed, 0 failed** on commit `522f718`.
- [x] Extend the radar test suite to cover candidate backup/restore and archived-batch recovery.
- [ ] Add malformed candidate / malformed batch import rejection tests.
- [x] Verify the candidate-specific 30-design generator, rights gate, archive switching and backup/restore in the full browser suite.
- [x] Build Redbubble search phrase expansion and metadata checks around the selected candidate, without scraping or invented ranking data.
- [x] Build event timeline / campaign calendar and X/social post preparation tied to verified event dates.
- [ ] Audit every design prompt against the exact rights route and Redbubble content rules.
- [x] Re-run mobile, accessibility, backup/restore, ZIP and deployment tests; 62/62 passed. Pixel 6-sized emulation: 412 × 915 CSS px, DPR 2.625, touch navigation and 30-brief generation.
- [x] GitHub Pages deployment succeeded for `847f438` (includes the tested duplicate-batch guard).
- [ ] Add a manual upload counter so the artist can track the 30-work daily cap across candidate batches.
- [x] Block a second 30-brief batch for the same celebrity + event under a duplicate candidate ID; include the event name in generated listing titles.

## Initial example screen — Joseph Zada (10 December 2026)

- Live Redbubble search: [Joseph Zada results](https://www.redbubble.com/shop/joseph%2Bzada) latest indexed search snapshot shows **624 items** (another page snapshot showed 661) and sorts by “Most Relevant”. This is above the preferred 500-result ceiling, so exclude it from the first production batch. The page shows marketplace supply/visibility, not verified sales.
- The obvious event trigger, *The Hunger Games: Sunrise on the Reaping*, had its official release date on **20 November 2026**; that launch has passed as of this review. A new future event would need independent confirmation before reconsidering the candidate.
- The current [Redbubble Fan Art partner list](https://help.redbubble.com/hc/en-us/articles/360001021543-Current-Brand-Partnerships) does not list The Hunger Games/Lionsgate. No written commercial licence for Joseph Zada's name/likeness has been recorded. Keep this candidate research-only.
- Redbubble's [IP/Publicity Rights Policy](https://help.redbubble.com/hc/en-us/articles/201579195-Redbubble-IP-Publicity-Rights-Policy) says publicity rights protect an individual's name, image and likeness and require consent for commercial use. Do not prepare or publish direct celebrity merchandise without the appropriate permission.

## Initial Redbubble-first opportunity scan — 10 December 2026

These are first-pass candidates, not approved production batches. Redbubble page snapshots can differ by crawl date, locale and filters; some counts below are several months old. Treat them as screening signals only and recheck the live page immediately before a decision. Result counts are marketplace supply, not sales figures or proof of demand.

| Celebrity | Redbubble results | Verified upcoming trigger | Rights route | Decision |
|---|---:|---|---|---|
| Isabel May | 9 (older indexed snapshot) | Lionsgate lists *Karoshi* for 5 February 2027; its official trailer identifies Isabel May in the cast. | Not found on current Fan Art partner list; written name/likeness and relevant film rights required. | **Highest upside to monitor**, but no batch until rights are secured. |
| Madelyn Cline | 207 (older indexed snapshot) | Lionsgate lists *Day Drinker* for 26 March 2027; official teaser names Madelyn Cline. | Not found on current Fan Art partner list; written name/likeness and relevant film rights required. | **Strong watchlist candidate**, rights hold. |
| Chris Farley | about 138–210 across snapshots | 30th anniversary of his death falls on 18 December 2027. This is a confirmed calendar milestone, not an announced public event. | Current Redbubble Fan Art partner with specific guidelines and per-work review. | **Best existing partner route to investigate**, but no assumption of a large anniversary spike. |
| Joseph Zada | 624–661 across page snapshots | *The Hunger Games: Sunrise on the Reaping* released 20 November 2026; the main launch is past. | Not found on current Fan Art partner list; written name/likeness and film rights required. | **Reject for first batch**: above 500-result threshold and late to the release trigger. |

### Partner-specific warning: Chris Farley

The official [Chris Farley Fan Art guidelines](https://help.redbubble.com/hc/en-us/articles/360001315003-Guidelines-Chris-Farley) permit original work inspired by Chris Farley and Matt Foley, but prohibit third-party mashups, SNL references other than Matt Foley, Paramount film content, and death-scene imagery. Required tags include `ChrisFarley` and `MattFoley`. Every work remains subject to Redbubble's review and the Fan Art Program licence is Redbubble-only. The 20th anniversary in 2017 was reported to have passed quietly in Chicago, so do not treat the 30th anniversary as guaranteed demand.

Official event calendar: [Lionsgate movies](https://www.lionsgate.com/movies). Redbubble result pages: [Isabel May](https://www.redbubble.com/shop/isabel%2Bmay), [Madelyn Cline](https://www.redbubble.com/shop/madelyn%2Bcline), [Chris Farley](https://www.redbubble.com/shop/chris%2Bfarley), [Joseph Zada](https://www.redbubble.com/shop/joseph%2Bzada). These counts must be rechecked immediately before any decision because marketplace results change.

## Continuation operating agreement
The user resumes work by typing **CONTINUE**. On each continuation:
1. Read this file and inspect the live repository before making changes.
2. Resume the first incomplete milestone above.
3. Make the smallest safe, useful implementation change.
4. Test the changed behaviour and relevant regression paths.
5. Commit verified work to GitHub with a clear message.
6. Update this file and README with the new state.
7. Report exact commit, tests, limitations and next milestone.
Do not claim work is complete unless implemented and verified. Ask only for decisions, credentials, approvals or account access that cannot safely be supplied by the assistant.


## USER DECISION — ZERO-COST WEBSITE FIRST (30 NOVEMBER 2026)
This section supersedes earlier SaaS, subscription, hosting, database, app and pricing assumptions wherever they conflict.

- The user's hard constraint is **€0 out-of-pocket**. Do not introduce paid hosting, paid APIs, paid AI, paid databases, domains, subscriptions or other charges. Do not ask the user to buy or subscribe to services.
- Build and finish the **website first**. The current public GitHub Pages website remains the primary product and delivery target.
- Do not develop or launch a native Android/mobile app until the website is complete, publicly deployed, tested and explicitly accepted by the user. The website must be mobile-friendly and usable in Android Chrome in the meantime.
- Initial architecture must remain compatible with free static hosting on GitHub Pages. Prioritise browser-side processing, local storage, and user-controlled JSON/file exports and imports. No mandatory account, server, cloud sync, backend, or external paid API.
- The Next.js/Supabase SaaS scaffold is a separate experiment and is **paused**. Do not make it the active product path, deploy it as a required service, connect hosted Supabase, or apply its migrations. Revisit only if the user later explicitly changes the zero-cost constraint and approves the architecture.
- Supabase free tier is not a guarantee of permanent zero cost or uninterrupted service; therefore it is not a dependency for the zero-cost website. Same applies to any third-party free tier with quotas, pauses, or possible future pricing changes.
- No Stripe, subscription checkout, payment collection, Pro tier or paid pricing page in the current scope. Do not present the old €7.99/month proposal as approved.
- Product goal remains the four connected website stages: Discover → Create → Optimize → Grow. Finish the end-to-end website experience before considering an app.
- Keep the current working Pages prototype available. Make changes incrementally, preserve working functionality and backups, and deploy only after automated tests pass.
- If a requested feature cannot be delivered reliably at €0 using the static website, explain the limitation and propose a genuinely no-cost alternative before implementation. Never silently add a paid dependency.

## Updated delivery roadmap — website first
1. **Website audit and stabilisation:** verify the live Pages build and current feature set; fix regression failures; preserve local backup/restore.
2. **Website experience:** consolidate navigation and visual identity around Discover, Create, Optimize and Grow; make the four stages clear and usable on mobile.
3. **Create completion:** artwork inspection, transparent PNG/JPEG/WebP handling where feasible in-browser, product-specific canvas preparation, quality checks and ZIP exports.
4. **Optimize completion:** listing title, tags and description assistance; relevance, duplicate and unsupported-claim checks; clearly label generated suggestions.
5. **Grow completion:** manual performance logging, comparisons and evidence-based next steps without pretending to have live Redbubble analytics.
6. **Website acceptance:** end-to-end tests, mobile browser checks, backup/restore checks, accessibility and performance review; deploy the completed website on GitHub Pages and obtain user acceptance.
7. **App discussion only after acceptance:** assess whether a separate app adds value. Do not begin app development before the user explicitly asks.

## Product direction — locked
- Product: **CICAN GROWTH**, a free-to-use Redbubble creator website. No subscription or paid tier is currently approved.
- Positioning: Discover opportunities, create product-fit artwork packs, optimize listings, learn from actual creator results.
- Brand: CICAN. Dark, minimal, mobile-first interface with bright white typography and Redbubble-red accents.
- Pricing: none in the current scope. The user requires €0 out-of-pocket; do not build or activate billing.
- No promise of sales, rankings or marketplace demand.
- No unauthorised scraping, automated Redbubble uploads, account manipulation or unsupported account integrations.

## Repository and current production baseline
- Repository: https://github.com/CicanGeorgeAlin/cican-redbubble-growth
- Default branch: main
- Current production prototype: https://cicangeorgealin.github.io/cican-redbubble-growth/
- Current main source: index.html (V42)
- Latest known main source SHA at the start of this roadmap: 0df444b77f5c06d6f4a1de78f9c23ba930ebcea0
- Current README describes V42.
- Current UI has four tabs: Discover, Create, Learn, Intelligence. The target SaaS IA is Discover, Create, Optimize, Grow. Migrate capabilities deliberately; do not rename/remove working functions until replacements exist.
- Existing browser-only app contains 30 design concepts, 12 product profiles, design-specific product plans, artwork previews, product-specific PNG processing, complete ZIP export, listing suggestions, research evidence, quality checks, performance logging, intelligence summaries and JSON backup/restore.
- Existing persistence is localStorage. There is no customer account system, cloud project storage, subscription entitlement enforcement or production Stripe billing.
- worker/worker.js is an experimental image-generation gateway. It is not a production customer authentication, billing, rate-limiting or subscription service. Never embed API keys or a shared secret in browser code.

## Previous architecture proposal (PAUSED by zero-cost website-first decision)
- The Next.js/Supabase/Stripe architecture below is not the active delivery target. The user has prioritised a free static website first.
- Frontend proposal (paused): Next.js + TypeScript, responsive mobile-first UI.
- Database/auth: Supabase PostgreSQL + Supabase Auth with row-level security.
- File storage (initial MVP): Supabase Storage private bucket with owner-folder RLS, matching the Supabase Auth/PostgreSQL identity boundary. Cloudflare R2 is deferred unless measured cost, scale or delivery requirements justify a later migration.
- Billing: Stripe Billing (hosted checkout/customer portal, verified webhooks, subscription state and cancellation).
- Server layer: authenticated server routes/functions for authorization, quotas, image processing, billing webhooks and audit events.
- AI: provider calls only through server-side secrets; usage metering, cost controls and clear failure handling.
- Source control: GitHub. Keep the existing GitHub Pages prototype available as a stable reference until the new app has passed migration and acceptance tests.
- No production credentials, paid services or provider accounts may be created or charged without the user's explicit approval.

## Product modules
1. Discover — opportunity hypotheses, manually verifiable public research, source provenance, evidence confidence and saved ideas.
2. Create — product suitability, image quality/dimensions/transparency/crop checks, product-specific artwork variants and batch exports.
3. Optimize — listing title, tags, description, relevance checks, duplicate/irrelevant tag warnings and quality score.
4. Grow — creator-entered or legitimately imported performance, product/design comparisons, time windows and evidence-based next actions.

## Data integrity and safety rules
- Separate verified source observations, seller-entered results, estimates and AI hypotheses.
- Never fabricate search volume, competitor sales, marketplace demand or Redbubble analytics.
- Preserve original artwork; derived assets are separate and recoverable.
- Enforce account ownership and subscription limits server-side.
- Do not expose private storage objects publicly by default.
- Validate file type, dimensions, file size and image processing limits on the server.
- Use backups and migrations; never silently discard the existing local workspace.
- Do not claim real-device/browser testing unless it was performed.
- Manual upload and final template inspection on Redbubble remain the default unless an authorised integration is confirmed.

## End-to-end roadmap and gates

### Phase 1 — Stabilise and audit existing engine
Status: COMPLETE WITH RECORDED LIMITATION.
- [x] Confirm repository, main branch and current V42 baseline.
- [x] Inspect README, AUTOPILOT, index.html and experimental worker.
- [x] Verify source-level DOM references have no unresolved IDs (73 unique referenced IDs; no missing IDs).
- [x] Confirm four existing workflow tabs and presence of local backup/import and ZIP export paths.
- [x] Add a Node.js smoke-test suite and GitHub Actions workflow; 10 source-level checks pass (syntax, IDs, DOM references, four tabs, 12 product profiles, ZIP/crop safeguards, backup/restore, Worker secret handling and publishing boundary).
- [x] Add browser-level regression tests (Playwright/Chromium in GitHub Actions).
- [x] Add fixture-based tests that execute the production ZIP writer, parse local and central ZIP records, independently verify CRC-32, and inspect PNG signature/IHDR dimensions/RGBA colour type.
- [x] Exercise the production browser canvas renderer for exact product pixel dimensions and transparent contain output; exercise the live PNG crop-rejection flow in Chromium.
- [x] User-confirmed Pixel 6 / Android Chrome acceptance: user reports the complete current workflow works perfectly on-device (30-idea generation, export, backup/restore and responsive layout).
- [x] Record memory limitation for follow-through: representative complex-art peak-memory profiling remains unmeasured. User has accepted the current working device behaviour for progression; repeat stress profiling before private beta and do not claim a memory ceiling.
- [x] Test localStorage backup/import and mobile layout in headless Chromium; physical Android-device testing remains open.
Exit gate: documented passing tests, user-confirmed Pixel 6 acceptance and a recoverable baseline. Current V49 prototype state is documented; create a Git tag only when tag-capable repository tooling is available. Representative peak-memory profiling remains a pre-beta requirement.

### Phase 2 — SaaS foundation
- Build the new app shell and secure server architecture.
- Supabase authentication, schema, migrations and row-level security.
- User-owned projects and private artwork storage.
- Safe local workspace import from V42 and export/backup.
- Server-side file validation and quotas.
Exit gate: two test users cannot access each other's records/files; data survives sign-out and device change.

### Phase 3 — Four-module product experience
- Implement Discover, Create, Optimize and Grow.
- Migrate proven V42 product profiles, recommendations, ZIP processing, research and performance logic.
- Add guided onboarding and responsive mobile navigation.
Exit gate: a test creator can complete the end-to-end workflow without losing data.

### Phase 4 — Intelligence and quality
- Explainable artwork suitability and quality checks.
- Product-specific preparation and listing relevance.
- Evidence-aware opportunity prioritisation.
- Performance analysis with minimum-data safeguards.
Exit gate: recommendations are explainable, reproducible and never misrepresented as live marketplace facts.

### Phase 5 — Payments and entitlements
- Stripe test mode first; products/prices and checkout.
- Signed webhook verification and idempotent subscription updates.
- Free/Pro entitlements and server-enforced monthly limits.
- Customer portal, cancellation, failed payment and renewal handling.
- VAT/tax, privacy, terms, refund and support readiness review.
Exit gate: complete payment lifecycle passes in test mode; live billing only after user approves account credentials and launch.

### Phase 6 — Private beta and launch
- Invite 10–20 Redbubble creators.
- Measure activation, completed product packs, repeat use, conversion and renewal intent.
- Resolve critical defects and accessibility/privacy issues.
- Publish onboarding, help, pricing and transparent product limitations.
- Launch only after billing, data protection and operational checks pass.
Exit gate: users repeatedly complete valuable workflows and the service can be supported reliably.

## Current blockers / approvals eventually required
- Supabase project creation/connection and credentials.
- Supabase project credentials and approval to apply the reviewed migrations. No hosted project is connected yet.
- Stripe account, verified business details, tax/VAT decisions and live-mode approval.
- Any paid AI provider or usage budget.
Do not block Phase 1 on these. Build and test with local fixtures and test environments first.

## Latest audit findings
- Main is V42, while the previous AUTOPILOT document incorrectly described V31 and an outdated branch/deployment state. This file supersedes those stale notes.
- The application currently has Discover/Create/Learn/Intelligence tabs, not the target Discover/Create/Optimize/Grow structure.
- Browser localStorage is the current data store; it is not cloud sync or account storage.
- worker/worker.js uses a single shared APP_ACCESS_TOKEN pattern and a server-side provider key. This is not sufficient as customer authentication or a subscription gate. Do not connect a public customer-facing UI to this gateway as-is.
- Existing feature logic is valuable and should be migrated, not discarded.


## Latest Phase 1 update — automated smoke tests
- Added `tests/smoke.test.cjs` with 10 Node built-in tests; no third-party test dependency.
- Added `.github/workflows/checks.yml` to run smoke tests and check the Worker ES module syntax on main pushes, pull requests and manual dispatch.
- Added `npm test` command in `package.json`.
- GitHub Actions run `46452675110` completed successfully on 2026-11-30: smoke tests and Worker syntax check passed.
- Test suite intentionally recognises one DOM element (`intelOpenTarget`) created dynamically by the Intelligence renderer.
- Static checks are not a substitute for browser interaction tests, real ZIP extraction, pixel/dimension assertions, storage migration or Android device testing. Those remain Phase 1 tasks.
- Recent test commits: `5439415` (suite), `9201fd4` (workflow), `1bae847` (test command), `de17639`, `c24df82`, `cd5e2d6` (test corrections). The first CI runs exposed test-authoring issues; these were corrected and the latest run is green.


## Latest Phase 1 update — production ZIP and artwork-metric tests
- Added `tests/zip-export.test.cjs`. It extracts the actual production `crc32`, `makeZip` and `productCanvasMetrics` helpers from `index.html` and executes them in Node; it does not reimplement the ZIP writer under test.
- The ZIP fixture test parses the end-of-central-directory record, central directory and local file headers, checks entry names/data, and verifies each entry's CRC-32 with an independent implementation.
- A PNG fixture is checked for its PNG signature, 1×1 IHDR dimensions and RGBA colour type after being packed into the production ZIP.
- Product canvas metrics are checked for contain/no-crop and cover/crop cases; the existing greater-than-8% cover crop guard is also asserted in source.
- `npm test` now runs every `tests/*.test.cjs` suite, including the original smoke suite and the new ZIP/export suite. GitHub Actions run `46454029652` passed all 15 tests plus the Worker syntax check on 2026-11-30.
- The first archive-parser run exposed a real production defect: the central-directory record omitted its 2-byte internal-attributes field. Fixed in `index.html` commit `f5dbb94`; the local-file offsets now parse correctly.
- A follow-up test run caught a test-fixture endian mistake when reading PNG IHDR dimensions. Corrected the test to read PNG integers in big-endian order.
- Final passing run `46454029652` executes all 15 tests and the Worker syntax check. It validates ZIP structure and fixture bytes produced by the real ZIP writer. It does not yet execute browser `createImageBitmap`/canvas rendering or a full UI-driven multi-product download. Those still require browser automation and remain open.


## Latest Phase 1 update — browser regression coverage (30 November 2026)
- Added Playwright/Chromium browser tests for generating the 30-concept batch, switching workflow tabs, localStorage persistence, JSON backup download and restore, 390px mobile layout overflow, and local artwork preview without uploading the selected file.
- The backup test downloads the actual JSON file through the browser, checks that it contains all 30 concepts, clears the workspace keys, imports the downloaded file, and confirms the concepts return in the UI and localStorage.
- Browser testing exposed an immediate object-URL revocation issue in the download helper. The production download helper now waits one second before revoking the temporary URL, allowing the browser to complete the download.
- Latest GitHub Actions run **46462653129** passed on commit `82e09e0649fc7147b11e40b9c0a81e658433382e`: all **19 tests passed** (4 Playwright browser tests + 10 source smoke tests + 5 ZIP/metrics tests), and the Worker ES-module syntax check passed.
- GitHub Pages deployment for the same commit also succeeded.
- The browser suite uses headless Chromium in GitHub Actions; this is not a physical Pixel/Android device test.
- The ZIP tests validate the production ZIP writer's archive structure and fixture payloads, but do not yet render real product images through browser canvas at each product's exact output dimensions or exercise the complete multi-product UI export. High-resolution multi-product memory profiling is also still open.
- Next Phase 1 work: exercise the production canvas renderer and crop rejection in a browser with controlled fixtures, then profile multi-product export memory. Only after these checks should we tag the stable V42 application baseline and begin Phase 2.


## Latest Phase 1 update — production canvas browser tests (30 November 2026)
- Added two Playwright/Chromium tests that execute the actual production canvas/export functions using browser-generated PNG fixtures.
- Test 20 checks the production canvas renderer returns the exact sticker target dimensions (2800 × 2800) and preserves transparent pixels in contain mode.
- Test 21 drives the real PNG export path with a deliberately extreme aspect ratio and confirms that the greater-than-8% cover crop is rejected.
- The first fixture attempt used SVG and exposed a Chromium fixture-decoding limitation; replacing it with PNG generated in-browser made the tests exercise the production code reliably.
- GitHub Actions run **46466202668** passed on commit `e8ffff1e0691209eb8f820bf69679759d113f9dd`: **21/21 tests passed** (6 browser tests, 10 source smoke tests and 5 ZIP/metrics tests), plus the Worker ES-module syntax check.
- GitHub Pages build and deployment for the same commit also succeeded: run **46466201286**.
- Remaining Phase 1 work: multi-product high-resolution export/memory profiling, full multi-product ZIP UI regression, and physical Android-device testing. Headless Chromium is not a substitute for testing on the user's Pixel/Android device.
- Do not tag the stable baseline or begin Phase 2 until the remaining Phase 1 exit checks are addressed. No cloud accounts, production credentials or billing have been provisioned.


## Latest Phase 1 update — complete multi-product ZIP UI regression (30 November 2026)
- Added a Playwright test that selects a real generated design, reads its recommended product collection, uploads a separate browser-generated fixture for every product, triggers the production ZIP export button and parses the downloaded archive.
- The test validates that every recommended product has a unique PNG entry, stored ZIP method, valid local/central directory records, PNG signature and positive IHDR dimensions.
- The first test run exposed a Node/Playwright fixture-transfer mismatch; the fixture transfer was corrected to Base64. The next run exposed an intentional production crop rejection because a square fixture was used for portrait/landscape products. The test now creates each source fixture at the exact aspect ratio specified by that product profile; production crop protection remains unchanged.
- GitHub Actions run **46480038785** passed on commit `d43ae2439d67300df27dcff9f0baddc6f78f2c9b`: **22/22 tests passed** (7 Playwright browser tests, 10 source smoke tests, 5 ZIP/metrics tests), plus the Worker ES-module syntax check.
- GitHub Pages deployment also succeeded: run **46480038091**.
- This confirms the complete multi-product UI-to-ZIP workflow with small controlled fixtures. It does not yet constitute representative high-resolution memory profiling, physical Android-device testing, or production customer testing.
- Remaining Phase 1 exit checks: profile memory with representative large source artwork, complete the physical Pixel/Android test, then tag and document the stable V42 application baseline. Do not start Phase 2 until these exit checks are resolved or explicitly recorded as user-device-only.


## Latest Phase 1 update — large-canvas export diagnostic (30 November 2026)
- Added a Playwright diagnostic that calls the actual production `imageToProductPng` and `makeZip` functions sequentially for three product canvases: graphic tee (3873 × 4814), sticker (2800 × 2800), and tote (2400 × 3200).
- GitHub Actions run **46480905606** passed on commit `83693205364c6535c3bb176b1d78c2e779a8884b`: **23/23 tests passed**, including the new diagnostic, plus the Worker ES-module syntax check. GitHub Pages deployment also succeeded: run **46480904956**.
- Diagnostic results for its generated 900 × 1200 source fixture: graphic tee PNG **592,559 bytes / 357 ms**; sticker PNG **255,251 bytes / 140 ms**; tote PNG **275,580 bytes / 155 ms**; combined ZIP **1,123,708 bytes / 5 ms**; measured sequence **657 ms** (runner/browser timings, not a mobile performance promise).
- Chromium did not expose `performance.memory` in this environment, so JS heap values were unavailable. Canvas/GPU backing memory is not included in JS heap figures in any case.
- This diagnostic proves the three large target canvases and ZIP path completed in headless Chromium for a simple generated fixture. It is not a representative complex-art compression benchmark, a peak-memory measurement, or a Pixel 6 test. Do not claim that it establishes safe maximum memory use on Android.
- The production exporter remains unchanged. It renders one product canvas at a time, but retains all completed PNG byte arrays until ZIP assembly; the final ZIP Blob coexists with those arrays during construction. Further memory work should be based on device testing or a reliable process-level measurement, not guessed from JS heap.
- Remaining Phase 1 exit check: physical Pixel 6 / Android Chrome test. After that, document and tag the stable V42 application baseline. No live billing or customer cloud services have been activated.


## Phase 1 gate clarification — 30 November 2026
- The V48 large-canvas diagnostic is a controlled functional smoke test only. It does **not** satisfy the separate representative-complex-art / peak-memory profiling item. That item remains open; no reliable peak-memory measurement has been obtained.
- Physical Pixel 6 / Android Chrome acceptance also remains open and requires the user to run the published app on the device. Required checks: generate the 30-idea batch; export and inspect a complete multi-product ZIP; export, clear and restore a workspace backup; confirm no horizontal page overflow.
- The current automated CI run **46491067527** passed on main SHA `5fdebc0cbe3cbe2cc208d822ceb07f85b08dda07`; GitHub Pages deployment **46491067537** also passed.
- Phase 1 remains **IN PROGRESS**. Do not tag V42 or start Phase 2 until the user-device acceptance is confirmed and the memory limitation is explicitly accepted or a reliable representative memory test is completed. This prevents the earlier checklist wording from implying that the V48 diagnostic closed the memory gate.


## V49 — Temporary canvas resource release (30 November 2026)
- The production PNG export helper now releases the full-resolution canvas backing store in a `finally` block after encoding, including when crop validation or encoding fails.
- Product preview generation now releases its full-size intermediate render canvas after the smaller DOM preview has been drawn.
- Added a Playwright regression test that executes the production PNG export, confirms a non-empty PNG is returned, and verifies the full-resolution canvas dimensions are reset to zero afterward.
- GitHub Actions run **46497391403** passed on commit `147912c05a989bc0127e5bfef95af666beb7756a`; the Pages deployment run **46497390326** also succeeded. The suite now contains 24 tests (9 browser, 10 source smoke, 5 ZIP/metrics), plus Worker syntax validation.
- This is explicit resource-release hygiene, not a measured peak-memory result. Browser garbage collection timing and canvas/GPU memory are not measured by this test; the representative memory gate remains open.
- Physical Pixel 6 / Android Chrome acceptance also remains open. Phase 1 remains **IN PROGRESS**; no V42 baseline tag has been created and Phase 2 has not started.


## Phase 1 closure — user device acceptance (30 November 2026)
- User tested the published application on their Pixel 6 and confirmed: **"works perfectly."**
- This closes the physical-device acceptance check for the current workflow. It is user-reported acceptance, not an independently observed device test.
- The automated suite remains at 24 tests (9 browser, 10 source smoke, 5 ZIP/metrics), with Worker syntax validation. The last confirmed green code run was `46497391403`; the last confirmed Pages deployment was `46497390326`.
- Representative complex-art peak-memory profiling remains unmeasured. The user has accepted progression with the current working build; do not describe the memory ceiling as measured or certified. Revisit stress profiling before private beta.
- The recoverable V49 production prototype remains at the root `index.html`; GitHub Pages stays live as the fallback/reference during SaaS migration.
- Phase 1 is closed with this documented limitation. Phase 2 may begin using local/test-only infrastructure. Do not provision or charge Supabase, Cloudflare R2, Stripe or paid AI services without explicit approval.

## Phase 2 — SaaS foundation (ACTIVE)
First implementation slice:
1. Add an isolated Next.js + TypeScript application under `/app`; leave the current GitHub Pages root app and deployment untouched.
2. Establish strict environment-variable validation and server-only secret boundaries. Provide a local development mode that runs without external credentials.
3. Add database migration scaffolding for users, projects, artwork assets and audit events, with ownership/RLS policies designed for Supabase.
4. Add automated tests for configuration safety, migration structure and local workspace import/export compatibility.
5. Document exact setup steps and the credentials/approvals needed later. Do not include real secrets or connect production services yet.

Phase 2 first exit checkpoint: the new app boots locally without cloud credentials, server secrets are never bundled to the browser, and migration/export preserves a V42/V49 local workspace backup without data loss.


## Phase 2 implementation update — isolated application scaffold
- Added a separate Next.js 16 / React 19 / TypeScript app under `app/`. The existing root `index.html` and GitHub Pages app remain untouched as the stable fallback.
- Added a mobile-first dark CICAN GROWTH shell showing the target Discover, Create, Optimize and Grow modules. The new shell clearly states that cloud sync and storage are not connected.
- Added a server-only environment configuration module and a credential-free `.env.example`. The Supabase service-role key is read only in a module marked `server-only`; no credentials are committed and the module is not imported by the client page.
- Added an initial Supabase SQL migration for projects, artwork metadata and audit events, with ownership constraints and row-level security. The migration is a reviewed scaffold only and has **not** been applied to any live database.
- Added source tests for app isolation, server-only secret boundaries, environment example hygiene and RLS/schema safeguards.
- Added a dedicated GitHub Actions workflow to install, type-check, lint and build the new app without cloud credentials. This workflow must pass before the scaffold is considered validated.
- No Supabase project, Cloudflare bucket, Stripe account, production secret or paid service has been provisioned.
- Current next steps: validate CI; add a local workspace backup parser/schema adapter; then implement authentication and isolated test-user access only after a Supabase test project is approved.


## Phase 2 implementation update — legacy workspace transfer
- Inspected the production backup handler in `index.html`. The real legacy export envelope is `{ version: 42, ideas, prepared, saved, performance }`; the existing import path requires the three record arrays and defaults the prepared IDs to an empty list.
- Added a reusable parser that accepts this exact legacy shape and the new versioned CICAN transfer envelope. It validates structure and size, rejects unknown versions and malformed records, and preserves each record's additional fields rather than silently dropping them.
- Added a local-only import/export panel in the new application. It reports record counts, supports a versioned JSON transfer download and explicitly states that no data is uploaded or synced.
- Added five Node tests for V42 import, missing prepared IDs, transfer round-trip, malformed/incomplete input, unsupported versions and the 25 MB size limit. These are included in the repository's existing `npm test` command.
- **Asset limitation:** the legacy JSON export contains metadata/workspace records only, not the uploaded artwork image binaries. Users must keep their artwork files separately; the migration panel does not claim to move them.
- CI is configured to run the repository test suite and a separate Next.js type-check/lint/build workflow. The new workflow results have not yet been confirmed here; do not mark the build validated until GitHub Actions reports success.
- Next: verify CI, add a browser-level test of the transfer panel and migration preview, then plan the approved Supabase test environment for real authentication and cloud persistence.


## Phase 2 CI correction — 30 November 2026
- The first confirmed SaaS foundation workflow for commit `7eb7248f906a988bd8317b59cc66f87c346f2d7a` passed TypeScript checking but failed lint because the home wordmark used a raw anchor for an internal Next.js route. The build step was skipped after lint failed.
- Corrected the home navigation to use `next/link` in commit `7a654a77733727f8ab970f0bbc79545249db961b`. The workflow must be rerun and pass type-check, lint and production build before this app scaffold is validated.
- Clarification: the workspace adapter test file contains **five** tests, not six. Root `npm test` includes them; its most recent run on the prior commit passed. The dedicated app workflow does not execute root tests.
- The current preview remains local-only. Import validates and holds records in the browser component state; it does not yet write to Supabase or persist the workspace across devices. The SQL migration remains unapplied.
- Next: verify the corrected CI run, then add stronger transfer UI/browser coverage and finish the local migration checkpoint before asking for an approved Supabase test project.


## Phase 2 CI verification — Next.js foundation build passed
- Corrected app commit `7a654a77733727f8ab970f0bbc79545249db961b` passed the dedicated SaaS foundation workflow **46518985312** on 30 November 2026.
- Verified all three required steps succeeded: TypeScript type-check, ESLint, and production `next build` without cloud credentials. This validates the isolated app scaffold at build time; it does not validate live authentication, database connectivity or deployed hosting.
- The root repository regression workflow `46518985251` was still running when this note was prepared. Its browser regression test step had succeeded; the overall run had not yet reported a terminal conclusion. Do not call it fully green until it completes.
- The preview's import panel currently validates the JSON and holds the parsed records in client component state so the user can inspect counts and export a versioned file. It is not yet a durable migration into a user account. No Supabase connection is configured and the migration has not been applied.
- Next: close out the root regression run, then implement a tested local migration review/confirmation step and prepare Supabase Auth integration behind explicit test-project credentials. Keep cloud services disconnected until approval.


## Phase 2 — explicit migration review gate
- Added a separate import-review state to the local workspace transfer UI. Selecting a valid backup now stages a review and shows source app version plus counts for ideas, prepared IDs, saved packs and performance records.
- The current preview is not replaced until the user presses **CONFIRM LOCAL IMPORT**. **DISCARD PREVIEW** clears the staged import without changing the existing preview. Export is disabled while a review is pending to avoid confusion about which data would be exported.
- Added pure migration review helpers and four unit tests covering review metadata, non-replacement before confirmation, explicit confirmation and invalid review rejection. This is a local in-page workflow only; it is not database persistence.
- Added responsive review-panel styling. Root app remains unchanged; no Supabase credentials or cloud writes are involved.
- CI for the new helper/component changes is running. Do not mark the change validated until the dedicated app workflow (type-check/lint/build) and root regression tests complete successfully.
- Corrected the earlier count: the backup adapter has five tests; the new migration review helper adds four tests.
- Next: verify both workflows; then plan the Supabase test project only with explicit user approval. The current schema still needs a deeper security review before production use, including policy/privilege checks and storage-bucket rules.


## Phase 2 — browser acceptance test and lint correction
- Added a dedicated Playwright/Chromium test script for the production Next.js workspace transfer page. It exercises backup review, discard without replacement, explicit confirmation, and a versioned export download.
- Added the browser test to the SaaS foundation workflow after type-check, lint and production build. It starts the production server and tests it in headless Chromium; this is CI browser coverage, not physical-device acceptance.
- The first run (**46519691451**) passed TypeScript checking but failed ESLint because the Node test script uses CommonJS `require` while the application TypeScript rules disallow it. The browser test and build steps were skipped after lint failed; root regression run **46519691444** succeeded.
- Corrected the lint configuration with a narrowly scoped exception for `tests/**/*.cjs` only. Application source lint rules remain unchanged. The rerun must pass the full build and Chromium test before browser coverage is considered validated.
- Latest code fix commit: `3996bd65f30cba0c5f377dddc15a9ca7625ba29f`.


## Phase 2 — database least-privilege hardening (scaffold only)
- Reviewed the initial workspace schema's grants and timestamp handling before connecting any service.
- Updated the unapplied migration to explicitly revoke inherited table privileges from PUBLIC, anon and authenticated before granting only the required operations to authenticated on each table. Projects and artwork metadata support owner-scoped CRUD; audit events support owner-scoped select/insert only.
- Added a trigger-maintained projects.updated_at timestamp. The trigger function uses an empty search path and its direct execute privilege is revoked from app roles; it is invoked by the table trigger.
- Added static regression assertions for the revocations, minimum grants, timestamp trigger and existing ownership/RLS constraints.
- This is a source-level security hardening pass only. The SQL has not been executed against Supabase/PostgreSQL, and a real two-user isolation test, storage bucket policy design, auth/session integration and independent SQL review remain required before production.
- The first Chromium CI attempt now passes TypeScript, lint and production build and has reached the browser test step; the job has not yet reported a terminal result. Root checks for the prior commit passed. The newest SQL/security changes are running through CI.


## CI assertion correction — 30 November 2026
- The latest root regression runs on the documentation commits failed one static SQL assertion; 36 of 37 tests passed. The database migration itself contained the expected `REVOKE` and `GRANT` statements. The test regex had over-escaped literal dots and parentheses, so it was looking for backslashes that were not present in the SQL.
- Corrected the assertion patterns only in `tests/saas-scaffold.test.cjs` (commit `11804b895292fcf48c08b3e140dc4b1c8ab7e2c6`). No production application or SQL migration code was changed.
- The root CI rerun for this correction must be checked before treating the fix as verified. The dedicated SaaS build workflow for the migration is still running its production Chromium transfer test as of this note.
- Latest database migration static test status: the 36 other root tests passed; the corrected regex awaits CI confirmation. Live Supabase execution and two-user isolation remain untested because no project is connected.


## Production Chromium runner cleanup — 30 November 2026
- Root regression workflow on documentation commit `c101af6dc9991dcc9340a8c4c91b29cc199d5f0c` passed successfully (run `46520556965`); GitHub Pages deployment also passed (run `46520554515`). This confirms the corrected SQL static assertion and all root regression tests.
- The separate SaaS workflow runs `46519896710` and `46520133140` remain stuck at the production Chromium transfer step even though type-check, lint, production build and Chromium installation completed. Job logs were not yet downloadable while those jobs remained active.
- Hardened `app/tests/workspace-transfer.browser.cjs` in commit `78f2ea462364185c8c960b54ae2cb0e3ca689bfd`: launch the Next server in its own process group, silence unused pipe handles, terminate the full process group in teardown, and bound each browser test to 30 seconds. This prevents an orphaned Next child from keeping CI alive and makes genuine browser hangs fail with a clear timeout.
- The app-path change triggers a fresh SaaS foundation workflow. Do not mark the production Chromium tests green until that run completes. The earlier stuck runs are superseded by this bounded run.


## SQL migration syntax review — 30 November 2026
- A deeper manual read of `app/supabase/migrations/0001_workspace.sql` found the timestamp trigger function had an invalid single-dollar quote delimiter (`$`). Corrected it to PostgreSQL's valid `$$ ... $$` delimiter in commit `b4ae4d03b36eb0afe40c76a5b521340d48c14cfe`.
- Added explicit regression assertions for both opening and closing double-dollar delimiters. The first test assertion draft accidentally expected the old single-dollar form; corrected the test in commit `61ac5477b8cd94de8a4d7d59d3f4d03760e96a5e`.
- The latest root CI run for the corrected assertions is queued/running. Do not consider the migration validated until this run passes. This was static/manual source review only; the migration remains unapplied and has not been parsed/executed by PostgreSQL or Supabase.


## Phase 2 — Supabase privileged-key boundary separation
- Updated `app/lib/server-env.ts` so ordinary user-scoped server configuration returns only `SUPABASE_URL` and `SUPABASE_ANON_KEY`.
- Moved `SUPABASE_SERVICE_ROLE_KEY` behind a separate explicitly named `getSupabaseServiceRoleKey()` accessor. It remains server-only and must be used only for narrowly scoped administrative tasks; it is not included in the normal config object.
- Updated root regression assertions to enforce this separation and confirm the privileged key is accessed only through the dedicated function.
- This is defensive architecture only: no Supabase client, authentication, privileged operation or cloud connection has been enabled. CI for the change must pass before it is considered verified.
- Next: finish server-key boundary verification, then build user-scoped authentication/session handling and a real local database integration plan. A live test project and credentials are still required before remote database testing.


## Phase 2 — PostgreSQL RLS integration harness
- Added `tests/workspace-rls.integration.test.cjs`, which applies the actual workspace migration to an ephemeral PostgreSQL database in CI, creates two test users, simulates the Supabase `auth.uid()` claim, and verifies that each authenticated user sees only their own projects.
- The integration test also checks that a user cannot insert a project for another owner and that artwork metadata cannot be attached to another user's project. The test is skipped when `TEST_DATABASE_URL` is absent, so local/root test runs without PostgreSQL do not fail.
- Updated `.github/workflows/checks.yml` to start a disposable PostgreSQL 16 service and install the `pg` test driver alongside Playwright. No external Supabase account, credential or paid service is used.
- This is a local PostgreSQL simulation of the relevant RLS behaviour, not a substitute for testing the hosted Supabase configuration. The migration remains unapplied to any user project. CI must complete before this checkpoint is accepted.


## PostgreSQL integration test harness correction
- Reviewed the two-user test's transaction flow before accepting it. PostgreSQL marks a transaction failed after a rejected statement, so the test now uses a savepoint and rolls back to it before checking that the valid owner's insert still succeeds. This is a test-harness correction, not a production schema change.
- The final CI run after this correction must complete the migration-application and two-user assertions before the local database checkpoint is considered passed.


### Private artwork storage and project workspace — 30 November 2026
- Added migration `0002_private_artwork_storage.sql` defining a private `cican-artwork` bucket, 50 MiB per-object cap, PNG/JPEG/WebP allowlist and owner-folder access policies. The expected object key starts with the authenticated user ID, followed by project ID and filename.
- Extended the disposable PostgreSQL 16 integration harness to execute both workspace and storage migrations and check bucket configuration, owner-only object visibility and rejection of cross-owner object writes.
- The first CI attempt found a test-harness quoting error in its mock `storage.foldername()` function. Fixed in commit `05907b3`; root checks subsequently passed in run [46525051093](https://github.com/CicanGeorgeAlin/cican-redbubble-growth/actions/runs/46525051093). SaaS build run [46524600546](https://github.com/CicanGeorgeAlin/cican-redbubble-growth/actions/runs/46524600546) and Pages deployment run [46524599248](https://github.com/CicanGeorgeAlin/cican-redbubble-growth/actions/runs/46524599248) also passed for the preceding storage migration commit.
- Chose Supabase Storage for the initial MVP so object authorization uses the same Supabase identity and RLS boundary as project metadata. R2 remains a possible later migration, not an active parallel storage target.
- Added authenticated project creation and project listing to the isolated `/workspace` app. Both operations use the signed-in Supabase SSR client and rely on database RLS; project creation derives `owner_id` from `auth.getUser()`, validates a 1–120 character name, and never accepts a caller-supplied owner ID. The page shows an empty state and scoped project cards.
- Added source-level regression coverage for the project ownership boundary. The project UI has not been exercised against a hosted Supabase account because credentials are not connected.
- No migration has been applied to a live Supabase project. Artwork upload is not yet implemented; server-side file signature and dimension validation remain the next storage milestone.


### Private artwork upload milestone — 30 November 2026
- The previous project workspace milestone passed its full root CI run [46525491995](https://github.com/CicanGeorgeAlin/cican-redbubble-growth/actions/runs/46525491995), SaaS production build [46525406291](https://github.com/CicanGeorgeAlin/cican-redbubble-growth/actions/runs/46525406291), and Pages deployment [46525491026](https://github.com/CicanGeorgeAlin/cican-redbubble-growth/actions/runs/46525491026).
- Added server-side binary inspection in `app/lib/image-validation.mjs`: it identifies PNG, JPEG and WebP from file bytes rather than trusting the browser MIME field, reads actual image dimensions, rejects malformed headers, enforces 50 MiB, 13,500 pixels per side and a 100-megapixel decoded-dimension ceiling.
- The upload server action verifies the authenticated session, checks the project through the user-scoped RLS client, constructs the object key server-side as `<user-id>/<project-id>/<random-id>.<extension>`, uploads to the private `cican-artwork` bucket with the detected MIME type, and inserts metadata. If metadata insertion fails it attempts to remove the uploaded object.
- Added per-project file upload controls and artwork metadata listing to the private workspace. Accepted formats are PNG/JPEG/WebP; unsupported SVG and other formats are rejected. The form's accept attribute is only a convenience; server validation is authoritative.
- Next.js Server Action body size is set to 51 MiB to accommodate multipart overhead; the actual file limit remains 50 MiB.
- Added fixture tests for PNG/JPEG/WebP identification, malformed/unsupported formats, size/dimension limits and 100-megapixel cap; root test command now includes `.test.mjs` suites.
- This is code and CI validation only. The app has no hosted Supabase credentials; the bucket migration has not been applied to a live project, and actual upload against Supabase Storage remains unverified. A production image decoder / full pixel decode is not yet included; header-level format/dimension validation does not prove that every compressed image can be fully decoded.
- Next: run both CI workflows, fix any build/test issues, then add browser tests around upload validation and error states. Live storage acceptance still requires user-approved Supabase credentials and migrations.


### Storage authorization hardening — 30 November 2026
- Reviewed the Storage RLS boundary beyond the first user-folder segment. Each Storage CRUD policy now also requires the second path segment to identify an existing project owned by the authenticated user. This prevents a caller from writing arbitrary objects under a fabricated or another user's project folder, even when the first folder segment is their own user ID.
- Added a two-user PostgreSQL regression case proving a user cannot upload into another user's project folder while retaining access to their own project folder.
- Added a database-level artwork pixel-count check (`width * height <= 100,000,000`) as a second line of defence in addition to the server-side header validator.
- The previous root CI run [46526266681](https://github.com/CicanGeorgeAlin/cican-redbubble-growth/actions/runs/46526266681) passed after the malformed test fixture was corrected. An earlier intermediate run failed while that fixture was malformed; it is superseded by the passing latest run.
- These are local disposable PostgreSQL/RLS simulations, not a hosted Supabase Storage acceptance test. Do not apply migrations to a real project without explicit approval.


### Private artwork preview milestone — 30 November 2026
- The protected workspace now creates 60-second signed URLs for artwork metadata visible through the authenticated Supabase client and displays previews inside the owning project card.
- The bucket remains private. The page uses `createSignedUrl` and explicitly does not use public object URLs. Signed URLs are short-lived access links, so they are not stored as permanent asset metadata.
- Added a static regression assertion for the short expiry and prohibition on public URL generation.
- The project-scoped Storage RLS migration and two-user PostgreSQL tests passed in root CI run [46527511364](https://github.com/CicanGeorgeAlin/cican-redbubble-growth/actions/runs/46527511364). The follow-up exact-policy assertion run [46527712968](https://github.com/CicanGeorgeAlin/cican-redbubble-growth/actions/runs/46527712968) also passed. Pages deployment [46527709868](https://github.com/CicanGeorgeAlin/cican-redbubble-growth/actions/runs/46527709868) succeeded.
- Preview rendering is implemented but awaits the next SaaS build and regression run. No hosted Supabase project has been connected; signed URL generation and actual image display remain unverified against a live Supabase service.


### Website-first CI scope correction — 30 November 2026
- The Next.js/Supabase SaaS scaffold is paused under the user's zero-cost website-first decision. The root `npm test` command now runs the existing static website smoke, production ZIP/export, browser workflow and image validation suites only; it no longer runs the paused SaaS scaffold assertions as part of the website release gate.
- The paused SaaS source and its tests remain in the repository for possible future review, but are not the current product or release criteria.
- The current public Pages website remains the only active product. The next website milestone is a careful audit and incremental migration of the existing tabs/features toward Discover, Create, Optimize and Grow without removing working functionality.
- No app, hosted backend, paid service or billing work is active.


### Four-stage website navigation — 1 December 2026
- Updated the live website hero and navigation to **Discover → Create → Optimize → Grow**. The existing opportunity-intelligence/ranking view is now presented as Optimize; manual performance logging is presented as Grow.
- Preserved the legacy DOM section IDs (`learn`, `intelligence`), event wiring and localStorage keys so this navigation migration does not invalidate existing work or browser backups.
- Added a smoke-test assertion covering the visible four-stage wording and legacy IDs.
- Next: verify CI and Pages deployment, then implement a concrete Optimize workflow (listing metadata checks) rather than treating the existing priority dashboard as the entire Optimize stage. Follow with a Grow usability audit and mobile end-to-end testing.
- No new dependencies, backend, paid service, app or billing were introduced.


### Optimize listing quality workbench — 1 December 2026
- Added a practical Optimize editor for saved design packs: title, tags and description can be reviewed and edited in-browser.
- Added checks for missing listing fields, duplicate tags, excessively long title/tag/description entries and basic title/tag subject overlap. Results are framed as editorial guidance, not verified Redbubble ranking or metadata rules.
- Saves optimized values in additive fields (optimizedTitle, optimizedTags, optimizedDescription, optimizedAt) on the existing saved record. Original productTitle, mainTag, tags and description remain untouched; localStorage keys and V42 backup envelope are unchanged.
- Added smoke-test coverage for the Optimize editor and saved-field preservation.
- Next: verify CI and Pages deployment. Then test the full mobile flow in a real browser, refine Grow data entry/record review and run an end-to-end backup/restore acceptance pass.


### Grow product performance breakdown — 1 December 2026
- Added a product-level summary table to Grow, aggregating creator-entered views, sales and earnings by product type.
- Added descriptive sales/views and earnings/sale calculations with safe handling for zero denominators. Unspecified products remain visible as a separate group.
- The table is strictly derived from manually entered workspace records; it does not connect to Redbubble or forecast future results. Existing record shape and V42 backup compatibility remain unchanged.
- Added source-level regression coverage for the new Grow panel and zero-view/zero-sale guards.
- Next: verify current workflow runs; then add browser coverage for Optimize save/reload and Grow aggregation, and complete the backup/restore + mobile acceptance pass.


### Regression correction — 1 December 2026
- The first Grow breakdown commit exposed a JavaScript parse error in the newly added Optimize subject-token expression. GitHub CI showed the inline script did not parse; downstream browser failures were consequences of the app script not loading, not independent browser regressions.
- Replaced the Unicode property-escape expression with a simpler ASCII token split and clarified the related editorial warning copy. Fix commit: 536d0b5.
- The next CI run is queued/in progress; do not mark the correction as verified until the complete website checks pass. The Grow breakdown and smoke assertions remain in place.


### Browser startup recovery and full regression pass — 1 December 2026
- Fixed the parse-breaking apostrophe in the Optimize quality-check message. The browser's single inline application script had failed to parse, so multiple downstream UI tests were cascading failures rather than separate feature defects.
- Kept a first-running Playwright boot diagnostic to capture uncaught browser errors and verify the production generation and canvas helpers are available.
- Verified by GitHub Actions run [46583866342](https://github.com/CicanGeorgeAlin/cican-redbubble-growth/actions/runs/46583866342): **33 passed, 0 failed**. Browser flows covered startup, idea generation, workspace backup/restore, local artwork preview, product canvas and PNG/ZIP export, Optimize save/edit preservation, Grow product-level calculations, and mobile layout.
- GitHub Pages deployment [46583864374](https://github.com/CicanGeorgeAlin/cican-redbubble-growth/actions/runs/46583864374) succeeded.
- Fix commit: [7561eaa](https://github.com/CicanGeorgeAlin/cican-redbubble-growth/commit/7561eaa11ee9d8831d07a24f2a4dec3a93333721).
- **Next incomplete website milestone:** real-device Android Chrome acceptance and an end-to-end backup/restore acceptance pass; then audit Optimize/Grow usability, accessibility and performance. Headless mobile-layout tests are not a substitute for physical-device testing.
- Do not claim peak memory limits have been established. Representative complex-art stress profiling remains a pre-beta requirement.


### Release verification and workflow order correction — 1 December 2026
- Verified CI run [46584559111](https://github.com/CicanGeorgeAlin/cican-redbubble-growth/actions/runs/46584559111): **34 tests passed, 0 failed**. Browser coverage includes startup, idea generation, local artwork preview, product canvas and ZIP export, Optimize edit/save preservation, Grow product aggregation, backup export/import, malformed-backup rejection, and mobile viewport overflow checks.
- Verified GitHub Pages build/deployment [46584558251](https://github.com/CicanGeorgeAlin/cican-redbubble-growth/actions/runs/46584558251): build, deploy and status-report jobs all succeeded.
- Found and corrected a navigation-order inconsistency: the hero stated Discover → Create → Optimize → Grow, while the visible tabs placed Grow before Optimize. The tab sequence is now 01 Discover, 02 Create, 03 Optimize, 04 Grow. Legacy section IDs, event handlers and localStorage keys remain unchanged.
- Added a regression assertion for the corrected tab order.
- Next: run CI and Pages deployment for the navigation correction; then complete remaining website acceptance work, including Android Chrome real-device review (not simulated), accessibility/performance review, and a final backup/restore acceptance pass. Do not claim physical-device acceptance from headless tests.


### Full repository audit and expanded verification — 1 December 2026

- Audited the active V42 GitHub Pages app and the repository's parked Next.js/Supabase scaffold and optional image Worker.
- Found that the root test script omitted existing `.cjs` suites for workspace backup, migration, PostgreSQL isolation and SaaS security. Updated `package.json` so `npm test` runs all `tests/*.test.cjs` and `tests/*.test.mjs`.
- Expanded root CI run [46619008526](https://github.com/CicanGeorgeAlin/cican-redbubble-growth/actions/runs/46619008526) passed **54 tests, 0 failed** on `f0acd97`.
- The expanded run verifies the PostgreSQL two-user isolation test, artwork validation, backup compatibility and migration, private storage safeguards, all active browser flows and ZIP/PNG integrity.
- Fixed the experimental workspace page to render private artwork previews with a short-lived signed URL and descriptive alt text. The previously failing preview test now passes.
- The separate Next.js foundation passed type-check, lint and build without cloud credentials, plus its Playwright production-transfer and private-auth browser checks. SaaS foundation run [46619008329](https://github.com/CicanGeorgeAlin/cican-redbubble-growth/actions/runs/46619008329) succeeded.
- GitHub Pages deployment [46619006010](https://github.com/CicanGeorgeAlin/cican-redbubble-growth/actions/runs/46619006010) succeeded for `f0acd97`.
- Current static website: V42; 30 concepts; 12 product profiles; 3–5 tailored product types per concept. Browser-local data; no live Redbubble account connection, marketplace scraping or automated publishing.
- Zero-cost boundary: do not deploy/configure `worker/worker.js` under the €0 requirement; it calls a paid image-generation API when configured. The `app/` Next.js/Supabase foundation is separate from the active GitHub Pages website and is not deployed there.
- Remaining website acceptance work: physical Android Chrome review, keyboard/screen-reader/contrast review, and real-device complex-art memory/export profiling. Do not equate headless viewport tests with physical-device acceptance.
- Next: keep the active website stable while completing the remaining physical-device, accessibility and memory/export acceptance gates; then prepare the final release checklist.


### Accessibility keyboard and upload-label pass — 1 December 2026

- Added tablist/tab/tabpanel semantics and explicit selected/hidden states for Discover, Create, Optimize and Grow.
- Implemented ArrowLeft/ArrowRight plus Home/End navigation with roving focus and stage activation.
- Added a high-contrast keyboard focus outline, polite status announcements for key dynamic progress, and explicit labels for main and per-product artwork file inputs.
- Added two browser tests: workflow tab keyboard/ARIA behaviour and accessible labels for every generated artwork file picker.
- Full regression CI [46620414360](https://github.com/CicanGeorgeAlin/cican-redbubble-growth/actions/runs/46620414360) passed **56/56**.
- GitHub Pages deployment [46620412179](https://github.com/CicanGeorgeAlin/cican-redbubble-growth/actions/runs/46620412179) succeeded.
- Commits: app `29c02e9`, upload label `2d80ba6`, browser tests `f4eb347` and `39dda5a`.
- Remaining: real Android Chrome acceptance, contrast and screen-reader sampling, and large-art export memory profiling. This pass is not a full WCAG certification.


### Full form-control accessibility audit — 1 December 2026

- Added a browser audit across every input, select and textarea after opening a real generated design. Each control must have a non-empty associated label or explicit accessible name.
- All controls passed, including the main artwork picker and dynamically generated product-specific file inputs.
- Latest full CI [46620717899](https://github.com/CicanGeorgeAlin/cican-redbubble-growth/actions/runs/46620717899): **57 passed, 0 failed**.
- GitHub Pages deployment [46620714419](https://github.com/CicanGeorgeAlin/cican-redbubble-growth/actions/runs/46620714419) succeeded for `1e55a3a`.
- Next remaining work remains real Android Chrome acceptance, assistive-technology sampling and physical-device high-resolution export/memory profiling.


### Responsive viewport regression — 1 December 2026

- Expanded the mobile-layout browser test to cover 320, 360, 390, 520, 768, 1024 and 1440 px widths across Discover, Create, Optimize and Grow.
- All viewport/stage combinations passed with no horizontal page overflow.
- CI [46621001644](https://github.com/CicanGeorgeAlin/cican-redbubble-growth/actions/runs/46621001644): **58/58 passed**.
- Pages deployment [46620998931](https://github.com/CicanGeorgeAlin/cican-redbubble-growth/actions/runs/46620998931): success.
- Physical Pixel 6 / Android Chrome validation remains outstanding.


### Pixel 6-sized touch emulation — 1 December 2026

- Added mobile Chromium emulation at 412 × 915 CSS px, DPR 2.625, with touch input.
- Verified touch stage switching, generation of the full 30-idea batch and no horizontal overflow.
- CI [46621456580](https://github.com/CicanGeorgeAlin/cican-redbubble-growth/actions/runs/46621456580): **59/59 passed**.
- Pages deployment [46621454204](https://github.com/CicanGeorgeAlin/cican-redbubble-growth/actions/runs/46621454204): success.
- This remains a browser emulation; physical Android Chrome testing and high-resolution export/memory profiling on the handset are still required.
