# 02 — Vercel (Hello World)

Clean, minimal static "Hello World" application for the PaaS group assignment.

## Platform
- **Platform:** Vercel
- **Responsible:** Ioshua Gabriel Rosero Montaño (`igabrielrm`)
- **Type:** Static site (no build step, no dependencies)

## What this folder contains
- `index.html` — semantic page with all 8 mandatory fields (fallback visible without JS)
- `styles.css` — sober dark theme with muted blue/slate accents
- `config.js` — **single editable source of truth** for the 8 mandatory fields
- `app.js` — renders values from `config.js`
- `vercel.json` — minimal, clean Vercel configuration (no secrets)

## Local run
Open `index.html` directly in a browser, or serve the folder:
```bash
npx serve .
```

## Deploy on Vercel (single Production environment)
1. Sign in to [Vercel](https://vercel.com/) with the GitHub account.
2. Click **Add New… → Project** and import the monorepo `paas-hello-world-uce`.
3. In **Root Directory**, select `02-vercel` (important for monorepo).
4. Framework Preset: **Other**. Build Command: *(empty)*. Output Directory: *(empty)*.
5. Do not add environment variables (none required). Click **Deploy**.
6. Confirm the Production deployment is served from the `main` branch only (no QA/Preview environment required for this assignment).
7. Copy the public URL and update the root `README.md` table and `docs/sections/05-implementation-and-deployment.md`.

## Section 5.4 update validation (v1.0.0 → v1.1.0)
1. Edit `config.js`: change `version` to `"v1.1.0"` and update `lastUpdated`.
2. (Optional but visible) Add a small change note in `index.html`.
3. Commit and push to `main`.
4. Verify Vercel redeploys automatically and the public URL shows `v1.1.0`.
5. Capture screenshots (deploy success, public URL, updated page, logs).

## Security
- No secrets, tokens, or credentials.
- No unnecessary dependencies.
