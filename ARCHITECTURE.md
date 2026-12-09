# Architecture

## Application boundary

Vite builds the React client into `dist/`. Express serves the build and all API routes from one origin. Client routes use hashes. Browser storage holds one current draft, completed reports, revision links, reviewer feedback, the checklist and theme preferences. Active streams can be revisited through the roast room in the same tab. Reloading an active stream requires retrying the saved draft.

The browser sends only the fields required by each API. Zod validates submissions and model responses. A review contains seven feedback dimensions plus a bounded integer score. The synthesis accepts five verdicts, up to three debates, exactly three priorities and exactly 29 report sections.

## Evaluation workflow

- **Demo** uses the fictional CaffeineCopter case and role-specific sample guidance. It returns the same contract as live mode and flags the report as a sample.
- **Live Quick Roast** sends one request to Gemini to normalize, review and synthesize the idea.
- **Live Deep Validation** normally sends nine requests. One normalizes the pitch, six run separate expert reviews concurrently, one identifies conflicts and stages a targeted challenge, and one consolidates the report. Completed reviews are sent as NDJSON events. Any required stage failure surfaces an error and leaves the draft available.
- **Follow-ups and regeneration** target one reviewer. Updating one review preserves the original verdict and synthesis. Run a new roast to update the consolidated assessment.

The server strips unsupported string-length constraints from the provider schema but applies full validation to returned JSON. A request times out after 45 seconds and can retry once for a provider 5xx. A daily per-process limit counts outbound calls. Express limits requests and the evaluation route limits concurrent jobs.

## Privacy and persistence

Personal ideas are scoped to a browser profile. Accounts and cross-device access are outside this MVP. Submitting in live mode transmits the pitch to the configured Gemini provider. Shared links expose a user-selected summary only and use a random 192-bit identifier. Anyone who has the link and access to the deployment can read it. The in-memory store holds up to 500 links and resets on restart. A PostgreSQL connection stores shared summaries durably. Database access uses parameterized queries.

Direct PDF generation is client-side. The print stylesheet also exposes all 29 sections and supports browser Save as PDF for text that needs a system font.
