# Contributing Guide (Team Workflow)

This repository is a monorepo for the PaaS group assignment. Each member owns specific folders and must contribute with their own Git author identity.

## 5-Step Workflow

1. **Clone and sync**
   ```bash
   git clone <REPO_URL>
   cd paas-hello-world-uce
   git pull origin main
   ```
   Configure your own Git identity (required as evidence of participation):
   ```bash
   git config user.name "Your Full Name"
   git config user.email "your-email@example.com"
   ```

2. **Add your clean code in your assigned folder only**
   - Work inside your assigned folder(s): `01-digitalocean/`, `03-supabase/`, `04-railway/`, `05-netlify/`, `06-heroku/`, or `08-aws-amplify/`.
   - Keep the app minimal and dependency-light.
   - Display all 8 mandatory fields in English (see `shared/group-data.json`).
   - Do **not** add secrets, tokens, passwords, or `.env` files.

3. **Complete your English report section**
   - Edit only your file in `docs/sections/04-research/` (e.g., `03-supabase.md`).
   - Follow the required 4 subsections: *What is it?*, *How does it work?*, *Who uses this platform?*, *How is deployment carried out?* (12 steps).
   - Add real, verifiable use cases and APA 7 references in `docs/sections/11-references.md` under your platform block.
   - Fill your platform column in `docs/sections/07-comparative-matrix.md` and your row/notes in `docs/sections/05-implementation-and-deployment.md` / `06-deployment-evidence.md`.

4. **Update status and regenerate the report**
   - Update your row in the root `README.md` table (Public URL, Deployment Type, Status).
   - When sections are ready, regenerate the consolidated report:
     ```bash
     node scripts/build-report.mjs
     ```
   - This regenerates `docs/paas-technical-report-uce.md`, `docs/paas-technical-report-uce.html`, and `docs/report-for-word-export.md` in one step.
   - When sections are finished, run `node scripts/build-report.mjs`; then run `python scripts/build-docx.py` only if a local Word base is needed (`pip install python-docx`).

5. **Commit and push with a clear message**
   ```bash
   git add .
   git commit -m "feat(03-supabase): add clean app and complete Supabase report section"
   git push origin main
   ```
   Use your own commits (do not commit on behalf of others).

## Rules

- English only inside the monorepo content (except official proper names).
- One single deployment environment per platform (`main` / Production).
- Keep all 8 mandatory fields visible (confirmed group: Group 5) and keep `v1.0.0` easy to bump to `v1.1.0` for the update/redeployment validation.
- No Render mention as a Heroku alternative (Heroku paid plan is used).
- Do not commit `referencias/`, `.docx` files, secrets, or generated credentials.
