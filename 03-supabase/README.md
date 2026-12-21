# 03 — Supabase (Hello World)

**Responsible:** Brayann Rodrigo Sango Pilapaña  
**Platform:** Supabase  
**Status:** Deployed (`v1.1.0`)  
**Public URL:** https://hrsptoewalpapirffblr.supabase.co/functions/v1/hello-world

## Goal
Deploy a minimal "Hello World" that displays the 8 mandatory fields (see `../shared/group-data.json`) using a **single deployment environment**.

## Technical justification (Supabase)
Supabase is primarily a Backend as a Service (BaaS). For this assignment, the "Hello World" is implemented as a **Supabase Edge Function (HTTP endpoint)** that returns the required message and all 8 mandatory fields (HTML or JSON, as documented). This mechanism is technically justified because Supabase does not primarily host arbitrary frontend static sites as its core PaaS product; Edge Functions provide a public HTTP endpoint suitable for deployment verification.

## Monorepo subfolder deployment (Supabase Edge Function)
1. Create a Supabase account and project.
2. Install Supabase CLI and authenticate locally (`supabase login`).
3. Place the clean function code inside `03-supabase/` (e.g., `supabase/functions/hello-world/index.ts`).
4. Configure the function to return the 8 mandatory fields in English.
5. Deploy with the CLI (single function/environment): `supabase functions deploy hello-world`.
6. Retrieve the public function URL and verify the response.
7. Update the root `README.md` table and `docs/sections/05-implementation-and-deployment.md` with the public URL and the technical justification.

## Required evidence (Section 5.4)
- Successful deploy, public URL, `Hello World!` with 8 fields, source change `v1.0.0` → `v1.1.0`, redeploy, verification, and logs.

## Security
- No secrets, tokens, passwords, or API keys in the repository. Use Supabase local env/CLI auth; do not commit credentials.
