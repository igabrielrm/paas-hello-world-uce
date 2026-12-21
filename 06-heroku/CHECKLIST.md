# Checklist — 06 Heroku

## 8 mandatory fields (must be visible in English)
- [ ] Message: `Hello World!`
- [ ] `Central University of Ecuador (Universidad Central del Ecuador)`
- [ ] `Degree in Information Systems Engineering`
- [ ] `Subject: Web Programming`
- [ ] `[GROUP_NUMBER]` (use the shared placeholder/value)
- [ ] Full names of all 5 members
- [ ] Exact platform name: `Heroku`
- [ ] Application version: `v1.0.0` (editable in one line to `v1.1.0`)

> Canonical reference: `../shared/group-data.json`

## Section 5.4 validation milestones
- [ ] 1. Successful application deployment
- [ ] 2. Access the application via a public URL
- [ ] 3. Display of the message `Hello World!` with the 8 required fields
- [ ] 4. Modification of the source code (`v1.0.0` → `v1.1.0`)
- [ ] 5. Execution of a new deployment (`git subtree push --prefix 06-heroku heroku main`)
- [ ] 6. Verification of changes in the deployed application

## Required screenshots / evidence
- [ ] Heroku dashboard deploy success
- [ ] Public URL in browser showing all 8 fields (`v1.0.0`)
- [ ] Source code change diff/commit (`v1.1.0`)
- [ ] Redeploy evidence (`git subtree push`)
- [ ] Public URL showing `v1.1.0`
- [ ] Execution/deployment logs (`heroku logs --tail`)

## Deployment notes
- Paid Heroku plan is used (per assignment policy).
- Single environment (Production / `main`).
- No secrets in the repository.
