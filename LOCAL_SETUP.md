# Local setup

1. Install Node.js 22.12 or newer and npm.
2. Run `npm ci`.
3. Optionally copy `.env.example` to `.env` and configure the values below.
4. Run `npm run build` and `npm start`.
5. Open `http://localhost:3000`.

For frontend development, keep Express running on port 3000 and run `npm run dev` in a second terminal. Vite proxies API requests to Express.

## Configuration

| Variable | Purpose |
| --- | --- |
| `PORT` | HTTP port, defaults to 3000 |
| `GEMINI_API_KEY` | Server-side Gemini key. Empty enables demo mode |
| `GEMINI_MODEL` | Gemini model, defaults to gemini-2.5-flash |
| `AI_DAILY_LIMIT` | Outbound model requests per process per UTC day, defaults to 100 |
| `DATABASE_URL` | PostgreSQL connection string for durable share links |

For Neon, copy the connection string with its TLS settings. The database role must be able to create the summary table on first start. Confirm runtime mode with `GET /api/config`.

Run `npm test` for API checks. For the browser flow, use `npx playwright install chromium` or point `CHROMIUM_PATH` at an installed Chromium. With the demo server running, run `npm run test:browser`.
