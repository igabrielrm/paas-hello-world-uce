# 01 — DigitalOcean App Platform (Hello World)

**Responsible:** Sebastián Ismael Escuntar Magno  
**Platform:** DigitalOcean App Platform  
**Status:** Deployed (`v1.1.0`) — https://octopus-app-levwf.ondigitalocean.app

## Goal
Deploy a minimal static "Hello World" application that displays the 8 mandatory fields (see `../shared/group-data.json`) using a **single Production environment** (`main`).

## Files
- `index.html`: Static HTML containing all 8 mandatory fields as fallback text.
- `config.js`: Single editable source of truth for the 8 fields (`version: "v1.0.0"`).
- `app.js`: Synchronizes the DOM with `APP_CONFIG`.
- `styles.css`: Responsive dark-mode stylesheet with DigitalOcean blue accents.

## Monorepo subfolder deployment (DigitalOcean App Platform)
1. Sign in to **DigitalOcean** and open **App Platform**.
2. Click **Create App** → connect GitHub repository `igabrielrm/paas-hello-world-uce` (`main` branch).
3. Set **Source Directory** to `01-digitalocean`.
4. Ensure the component type is **Static Site** (Starter `$0/mo` plan: up to 3 static apps, 1 GiB transfer/month).
5. Leave Build Command and Run Command empty (pure static HTML/CSS/JS, no build step required).
6. Click **Create Resources** to deploy and copy the generated `*.ondigitalocean.app` URL.
7. For Section 5.4 validation, update `version` from `"v1.0.0"` to `"v1.1.0"` in `config.js` (and `index.html` fallback), commit with your own Git author, and push to `main`.

## Security
- No secrets, tokens, passwords, or API keys in the repository.
