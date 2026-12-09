# Interview guide

## Explain the product

A founder supplies one idea. Independent expert perspectives identify distinct risks. A challenge stage reconciles competing recommendations. The final report translates them into actionable experiments and a versioned revision.

## Explain the tradeoffs

- Quick Roast limits API consumption by asking one model call to generate a full review. Deep Validation spends more calls on independent inputs and a targeted challenge.
- The API validates both input and model JSON, including counts, scores, verdicts and debate participant indexes.
- An NDJSON response lets the browser render completed work before synthesis finishes.
- Browser storage makes the portfolio demo free to run. Accounts and cross-device syncing would require a server-side workspace, authenticated ownership and quota enforcement.
- PostgreSQL stores explicit share summaries. The link token grants read access, so it should be treated as a secret.
- Print output keeps all report sections regardless of the active tab. The PDF download uses the same structured report.

Discuss the difference between user-provided evidence, model assumptions and recommendations. Talk through invalid provider JSON and why the application surfaces the failure instead of substituting sample results.
