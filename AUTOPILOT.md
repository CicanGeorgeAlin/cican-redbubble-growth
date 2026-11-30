# CICAN GROWTH AUTOPILOT

## Operating agreement
The user can type **Continue** to resume the next development cycle. The assistant owns technical prioritisation and implementation. No additional repository or paid service is required without explicit approval.

## Product principles
- Evidence first: distinguish observed facts, user-entered evidence, estimates and hypotheses.
- Never claim access to private Redbubble sales, search-volume, ranking or trend data.
- No unauthorised scraping, automated uploads, account manipulation or promises of sales.
- Keep the default product usable without accounts, API keys, paid AI calls or external dependencies.
- Keep the CICAN visual identity and mobile-first interface.
- Preserve working versions before risky changes.

## Current baseline
- V1 recovery branch: `v1-baseline-2026-11-30`
- V2 recovery branch: `v2-baseline-2026-11-30`
- V3 recovery branch: `v3-baseline-2026-11-30`
- V4 recovery branch: `v4-baseline-2026-11-30`
- V5 recovery branch: `v5-baseline-2026-11-30`
- V6 recovery branch: `v6-baseline-2026-11-30`
- V7 recovery branch: `v7-baseline-2026-11-30`
- V8 recovery branch: `v8-baseline-2026-11-30`
- V9 recovery branch: `v9-baseline-2026-11-30`
- V10 recovery branch: `v10-baseline-2026-11-30`
- V11 recovery branch: `v11-baseline-2026-11-30`
- V12 recovery branch: `v12-baseline-2026-11-30`
- V2 recovery branch: `v2-baseline-2026-11-30`
- Active development branch: `main`
- Hosting target: GitHub Pages from `main` / repository root.
- Current build: Research + Listing tools + AI Design Studio prompt beta (V20).

## Continue cycle
1. Inspect the current repository and latest deployed experience where possible.
2. Select the single highest-value improvement.
3. Preserve a recoverable baseline before structural changes.
4. Implement the smallest complete feature.
5. Run syntax checks and targeted functional checks; verify existing modules remain present.
6. Update README and this log when the product behavior changes.
7. Commit to `main`, verify the committed files, and report deployment status honestly.
8. Give the user a short summary and the next planned milestone.

## Current V2 feature
Trend Radar Research Lab lets a seller record:
- Niche / design hypothesis
- Demand signals observed (1–5)
- Competition opportunity (1–5)
- Creative fit (1–5)
- Evergreen potential (1–5)
- Source URLs and dated observation notes

Score weights: demand 30%, competition opportunity 25%, creative fit 30%, evergreen potential 15%. All values are entered by the user. The score is a prioritisation aid, not a sales or ranking prediction. Records use browser local storage and can be exported as JSON. Saved research displays observation notes and validated HTTP(S) evidence links. Sellers can select and compare up to four saved niche research assessments side by side. Repeated niche assessments are retained as history.

## Current V3 feature
Listing Doctor now checks for a clear title, a suggested editorial title length, repeated meaningful title words, a sufficiently detailed description, a named niche and enough distinct relevant terms. Sellers can enter priority keyword phrases; tag ideas are drawn from those phrases and their own artwork description. The 100-point checklist weights are visible in code (20/15/15/20/15/15) and are editorial guidance only, not Redbubble ranking factors.

## Current V4 feature
Seller Performance Tracker stores user-entered date, design/listing, views, sales, earnings and notes in local browser storage. It displays aggregate totals and listing-level history, supports deletion, CSV export and CSV import with quoted-field parsing and basic validation. It does not connect to Redbubble or verify figures.

## Current V5 feature
Performance Tracker filters records by all dates, last 30 days or last 90 days and supports a design-name filter. Summary cards and design-level aggregates update together. CSV imports validate real calendar dates and skip exact duplicates based on date, normalized design name, views, sales, earnings and notes. All calculations use seller-entered local records; no external Redbubble data is inferred.

## Current V6 feature
The Saved Research workspace now exports a versioned full backup containing research and performance records. Restore validates the complete file before writing, supports merge (skipping matching entries) or replace (with explicit confirmation), and does not upload data to a server. Backups are JSON files controlled by the seller. The supported schema version is 1.

