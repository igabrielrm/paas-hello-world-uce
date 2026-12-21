# 08 — AWS Amplify (Hello World)

**Responsible:** Fernando Santiago Lincango Callatasig  
**Platform:** AWS Amplify  
**Status:** Clean static app ready (`v1.0.0`) — awaiting Amplify Console monorepo connection (`appRoot: 08-aws-amplify`)

## Goal
Deploy a minimal "Hello World" application that displays the 8 mandatory fields (see `../shared/group-data.json`) using a **single Production environment**.

## Files in this folder
- `index.html` — Static HTML with all 8 mandatory fields as fallback text
- `config.js` — Single editable source of truth (`version: "v1.0.0"` → `"v1.1.0"`)
- `app.js` — Syncs the DOM with `APP_CONFIG`
- `styles.css` — Dark theme with AWS Amplify amber accents
- `amplify.yml` — Monorepo build specification (`appRoot: 08-aws-amplify`)

## Monorepo subfolder deployment (AWS Amplify)
1. Create an AWS account and open AWS Amplify Hosting.
2. Select **Host a web app → GitHub** and authorize the repository.
3. Select the monorepo `paas-hello-world-uce` and branch `main`.
4. Set **App root** / `appRoot` to `08-aws-amplify` (monorepo subfolder).
5. Configure build settings according to your minimal implementation (keep dependencies minimal; no secrets in config).
6. Deploy and copy the public URL.
7. Update the root `README.md` table and `docs/sections/05-implementation-and-deployment.md`.

## Required evidence (Section 5.4)
- Successful deploy, public URL, `Hello World!` with 8 fields, source change `v1.0.0` → `v1.1.0`, redeploy, verification, and logs.

## Security
- No secrets, tokens, passwords, or API keys in the repository.
- After grading, verify and clean up AWS resources to avoid unnecessary charges.
