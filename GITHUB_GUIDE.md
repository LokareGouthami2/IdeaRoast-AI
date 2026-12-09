# GitHub guide

The source archive includes npm’s lockfile, tests, WebP assets and configuration examples. `.gitignore` excludes dependencies, environment secrets and build output.

```sh
git init -b main
git add .
git diff --cached --stat
git commit -m "Build IdeaRoast AI validation studio"
```

Create a repository with your intended visibility and attach its URL as `origin` before pushing. Check that `.env`, generated reports, runtime archives and local database credentials are absent from staged changes. Commit only the example environment file. Keep provider credentials in the deployment environment and review the supplied artwork's publish permissions when replacing the interim assets.