## Current V7 feature
Listing Doctor saves drafts with a unique local listing ID. Performance Tracker offers a saved-listing selector, quick navigation from a saved draft to its performance form, and stores the ID on each linked record. Design aggregates use listing identity when present; manually entered and older unlinked records continue to group by normalized design name. CSV export/import and full-workspace backups preserve the optional listing ID. No Redbubble account connection or scraping was added.

## Current V8 feature
Listing Intelligence aggregates seller-entered performance by listing identity (or normalized name for legacy unlinked rows), ranks recorded earnings, highlights listings with views and zero recorded sales, and compares views, sales and earnings across equal-length current and previous 30- or 90-day periods. Search and period filters update the dashboard. It does not infer demand, ranking, causes or future sales.

## Current V9 feature
Action Centre groups records by stable listing identity (or normalized name for older unlinked entries) and creates three transparent review queues: listings with views but zero recorded sales in the selected current period; listings whose recorded sales and/or earnings are lower than the previous equal-length period, only when both periods have entries and the previous metric is above zero; and historical listings with no record in the selected current period. The last category is labelled as a data gap, never as zero sales. All queues can be searched and use seller-entered records only. They are review prompts, not diagnoses or forecasts.

## Current V10 feature
Performance Trends provides a 12-period rolling weekly view for all listings or one selected listing. Sellers can switch between recorded views, sales and earnings, and inspect exact weekly totals and entry counts. The chart distinguishes a week with no saved record from a week with a recorded zero. It uses only local seller-entered records and updates after performance records are saved, deleted, imported or restored. It is descriptive history, not a forecast.

## Current V11 feature
A first-use onboarding guide explains a three-step workflow: record niche research, create a Listing Doctor draft, then enter real seller performance when available. Each step opens the relevant existing tool. Optional examples prefill forms only; they are not saved, do not create performance records, and are clearly marked as examples. Progress is derived from actual locally saved research, listing drafts and performance records. The guide can be hidden on the current browser using a local preference.

## Current V12 feature
Data & Privacy Centre explains browser-local storage, lack of CICAN server upload/account sync, and device/browser data-loss risks. It displays saved research and performance record counts plus the latest available dates, links to full JSON backup and performance CSV export, and offers a confirmed delete action limited to the app's three known localStorage keys. Deletion reloads the app after removing only those keys. This is a product transparency aid, not a legal privacy policy.

## Current V13 feature
Research Lab now records the seller-selected evidence type and confidence alongside each niche assessment, plus the existing checked timestamp, source links, observation notes and scoring inputs. Saved cards display these fields. A pure filtering helper supports text, evidence-type and confidence filtering for future UI use. Existing saved records remain compatible; older records simply have no evidence labels. Labels are self-assessments, not external verification.

## Current V14 feature
Saved Research now groups repeated niche assessments by normalized title. Sellers can filter by niche text, evidence type and confidence; each group shows assessment history, check timestamps, evidence labels and the score change between the latest two assessments when both scores exist. This describes the seller's own saved research, not external market movement. Older records without evidence metadata remain visible.

## Current V15 feature
Saved niche-research cards now offer a direct handoff into Listing Doctor. The handoff prefills the niche, observation notes and evidence summary, plus keyword seeds derived from the niche title and source hostnames. When the seller saves the listing draft, it retains the originating research title, score, evidence type, confidence, source URLs and notes. This is a one-way provenance link; it does not claim the research proves listing demand or performance. Clearing the Listing Doctor form clears the active research link.

## Current V16 feature
Listing Intelligence now includes a Listing Portfolio. It lists saved Listing Doctor drafts and joins manually entered performance records using stable listing IDs; legacy drafts without an ID fall back to normalized title matching. Each card shows saved niche/style, research provenance (when carried forward), evidence type, confidence and source count, plus views/sales/earnings and record dates for the selected analysis window. Drafts without matching records explicitly say performance is not recorded; they are not treated as zero-performing listings. All figures remain seller-entered and are not fetched from Redbubble.

