# 04 — Railway (Hello World)

**Responsible:** Brayann Rodrigo Sango Pilapaña  
**Platform:** Railway  
**Status:** Deployed (`v1.1.0`)  
**Public URL:** https://paas-hello-world-uce-production.up.railway.app

## Goal
Deploy a minimal "Hello World" application that displays the 8 mandatory fields (see `../shared/group-data.json`) using a **single Production environment**.

## Monorepo subfolder deployment (Railway)
1. Create a Railway account and a new project.
2. Connect your GitHub account and select the monorepo `paas-hello-world-uce`.
3. Add a new service from the repository and set **Root Directory** to `04-railway`.
4. Configure the runtime/build settings to match your clean implementation (keep dependencies minimal).
5. Ensure `main` deploys to one Production environment (no QA/preview environments required).
6. Generate the public domain/URL and verify the 8 mandatory fields.
7. Update the root `README.md` table and `docs/sections/05-implementation-and-deployment.md`.

## Required evidence (Section 5.4)
- Successful deploy, public URL, `Hello World!` with 8 fields, source change `v1.0.0` → `v1.1.0`, redeploy, verification, and logs.

## Security
- No secrets, tokens, passwords, or API keys in the repository.
