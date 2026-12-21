### 4.2 Vercel

**Responsible member:** Ioshua Gabriel Rosero Montaño (`igabrielrm`)  
**Application in this monorepo:** `02-vercel/` (clean static site, zero dependencies, no build step)

#### What is it?

Vercel is a cloud platform commonly described as a "Frontend Cloud" and classified here as Platform as a Service (PaaS) with integrated serverless/Fluid Compute capabilities. Its purpose is to build, deploy, and globally distribute modern web applications directly from Git repositories. Main features include Git-driven builds, immutable deployments, an Edge Network CDN with automatic HTTPS, preview URLs for pull requests, and on-demand compute for serverless functions and server-side rendering.

- **Cloud service model:** PaaS; it also incorporates Serverless (Function as a Service) and managed static hosting.
- **Supported languages/frameworks:** JavaScript/TypeScript ecosystem first; Next.js is the primary framework, with support for static sites and many frontend frameworks (React, Astro, Angular, Vue, Svelte, and others) through configurable builds.
- **Core services:** Git deployments, Edge Network/CDN, automatic TLS/SSL, serverless functions, environment variables, domains, analytics/observability integrations.
- **Official documentation:** See Section 11 (Vercel sources).

#### How does it work?

Vercel connects to a Git repository and triggers an isolated build for each push or pull request. The build installs dependencies, compiles the application, and produces immutable deployable output (static assets and, where applicable, serverless functions). Each deployment receives a unique URL; environment aliases point to deployments. In this group delivery the `main` branch is promoted to the **single Production environment**; no QA/Preview environment is used.

The Edge Network serves static assets close to the user, terminates HTTPS, applies routing rules, and forwards dynamic requests to the compute layer. Dynamic code runs on demand without server provisioning, and capacity follows request volume. Vercel abstracts servers, load balancing, SSL, builds, and scaling; the developer manages code, branches, and environment variables.

- **Infrastructure management:** Fully managed by Vercel; minimal resource visibility for the customer.
- **Scalability:** Global CDN plus on-demand serverless/Fluid Compute.
- **Git integration / CI/CD:** Native. Every push to `main` produces a new Production deployment automatically.
- **Environment variables:** Configured per environment in the Vercel dashboard; none are required for `02-vercel/`.
- **Security:** HTTPS by default, isolated builds, configurable security headers (included minimally in `vercel.json`). No secrets committed.
- **Plans and costs:** Hobby plan is free with quotas; Pro is paid and adds usage-based billing. Exact current limits/prices: [VERIFY OFFICIAL SOURCE/DATA: https://vercel.com/pricing and https://vercel.com/docs/limits].
- **Advantages:** Very fast setup, native GitHub CI/CD, automatic SSL/CDN, zero dependency app possible.
- **Disadvantages:** Less low-level control; less suitable for long-running servers or custom Docker; quotas on free plan.

#### Who uses this platform?

Vercel is widely used by frontend and full-stack teams that need fast delivery and global distribution. It is suitable for business marketing sites, academic demonstration projects, and Production frontends built with modern JavaScript frameworks.

- **Documented real use cases:** [VERIFY OFFICIAL CASE/SOURCE: confirm current customer stories on Vercel's official site before final submission]. The group's previous report did not include verifiable customer-story URLs in this environment.
- **Applicability:** Strong for the frontend of the course final project; acceptable for a minimal static "Hello World" (as implemented in `02-vercel/`); not intended for long-running JVM/backend processes.

#### How is deployment carried out?

1. **Creating and setting up an account:** Sign in at `https://vercel.com/` using a GitHub account.
2. **Creation of a project:** Select **Add New… → Project** and import `paas-hello-world-uce`.
3. **Repository configuration on GitHub:** Ensure the repository is accessible to the Vercel GitHub app and that `main` contains the clean `02-vercel/` code.
4. **Linking the repository to the platform:** Set **Root Directory = `02-vercel`** in the monorepo import wizard.
5. **Runtime environment configuration:** Framework Preset `Other`; no custom runtime needed for static HTML/CSS/JS.
6. **Configuration of dependencies and environment variables:** None required; do not add secrets.
7. **Build process configuration:** Leave Build Command and Output Directory empty (no build step).
8. **Execution of the deployment process:** Click **Deploy**; subsequent pushes to `main` trigger automatic Production deployments.
9. **Retrieving the public URL:** Copy the `*.vercel.app` URL from the deployment screen and record it as `[PENDING]` until deployed.
10. **Verification of the application's operation:** Open the public URL and confirm the 8 mandatory fields and `v1.0.0`.
11. **Application update through source code changes:** Edit `config.js` (`version: "v1.1.0"`), commit, push to `main`, and verify automatic redeployment.
12. **Viewing execution logs:** Open the deployment entry in the Vercel dashboard and review build/runtime logs; capture screenshots for Section 6.
