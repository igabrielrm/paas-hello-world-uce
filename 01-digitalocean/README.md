# 01 — DigitalOcean App Platform (Hello World)

**Responsible:** Sebastián Ismael Escuntar Magno  
**Platform:** DigitalOcean App Platform  
**Status:** Pending (to be completed by the responsible member)

## Goal
Deploy a minimal "Hello World" application that displays the 8 mandatory fields (see `../shared/group-data.json`) using a **single Production environment**.

## Monorepo subfolder deployment (DigitalOcean)
1. Create a DigitalOcean account and open **App Platform**.
2. Click **Create App** → connect the GitHub repository `paas-hello-world-uce`.
3. Set **Source Directory** to `01-digitalocean` (monorepo subfolder).
4. Select the appropriate resource type (Static Site or Web Service) based on your clean implementation.
5. Set branch to `main` and enable autodeploy (or manual deploy) as a single Production environment.
6. Configure build/run commands only if needed (keep it minimal, no unnecessary dependencies).
7. Deploy and copy the public URL.
8. Update the root `README.md` table and `docs/sections/05-implementation-and-deployment.md`.

## Required evidence (Section 5.4)
- Successful deploy, public URL, `Hello World!` with 8 fields, source change `v1.0.0` → `v1.1.0`, redeploy, verification, and logs.

## Security
- No secrets, tokens, passwords, or API keys in the repository.
