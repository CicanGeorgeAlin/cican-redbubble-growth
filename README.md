# CICAN GROWTH

**Seller intelligence tools for Redbubble artists.**  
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
