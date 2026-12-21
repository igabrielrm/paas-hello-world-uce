# PaaS Hello World — UCE (Group Task)

## Institutional Overview

- **University:** Central University of Ecuador (Universidad Central del Ecuador)
- **Faculty:** Faculty of Engineering and Applied Sciences
- **Degree / Career:** Information Systems Engineering
- **Subject:** Web Programming
- **Semester / Course / Academic Period:** Seventh | SI7-001 | 2026-2027
- **Professor:** Eng. Juan Pablo Guevara Gordillo, MSc.
- **Group:** Group 5
- **Location / Submission Date:** Quito, Ecuador | Monday, December 21, 2026 (16:00 ECT)

## Assignment Objective

Research, analyze, compare, and apply different cloud Platform as a Service (PaaS) platforms through the implementation and deployment of a functional "Hello World" web application on eight platforms, using a single deployment environment per platform (`main` / Production), source-code version control with GitHub, and documented evidence of configuration, deployment, update, and redeployment.

## Team Members

| # | Full Name | Assigned Platform(s) |
|---|-----------|----------------------|
| 1 | Sebastián Ismael Escuntar Magno | 01-digitalocean |
| 2 | Ioshua Gabriel Rosero Montaño (`igabrielrm`) | 02-vercel, 07-aws-elastic-beanstalk |
| 3 | Brayann Rodrigo Sango Pilapaña | 03-supabase, 04-railway |
| 4 | Jhostin Anderson Molina Panchi | 05-netlify, 06-heroku |
| 5 | Fernando Santiago Lincango Callatasig | 08-aws-amplify |

## 8-Platform Summary

| No. | Folder | Responsible Member | Single Public URL | Deployment Type | Status |
|-----|--------|--------------------|-------------------|-----------------|--------|
| 1 | `01-digitalocean/` | Sebastián Ismael Escuntar Magno | [PENDING] | Manual / GitHub-connected (auto/manual, per platform) | Pending |
| 2 | `02-vercel/` | Ioshua Gabriel Rosero Montaño | [PENDING] | Automatic (GitHub, `main` / Production) | Ready for deployment |
| 3 | `03-supabase/` | Brayann Rodrigo Sango Pilapaña | https://hrsptoewalpapirffblr.supabase.co/functions/v1/hello-world | Manual (Edge Function deploy) | Deployed (v1.1.0) |
| 4 | `04-railway/` | Brayann Rodrigo Sango Pilapaña | https://paas-hello-world-uce-production.up.railway.app | Automatic (GitHub, `main`) | Deployed (v1.1.0) |
| 5 | `05-netlify/` | Jhostin Anderson Molina Panchi | [PENDING] | Automatic (GitHub, `main` / Production) | Pending |
| 6 | `06-heroku/` | Jhostin Anderson Molina Panchi | [PENDING] | Manual/CLI (`git subtree push`, paid plan) | Pending |
| 7 | `07-aws-elastic-beanstalk/` | Ioshua Gabriel Rosero Montaño | [PENDING] | Automatic (GitHub Actions, `main` / single EB environment) | Ready for deployment |
| 8 | `08-aws-amplify/` | Fernando Santiago Lincango Callatasig | https://paas-hello-world-uce.amplify.app | Automatic (GitHub, `main`) | Deployed (v1.1.0) |

> **Note:** Only one single deployment environment per platform is used (`main` / Production). No QA/Preview branches or dual-environment setup is used for this group delivery.

## Repository Structure

