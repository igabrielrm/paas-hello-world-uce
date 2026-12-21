# 06 — Heroku (Hello World)

**Responsible:** Jhostin Anderson Molina Panchi  
**Platform:** Heroku  
**Status:** Pending (to be completed by the responsible member)  
**Billing policy:** A **paid Heroku plan will be used** for this assignment.

## Goal
Deploy a minimal "Hello World" application that displays the 8 mandatory fields (see `../shared/group-data.json`) using a **single Production environment**.

## Monorepo subfolder deployment (Heroku)
Heroku deploys Git repositories; because this is a monorepo, you must push only this subfolder as the application root using `git subtree push --prefix 06-heroku`.

1. Create a Heroku account and ensure a **paid plan** is selected (as required by the assignment).
2. Install the Heroku CLI and log in locally (do not commit credentials).
3. Create a Heroku app: `heroku create <APP_NAME>`.
4. Add a clean implementation inside `06-heroku/` (include the files Heroku needs at the folder root, e.g., `package.json` + `server.js` or a static app according to your buildpack).
5. Deploy only this folder from the monorepo:
   ```bash
   git subtree push --prefix 06-heroku heroku main
   ```
6. Use `main` as the single Production environment (no QA/staging/review environment required).
7. Open the public URL and verify the 8 mandatory fields.
8. Update the root `README.md` table and `docs/sections/05-implementation-and-deployment.md`.

## Required evidence (Section 5.4)
- Successful deploy, public URL, `Hello World!` with 8 fields, source change `v1.0.0` → `v1.1.0`, redeploy, verification, and logs.

## Security and cost
- No secrets, tokens, passwords, or API keys in the repository.
- A paid Heroku plan is used; verify and remove the dyno/add-ons after grading to avoid charges.
