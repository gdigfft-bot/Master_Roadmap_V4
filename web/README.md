# Master_Roadmap_V4 Web

Interactive dashboard and documentation portal for the Master Roadmap workspace.

## Local development

```bash
cd web
npm install
npm run dev
```

## Documentation sync

`npm run sync-docs` recursively copies workspace Markdown files into `src/content/docs/`. It preserves folder structure and excludes `web`, `node_modules`, `.git`, `site`, `dist`, and `.github`. The Vite `predev` and `prebuild` hooks run the sync and roadmap data generator automatically.

## Build

```bash
npm run build
npm run preview
```

The build outputs to `web/dist`. Vite uses `base: './'` and the application uses `HashRouter`, so direct routes and refreshes work on GitHub Pages.

## GitHub Pages

1. Push the repository to the `main` branch.
2. Open **Repository Settings > Pages**.
3. Set **Build and deployment** to **GitHub Actions**.
4. Run or trigger the **Deploy Master Roadmap to GitHub Pages** workflow.
