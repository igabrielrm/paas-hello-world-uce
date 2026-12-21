### 4.3 Supabase

**Responsible member:** Brayann Rodrigo Sango Pilapaña  
**Application in this monorepo:** `03-supabase/` (HTTP Edge Function `hello-world` in TypeScript/Deno, zero external dependencies)

#### What is it?

Supabase is an open-source Backend as a Service (BaaS) platform built on top of PostgreSQL that provides developers with a managed Postgres database, authentication, instant auto-generated REST and GraphQL APIs, file storage, real-time subscriptions, vector embeddings (`pgvector`), and globally distributed **Edge Functions** powered by Deno. Within this comparative study, Supabase is evaluated as a BaaS/PaaS hybrid because, while its core product is managed backend infrastructure rather than arbitrary frontend hosting, its **Supabase Edge Functions** provide a serverless HTTP compute layer capable of serving web responses and APIs over public HTTPS endpoints.

- **Cloud service model:** Backend as a Service (BaaS) with integrated Serverless Function-as-a-Service (Edge Functions).
- **Supported languages/frameworks:** TypeScript and JavaScript (via the Deno runtime for Edge Functions); SQL/PLpgSQL for database logic; client SDKs for React, Next.js, Vue, Angular, Flutter, Swift, Kotlin, and Python.
- **Core services:** Managed PostgreSQL database, Supabase Auth (JWT/OAuth2), PostgREST Data API, Realtime WebSockets, Object Storage with CDN, and Deno-based Edge Functions.
- **Official documentation:** See Section 11 (Supabase sources).

#### How does it work?

Each Supabase project provisions an isolated PostgreSQL instance together with supporting backend services (Kong API Gateway, GoTrue Auth, PostgREST, Realtime, Storage, and the Edge Runtime). Edge Functions are written in TypeScript, bundled via the Supabase CLI (`supabase functions deploy`), and executed on demand at edge locations using the Deno runtime.

For this assignment, `03-supabase/supabase/functions/hello-world/index.ts` is deployed as a **single Production Edge Function** (`--no-verify-jwt` for public HTTP access) that returns an HTML page (or JSON via `?format=json`) containing `Hello World!` and all 8 mandatory fields.

- **Infrastructure management:** Fully managed by Supabase (database, API gateway, TLS certificates, and Edge Runtime); developers manage schema, SQL policies, and function code.
- **Scalability:** Edge Functions scale automatically per HTTP request across edge nodes; database compute scales vertically by selecting compute add-ons.
- **Git integration / CI/CD:** Supports GitHub integration (branching for Pro plans and GitHub Actions workflows using `supabase/setup-cli` and `supabase functions deploy`).
- **Environment variables:** Managed via Supabase Dashboard (*Edge Functions → Secrets*) or `supabase secrets set`; none are committed to the repository.
- **Security:** HTTPS enforced by default, Row Level Security (RLS) on PostgreSQL tables, and JWT verification enabled by default on Edge Functions (explicitly disabled with `--no-verify-jwt` only for this public Hello World endpoint).
- **Plans and costs:**
  - **Free Plan ($0/month):** Includes 500,000 Edge Function invocations/month, 500 MB database storage, 1 GB file storage, and 50,000 monthly active users (projects pause after 7 days of inactivity; max 150s wall-clock duration and 2s CPU time per worker).
  - **Pro Plan ($25/month):** Includes 2,000,000 Edge Function invocations/month ($2 per 1M additional invocations), 8 GB disk, 100 GB storage, no auto-pausing, and 400s max wall-clock duration.
- **Advantages:** Rapid backend + Edge Function setup, PostgreSQL power with RLS, generous Free tier, built-in Auth/Storage/Realtime, and standard Deno/Web APIs.
- **Disadvantages:** Not designed for hosting full-stack long-running servers (e.g., Spring Boot/Express monoliths) or multi-page static sites as its primary PaaS offering; Free tier projects pause after 7 days of inactivity.

