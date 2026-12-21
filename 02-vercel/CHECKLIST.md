# Checklist — 02 Vercel

## 8 mandatory fields (must be visible in English)
- [x] Message: `Hello World!`
- [x] `Central University of Ecuador (Universidad Central del Ecuador)`
- [x] `Degree in Information Systems Engineering` (displayed as `Information Systems Engineering`)
- [x] `Subject: Web Programming`
- [x] `[GROUP_NUMBER]` (single placeholder, replace when confirmed)
- [x] Full names of all 5 members
- [x] Exact platform name: `Vercel`
- [x] Application version: `v1.0.0` (single line in `config.js`)

> Canonical reference: `../shared/group-data.json`

## Section 5.4 validation milestones
- [ ] Successful application deployment
- [ ] Access the application via a public URL
- [ ] Display of the message `Hello World!` with the 8 required fields
- [ ] Modification of the source code (`v1.0.0` → `v1.1.0` in `config.js`)
- [ ] Execution of a new deployment (automatic on `main`)
- [ ] Verification of changes in the deployed application

## Required screenshots (evidence)
- [ ] Vercel project/dashboard showing successful deployment
- [ ] Public URL opened in browser showing all 8 fields (`v1.0.0`)
- [ ] Source code change (`v1.0.0` → `v1.1.0`)
- [ ] Redeployment triggered by push to `main`
- [ ] Public URL showing `v1.1.0`
- [ ] Vercel deployment/build logs (execution logs)

## Deployment notes
- Root Directory: `02-vercel`
- Single environment: Production (`main`) only
- No secrets / no env vars required
