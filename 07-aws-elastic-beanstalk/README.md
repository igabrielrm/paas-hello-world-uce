# 07 — AWS Elastic Beanstalk (Hello World)

Clean, minimal Node.js "Hello World" application for the PaaS group assignment.

## Platform
- **Platform:** AWS Elastic Beanstalk
- **Responsible:** Ioshua Gabriel Rosero Montaño (`igabrielrm`)
- **Type:** Node.js server (built-in `node:http`, zero external dependencies)
- **Deployment model:** Single environment (`main` / Production only)

## What this folder contains
- `server.js` — HTTP server (serves HTML + `/health` + `/api/info`)
- `app-config.json` — **single editable source of truth** for the 8 mandatory fields
- `styles.css` — sober dark theme with muted blue/slate accents
- `package.json` — Node >= 20, `start` and `check` scripts
- `.ebignore` — excludes docs/secrets/local files from the EB bundle

## Local run
```bash
cd 07-aws-elastic-beanstalk
npm run check
npm start
# http://localhost:8080
```

## Endpoints
- `GET /` — server-side rendered HTML with all 8 mandatory fields
- `GET /styles.css` — stylesheet
- `GET /health` — `200 OK` JSON (`status`, `platform`, `version`) for EB health checks
- `GET /api/info` — `200 OK` JSON with all 8 mandatory fields + `nodeVersion`, `uptimeSeconds`, `timestamp`

## Deploy with GitHub Actions (monorepo root workflow)
Deployment is automated by `../.github/workflows/deploy-eb.yml`.

### Required GitHub Secrets
- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`
- `AWS_SESSION_TOKEN` *(optional; required for AWS Academy Learner Lab temporary credentials)*
- `EB_S3_BUCKET` (S3 bucket used to store application bundles)

### Required GitHub Variables (or Secrets)
- `AWS_REGION` (default used by workflow if missing: `us-east-1`)
- `EB_APPLICATION_NAME`
- `EB_ENVIRONMENT_NAME` (the single EB environment name)

> Never commit real credential values. Configure them in GitHub repository settings.

### Setup steps
1. In AWS Elastic Beanstalk, create an **Application** and **one single web server environment** (Node.js platform, single instance or load-balanced as needed).
2. Create/choose an S3 bucket for EB application bundles.
3. In GitHub → Settings → Secrets and variables → Actions, add the secrets/variables listed above.
4. Push to `main` (or run the workflow manually via `workflow_dispatch`).
5. The workflow zips only `07-aws-elastic-beanstalk/` contents, uploads to S3, registers a new EB application version (`v1.0.0-<short-sha>`), and updates the single environment.
6. Verify the public URL, `/health`, and `/api/info`.

## Section 5.4 update validation (v1.0.0 → v1.1.0)
1. Edit `app-config.json`: change `"version"` to `"v1.1.0"` and update `lastUpdated`.
2. Commit and push to `main`.
3. Confirm GitHub Actions deploys a new EB application version and the public URL shows `v1.1.0`.
4. Check `/health` returns `"version": "v1.1.0"`.

## Cost and cleanup reminder
- Keep only **one** EB environment.
- After grading, terminate the EB environment / application and delete unused S3 bundles, load balancers, and related resources to avoid unnecessary AWS charges.
- No secrets or AWS credentials are stored in this repository.