## Current V19 feature
The Action Centre adds a Daily Review panel with open, due-today and overdue counts plus a prioritised queue. Tasks accept optional seller-set due dates, editable from each task card. The dashboard uses the device's local calendar date and only classifies tasks that are not completed. No deadlines are invented; tasks without a due date remain undated. Daily Review is derived from the browser-local task list.

## Current V18 feature
The Action Centre includes an Improvement Tasks workspace. Tasks can be created manually or from a Listing Portfolio recommendation, linked to a listing, annotated, moved between Open / In progress / Completed, and deleted. Duplicate open tasks for the same listing/action are prevented. Tasks are stored locally under cicanGrowthTasks, included in full backups/restores and privacy counts, and removed by the confirmed delete action.

## Current V17 feature
The Listing Portfolio now classifies each saved draft using its selected-period performance records: no performance recorded; views with no recorded sales; recorded sales; or records present with neither views nor sales. It sorts cards to surface missing data and review cases, then sales-backed listings. Each state includes a proportionate next-step prompt. These are workflow prompts based on seller-entered records, not diagnoses or sales predictions. A genuinely recorded zero-sales row remains distinct from an absent performance record.

## Current V20 feature — AI Design Studio first beta
The website now includes an AI Design Studio prompt workflow. A seller can optionally connect a saved niche-research assessment, enter a concept and audience, choose art style, composition, palette and product direction, and build a structured original-art prompt with production constraints. The prompt can be copied, saved as a local design brief, exported separately, or handed to Listing Doctor to prepare an editable listing draft. A starter title, description and tag list are generated from the seller's own brief and must be reviewed for accuracy. Saved design briefs are included in full workspace JSON backup/restore and the Data & Privacy Centre count/delete controls. This release makes no paid API calls and does not generate images. Direct image generation remains a separate milestone requiring a secure server-side API connection, protected credentials, explicit usage limits and cost visibility. Redbubble publishing remains a manual seller-controlled step; no automated uploader is included.

## Next milestones
1. Founder tests the prompt builder with real CICAN ART concepts and checks prompt quality and listing pack usefulness.
2. Add secure image generation and revision workflow only after backend and cost controls are designed.
3. Add artwork library, production export and product-specific checks.
4. Validate repeat usage and operating costs before authentication, subscriptions or paid infrastructure.

## Deployment
GitHub Pages should publish commits pushed to the configured source branch. Check repository Settings → Pages and the Pages deployment workflow if a commit does not appear on the public site. Never claim a deployment is live solely because a Git commit succeeded.

## V21 — Secure image generation gateway
Added an optional Cloudflare Worker gateway at worker/worker.js for one-at-a-time GPT Image 2.5 Flare generation. The Worker keeps the OpenAI API key in encrypted Worker secrets, checks a separate bearer access token, restricts browser CORS to the CICAN GitHub Pages origin, validates prompt length and output settings, and returns a WebP data URL directly to the requesting browser without storing it. The Design Studio now accepts the Worker URL and access token, provides a health check, exposes size/quality/background choices, asks for confirmation before every billable request, shows the result and offers a direct download. The access token stays in page memory; only the Worker URL is saved locally. This is an optional paid API feature, not included in the free prompt-only workflow. Deployment and live generation require the founder to deploy the Worker and add their own API key and access token as secrets. Add Cloudflare rate limiting and OpenAI account spending limits before enabling real requests.

## Next milestones
1. Founder deploys the Worker and verifies the health endpoint without generating an image.
2. Only after reviewing API pricing and setting spending limits, run one low-quality test generation.
3. Add image editing/revision and production export after the first real generation is validated.


## V22 development cycle — Market Intelligence Studio Pro
- Recovery baseline: `v22-market-intelligence-studio-2026-11-30`
- Product direction: begin with marketplace/customer demand research, not an empty idea prompt.
- Implemented Market Intelligence tab with six guided discovery routes, Redbubble/Google Trends/Pinterest search handoffs, buyer phrase and audience inputs, product direction, seven-factor weighted opportunity score, source URL and observation capture, saved local opportunity library and JSON export.
- Opportunity records are saved into the existing research store and feed into Design Studio.
- Removed the Cloudflare Worker/API-key image-generation interface from the V22 user experience in accordance with the user's no-third-party-server preference. A copy/paste Creative Director handoff replaces it.
- Pricing proposal: Free €0, Creator €9.99/month, Studio Pro €29.99/month. V22 runs in full Studio Pro test mode. No authentication, subscription billing or feature gates are implemented.
- Evidence rule: no claims of private competitor sales data, private search volume or guaranteed ranking. Public marketplace observations, external demand indicators and the user's own Redbubble analytics must remain distinct.
- Redbubble tag guidance: maximum 15 tags, 50 characters each, accurate and relevant. The exact one-primary-plus-fourteen-secondary listing pack is a planned next implementation stage, not yet complete in V22.
- Validation: JavaScript syntax parsed successfully. Live browser testing and Pages deployment are still outstanding.


