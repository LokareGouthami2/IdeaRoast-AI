# Deployment guide

Deploy the single Node web service from the repository root. Select a free plan explicitly when available. Nothing in the project enables paid services automatically.

| Setting | Value |
| --- | --- |
| Node version | 22.12 or newer |
| Build command | `npm ci && npm run build` |
| Start command | `npm start` |
| Health endpoint | `/api/config` |

For a portfolio demo, omit external credentials. Provide `GEMINI_API_KEY` and a small `AI_DAILY_LIMIT` only if you want live mode and the provider quota permits it. For durable summary links, set `DATABASE_URL` using a PostgreSQL service such as Neon. The default share store resets whenever the process restarts. Ideas and reports remain in the browser under that deployment's origin.

Use a host that supports streaming HTTP responses. Verify `/api/config`, run a test roast and download a report after deploying. If a reverse proxy buffers NDJSON, disable buffering for `/api/evaluate`. Tune IP forwarding for your actual proxy topology before changing Express trust settings.

The Cloud preview is owner-only and is suitable for reviewing this build. A public deployment requires choosing a host and creating a web service.
