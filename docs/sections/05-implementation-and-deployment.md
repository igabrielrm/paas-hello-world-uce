## 5. Implementation and Deployment of Applications

### 5.1 Public URLs (Section 7.3 Compliance)

The following table contains exactly one public URL per platform, all marked `[PENDING]` until the group deploys each application. They must be verified before submission.

| Platform | Public URL of "Hello World" | Deployment Status |
|---|---|---|
| DigitalOcean App Platform | https://octopus-app-levwf.ondigitalocean.app | Deployed (`01-digitalocean/`, static `v1.1.0`) |
| Vercel | [PENDING] | Ready for deployment (`02-vercel/`) |
| Supabase | https://hrsptoewalpapirffblr.supabase.co/functions/v1/hello-world | Deployed (`03-supabase/`, Edge Function `v1.1.0`) |
| Railway | https://paas-hello-world-uce-production.up.railway.app | Deployed (`04-railway/`, Node.js `v1.1.0`) |
| Netlify | [PENDING] | Pending |
| Heroku | [PENDING] | Pending (paid plan) |
| AWS Elastic Beanstalk | [PENDING] | Ready for deployment (`07-aws-elastic-beanstalk/`) |
| AWS Amplify | https://paas-hello-world-uce.amplify.app | Deployed (`08-aws-amplify/`, static `v1.1.0`) |

### 5.2 Monorepo Strategy

The repository `paas-hello-world-uce/` is organized so that each platform deploys only its own subfolder. The canonical mandatory fields live in `shared/group-data.json`. The GitHub Actions workflow for Elastic Beanstalk sits at the repository root (`.github/workflows/deploy-eb.yml`) so it can package `07-aws-elastic-beanstalk/` precisely. Documentation is centralized under `docs/`, and report sections are split under `docs/sections/` so teammates can edit in parallel without Git conflicts.

All eight implementations use a single deployment environment (`main` / Production). No QA/Preview branches or dual-environment configuration are used in this group delivery.

### 5.3 Technical Overview of the Clean Applications

#### DigitalOcean App Platform (`01-digitalocean/`)

Pure static site with zero dependencies and no build step, mirroring the minimal architecture of `02-vercel/` and `08-aws-amplify/`. `index.html` contains all 8 mandatory fields as static fallback text. `config.js` is the single editable source of truth (`version: "v1.0.0"`), `app.js` synchronizes the DOM, and `styles.css` provides a dark theme with DigitalOcean blue accents (`#0080ff`). Deployment connects GitHub (`main`, single Production environment) with **Source Directory = `01-digitalocean`** on the Starter Static Site tier (`$0/month`).

#### Vercel (`02-vercel/`)

Pure static site with zero dependencies and no build step. `index.html` contains all 8 mandatory fields as fallback text so verification is possible without JavaScript. `config.js` is the single editable source of truth; `app.js` synchronizes the DOM with that configuration; `styles.css` provides a sober dark theme with muted blue/slate accents. `vercel.json` is minimal and contains no secrets or unnecessary rewrites. Deployment uses **Root Directory = `02-vercel`** and automatic Production builds from `main`.

#### AWS Elastic Beanstalk (`07-aws-elastic-beanstalk/`)

Pure Node.js server using only built-in `node:http`, `node:fs`, and `node:path`. `package.json` declares Node >= 20 and `start`/`check` scripts. `app-config.json` is the single source of truth for the 8 mandatory fields. `server.js` performs server-side rendering for `GET /`, serves `GET /styles.css`, exposes `GET /health` (`status: "UP"`) and `GET /api/info` (8 fields plus `nodeVersion`, `uptimeSeconds`, `timestamp`), and provides clean 404/500 handling. `.ebignore` excludes docs, secrets, and local artifacts. Deployment is automated through the root GitHub Actions workflow.

#### Supabase (`03-supabase/`)

Minimal HTTP Edge Function (`supabase/functions/hello-world/index.ts`) running on Supabase's Deno Edge Runtime with zero external dependencies. `APP_CONFIG` stores the 8 mandatory fields and `version` (`v1.0.0`) in a single editable object. The function serves a styled HTML page by default for browser verification and returns structured JSON when `?format=json` or `Accept: application/json` is requested.

#### Railway (`04-railway/`)

Pure Node.js HTTP server (`server.js`) using only built-in `node:http`, `node:fs`, and `node:path` modules, matching the zero-dependency architecture of `07-aws-elastic-beanstalk/`. `app-config.json` is the single editable source of truth for the 8 mandatory fields. The server binds to `0.0.0.0` and `process.env.PORT` and exposes `GET /`, `GET /styles.css`, `GET /health`, and `GET /api/info`. Deployment uses **Root Directory = `04-railway`** on `main` in a single Production environment.

#### AWS Amplify (`08-aws-amplify/`)

Pure static site with zero dependencies and no build step, mirroring the minimal architecture of `02-vercel/`. `index.html` contains all 8 mandatory fields as static fallback text. `config.js` is the single editable source of truth (`version: "v1.0.0"`), `app.js` synchronizes the DOM, and `styles.css` provides a dark theme with AWS amber accents. `amplify.yml` documents the monorepo build specification with `appRoot: 08-aws-amplify`. Deployment connects GitHub (`main`, single Production environment) with `AMPLIFY_MONOREPO_APP_ROOT=08-aws-amplify`.

### 5.4 Special Platform Notes

- **Supabase:** Supabase is a Backend as a Service (BaaS) rather than a general-purpose frontend/container PaaS. Therefore, the Hello World application is implemented as a **Supabase Edge Function HTTP endpoint** (`supabase/functions/hello-world/index.ts`) deployed with `--no-verify-jwt` so the public URL (`https://<project-ref>.supabase.co/functions/v1/hello-world`) can be verified directly in a browser without embedding API keys.
- **Heroku:** A **paid Heroku plan will be used** for this assignment. The monorepo is deployed with `git subtree push --prefix 06-heroku heroku main`, using `main` as the only environment. No alternative platform is considered.
- **AWS cost control:** Keep one EB environment; after grading, review and clean up AWS resources and paid-platform usage.
