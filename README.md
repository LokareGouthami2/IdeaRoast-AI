# IdeaRoast AI

**Great ideas survive the roast.** IdeaRoast AI is a startup evaluation studio built by Ananta Bodha Tech. Six specialized reviewers challenge a pitch, debate the open risks and produce a 29-section validation report and an editable revision.

## Run it

Use Node.js 22.12 or newer.

```sh
npm ci
npm run build
npm start
```

Open `http://localhost:3000`. With no credentials, the app runs in clearly labeled demo mode. Open **Example Roast** for CaffeineCopter, a fictional startup, or start a roast with your own submission. Copy `.env.example` to `.env` to enable Gemini or persistent summary links.

React, Vite and custom CSS power the interface. Express validates inputs and streams evaluation events. The dashboard stores ideas in the current browser. PostgreSQL is optional for shared summaries.

## Documentation

- [Local setup](LOCAL_SETUP.md)
- [Architecture](ARCHITECTURE.md)
- [Project explanation](PROJECT_EXPLANATION.md)
- [Client demo guide](CLIENT_DEMO_GUIDE.md)
- [Interview guide](INTERVIEW_GUIDE.md)
- [GitHub guide](GITHUB_GUIDE.md)
- [Test report](TEST_REPORT.md)
- [Deployment guide](DEPLOYMENT_GUIDE.md)

The custom illustrations named in the brief were absent from the attachment. The project contains original generated human scenes and cast thumbnails. Replace the matching WebP files when the supplied illustrations are available.
