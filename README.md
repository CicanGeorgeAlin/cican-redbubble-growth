# CICAN GROWTH

**Redbubble Market Intelligence & Production Engine.**  
Research smarter. Create strategically. Grow with intention.

## Current modules
- **AI Design Studio (first beta):** connect an optional saved niche assessment, describe an artwork concept, set audience/style/composition/palette/product direction, generate a structured original-art prompt, copy it, save the brief locally, hand the brief to Listing Doctor, and prepare editable title/description/tag suggestions. Saved design briefs are included in full JSON workspace backups and can also be exported separately. This is a prompt-building workflow, not a live AI or image-generation API integration.
- **Trend Radar:** curated research prompts plus a structured Research Lab for recording demand signals, competition opportunity, creative fit, evergreen potential, evidence type, confidence level, source links and dated observation notes. Evidence labels are seller assessments, not independently verified source ratings. The score is a transparent prioritisation aid, not live marketplace data.
- **Listing Doctor:** an editorial checklist with title-length guidance, repeated-word detection, user-prioritised keyword phrases and tag ideas generated from the seller's own description. Save a draft with a unique local identity and link later performance records to that draft. Its score is a transparent writing checklist, not a ranking or sales prediction.
- **Opportunity Finder:** transparent prioritisation score based on user-entered evidence.
- **Saved Research:** local browser history, observation notes, evidence links, JSON export, full-workspace backup/restore side-by-side comparison of up to four saved niche assessments, and a searchable timeline of repeated niche checks with changes between recent scores. Niche research cards can prefill Listing Doctor, and saved listing drafts retain their originating research context and evidence metadata.
- **Seller Performance Tracker:** manually record listing-level views, sales, earnings and notes; link records to saved Listing Doctor drafts; filter summaries to all dates, the last 30 days or 90 days; compare totals by design identity; import/export CSV with strict date validation and exact-duplicate protection. Listing identities are preserved in CSV and full-workspace JSON backups. No Redbubble account connection or scraping.
- **Listing Portfolio:** connect saved Listing Doctor drafts with their research provenance and manually entered performance records, using stable listing IDs and a legacy title fallback. Missing records are labelled as not recorded rather than zero. Portfolio statuses distinguish unrecorded performance, recorded views without sales, records with sales, and recorded snapshots with no views or sales; each state includes a grounded next-step prompt.
- **Listing Intelligence:** rank your own listings by recorded earnings, identify listings with views but no recorded sales, and compare views, sales and earnings across equal-length 30- or 90-day periods.
- **Daily Review:** a daily queue summarises open tasks, tasks due today and overdue tasks using optional seller-set due dates. The queue is based on the device's local date and does not infer deadlines.
- **Improvement Tasks:** convert portfolio recommendations into listing-linked tasks, add notes, track Open / In progress / Completed states, and delete tasks. Tasks stay in browser storage and are included in full JSON backups.
- **Action Centre:** create review prompts for listings with recorded views but zero recorded sales, supported sales/earnings declines versus the previous equal-length period, and historical listings with no recent entry. Missing data is never treated as zero performance.
- **Performance Trends:** view a selected listing or the whole shop across 12 rolling seven-day periods, with views, sales or earnings bars and an exact weekly breakdown. Empty weeks are explicitly labelled as missing entries, not zero results.
- **Data & Privacy Centre:** explains browser-local storage and its limitations, shows saved-record counts and latest available dates, provides shortcuts to JSON backup and CSV export, and offers a confirmed delete action limited to the three known CICAN GROWTH local-storage keys.
- **Guided onboarding:** a three-step route from niche research to listing draft to performance tracking, with optional examples that only prefill forms. Examples are not saved and never add fake sales data. Step progress is based on actual locally saved work.

## Run locally
Open `index.html` in a modern browser. No build step, dependencies, API keys or paid services.

## Deploy with GitHub Pages
1. Open repository **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select **main** and **/(root)**, then Save.
4. Wait for the deployment URL to appear.

Expected URL: https://cicangeorgealin.github.io/cican-redbubble-growth/

## Important limitations
- The AI Design Studio currently creates structured prompts and editable listing briefs locally; it does not call ChatGPT or an image-generation API.
- Direct image generation requires a secure server-side API connection and explicit cost controls. Never place an API key in this public static frontend.
- V1 does not connect to Redbubble accounts or scrape Redbubble. Publishing is a manual seller-controlled step; no automated upload is provided.
- Trend prompts are not real-time trend data.
- Scores are heuristic prioritisation aids, not sales, search-volume or ranking predictions.
- Saved research and performance records stay in the current browser/device unless exported. Clearing site data or losing the device can remove them; use the Data & Privacy Centre to export a full backup.
- The project is independent and is not affiliated with or endorsed by Redbubble.

