# CICAN GROWTH

**Seller intelligence tools for Redbubble artists.**  
Research smarter. Create strategically. Grow with intention.

## Current modules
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
- V1 does not connect to Redbubble accounts or scrape Redbubble.
- Trend prompts are not real-time trend data.
- Scores are heuristic prioritisation aids, not sales, search-volume or ranking predictions.
- Saved research and performance records stay in the current browser/device unless exported. Clearing site data or losing the device can remove them; use the Data & Privacy Centre to export a full backup.
- The project is independent and is not affiliated with or endorsed by Redbubble.

## Development roadmap
1. Validate V2 research records with the founder's own artwork and actual shop observations.
2. Add evidence capture, dated research history and importable sales tracking.
3. Add optional account sync and subscriptions only after proving ongoing user value and confirming platform/privacy requirements.

See [AUTOPILOT.md](./AUTOPILOT.md) for the ongoing build and testing process.

© CICAN GROWTH
