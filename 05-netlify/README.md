# 05 — Netlify (Hello World)

**Responsible:** Jhostin Anderson Molina Panchi  
**Platform:** Netlify  
**Status:** Pending (to be completed by the responsible member)

## Goal
Deploy a minimal "Hello World" application that displays the 8 mandatory fields (see `../shared/group-data.json`) using a **single Production environment**.

## Monorepo subfolder deployment (Netlify)
1. Create a Netlify account and select **Add new site → Import an existing project**.
2. Connect GitHub and select the monorepo `paas-hello-world-uce`.
3. Set **Base directory** to `05-netlify` (monorepo subfolder).
4. Configure build command and publish directory to match your clean static implementation.
5. Set branch to `main` (Production only; no separate preview/deploy environment required for this assignment).
6. Deploy and copy the public URL.
7. Update the root `README.md` table and `docs/sections/05-implementation-and-deployment.md`.

## Required evidence (Section 5.4)
- Successful deploy, public URL, `Hello World!` with 8 fields, source change `v1.0.0` → `v1.1.0`, redeploy, verification, and logs.

## Security
- No secrets, tokens, passwords, or API keys in the repository.