## Development roadmap
1. Test the AI Design Studio prompt and listing workflow with the founder's real CICAN ART concepts.
2. Add a secure server-side image-generation connection with usage caps and clear per-generation cost visibility.
3. Add artwork review, revision history and downloadable production packages.
4. Add account sync and subscriptions only after validating the complete workflow, costs, privacy and ongoing user value.

See [AUTOPILOT.md](./AUTOPILOT.md) for the ongoing build and testing process.

© CICAN GROWTH

## Secure image generation setup (optional, billable)
The AI Design Studio can call a private Cloudflare Worker gateway. The browser never receives the OpenAI API key. The gateway source is [worker/worker.js](worker/worker.js).

**Important:** OpenAI API usage is billed separately from a ChatGPT subscription. Do not deploy or generate images until you have reviewed API pricing and configured an account spending limit. The current gateway uses one image per click with the GPT Image 2.5 Flare model, WebP output, and a user confirmation before every request. Actual costs vary with output size, quality and image-token usage; consult the live [OpenAI image pricing](https://developers.openai.com/api/docs/pricing) and [image-generation guide](https://developers.openai.com/api/docs/guides/image-generation).

### Deploy the gateway with Cloudflare
1. In Cloudflare, open **Workers & Pages** and create a Worker (or create a new Worker dedicated to CICAN GROWTH).
2. Open the Worker editor and replace its code with the complete contents of [worker/worker.js](worker/worker.js). Save and deploy. Cloudflare gives the Worker a workers.dev URL.
3. In the Worker **Settings → Variables and Secrets**, add these values:
   - Secret OPENAI_API_KEY: your OpenAI API key. Create it in the [OpenAI API platform](https://platform.openai.com/api-keys). Never put it in this GitHub repository or website.
   - Secret APP_ACCESS_TOKEN: create a long random token (at least 32 random characters). Keep it private; you will enter it into the Design Studio when using the gateway.
   - Plain-text variable ALLOWED_ORIGIN: https://cicangeorgealin.github.io.
4. Save the secrets and redeploy if Cloudflare asks.
5. In Cloudflare, add a rate-limiting rule for this Worker route if available in your account. Start conservatively (for example, a small number of POST requests per minute per IP) and monitor usage. The access token is an additional gate, not a substitute for rate limiting or account spending limits.
6. In CICAN GROWTH → AI Design Studio, paste the Worker URL and APP_ACCESS_TOKEN, build a prompt, then use **Test connection**. Only use **Generate one image** after you understand the API charge.

The access token is held in page memory only and is not saved by the website. The Worker returns the image to the browser; it does not store generated images. Download the image to keep it. The Worker has no automatic retries and generates one image per request. Keep the Worker private to the stated website origin and do not share the access token.

Cloudflare's official [Worker secrets documentation](https://developers.cloudflare.com/workers/configuration/secrets/) explains encrypted secret storage. Cloudflare's [Workers limits and spending-limit documentation](https://developers.cloudflare.com/workers/platform/limits/) explains plan limits and account spending controls.


## V22 — Market Intelligence Studio Pro test build

The V22 development branch changes the product's starting point from seller-supplied ideas to market-led discovery.

### New Market Intelligence module
- Buyer-phrase investigation workspace with direct links to Redbubble marketplace search, Google Trends and Pinterest search.
- Six discovery routes covering pet identities, hobby/profession niches, nature micro-subjects, seasonal gifts, local pride/travel and reading culture.
- Weighted opportunity prioritisation score: demand evidence (25%), trend momentum (15%), competition gap (20%), audience specificity (15%), product fit (10%), evergreen potential (10%) and originality/safe execution (5%).
- Evidence quality, source URLs and observation notes are saved with each opportunity.
- Saved opportunities appear in a local pipeline and can be exported as JSON.
- Selected opportunities can be handed directly into the existing Design Studio.
- The score is a prioritisation aid based on user-entered ratings, not a sales forecast.

### Creative workflow direction
- Removed the Cloudflare Worker image-generation setup from the V22 website interface.
- Added a copy-and-paste Creative Director handoff. The current ChatGPT conversation cannot be embedded directly in a public GitHub Pages website.
- The existing local Design Studio remains available for structured prompts and saved briefs. Artwork creation and review happen in the ChatGPT conversation when explicitly requested.

### Proposed commercial tiers (not yet enforced)
- Free: €0/month — limited discovery and basic listing tools.
- Creator: €9.99/month — regular research and production tools.
- Studio Pro: €29.99/month — full market intelligence, creative workflow, SEO and seller-performance toolkit.
- V22 is the full-access Studio Pro test build. No payment collection, accounts or feature locks are active. Tier enforcement should be added only after the product is validated, without removing the full internal test access.

### Evidence and platform limitations
Redbubble's public marketplace can be inspected, but other artists' private sales figures and exact listing-level conversion data are not generally public. This build records observable public signals and keeps them separate from a seller's own verified sales data. Redbubble currently permits up to 15 tags per work, with a 50-character limit per tag; tags must accurately describe the work. See the official guidance: https://help.redbubble.com/hc/en-us/articles/360047166432-How-do-I-tag-my-designs and https://help.redbubble.com/hc/en-us/articles/360001342326-Artist-Analytics-Dashboard.

### Test status
- JavaScript parse check: passed.
- Market scoring and saved-opportunity integration: implemented.
- Browser/device interaction testing and GitHub Pages deployment verification: not yet completed.


## V23 — Redbubble SEO Listing Engine

The V23 development branch adds a structured listing pack builder inside Listing Doctor.

### Listing pack
- One editable listing title.
- One primary tag.
- Exactly fourteen editable secondary tags.
- One editable artwork/product description.
- Generates initial keyword candidates from the seller's supplied title, niche, description, style and priority phrases.
- Validates title presence, tag count, duplicate secondary tags, primary/secondary duplication, 50-character tag limits and description quality.
- Copies the complete listing pack in a structured format.
- Saves validated listing packs into the existing local Listing Portfolio as listing drafts.

### Important limitations
The initial tag generator is deterministic and uses only seller-provided artwork information. It is not a live Redbubble keyword-volume tool, does not know private competitor sales or ranking data, and cannot guarantee search placement or sales. Review every suggestion for actual relevance. If the supplied brief does not contain enough distinct relevant terms to create fourteen good secondary tags, the tool should ask for more detail rather than invent unrelated tags.

### Test status
- JavaScript syntax parse: passed.
- Tag helper unit checks: duplicate removal, overlength tag detection and fourteen-unique-tag handling passed.
- Full browser interaction, mobile layout and GitHub Pages deployment: not yet verified.


## V24 — SEO quality and stability hardening

V24 improves the SEO candidate builder and validates its core rules more thoroughly.

- Preserve the seller's proposed title as the main title source; add visual style only when it is not already present.
- Build candidate tags from explicit seller priority phrases, niche, style and phrase combinations contained within separate source fields.
- Avoid joining unrelated words from the end of one source to the beginning of another.
- Keep generated candidates editable and do not silently force unrelated tags to reach fourteen.
- Preserve overlength tags so the validator can correctly reject them rather than silently truncating them.
- Save validated listing packs as distinct portfolio versions.

### V24 validation results
- JavaScript syntax parse: passed.
- All 168 statically referenced element IDs exist in the HTML.
- All 71 statically referenced event targets exist in the HTML.
- No duplicate HTML IDs detected.
- Valid 14-tag pack accepted.
- 13-tag pack rejected.
- Tag longer than 50 characters rejected.
- Sample orange-cat/book-lover brief generated 14 unique candidates, all within 50 characters.
- Live browser/mobile testing is still required; static and isolated function tests are not a substitute for real user interaction.


## V25 — Market Intelligence usability
The Market Intelligence workflow is now progressive: a seller can start with one buyer search phrase, inspect public research sources, optionally expand advanced evidence ratings and notes, calculate a visible prioritisation score, save the opportunity, and send a saved opportunity to Design Studio. Guided research routes are tucked into an optional disclosure to reduce initial clutter. The score remains a seller-input research aid, not a sales prediction. This release has static integration checks; real-device interaction still requires user testing.


## V26 — Simpler operation and button audit
The primary navigation now focuses on Research → Design → Listing → Results, with the Library immediately available and secondary tools grouped under More tools. The onboarding guide follows the same three-step workflow; example data is tucked away. All static and generated buttons explicitly declare `type="button"`. Clipboard handling now checks for empty content and includes a fallback path. The example research shortcut now opens Market Intelligence and fills its correct observation field. Static checks covered unique IDs, all statically referenced element IDs, tab targets, button types and button handler references. These checks do not replace interactive browser/device testing.


V26.1 reliability refinement: Market Intelligence reset now restores every rating and evidence selector to its default, and clipboard failures open an in-page manual-copy panel instead of relying on a popup. This remains pending real browser/device testing.


## V27 — Design Studio simplification
Design Studio now starts with the idea, audience (optional), art style and product. Saved research, composition, palette, exact text and constraints are available under optional advanced controls. The prompt result contains the generated artwork prompt and editable listing starter fields. The reset action clears the full brief, generated fields and output. The site creates prompts, not images; artwork creation and critique happen in the connected ChatGPT conversation via copy/paste handoff.
