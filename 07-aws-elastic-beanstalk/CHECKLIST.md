# Checklist — 07 AWS Elastic Beanstalk

## 8 mandatory fields (must be visible in English)
- [x] Message: `Hello World!`
- [x] `Central University of Ecuador (Universidad Central del Ecuador)`
- [x] `Degree in Information Systems Engineering` (displayed as `Information Systems Engineering`)
- [x] `Subject: Web Programming`
- [x] `[GROUP_NUMBER]` (single placeholder, replace when confirmed)
- [x] Full names of all 5 members
- [x] Exact platform name: `AWS Elastic Beanstalk`
- [x] Application version: `v1.0.0` (single line in `app-config.json`)

> Canonical reference: `../shared/group-data.json`

## Section 5.4 validation milestones
- [ ] Successful application deployment
- [ ] Access the application via a public URL
- [ ] Display of the message `Hello World!` with the 8 required fields
- [ ] Modification of the source code (`v1.0.0` → `v1.1.0` in `app-config.json`)
- [ ] Execution of a new deployment (automatic via GitHub Actions on `main`)
- [ ] Verification of changes in the deployed application (`/` and `/health` show `v1.1.0`)

## Required screenshots (evidence)
- [ ] EB environment healthy (Green/Ok) in AWS console
- [ ] GitHub Actions workflow run succeeded
- [ ] Public URL opened in browser showing all 8 fields (`v1.0.0`)
- [ ] Source code change (`v1.0.0` → `v1.1.0`)
- [ ] New deployment/version visible in EB
- [ ] Public URL showing `v1.1.0`
- [ ] EB logs / CloudWatch logs / GitHub Actions logs (execution logs)

## Deployment notes
- Single environment only (Production / `main`)
- Workflow: `../.github/workflows/deploy-eb.yml`
- No secrets in repo; use GitHub Secrets/Variables
- Verify and clean up AWS resources after grading
