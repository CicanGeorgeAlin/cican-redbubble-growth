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
- Active development branch: `main`
- Hosting target: GitHub Pages from `main` / repository root.
- Current build: Trend Radar V2 Research Lab.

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

## Next milestones
1. Add robust saved listing drafts and editable re-analysis.
2. Add import/export validation and optional CSV workflows.
3. Begin user-provided sales history and performance tracking.
4. Add importable user-provided sales data and simple performance history.
5. Validate with CICAN ART before considering subscriptions, authentication or paid infrastructure.

## Deployment
GitHub Pages should publish commits pushed to the configured source branch. Check repository Settings → Pages and the Pages deployment workflow if a commit does not appear on the public site. Never claim a deployment is live solely because a Git commit succeeded.