## V23 development cycle — Redbubble SEO Listing Engine
- Recovery baseline: `v23-seo-listing-engine-2026-11-30`
- Added Listing Doctor SEO pack workspace: one title, one primary tag, fourteen secondary tags and one description.
- Generates initial candidate tags from user-provided artwork title, niche, description, style and priority phrases; editable before copying or saving.
- Validation checks exact secondary-tag count, duplicates, primary/secondary overlap, 50-character tag limit, title presence and description quality.
- Copy complete listing pack and save validated listing pack into local listing portfolio.
- No claims of private keyword volumes, competitor sales or guaranteed ranking. Tag relevance must be manually reviewed.
- Validation completed: JS syntax parse and tag helper tests for duplicate handling, 14 unique tags and >50-character detection.
- Browser/mobile interaction and live Pages deployment remain unverified.


## V24 development cycle — SEO quality and stability hardening
- Recovery branch: `v24-seo-quality-stability-2026-11-30`
- Improved title source selection and tag phrase extraction. Candidate phrases are kept within their original source fields to avoid cross-boundary keyword mashups.
- Overlength tags are preserved for validator warnings rather than silently shortened.
- Validated listing pack saves as a distinct portfolio entry.
- JS syntax parse passed.
- Static DOM integration audit: 168 ID selectors and 71 event targets all resolve; no duplicate IDs found.
- Isolated validator tests: valid 14-tag pack accepted; 13-tag pack rejected; 51-character tag rejected.
- Sample brief test: 14 unique candidate tags generated, all within 50 characters.
- Browser/device interaction testing still required.


## V25 quality pass — Market Intelligence
- Simplified the first screen to one clear starting action and optional advanced controls.
- Moved six guided routes behind an expandable section.
- Made the score result visible (the previous result container was hidden without its `show` class).
- Added a direct handoff from saved opportunities to Design Studio.
- Preserve the evidence distinction: public signals and seller observations are not competitor sales data.
- Required next validation: live browser/mobile interactions for external search links, scoring, save/reload, export, and handoff.


## V26 usability and interaction audit
- Simplified primary navigation to five destinations: Research, Design, Listing, Results and Library; secondary tools remain accessible under More tools.
- Reworked onboarding into a three-step workflow with optional example data.
- Corrected the research onboarding route to open Market Intelligence and fixed the observation field selector.
- Added explicit `type="button"` to static and generated buttons to prevent accidental form-submit behavior if forms are added later.
- Improved clipboard failure handling and empty-content feedback.
- Static audit: no duplicate IDs; all static selector references resolve; all tab destinations exist; all buttons have explicit types; all static button IDs have code references; details tags are balanced.
- Remaining required test: execute actual interactions in a browser and on Android. No browser automation runtime was available in this development session, so do not mark as device-tested.


## V26.1 reliability refinement
- Market Intelligence reset clears text inputs and restores all rating/evidence defaults.
- Clipboard fallback now creates an in-page selectable text panel; it no longer depends on a popup window after an asynchronous clipboard failure.
- Static integration checks repeated after these changes.


## V27 Design Studio quality pass
- Reduced the initial brief to idea, optional audience, style and product.
- Moved saved research and advanced art direction fields into optional disclosure.
- Preserved all existing field IDs and output/library actions.
- Reset now clears all input fields, dropdowns, generated listing values and prompt output.
- Static checks: no duplicate IDs, no unresolved static selectors, no missing button types, details tags balanced.
- Browser/Android interaction testing remains outstanding; no claim of live model or image generation inside the website.