```text
paas-hello-world-uce/
├── .github/workflows/deploy-eb.yml   # GitHub Actions workflow for 07-aws-elastic-beanstalk
├── .env.example                      # Example variable names only (no real secrets)
├── .gitignore
├── README.md
├── CONTRIBUTING.md
├── shared/
│   └── group-data.json               # Canonical source for the 8 mandatory fields
├── scripts/
│   ├── build-report.mjs              # Builds the consolidated report (MD, HTML, Word-export MD)
│   └── build-docx.py                 # Optional local .docx generator (requires python-docx)
├── docs/
│   ├── assets/uce-logo.png
│   ├── sections/                     # Modular report sections (13 sections)
│   ├── paas-technical-report-uce.md  # Generated
│   ├── paas-technical-report-uce.html# Generated (print/export to PDF)
│   └── report-for-word-export.md     # Generated (self-contained prompt+content for AI Word export)
├── 01-digitalocean/                  # Sebastián Ismael Escuntar Magno
├── 02-vercel/                        # Ioshua Gabriel Rosero Montaño (clean static app)
├── 03-supabase/                      # Brayann Rodrigo Sango Pilapaña
├── 04-railway/                       # Brayann Rodrigo Sango Pilapaña
├── 05-netlify/                       # Jhostin Anderson Molina Panchi
├── 06-heroku/                        # Jhostin Anderson Molina Panchi
├── 07-aws-elastic-beanstalk/         # Ioshua Gabriel Rosero Montaño (clean Node.js app)
└── 08-aws-amplify/                   # Fernando Santiago Lincango Callatasig
```

## Local Run Instructions

### `02-vercel/` (static site, no dependencies)
- Open `02-vercel/index.html` directly in a browser, or serve the folder with any static server.
- Example: `npx serve 02-vercel` (optional) or use VS Code Live Server.
- No build step, no dependencies.

### `07-aws-elastic-beanstalk/` (Node.js, zero external dependencies)
```bash
cd 07-aws-elastic-beanstalk
npm run check
npm start
# App listens on http://localhost:8080 (or PORT env var)
```
Verification endpoints:
- `GET /` — HTML page with all 8 mandatory fields
- `GET /health` — JSON health check
- `GET /api/info` — JSON with all 8 mandatory fields

## Monorepo Subfolder Deployment Guide

This repository is a monorepo. Each platform must deploy **only its assigned subfolder**:

| Platform | Root / App Directory setting |
|----------|------------------------------|
| DigitalOcean App Platform | Source Directory: `01-digitalocean` |
| Vercel | Root Directory: `02-vercel` |
| Supabase | Deploy from `03-supabase` using Supabase CLI (Edge Function) |
| Railway | Root Directory: `04-railway` |
| Netlify | Base directory: `05-netlify` |
| Heroku | Deploy with `git subtree push --prefix 06-heroku heroku main` (paid plan) |
| AWS Elastic Beanstalk | Automated by `.github/workflows/deploy-eb.yml` (zips `07-aws-elastic-beanstalk/`) |
| AWS Amplify | App root / `appRoot`: `08-aws-amplify` |

## Security Policy

- **No secrets, tokens, passwords, API keys, or AWS credentials** are stored in this repository.
- `.env` files are ignored by `.gitignore`; only `.env.example` with empty variable names is committed.
- AWS credentials for the EB workflow must be configured as **GitHub Secrets/Variables** (never in code).
- After grading, review and clean up AWS/paid-platform resources to avoid unnecessary charges.

## Technical Report

- Modular source: `docs/sections/` (13 sections, English)
- Build command: `node scripts/build-report.mjs`
- Generated outputs:
  - `docs/paas-technical-report-uce.md`
  - `docs/paas-technical-report-uce.html` (print/export to PDF from browser)
  - `docs/report-for-word-export.md` (self-contained file to paste into ChatGPT/Claude/Gemini to generate a polished `.docx`)
- Optional local DOCX: `python scripts/build-docx.py` (requires `python-docx`)
- When the four teammates finish their English sections, one command (`node scripts/build-report.mjs`) regenerates `docs/paas-technical-report-uce.md`, `docs/paas-technical-report-uce.html`, and `docs/report-for-word-export.md` together.
- To also obtain the local Word base after that, run `python scripts/build-docx.py` (install once with `pip install python-docx`).
