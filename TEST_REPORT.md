# Test report

| Check | Result |
| --- | --- |
| Production build | Passed with Vite |
| No credentials, request validation and demo modes | Passed with node:test |
| Six distinct reviews, debate, verdict and 29 report sections | Passed in demo mode and against a mock Gemini response contract |
| Provider 503 and malformed structured output | Passed against a mock provider |
| Expert follow-up, regeneration and feedback | Passed in Chromium |
| Optional summary creation and private-by-default reports | Passed in API and Chromium checks |
| PostgreSQL share persistence | Passed against local PostgreSQL 17, including retrieval after restarting Express |
| Draft reload, completed report history, revision and comparison | Passed in Chromium |
| Copy, downloadable PDF and print layout | Passed in Chromium. PDF text extraction confirmed the title and final report section |
| Light and dark theme | Passed, including persistence after reload |
| Responsive layout and illustration loading | Passed at 1440 px and 390 px in Chromium |

The six automated API tests run with `npm test`. Use `npm run test:browser` against a running demo instance for the browser workflow.

Live Gemini was unavailable for an end-to-end call because no API key was configured. The API tests cover the local integration contract, including mocked outages and malformed output. No Neon credentials were configured. The PostgreSQL check used a local container. The workspace is browser-local and has no account login or cross-device sync. A draft survives reload. A running evaluation can be revisited in the same tab and must be restarted from the draft after reload. The direct PDF font covers common Latin text. For scripts outside its coverage, use the browser's **Print** and **Save as PDF**.