#### Who uses this platform?

Supabase is widely adopted by startups, AI engineering teams, and SaaS companies that want managed PostgreSQL paired with serverless APIs and authentication without managing AWS RDS or custom backend boilerplate. It is well suited for academic prototypes, hackathon MVPs, and production SaaS backends.

- **Documented real use cases (official Supabase Customer Stories, `https://supabase.com/customers`):**
  1. **Resend:** Scaled from an early-stage Y Combinator startup to handling millions of daily emails and thousands of paying customers using Supabase Auth and managed PostgreSQL.
  2. **QA.tech:** Built an autonomous AI quality assurance platform relying on Supabase Database, Auth, Realtime, and Storage to scale agentic testing workloads for enterprise customers.
  3. **Firecrawl / Berri AI:** Migrated AI vector workloads to Supabase Vector (`pgvector`) on PostgreSQL to unify relational metadata and vector similarity search in one platform.
- **Applicability:** Strong fit as a managed PostgreSQL, Auth, Storage, or Edge Function complement in the course final project; not a replacement for the primary Java 21 / Spring Boot backend container.

#### How is deployment carried out?

**Technical justification (HTTP Edge Function):** Supabase is primarily a Backend as a Service (BaaS) rather than a traditional frontend/container PaaS. Implementing the Hello World application as an HTTP **Supabase Edge Function** (`supabase/functions/hello-world/index.ts`) provides a public HTTPS endpoint (`https://<project-ref>.supabase.co/functions/v1/hello-world`) that serves the 8 mandatory fields cleanly without requiring a separate hosting provider.

1. **Creating and setting up an account:** Sign up or sign in at `https://supabase.com/` using a GitHub account.
2. **Creation of a project:** Create a new project in the Supabase Dashboard (selecting organization, project name, database password, and region).
3. **Repository configuration on GitHub:** Place the clean Edge Function code inside `03-supabase/supabase/functions/hello-world/index.ts` in `paas-hello-world-uce` (`main` branch), without secrets or `.env` files.
4. **Linking the repository to the platform:** Authenticate the Supabase CLI locally (`supabase login`) and link the local directory to the remote project (`supabase link --project-ref <PROJECT_REF>`).
5. **Runtime environment configuration:** Edge Functions run on the **Deno** runtime (`import "jsr:@supabase/functions-js/edge-runtime.d.ts";` and `Deno.serve(...)`), requiring no Node.js `package.json` or server port binding.
6. **Configuration of dependencies and environment variables:** Zero external dependencies are used; `APP_CONFIG` holds the 8 mandatory fields directly in `index.ts`. No secret environment variables are required.
7. **Build process configuration:** No manual build step is required; the Supabase CLI automatically bundles TypeScript code during deployment.
8. **Execution of the deployment process:** Deploy to the single Production environment with `supabase functions deploy hello-world --no-verify-jwt`.
9. **Retrieving the public URL:** Copy the generated endpoint URL (`https://<project-ref>.supabase.co/functions/v1/hello-world`) from the CLI output or Supabase Dashboard (*Edge Functions*).
10. **Verification of the application's operation:** Open the public URL in a browser (HTML view) and append `?format=json` to verify `Hello World!`, all 8 mandatory fields, and `v1.0.0`.
11. **Application update through a source code change (`v1.0.0` → `v1.1.0`):** Edit `version: "v1.0.0"` to `"v1.1.0"` in `03-supabase/supabase/functions/hello-world/index.ts`, commit and push to `main`, redeploy with `supabase functions deploy hello-world --no-verify-jwt`, and verify `v1.1.0` at the public URL.
12. **Viewing execution logs:** Open **Edge Functions → hello-world → Logs** in the Supabase Dashboard (or run `supabase functions logs hello-world`) to inspect invocation status codes (`200 OK`) and structured JSON request logs; capture the 5 evidence screenshots for Section 6.
