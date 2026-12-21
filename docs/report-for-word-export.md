<!-- INSTRUCTIONS FOR THE AI THAT WILL GENERATE THE WORD DOCUMENT -->
# Technical instruction block: generate a polished Word (.docx) file

You are given a consolidated Markdown source for a university technical report. Produce a professionally formatted Microsoft Word .docx following these rules exactly:

1. Language: 100% English. Keep only the official proper name "Universidad Central del Ecuador" next to "Central University of Ecuador", and keep the proper names of students and the professor exactly as written.
2. Page setup: A4 or Letter, 2.5 cm margins on all sides, white background for print/PDF, legible Calibri or Segoe UI 10.5 pt body text.
3. Visual palette: academic navy #1B365D for main headings, slate blue #3B5B84 for subheadings and accents, neutral gray #C9D1DB for table borders and alternating light-gray table rows (#F2F5F9).
4. Cover page: institutional cover using the supplied UCE logo from docs/assets/uce-logo.png if available. No header and no page number on the cover. Start page numbering at 1 on the page after the cover.
5. From page 2 onward: add a discreet header with the short report title and enable automatic page numbers.
6. Insert an automatic Word Table of Contents (TOC) field covering the 13 report sections. Use Word heading styles so the TOC updates correctly.
7. The report must contain exactly these 13 sections in order: 1. Introduction; 2. Objectives; 3. Conceptual Framework on Platform as a Service (PaaS); 4. Research on the Eight Platforms; 5. Implementation and Deployment of Applications; 6. Graphical Evidence of the Deployment Process; 7. Comparative Matrix; 8. Selection and Justification of the Platform for the Final Project; 9. Conclusions; 10. Recommendations; 11. References; 12. Annexes; plus the institutional cover before section 1. Add logical page breaks before major sections.
8. Tables: repeat header rows (tblHeader) and prevent row splitting (cantSplit). Use dark navy header cells with white text and thin borders.
9. Section 7 (Comparative Matrix, 18 criteria x 8 platforms) must be placed on a landscape-oriented page so the matrix is legible. Restore portrait orientation afterwards.
10. In Section 6, convert every "[INSERT SCREENSHOT: ...]" placeholder into a real empty framed box with a dotted border, large enough to paste a screenshot inside Word. Do not invent screenshots.
11. In Section 11, apply APA 7th edition hanging indent of 1.27 cm to each reference paragraph (class apa-ref).
12. Keep all missing or unverified markers visible and highlighted for manual review: [PENDING], [TO COMPLETE], [VERIFY OFFICIAL SOURCE/DATA], [VERIFY OFFICIAL CASE/SOURCE], and [INSERT SCREENSHOT: ...]. Do not delete, guess, summarize, or replace them with invented data. The group identifier is confirmed as Group 5.
13. Do not mention Render anywhere. Heroku uses a paid plan only.
14. Do not add, infer, or include secrets, credentials, tokens, passwords, Account IDs, or API keys.
15. Preserve ALL consolidated content below without omitting, shortening, or summarizing any paragraph, table, list, reference, or placeholder.

<!-- END OF INSTRUCTIONS. BELOW IS THE FULL CONSOLIDATED REPORT CONTENT. -->

# Technical Report: Research, Implementation, and Deployment of Web Applications Using Platform as a Service (PaaS)

<div class="cover" data-cover="true">

<p class="cover-top">Central University of Ecuador (Universidad Central del Ecuador)</p>
<p class="cover-faculty">Faculty of Engineering and Applied Sciences</p>
<p class="cover-degree">Degree in Information Systems Engineering</p>

<h1 class="cover-title">Technical Report:<br />Research, Implementation, and Deployment of Web Applications Using Platform as a Service (PaaS)</h1>

<p class="cover-group">Group: 5</p>

<table class="cover-meta">
  <tbody>
    <tr><th>Subject</th><td>Web Programming</td></tr>
    <tr><th>Semester</th><td>Seventh</td></tr>
    <tr><th>Course</th><td>SI7-001</td></tr>
    <tr><th>Academic Period</th><td>2026-2027</td></tr>
    <tr><th>Professor</th><td>Eng. Juan Pablo Guevara Gordillo, MSc.</td></tr>
    <tr><th>Delivery</th><td>Monday, December 21, 2026 (16:00 ECT)</td></tr>
    <tr><th>Location</th><td>Quito, Ecuador</td></tr>
  </tbody>
</table>

<h2 class="cover-members-title">Group Members</h2>
<ol class="cover-members">
  <li>Sebastián Ismael Escuntar Magno</li>
  <li>Ioshua Gabriel Rosero Montaño</li>
  <li>Brayann Rodrigo Sango Pilapaña</li>
  <li>Jhostin Anderson Molina Panchi</li>
  <li>Fernando Santiago Lincango Callatasig</li>
</ol>

</div>

## 1. Introduction

This report documents the research, implementation, and deployment of a minimal "Hello World" web application on eight cloud platforms, with emphasis on the Platform as a Service (PaaS) model. It was developed for the *Web Programming* course (SI7-001, Seventh Semester, academic period 2026-2027) at the Central University of Ecuador (Universidad Central del Ecuador), Faculty of Engineering and Applied Sciences.

The assignment requires each group to investigate eight platforms, deploy one functional application per platform, and demonstrate a complete validation cycle: successful deployment, public access, display of the required information, a source-code change, redeployment, and verification of the change. A single deployment environment per platform (`main` / Production) is used for this delivery.

The report is organized into 13 sections: institutional cover, introduction, objectives, conceptual framework, research on the eight platforms, implementation and deployment, graphical evidence, comparative matrix, final-project platform selection, conclusions, recommendations, references, and annexes. Official technical documentation is prioritized in the references, and all missing or unverified data are explicitly marked with `[PENDING]`, `[TO COMPLETE]`, or `[VERIFY OFFICIAL SOURCE/DATA]` rather than invented. The group identifier is confirmed as Group 5.

Two applications were written from scratch for this monorepo: a zero-dependency static site for Vercel (`02-vercel/`) and a zero-dependency Node.js HTTP server for AWS Elastic Beanstalk (`07-aws-elastic-beanstalk/`). Both display the eight mandatory fields in English and keep the version in a single editable source so the update/redeployment validation can be performed by changing `v1.0.0` to `v1.1.0`.

## 2. Objectives

### 2.1 General Objective

To research, analyze, compare, and apply cloud service platforms—mainly under the Platform as a Service (PaaS) model—through the implementation and deployment of functional "Hello World" web applications, using a GitHub source repository, monorepo subfolder deployment strategies, and documented continuous integration/continuous deployment (CI/CD) mechanisms, in order to identify characteristics, advantages, limitations, and application possibilities for software project development.

### 2.2 Specific Objectives

1. Define and contrast PaaS with Infrastructure as a Service (IaaS), Backend as a Service (BaaS), Serverless computing, and managed hosting, including an operational responsibility table.
2. Research the eight assigned platforms: DigitalOcean App Platform, Vercel, Supabase, Railway, Netlify, Heroku, AWS Elastic Beanstalk, and AWS Amplify.
3. Document, for each platform, its definition, operation, target users, real use cases, and the complete deployment procedure in 12 steps.
4. Implement a clean, dependency-light "Hello World" application that displays the eight mandatory fields in English for each platform.
5. Deploy one single Production environment per platform from `main`, keeping all public URLs consolidated in one table.
6. Validate each deployment through the six milestones of Section 5.4, including the `v1.0.0` → `v1.1.0` source change and redeployment.
7. Build an 18-criterion × 8-platform comparative matrix and justify a final platform selection for the course project using technical, architectural, and economic criteria.
8. Apply a no-secrets security policy and provide reproducible verification commands and evidence slots for instructor review.

## 3. Conceptual Framework on Platform as a Service (PaaS)

Cloud service models differ by the layer of responsibility transferred to the provider. Infrastructure as a Service (IaaS) delivers virtualized compute, storage, and networking; the customer still manages the operating system, runtime, web server, scaling, and patching. Platform as a Service (PaaS) removes that operational burden by providing a managed runtime and deployment pipeline: the customer supplies code and configuration, while the provider provisions and operates the underlying resources. Backend as a Service (BaaS) supplies managed backend capabilities (databases, authentication, storage, serverless functions) through APIs. Serverless computing (Function as a Service) executes discrete functions on demand with no server management by the customer. Managed hosting is the broadest category and can include static hosting or managed web servers with fewer platform abstractions.

A single platform can combine models: Vercel is PaaS-oriented with integrated serverless functions and frontend cloud capabilities; Supabase is primarily BaaS with Edge Functions; AWS Elastic Beanstalk is PaaS on top of AWS IaaS resources; Netlify and AWS Amplify combine managed static hosting with serverless/back-end integrations.

### 3.1 Operational Responsibility by Layer

The following table adapts the operational responsibility comparison from the group's previous technical report and aligns it with the assignment's conceptual-framework requirement.

| Layer | IaaS (AWS EC2) | AWS Elastic Beanstalk (PaaS) | Vercel (Frontend Cloud / PaaS) |
|---|---|---|---|
| Physical hardware and virtualization | Provider | Provider | Provider |
| Operating system and patching | Customer | Shared (managed platform updates) | Platform |
| Runtime / web server | Customer | Platform (selected runtime) | Platform (build runtime) |
| Load balancing and routing | Customer | Platform-provisioned (ELB/ALB) | Platform (Edge Network) |
| Automatic scaling | Customer | Shared (policies defined by customer) | Platform |
| TLS certificates | Customer | Shared (ACM + load balancer) | Platform (automatic) |
| Build and deployment | Customer | Shared (EB versions; pipeline configured by user) | Platform (Git-driven) |
| Resource visibility and control | Full | Full (resources remain in the customer's AWS account) | Minimal (fully managed) |

**Key takeaway.** Vercel maximizes abstraction and minimizes operational effort at the cost of low-level control. Elastic Beanstalk occupies an intermediate point: it automates provisioning and deployment while leaving AWS resources visible and configurable in the customer's account. Pure IaaS (EC2) offers maximum control with the full operational burden.

[VERIFY OFFICIAL SOURCE/DATA: confirm current plan quotas, pricing, and feature names for each platform before final submission using the official sources listed in Section 11.]

## 4. Research on the Eight Platforms

### 4.1 DigitalOcean App Platform

**Responsible member:** Sebastián Ismael Escuntar Magno  
**Application in this monorepo:** `01-digitalocean/` (clean static site, zero dependencies, no build step)

#### What is it?

DigitalOcean App Platform is a fully managed Platform as a Service (PaaS) offering from DigitalOcean designed to build, deploy, and scale web applications, APIs, static sites, and background workers directly from source repositories or container registries without manual server provisioning. Its main features include Git-driven CI/CD, automatic TLS/HTTPS certificates, a built-in global CDN for static assets, managed environment variables, horizontal and vertical scaling, and native integration with DigitalOcean Managed Databases.

- **Cloud service model:** Fully managed PaaS (with static site CDN hosting and containerized services/workers).
- **Supported languages/frameworks:** Node.js, Python, Go, PHP, Ruby, .NET, static HTML/CSS/JS, frontend frameworks (React, Next.js, Vue, Astro), and custom Dockerfiles / container images.
- **Core services:** Git-based builds (`buildpacks` and Dockerfile), static site hosting with global CDN, web services, background workers, scheduled jobs, automatic SSL/HTTPS, environment variables/secrets, and Managed Databases integration (PostgreSQL, MySQL, Redis, MongoDB).
- **Official documentation:** See Section 11 (DigitalOcean App Platform sources).

#### How does it work?

DigitalOcean App Platform connects to a GitHub, GitLab, or Bitbucket repository (or a container registry such as DOCR/Docker Hub). On every push to the configured branch (`main` in this single-environment delivery), App Platform clones the repository into `/workspace`, scopes the component to its configured **Source Directory** (`01-digitalocean` in this monorepo), detects or runs the configured build strategy, and publishes the resulting static assets to DigitalOcean's global CDN or runs containers behind managed load balancers with automatic HTTPS.

The platform abstracts virtual machines, operating system patching, reverse proxies, TLS certificates, and deployment rollouts. The developer manages application code, component specifications (`app.yaml` or UI settings), and environment variables.

- **Infrastructure management:** Fully managed by DigitalOcean; no Droplets or OS administration required by the developer.
- **Scalability:** Global edge CDN for static sites; vertical instance sizing (CPU/RAM) and horizontal container replicas for paid Web Services and Workers.
- **Git integration / CI/CD:** Native GitHub integration with automatic deployment on push to `main` (`deploy_on_push: true`).
- **Environment variables:** Managed in the App Platform console or App Spec per component; none are required for `01-digitalocean/`.
- **Security:** Automatic Let's Encrypt HTTPS/TLS, DDoS protection at the edge, isolated build/runtime environments, encrypted environment secrets, and no secrets committed to the repository.
- **Plans and costs:**
  - **Free / Starter (Static Sites):** `$0/month` for up to 3 static-site-only apps, including 1 GiB outbound transfer per app/month (`$0.02/GiB` overage), HTTPS, and global CDN. Account verification requires a valid payment method.
  - **Paid plans:** Additional static apps cost `$3/month`; dynamic Web Services, Workers, and Jobs start at `$5/month` (512 MB RAM, 1 Shared vCPU, 50 GB bandwidth), with Managed Databases starting around `$7–$15/month`.
- **Advantages:** Simple Git-to-production workflow, `$0/month` tier for static sites, clear monorepo `Source Directory` support, predictable container pricing, and easy integration with DigitalOcean Managed Databases.
- **Disadvantages:** Free tier applies exclusively to static sites (no free backend containers); requires payment method verification on signup; less granular OS-level control than Droplets or Kubernetes (DOKS).

#### Who uses this platform?

DigitalOcean App Platform is widely used by startups, small-to-medium businesses (SMBs), SaaS teams, and independent developers who want predictable pricing and minimal DevOps overhead. It fits business web portals, API backends, rapid academic prototypes, and multi-component production applications.

- **Documented real use cases:**
  1. **Adeva:** Global developer talent network that migrated to DigitalOcean App Platform to automate deployments directly from GitHub and reduce infrastructure management overhead and cloud costs (DigitalOcean Customer Stories).
  2. **Tabya:** European construction-tech SaaS company that transitioned from self-hosted infrastructure to App Platform and DigitalOcean Managed Databases to accelerate feature delivery and ensure high availability (DigitalOcean Customer Stories).
  3. **Payload:** Developer-first headless CMS and application framework that uses App Platform with Dockerfile/API-driven deployments to streamline infrastructure maintenance (DigitalOcean Customer Stories).
- **Applicability:** Ideal for hosting static frontends (`$0/month`) or containerized backend APIs (`$5/month+`) in business, academic, and production environments without managing servers directly.

#### How is deployment carried out?

1. **Creating and setting up an account:** Register or sign in at `https://cloud.digitalocean.com/` and complete payment-method verification (required even for the `$0/month` static site tier).
2. **Creation of a project:** Select an existing project or create a new project in the DigitalOcean Control Panel, then open **App Platform → Create App**.
3. **Repository configuration on GitHub:** Ensure `igabrielrm/paas-hello-world-uce` has the clean `01-digitalocean/` folder on the `main` branch with `index.html` at its root.
4. **Linking the repository to the platform:** Choose **GitHub** as the source provider, authorize the repository, select branch `main`, and set **Source Directory** to `01-digitalocean`.
5. **Runtime environment configuration:** Confirm the resource type is **Static Site** (Starter `$0.00/mo`) so no paid container is provisioned.
6. **Configuration of dependencies and environment variables:** No external dependencies or environment variables are required for the zero-dependency static site (`01-digitalocean/`).
7. **Build process configuration:** Leave **Build Command** and **Run Command** empty (pure static HTML/CSS/JS served directly from `01-digitalocean/`).
8. **Execution of the deployment process:** Review the summary (`$0.00/month`) and click **Create Resources** to start the initial Production deployment from `main`.
9. **Retrieving the public URL:** Once the status becomes **Active / Live**, copy the generated `https://*.ondigitalocean.app` URL from the **Overview** tab.
10. **Verification of the application's operation:** Open the public URL in a browser and confirm `Hello World!`, all 8 mandatory fields, and `v1.0.0`.
11. **Application update through a source code change (`v1.0.0` → `v1.1.0`):** Update `version` in `01-digitalocean/config.js` (and fallback text in `01-digitalocean/index.html`) from `v1.0.0` to `v1.1.0`, commit with your Git author, and push to `main` to trigger automatic redeployment.
12. **Viewing execution logs:** Open the **Activity** and **Build Logs / Runtime Logs** tabs in App Platform to verify the successful redeployment and capture the 5 combined screenshots for Section 6.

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

### 4.4 Railway

**Responsible member:** Brayann Rodrigo Sango Pilapaña  
**Application in this monorepo:** `04-railway/` (clean Node.js HTTP server, zero external dependencies)

#### What is it?

Railway is a modern cloud Platform as a Service (PaaS) designed to build, deploy, and scale backend services, full-stack web applications, cron jobs, and managed databases directly from GitHub repositories or Dockerfiles. Its primary goal is to eliminate infrastructure boilerplate (VPCs, load balancers, reverse proxies, and TLS setup) while offering container-level flexibility and automatic builds via Railpack/Nixpacks.

- **Cloud service model:** Container-based Platform as a Service (PaaS) with managed databases and volume storage.
- **Supported languages/frameworks:** Language- and framework-agnostic via Railpack/Nixpacks and custom Dockerfiles; first-class support for Node.js, Python, Java (Spring Boot), Go, Rust, Ruby, PHP, and static sites.
- **Core services:** GitHub-driven builds, private networking between services, managed databases (PostgreSQL, MySQL, Redis, MongoDB), persistent volumes, automatic HTTPS domains, and centralized build/runtime logs.
- **Official documentation:** See Section 11 (Railway sources).

#### How does it work?

When connected to a GitHub repository, Railway monitors pushes to the configured branch (`main`) and automatically detects the application runtime (or uses a `Dockerfile` / `package.json` `start` script). It builds an OCI container image, injects environment variables (including `PORT`), and deploys the service to a managed runtime behind an automatic HTTPS proxy.

For this assignment, `04-railway/` is configured as a monorepo subfolder service (**Root Directory = `04-railway`**) running a zero-dependency Node.js server (`server.js`) that reads `app-config.json` and exposes `/`, `/health`, and `/api/info` in a **single Production environment**.

- **Infrastructure management:** Fully managed by Railway (container scheduling, TLS termination, reverse proxy, private networking, and zero-downtime rollouts).
- **Scalability:** Vertical scaling up to 48 vCPU / 48 GB RAM on Hobby (and higher on Pro) plus horizontal replicas; usage-based billing measures active CPU/RAM consumption.
- **Git integration / CI/CD:** Native GitHub integration. Every push to `main` touching `04-railway/` triggers an automatic Production build and redeployment.
- **Environment variables:** Managed per service in the Railway Dashboard (*Variables* tab); Railway automatically provides `PORT`, and no secrets are stored in the repository.
- **Security:** Automatic HTTPS/TLS, isolated service containers, private internal networking (`*.railway.internal`), and configurable workspace spending limits.
- **Plans and costs:**
  - **Free Plan ($0/month):** $5/month in free usage credits (no credit card required), 1 project, up to 3 services (max 1 vCPU / 0.5 GB RAM per service); services sleep when idle and wake on incoming requests.
  - **Hobby Plan ($5/month):** Includes $5 of monthly usage credit; always-on services (do not sleep), up to 50 projects/services.
  - **Pro Plan ($20/month per workspace):** Includes $20 of monthly usage credit, 99.99% availability target, 30-day log retention, and unlimited workspace seats. Overages are billed by active usage ($10/GB RAM/month, $20/vCPU/month, $0.05/GB egress).
- **Advantages:** Effortless monorepo subfolder deployment (`Root Directory`), supports long-running servers (Node.js, Spring Boot, Docker) and databases in one canvas, fast GitHub auto-deploys, and transparent usage-based pricing.
- **Disadvantages:** Free tier services sleep when idle (causing cold-start latency on first request); costs can grow if heavy workloads exceed included monthly credits without a configured usage limit.

#### Who uses this platform?

Railway is used by startups, AI agent platforms, and engineering teams migrating away from complex AWS/Kubernetes setups to ship backend services and databases faster. It is ideal for academic full-stack projects, microservices, and production web APIs.

- **Documented real use cases (official Railway Customer Stories, `https://railway.com/customers` and `https://blog.railway.com/`):**
  1. **G2X:** Cut infrastructure costs by 87% and deployed software 7x faster after migrating their federal contractor platform from a major hyperscale cloud provider to Railway.
  2. **HR.com:** Migrated a 27-year-old community platform serving 2 million members from AWS to Railway to simplify operations and speed up deployments.
  3. **Bilt:** Uses Railway to power marketing engineering workloads handling high-concurrency traffic (1,500+ requests per second with sub-50ms response times).
- **Applicability:** Strong fit for the course final project's backend services (Spring Boot APIs, Node.js workers, and managed MySQL/MongoDB/Redis databases) as well as this minimal Node.js Hello World.

#### How is deployment carried out?

1. **Creating and setting up an account:** Sign in at `https://railway.com/` using a GitHub account.
2. **Creation of a project:** Click **New Project → Deploy from GitHub repo** and select `paas-hello-world-uce`.
3. **Repository configuration on GitHub:** Ensure `04-railway/` on `main` contains `package.json`, `server.js`, `app-config.json`, and `styles.css`.
4. **Linking the repository to the platform:** In the service **Settings → Source**, set **Root Directory = `04-railway`** and branch = `main` (single Production environment).
5. **Runtime environment configuration:** Railway automatically detects Node.js (`>=20.0.0` from `package.json` `engines`) and binds the HTTP server to `process.env.PORT` on `0.0.0.0`.
6. **Configuration of dependencies and environment variables:** Zero external npm dependencies are required; Railway injects `PORT` automatically. No secrets are needed.
7. **Build process configuration:** No custom build step is required; Railway uses `npm start` (`node server.js`) as the start command.
8. **Execution of the deployment process:** Trigger the initial deploy; subsequent pushes to `main` redeploy automatically.
9. **Retrieving the public URL:** Go to **Settings → Networking → Generate Domain** to obtain the public `*.up.railway.app` URL.
10. **Verification of the application's operation:** Open the public URL in a browser and check `/health` and `/api/info` to confirm `Hello World!`, all 8 mandatory fields, and `v1.0.0`.
11. **Application update through a source code change (`v1.0.0` → `v1.1.0`):** Edit `"version": "v1.0.0"` to `"v1.1.0"` in `04-railway/app-config.json`, commit, and push to `main` to trigger automatic redeployment, then verify `v1.1.0` at the public URL.
12. **Viewing execution logs:** Open the service **Deployments → View Logs** (Build Logs and Deploy/HTTP Logs) in the Railway Dashboard to verify startup and `GET /` request logs; capture the 5 evidence screenshots for Section 6.

### 4.5 Netlify

**Responsible member:** Jhostin Anderson Molina Panchi  
**Status:** [TO COMPLETE: Jhostin Anderson Molina Panchi]

#### What is it?

[TO COMPLETE: definition, purpose and main features, cloud service model, supported languages/frameworks, core services. Use official sources in Section 11.]

#### How does it work?

[TO COMPLETE: architecture, infrastructure management, scalability, Git integration, environment variables, security, CI/CD, free/paid plans and costs, advantages and disadvantages.]

#### Who uses this platform?

[TO COMPLETE: companies/organizations plus three documented real use cases, and applicability across business, academic, and production settings. Mark any unconfirmed case as [VERIFY OFFICIAL CASE/SOURCE].]

#### How is deployment carried out?

[TO COMPLETE: describe the exact 12 steps below with technical explanations and screenshots.]

1. Creating and setting up an account.
2. Creation of a project.
3. Repository configuration on GitHub.
4. Linking the repository to the platform.
5. Runtime environment configuration.
6. Configuration of dependencies and environment variables.
7. Build process configuration.
8. Execution of the deployment process.
9. Retrieving the public URL.
10. Verification of the application's operation.
11. Application update through a source code change (`v1.0.0` → `v1.1.0`).
12. Viewing execution logs.

### 4.6 Heroku

**Responsible member:** Jhostin Anderson Molina Panchi  
**Status:** [TO COMPLETE: Jhostin Anderson Molina Panchi]  
**Billing note:** A paid Heroku plan will be used for this assignment. Do not mention alternative hosting services in this section.

#### What is it?

[TO COMPLETE: definition, purpose and main features, cloud service model, supported languages/frameworks, core services. Use official sources in Section 11.]

#### How does it work?

[TO COMPLETE: architecture, infrastructure management, scalability, Git integration, environment variables, security, CI/CD, paid plans and costs, advantages and disadvantages.]

#### Who uses this platform?

[TO COMPLETE: companies/organizations plus three documented real use cases, and applicability across business, academic, and production settings. Mark any unconfirmed case as [VERIFY OFFICIAL CASE/SOURCE].]

#### How is deployment carried out?

[TO COMPLETE: describe the exact 12 steps below with technical explanations and screenshots. Include `git subtree push --prefix 06-heroku heroku main` and the paid-plan setup.]

1. Creating and setting up an account (paid plan).
2. Creation of a project (Heroku app).
3. Repository configuration on GitHub.
4. Linking the repository to the platform.
5. Runtime environment configuration (buildpack).
6. Configuration of dependencies and environment variables.
7. Build process configuration.
8. Execution of the deployment process.
9. Retrieving the public URL.
10. Verification of the application's operation.
11. Application update through a source code change (`v1.0.0` → `v1.1.0`).
12. Viewing execution logs (`heroku logs --tail`).

### 4.7 AWS Elastic Beanstalk

**Responsible member:** Ioshua Gabriel Rosero Montaño (`igabrielrm`)  
**Application in this monorepo:** `07-aws-elastic-beanstalk/` (Node.js, built-in modules only)

#### What is it?

AWS Elastic Beanstalk is the AWS Platform as a Service (PaaS) for deploying and scaling web applications. It orchestrates standard AWS resources on behalf of the user rather than hosting the application as an opaque service. Its purpose is to reduce operational work while keeping AWS resources visible and configurable.

- **Cloud service model:** PaaS built on IaaS resources; can also support containerized workloads.
- **Supported languages/frameworks:** Java, .NET, Node.js, PHP, Ruby, Python, Go, and Docker-based platforms.
- **Core services orchestrated:** Amazon EC2 (compute), Elastic Load Balancing (ALB/NLB), Auto Scaling, Amazon S3 (application bundles), Amazon CloudWatch (metrics/logs), VPC, IAM, and ACM for TLS.
- **Conceptual objects:** An *application* contains one or more *application versions* (ZIP bundles in S3); a version is deployed to an *environment*, which is an independent set of AWS resources. This delivery uses **one single environment** (Production) only.
- **Official documentation:** See Section 11 (AWS Elastic Beanstalk sources).

#### How does it work?

Elastic Beanstalk provisions and manages the underlying infrastructure while exposing it in the customer's AWS account. The platform selects a runtime/environment configuration, deploys the uploaded bundle, monitors health, and can scale instances according to configured policies. Unlike Vercel, the user retains visibility and responsibility for the AWS resources created.

- **Architecture:** EC2 instances managed by EB, optional load balancer, Auto Scaling group, S3 source bundles, CloudWatch alarms/logs.
- **Infrastructure management:** Shared; EB automates provisioning and deployments, the customer configures policies and owns the resources.
- **Scalability:** Auto Scaling driven by CloudWatch metrics and policies.
- **Git integration / CI/CD:** Not push-to-deploy by itself. In this monorepo, `.github/workflows/deploy-eb.yml` implements GitHub Actions → S3 → EB on pushes to `main` (single environment).
- **Environment variables:** Environment properties configured in EB; none are required by the clean app.
- **Security:** IAM credentials are held as GitHub Secrets/Variables (never in code); VPC/security groups and HTTPS via ACM can be configured for the environment.
- **Plans and costs:** EB itself has no platform fee; the customer pays for underlying AWS resources (EC2, ALB, EBS, S3, CloudWatch, optionally RDS). Exact current prices: [VERIFY OFFICIAL SOURCE/DATA: https://aws.amazon.com/elasticbeanstalk/pricing/].
- **Advantages:** Runtime flexibility, Docker support, AWS integration, resource visibility, free orchestration layer.
- **Disadvantages:** More setup (IAM, S3, pipeline), always-on resources can accrue cost, slower than static hosting for simple sites.

#### Who uses this platform?

Elastic Beanstalk fits teams that want managed deployment of web applications on AWS without manually assembling EC2, load balancers, and Auto Scaling groups. It is suitable for business web services, academic demonstrations of managed AWS deployment, and Production backend applications that benefit from AWS VPC/IAM integration.

- **Documented real use cases:** [VERIFY OFFICIAL CASE/SOURCE: confirm current customer stories on AWS official pages before final submission]. The group's previous report did not include verifiable customer-story URLs in this environment.
- **Applicability:** Good for Java/Spring Boot backends; acceptable for the clean Node.js "Hello World" in this assignment; less suitable than S3+CloudFront for purely static frontend hosting.

#### How is deployment carried out?

1. **Creating and setting up an account:** Create an AWS account and an IAM user/role with permissions for EB, S3, and CloudWatch. For AWS Academy Learner Lab, use temporary credentials including `AWS_SESSION_TOKEN`.
2. **Creation of a project:** In the EB console, create an **Application** and one **web server environment** with a Node.js platform (single Production environment).
3. **Repository configuration on GitHub:** Store this monorepo with the workflow at the root and the app in `07-aws-elastic-beanstalk/`.
4. **Linking the repository to the platform:** Configure GitHub Secrets/Variables (`AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, optional `AWS_SESSION_TOKEN`, `EB_S3_BUCKET`, `EB_APPLICATION_NAME`, `EB_ENVIRONMENT_NAME`, optional `AWS_REGION`) and use `.github/workflows/deploy-eb.yml`.
5. **Runtime environment configuration:** Node.js >= 20 (declared in `package.json`); server listens on `process.env.PORT || 8080` and host `0.0.0.0`.
6. **Configuration of dependencies and environment variables:** None; the app uses built-in Node.js modules only.
7. **Build process configuration:** The workflow creates a ZIP of `07-aws-elastic-beanstalk/` excluding docs, `node_modules/`, `.env*`, and `*.zip`. No npm install is needed.
8. **Execution of the deployment process:** Push to `main` (or use `workflow_dispatch`); the workflow uploads the ZIP to S3, registers a version `hello-world-eb-v1.0.0-<short-sha>`, and updates the single EB environment.
9. **Retrieving the public URL:** Copy the environment CNAME (`*.elasticbeanstalk.com`) and record it as `[PENDING]` until deployed.
10. **Verification of the application's operation:** Open `/`, `/health`, and `/api/info`; confirm 8 mandatory fields, `status: "UP"`, and `v1.0.0`.
11. **Application update through source code changes:** Change `version` in `app-config.json` to `v1.1.0`, commit, push to `main`, and verify `/` and `/health` show `v1.1.0`.
12. **Viewing execution logs:** Review GitHub Actions logs and EB/CloudWatch logs; capture screenshots for Section 6.

### 4.8 AWS Amplify

**Responsible member:** Fernando Santiago Lincango Callatasig  
**Status:** Deployed (`v1.1.0`) — https://paas-hello-world-uce.amplify.app

#### What is it?

AWS Amplify is a fully managed full-stack web and mobile application platform provided by Amazon Web Services (AWS). It combines **Amplify Hosting** (managed CI/CD, global CDN delivery, HTTPS, and server-side rendering compute) with backend building blocks such as authentication (Amazon Cognito), APIs (AWS AppSync / GraphQL or REST), file storage (Amazon S3), and serverless functions (AWS Lambda).

- **Cloud service model:** Platform as a Service (PaaS) / Frontend & Full-Stack Cloud built on top of AWS managed infrastructure (CloudFront CDN, S3, Lambda, Cognito, AppSync).
- **Purpose and main features:** Rapidly build, deploy, and host static single-page applications (SPAs), server-side rendered (SSR) web apps, and cross-platform mobile backends from a Git repository with minimal operational overhead.
- **Supported languages and frameworks:** JavaScript and TypeScript (primary for web), HTML/CSS static sites, plus mobile/cross-platform SDKs (iOS/Swift, Android/Kotlin, Flutter, React Native). Supported web frameworks include React, Next.js, Vue, Nuxt, Angular, Svelte, Astro, and plain static sites.
- **Core services:** Amplify Hosting (Git-based CI/CD and CloudFront CDN), Amplify Gen 2 / Backend (TypeScript-first infrastructure definition), Auth (Cognito), Data/API (AppSync + DynamoDB), and Storage (S3).

#### How does it work?

- **Architecture:** AWS Amplify Hosting connects directly to a Git repository (such as GitHub). On each push to the configured branch (`main`), Amplify spins up a managed build container, executes the build specification (`amplify.yml`), packages the build artifacts, and distributes them globally through Amazon CloudFront with managed TLS/HTTPS certificates.
- **Infrastructure management and scalability:** Developers do not provision EC2 instances, load balancers, or web servers. Static assets scale automatically via the global CDN, while SSR workloads (e.g., Next.js) run on managed serverless compute that scales with incoming request volume.
- **Git integration and monorepo support:** Amplify natively integrates with GitHub, GitLab, Bitbucket, and AWS CodeCommit. For monorepos, Amplify uses the **`appRoot`** property in `amplify.yml` (matched by the `AMPLIFY_MONOREPO_APP_ROOT` environment variable in the Amplify Console) so a single repository can deploy an isolated subfolder (`08-aws-amplify/`).
- **Environment variables and security:** Runtime and build-time environment variables are managed inside the Amplify Console rather than committed to source control. Traffic is served over HTTPS by default, access control can integrate with AWS IAM and Amazon Cognito, and custom headers/redirects can be configured for security hardening.
- **CI/CD:** Every push to `main` automatically triggers a new build, deployment, and atomic publish in the single Production environment. Build phases (`preBuild`, `build`, `artifacts`, `cache`) are declared in `amplify.yml`.
- **Free/paid plans and costs:** Under the AWS Free Tier (first 12 months for new AWS accounts), Amplify Hosting provides **1,000 build minutes/month**, **5 GB** hosting storage/month, and **15 GB** data transfer served/month, plus **500,000** SSR requests/month and **100 GB-hours** SSR compute duration/month. Beyond the free tier, standard pay-as-you-go rates apply: approximately **$0.01/build minute** (standard build instance), **$0.023/GB-month** hosting storage, **$0.15/GB** data served, **$0.30/million** SSR requests, and **$0.20/GB-hour** SSR duration. AWS also offers fixed monthly plans (Basic at $0, Pro, and Pro Plus) with included allowances. Costs may vary slightly by AWS Region; verify current rates on the official AWS Amplify Pricing page.
- **Advantages:** Fast Git-to-URL workflow; native global CDN and HTTPS; straightforward monorepo support via `appRoot`; tight integration with the AWS ecosystem (Cognito, S3, AppSync, DynamoDB, CloudWatch); zero server patching required for static and SSR frontends.
- **Disadvantages:** Tighter coupling to AWS IAM/account billing; pay-as-you-go bandwidth and build minutes can grow if traffic or build frequency spikes; less suitable as a direct host for long-running traditional monoliths (e.g., persistent Java/Spring Boot servers) compared to Elastic Beanstalk, Railway, or Docker containers.

#### Who uses this platform?

AWS Amplify is used across enterprise retail, consumer media, academic research, startups, and production SaaS teams that need rapid web/mobile delivery backed by AWS infrastructure.

Three documented real-world use cases (from official AWS sources):

1. **Neiman Marcus (Luxury Retail — "Connect" Digital Selling App):** Neiman Marcus used AWS Amplify with a serverless architecture to build and launch its digital clienteling and selling application (*Connect*) for sales associates during the COVID-19 pandemic. According to the official AWS case study, Amplify helped accelerate speed to market by **at least 50%** and reduced build costs by **90%** compared to traditional methods, enabling secure authentication, GraphQL subscriptions, and elastic scaling. Source: [AWS Solutions Case Studies — Neiman Marcus](https://aws.amazon.com/solutions/case-studies/neiman-marcus/).
2. **Amazon Music (Streaming Media — Unified Cloud Queue):** Amazon Music built its centralized **Cloud Queue** experience using AWS Amplify (including Amplify DataStore) and AWS AppSync to synchronize music queues across mobile and voice devices at scale. The solution provides low-latency bidirectional synchronization and seamless offline playback recovery when users move in and out of network connectivity. Source: [AWS Front-End Web & Mobile Blog — Amazon Music](https://aws.amazon.com/blogs/mobile/amazon-music-unifies-music-queuing-at-scale-using-aws-appsync-and-aws-amplify/).
3. **University of Calgary (Academic Health Research — ResearchAlly):** The University of Calgary's *ResearchAlly* initiative uses AWS Amplify alongside Amazon DynamoDB, Amazon Cognito, and AWS IAM to power decentralized mobile health research. The platform enables researchers to rapidly build and redeploy cross-platform mobile and web apps to securely collect millions of real-world health data points from remote participants. Source: [AWS Solutions Case Studies / Healthcare — University of Calgary ResearchAlly](https://aws.amazon.com/solutions/case-studies/).

**Applicability:** Strong fit for **frontend hosting** (static sites, React, Next.js, Angular, Vue), **academic prototypes** (minimal setup and generous 12-month free tier), and **serverless full-stack production apps** integrated with AWS services. For a traditional Java/Spring Boot backend, AWS Elastic Beanstalk or EC2 remains a more direct fit, while Amplify can cleanly host the companion frontend.

#### How is deployment carried out?

The following 12 steps document the monorepo subfolder deployment of `08-aws-amplify/` using a single Production environment (`main`):

1. **Creating and setting up an account:** Register or sign in to an AWS account and open the **AWS Amplify Console** in the chosen AWS Region (e.g., `us-east-1`).
2. **Creation of a project (Amplify app):** Choose **Host web app** (or **Create new app** → **Deploy an app**), selecting **GitHub** as the repository provider rather than the default starter template.
   - *Note:* Creating the account and launching Amplify's built-in "frontend" starter button deploys the default `suggested-starter-postcard` demo app, not the group's Hello World repository. Connecting the GitHub monorepo replaces that with the required 8-field app.
3. **Repository configuration on GitHub:** Confirm that the monorepo `igabrielrm/paas-hello-world-uce` contains the clean static application under `08-aws-amplify/` (`index.html`, `styles.css`, `config.js`, `app.js`, and `amplify.yml`) on the `main` branch.
4. **Linking the repository to the platform:** Authorize AWS Amplify to access GitHub, select the repository and the single Production branch `main`.
   - *Monorepo fork note:* Because GitHub restricts GitHub App repository installation to the repository owner, Amplify was linked to the synced personal fork `Santy4lv/paas-hello-world-uce` (`main`), while all commits and documentation remain in the group's primary repository `igabrielrm/paas-hello-world-uce`.
5. **Runtime environment configuration:** Because `08-aws-amplify/` is a pure static HTML/CSS/JS site with zero dependencies and no Node.js build step required, select **My app is a monorepo** and set the **App root** directory to `08-aws-amplify`. Amplify automatically assigns `AMPLIFY_MONOREPO_APP_ROOT=08-aws-amplify`.
6. **Configuration of dependencies and environment variables:** No external npm packages and no secret environment variables are required. Verify that `AMPLIFY_MONOREPO_APP_ROOT` equals `08-aws-amplify` under **Hosting → Environment variables**. Do not store credentials or API keys in the repository.
7. **Build process configuration (`amplify.yml`):** Use the monorepo build specification defining `appRoot: 08-aws-amplify`, a minimal no-op build phase, and `baseDirectory: .` exporting `index.html`, `styles.css`, `config.js`, and `app.js`.
   ```yaml
   version: 1
   applications:
     - appRoot: 08-aws-amplify
       frontend:
         phases:
           build:
             commands:
               - echo "Static site — no build step required."
         artifacts:
           baseDirectory: .
           files:
             - index.html
             - styles.css
             - config.js
             - app.js
         cache:
           paths: []
   ```
8. **Execution of the deployment process:** Review settings and click **Save and deploy**. Amplify provisions a build container, runs the **Provision → Build → Deploy → Verify** pipeline stages, and publishes the site to CloudFront.
9. **Retrieving the public URL:** Once the status turns green (**Deployed**), copy the generated public HTTPS domain (`https://main.<app-id>.amplifyapp.com/`) from the Amplify Console **Overview** page.
10. **Verification of the application's operation:** Open the public URL in a browser and verify that `Hello World!` and all 8 mandatory fields from `shared/group-data.json` are rendered in English with version **`v1.0.0`**. Capture the evidence screenshots.
11. **Application update through a source code change (`v1.0.0` → `v1.1.0`):** Edit `version` from `"v1.0.0"` to `"v1.1.0"` in `08-aws-amplify/config.js` (and optionally update the static fallback text in `08-aws-amplify/index.html`). Commit with personal Git identity and push to `main`. Amplify detects the push and automatically triggers a redeployment. Verify `v1.1.0` is live at the same public URL.
12. **Viewing execution logs:** Open the Amplify Console, select the `main` branch deployment, and click the latest build job to inspect the **Provision**, **Build**, **Deploy**, and **Verify** logs, confirming zero errors and successful artifact publication.

> **Evidence checklist:** Capture all 6 required screenshots after connecting the monorepo: (1) Amplify deploy success screen, (2) public URL in browser, (3) page displaying all 8 fields at `v1.0.0`, (4) Git diff/commit changing `v1.0.0` → `v1.1.0`, (5) automatic redeploy showing `v1.1.0` live, and (6) Amplify build/execution logs.

## 5. Implementation and Deployment of Applications

### 5.1 Public URLs (Section 7.3 Compliance)

The following table contains exactly one public URL per platform, all marked `[PENDING]` until the group deploys each application. They must be verified before submission.

| Platform | Public URL of "Hello World" | Deployment Status |
|---|---|---|
| DigitalOcean App Platform | https://octopus-app-levwf.ondigitalocean.app | Deployed (`01-digitalocean/`, static `v1.1.0`) |
| Vercel | [PENDING] | Ready for deployment (`02-vercel/`) |
| Supabase | https://hrsptoewalpapirffblr.supabase.co/functions/v1/hello-world | Deployed (`03-supabase/`, Edge Function `v1.1.0`) |
| Railway | https://paas-hello-world-uce-production.up.railway.app | Deployed (`04-railway/`, Node.js `v1.1.0`) |
| Netlify | [PENDING] | Pending |
| Heroku | [PENDING] | Pending (paid plan) |
| AWS Elastic Beanstalk | [PENDING] | Ready for deployment (`07-aws-elastic-beanstalk/`) |
| AWS Amplify | https://paas-hello-world-uce.amplify.app | Deployed (`08-aws-amplify/`, static `v1.1.0`) |

### 5.2 Monorepo Strategy

The repository `paas-hello-world-uce/` is organized so that each platform deploys only its own subfolder. The canonical mandatory fields live in `shared/group-data.json`. The GitHub Actions workflow for Elastic Beanstalk sits at the repository root (`.github/workflows/deploy-eb.yml`) so it can package `07-aws-elastic-beanstalk/` precisely. Documentation is centralized under `docs/`, and report sections are split under `docs/sections/` so teammates can edit in parallel without Git conflicts.

All eight implementations use a single deployment environment (`main` / Production). No QA/Preview branches or dual-environment configuration are used in this group delivery.

### 5.3 Technical Overview of the Clean Applications

#### DigitalOcean App Platform (`01-digitalocean/`)

Pure static site with zero dependencies and no build step, mirroring the minimal architecture of `02-vercel/` and `08-aws-amplify/`. `index.html` contains all 8 mandatory fields as static fallback text. `config.js` is the single editable source of truth (`version: "v1.0.0"`), `app.js` synchronizes the DOM, and `styles.css` provides a dark theme with DigitalOcean blue accents (`#0080ff`). Deployment connects GitHub (`main`, single Production environment) with **Source Directory = `01-digitalocean`** on the Starter Static Site tier (`$0/month`).

#### Vercel (`02-vercel/`)

Pure static site with zero dependencies and no build step. `index.html` contains all 8 mandatory fields as fallback text so verification is possible without JavaScript. `config.js` is the single editable source of truth; `app.js` synchronizes the DOM with that configuration; `styles.css` provides a sober dark theme with muted blue/slate accents. `vercel.json` is minimal and contains no secrets or unnecessary rewrites. Deployment uses **Root Directory = `02-vercel`** and automatic Production builds from `main`.

#### AWS Elastic Beanstalk (`07-aws-elastic-beanstalk/`)

Pure Node.js server using only built-in `node:http`, `node:fs`, and `node:path`. `package.json` declares Node >= 20 and `start`/`check` scripts. `app-config.json` is the single source of truth for the 8 mandatory fields. `server.js` performs server-side rendering for `GET /`, serves `GET /styles.css`, exposes `GET /health` (`status: "UP"`) and `GET /api/info` (8 fields plus `nodeVersion`, `uptimeSeconds`, `timestamp`), and provides clean 404/500 handling. `.ebignore` excludes docs, secrets, and local artifacts. Deployment is automated through the root GitHub Actions workflow.

#### Supabase (`03-supabase/`)

Minimal HTTP Edge Function (`supabase/functions/hello-world/index.ts`) running on Supabase's Deno Edge Runtime with zero external dependencies. `APP_CONFIG` stores the 8 mandatory fields and `version` (`v1.0.0`) in a single editable object. The function serves a styled HTML page by default for browser verification and returns structured JSON when `?format=json` or `Accept: application/json` is requested.

#### Railway (`04-railway/`)

Pure Node.js HTTP server (`server.js`) using only built-in `node:http`, `node:fs`, and `node:path` modules, matching the zero-dependency architecture of `07-aws-elastic-beanstalk/`. `app-config.json` is the single editable source of truth for the 8 mandatory fields. The server binds to `0.0.0.0` and `process.env.PORT` and exposes `GET /`, `GET /styles.css`, `GET /health`, and `GET /api/info`. Deployment uses **Root Directory = `04-railway`** on `main` in a single Production environment.

#### AWS Amplify (`08-aws-amplify/`)

Pure static site with zero dependencies and no build step, mirroring the minimal architecture of `02-vercel/`. `index.html` contains all 8 mandatory fields as static fallback text. `config.js` is the single editable source of truth (`version: "v1.0.0"`), `app.js` synchronizes the DOM, and `styles.css` provides a dark theme with AWS amber accents. `amplify.yml` documents the monorepo build specification with `appRoot: 08-aws-amplify`. Deployment connects GitHub (`main`, single Production environment) with `AMPLIFY_MONOREPO_APP_ROOT=08-aws-amplify`.

### 5.4 Special Platform Notes

- **Supabase:** Supabase is a Backend as a Service (BaaS) rather than a general-purpose frontend/container PaaS. Therefore, the Hello World application is implemented as a **Supabase Edge Function HTTP endpoint** (`supabase/functions/hello-world/index.ts`) deployed with `--no-verify-jwt` so the public URL (`https://<project-ref>.supabase.co/functions/v1/hello-world`) can be verified directly in a browser without embedding API keys.
- **Heroku:** A **paid Heroku plan will be used** for this assignment. The monorepo is deployed with `git subtree push --prefix 06-heroku heroku main`, using `main` as the only environment. No alternative platform is considered.
- **AWS cost control:** Keep one EB environment; after grading, review and clean up AWS resources and paid-platform usage.

## 6. Graphical Evidence of the Deployment Process

This section reserves one evidence frame for each of the six Section 5.4 validation milestones on each of the eight platforms. Replace every `[INSERT SCREENSHOT: ...]` slot with a real capture taken during this assignment. Do not paste screenshots from previous deployments.

### 6.1 Evidence Matrix

| Platform | 1. Successful deploy | 2. Public URL | 3. Hello World! + 8 fields | 4. Source change `v1.0.0` → `v1.1.0` | 5. New deployment | 6. Verification + logs |
|---|---|---|---|---|---|---|
| DigitalOcean App Platform | ![DigitalOcean deploy success v1.0.0](assets/evidence/01-digitalocean/01-digitalocean-deploy-success-v1.0.0.jpg) | ![DigitalOcean public URL v1.0.0](assets/evidence/01-digitalocean/02-digitalocean-url-8fields-v1.0.0.jpg) | ![DigitalOcean 8 fields v1.0.0](assets/evidence/01-digitalocean/02-digitalocean-url-8fields-v1.0.0.jpg) | ![DigitalOcean diff v1.1.0](assets/evidence/01-digitalocean/03-digitalocean-diff-v1.1.0.png) | ![DigitalOcean redeploy v1.1.0](assets/evidence/01-digitalocean/04-digitalocean-url-8fields-v1.1.0.jpg) | ![DigitalOcean logs v1.1.0](assets/evidence/01-digitalocean/05-digitalocean-deploy-logs-v1.1.0.jpg) |
| Vercel | [INSERT SCREENSHOT: Vercel deploy success] | [INSERT SCREENSHOT: Vercel public URL] | [INSERT SCREENSHOT: Vercel page with 8 fields v1.0.0] | [INSERT SCREENSHOT: Vercel config.js change v1.1.0] | [INSERT SCREENSHOT: Vercel redeploy from main] | [INSERT SCREENSHOT: Vercel v1.1.0 + build logs] |
| Supabase | ![Supabase deploy & endpoint](assets/evidence/03-supabase/01-supabase-deploy-details.png) | ![Supabase endpoint URL v1.0.0](assets/evidence/03-supabase/02-supabase-url-v1.0.0.jpg) | ![Supabase 8 fields v1.0.0](assets/evidence/03-supabase/02-supabase-url-v1.0.0.jpg) | ![Supabase diff v1.1.0](assets/evidence/03-supabase/03-supabase-diff-index-ts-v1.1.0.png) | ![Supabase redeploy v1.1.0](assets/evidence/03-supabase/04-supabase-url-v1.1.0.jpg) | ![Supabase logs](assets/evidence/03-supabase/05-supabase-logs.png) |
| Railway | ![Railway deployments](assets/evidence/04-railway/01-railway-deployments-v1.0.0-y-v1.1.0.png) | ![Railway public URL v1.0.0](assets/evidence/04-railway/02-railway-url-8fields-v1.0.0.jpg) | ![Railway 8 fields v1.0.0](assets/evidence/04-railway/02-railway-url-8fields-v1.0.0.jpg) | ![Railway diff v1.1.0](assets/evidence/04-railway/03-railway-diff-app-config-v1.1.0.png) | ![Railway redeploy v1.1.0](assets/evidence/04-railway/04-railway-url-8fields-v1.1.0.jpg) | ![Railway logs](assets/evidence/04-railway/05-railway-deploy-logs-v1.1.0.png) |
| Netlify | [INSERT SCREENSHOT: Netlify deploy success] | [INSERT SCREENSHOT: Netlify public URL] | [INSERT SCREENSHOT: Netlify page with 8 fields v1.0.0] | [INSERT SCREENSHOT: Netlify commit diff v1.1.0] | [INSERT SCREENSHOT: Netlify redeploy] | [INSERT SCREENSHOT: Netlify v1.1.0 + deploy logs] |
| Heroku | [INSERT SCREENSHOT: Heroku deploy success] | [INSERT SCREENSHOT: Heroku public URL] | [INSERT SCREENSHOT: Heroku page with 8 fields v1.0.0] | [INSERT SCREENSHOT: Heroku commit diff v1.1.0] | [INSERT SCREENSHOT: Heroku subtree redeploy] | [INSERT SCREENSHOT: Heroku v1.1.0 + heroku logs] |
| AWS Elastic Beanstalk | [INSERT SCREENSHOT: EB environment Green/Ok] | [INSERT SCREENSHOT: EB public CNAME] | [INSERT SCREENSHOT: EB page with 8 fields v1.0.0] | [INSERT SCREENSHOT: EB app-config.json change v1.1.0] | [INSERT SCREENSHOT: GitHub Actions + EB version update] | [INSERT SCREENSHOT: EB v1.1.0 + CloudWatch/Actions logs] |
| AWS Amplify | ![Amplify deploy success v1.0.0](assets/evidence/08-aws-amplify/01-amplify-deploy-success-v1.0.0.png) | ![Amplify public URL v1.0.0](assets/evidence/08-aws-amplify/02-amplify-public-url-8fields-v1.0.0.jpg) | ![Amplify 8 fields v1.0.0](assets/evidence/08-aws-amplify/02-amplify-public-url-8fields-v1.0.0.jpg) | ![Amplify diff v1.1.0](assets/evidence/08-aws-amplify/03-amplify-diff-v1.1.0.png) | ![Amplify redeploy v1.1.0](assets/evidence/08-aws-amplify/04-amplify-redeploy-success-v1.1.0.png) | ![Amplify v1.1.0](assets/evidence/08-aws-amplify/05-amplify-public-url-8fields-v1.1.0.jpg) ![Amplify access logs](assets/evidence/08-aws-amplify/06-amplify-access-logs.png) |

### 6.2 Detailed Captions

**Figure 1. DigitalOcean App Platform.** Initial Production deployment (`octopus-app`, `$0.00/mo` Static Site, `v1.0.0`), public URL `https://octopus-app-levwf.ondigitalocean.app` displaying all 8 mandatory fields (`v1.0.0`), GitHub commit `e8b4e93` diff (`v1.0.0` → `v1.1.0`), redeployed `v1.1.0` page at the same public URL, and App Platform Build Logs (`Uploaded 7 files`, `build complete`).

![DigitalOcean deploy success v1.0.0](assets/evidence/01-digitalocean/01-digitalocean-deploy-success-v1.0.0.jpg)
![DigitalOcean public URL and 8 fields v1.0.0](assets/evidence/01-digitalocean/02-digitalocean-url-8fields-v1.0.0.jpg)
![DigitalOcean source change v1.0.0 to v1.1.0](assets/evidence/01-digitalocean/03-digitalocean-diff-v1.1.0.png)
![DigitalOcean public URL and 8 fields v1.1.0](assets/evidence/01-digitalocean/04-digitalocean-url-8fields-v1.1.0.jpg)
![DigitalOcean build and deploy logs v1.1.0](assets/evidence/01-digitalocean/05-digitalocean-deploy-logs-v1.1.0.jpg)

**Figure 2. Vercel.** [INSERT SCREENSHOT: successful Production deployment from `main`, `*.vercel.app` URL, page with all 8 fields at `v1.0.0`, `config.js` version change, automatic redeployment, page at `v1.1.0`, and build logs.]

**Figure 3. Supabase.** Edge Function deployment details and endpoint URL, public response with all 8 fields (`v1.0.0`), `index.ts` source change (`v1.0.0` → `v1.1.0`), redeployed `v1.1.0` response, and Edge Function invocation logs (`200 GET`).

![Supabase deploy and endpoint details](assets/evidence/03-supabase/01-supabase-deploy-details.png)
![Supabase public URL and 8 fields v1.0.0](assets/evidence/03-supabase/02-supabase-url-v1.0.0.jpg)
![Supabase source change v1.0.0 to v1.1.0](assets/evidence/03-supabase/03-supabase-diff-index-ts-v1.1.0.png)
![Supabase public URL and 8 fields v1.1.0](assets/evidence/03-supabase/04-supabase-url-v1.1.0.jpg)
![Supabase Edge Function invocation logs](assets/evidence/03-supabase/05-supabase-logs.png)

**Figure 4. Railway.** Deployment history (`v1.0.0` and `v1.1.0`), public URL with all 8 fields (`v1.0.0`), `app-config.json` source change (`v1.0.0` → `v1.1.0`), redeployed `v1.1.0` page, and Railway Deploy Logs (`v1.1.0`).

![Railway deployments history v1.0.0 and v1.1.0](assets/evidence/04-railway/01-railway-deployments-v1.0.0-y-v1.1.0.png)
![Railway public URL and 8 fields v1.0.0](assets/evidence/04-railway/02-railway-url-8fields-v1.0.0.jpg)
![Railway source change v1.0.0 to v1.1.0](assets/evidence/04-railway/03-railway-diff-app-config-v1.1.0.png)
![Railway public URL and 8 fields v1.1.0](assets/evidence/04-railway/04-railway-url-8fields-v1.1.0.jpg)
![Railway deploy logs v1.1.0](assets/evidence/04-railway/05-railway-deploy-logs-v1.1.0.png)

**Figure 5. Netlify.** [INSERT SCREENSHOT: successful deployment, public URL, page with all 8 fields, source change, redeployment, updated page and deploy logs.]

**Figure 6. Heroku.** [INSERT SCREENSHOT: successful paid-plan deployment via `git subtree push --prefix 06-heroku heroku main`, public URL, page with all 8 fields, source change, redeployment, updated page and `heroku logs --tail`.]

**Figure 7. AWS Elastic Beanstalk.** [INSERT SCREENSHOT: GitHub Actions workflow success, single healthy EB environment, CNAME URL, page with all 8 fields at `v1.0.0`, `app-config.json` change, new EB application version, `/health` and `/api/info` at `v1.1.0`, CloudWatch/Actions logs.]

**Figure 8. AWS Amplify.** Production deployment (`fa8k9t14nn`, `v1.0.0`) from monorepo subfolder `08-aws-amplify`, public URL `https://paas-hello-world-uce.amplify.app` displaying all 8 mandatory fields (`v1.0.0`), GitHub commit `383b116` diff (`v1.0.0` → `v1.1.0`), automatic redeployment (`1l9kadax4k`, `v1.1.0`, Active), verified `v1.1.0` page, and CloudWatch access logs (`GET /app.js` 304, `GET /styles.css` 200).

![Amplify deploy success v1.0.0](assets/evidence/08-aws-amplify/01-amplify-deploy-success-v1.0.0.png)
![Amplify public URL and 8 fields v1.0.0](assets/evidence/08-aws-amplify/02-amplify-public-url-8fields-v1.0.0.jpg)
![Amplify source change v1.0.0 to v1.1.0](assets/evidence/08-aws-amplify/03-amplify-diff-v1.1.0.png)
![Amplify automatic redeployment v1.1.0](assets/evidence/08-aws-amplify/04-amplify-redeploy-success-v1.1.0.png)
![Amplify public URL and 8 fields v1.1.0](assets/evidence/08-aws-amplify/05-amplify-public-url-8fields-v1.1.0.jpg)
![Amplify CloudWatch access logs](assets/evidence/08-aws-amplify/06-amplify-access-logs.png)

## 7. Comparative Matrix

The matrix uses the exact 18 criteria required by the assignment. Vercel and AWS Elastic Beanstalk are completed from official documentation and the clean implementations in this monorepo; the other six columns remain `[TO COMPLETE]` for the responsible teammates. Pricing/limits marked `[VERIFY OFFICIAL SOURCE/DATA]` must be confirmed before submission.

| No. | Criterion | DigitalOcean App Platform | Vercel | Supabase | Railway | Netlify | Heroku | AWS Elastic Beanstalk | AWS Amplify |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Cloud service model | PaaS (managed static hosting CDN & containerized services) | PaaS / Frontend Cloud with serverless functions | BaaS (Managed Postgres) with Serverless Edge Functions | Container-based PaaS with managed databases | [TO COMPLETE] | [TO COMPLETE] | PaaS built on AWS IaaS resources | PaaS / Full-Stack & Frontend Cloud on AWS managed services |
| 2 | Supported programming languages | Node.js, Python, Go, PHP, Ruby, .NET, static HTML/CSS/JS, Docker | JS/TS primary; static HTML/CSS/JS; framework builds | TypeScript, JavaScript (Deno Edge Functions); SQL/PLpgSQL | Node.js, Python, Java, Go, Rust, Ruby, PHP, Docker | [TO COMPLETE] | [TO COMPLETE] | Java, .NET, Node.js, PHP, Ruby, Python, Go, Docker | JS/TS (primary), static HTML/CSS/JS, Swift, Kotlin, Dart (Flutter) |
| 3 | Supported frameworks | React, Next.js, Vue, Astro, Express, Django, Flask, Spring Boot (via Docker), static sites | Next.js, React, Astro, Angular, Vue, Svelte, static sites | Deno runtime (Edge Functions); SDKs for React, Next.js, Vue, Flutter | Framework-agnostic (Express, Spring Boot, FastAPI, Next.js, Docker) | [TO COMPLETE] | [TO COMPLETE] | Framework-agnostic runtime platforms; Docker | React, Next.js, Vue, Nuxt, Angular, Svelte, Astro, static sites, React Native |
| 4 | Availability and limitations of the free plan | Free Starter: up to 3 static-site-only apps, 1 GiB transfer/app/mo; no free backend containers; card validation required | Hobby free with quotas [VERIFY OFFICIAL SOURCE/DATA] | Free tier: 500K Edge Function invocations/mo, 500 MB DB; pauses after 7 days idle | Free tier: $5/mo usage credit, 1 project, up to 3 services; sleeps when idle | [TO COMPLETE] | Paid plan used; [VERIFY OFFICIAL SOURCE/DATA] | EB fee $0; underlying AWS resources billed [VERIFY OFFICIAL SOURCE/DATA] | Free tier (12 mo): 1,000 build min/mo, 5 GB storage, 15 GB served, 500K SSR req |
| 5 | Implementation costs | $0 static sites (up to 3); $3/mo extra static; $5/mo+ containers; $0.02/GiB overage | $0 Hobby entry; Pro usage-based [VERIFY OFFICIAL SOURCE/DATA] | $0 Free; Pro $25/mo (2M invocations, $2/1M extra) | $0 Free ($5 credit); Hobby $5/mo ($5 credit); Pro $20/mo + usage | [TO COMPLETE] | Paid plan used; [VERIFY OFFICIAL SOURCE/DATA] | EC2/ALB/EBS/S3/CloudWatch costs; [VERIFY OFFICIAL SOURCE/DATA] | Pay-as-you-go after free tier (~$0.01/build min, $0.15/GB served, $0.023/GB-mo storage) |
| 6 | Integration with GitHub | Native GitHub integration with `Source Directory` monorepo support | Native import and push-to-deploy from `main` | GitHub Actions CLI deploy (`supabase functions deploy`) & branching (Pro) | Native GitHub integration with `Root Directory` monorepo support | [TO COMPLETE] | [TO COMPLETE] | GitHub Actions workflow (root) → S3 → EB | Native GitHub integration with `appRoot` monorepo support |
| 7 | CI/CD support | Native automatic build & deploy on push to `main` (`deploy_on_push`) | Native Git-driven deployments | CLI deploy or GitHub Actions (`supabase/setup-cli`) | Native automatic build and deploy on push to `main` | [TO COMPLETE] | [TO COMPLETE] | GitHub Actions with version registration and environment update | Native Git-driven builds via `amplify.yml` (Provision, Build, Deploy, Verify) |
| 8 | Easy setup and deployment | High (GitHub connect + `Source Directory: 01-digitalocean`) | Very high (Root Directory + Deploy) | High (CLI login, link, `supabase functions deploy`) | Very high (import repo, set Root Directory, generate domain) | [TO COMPLETE] | [TO COMPLETE] | Moderate (IAM, S3, EB config, workflow) | High (GitHub connect + `appRoot: 08-aws-amplify` + `amplify.yml`) |
| 9 | Frontend application compatibility | Excellent (global CDN static sites, React, Vite, Next.js) | Excellent (static/CDN/frameworks) | Limited (primarily BaaS; Edge Functions can return HTML/JSON) | Good (serves Node/static/Next.js, though backend-focused) | [TO COMPLETE] | [TO COMPLETE] | Possible but not optimal for static frontend | Excellent (static SPAs, SSR frameworks, global CloudFront CDN) |
| 10 | Backend application support | Good (long-running Node, Python, Go, Docker containers from $5/mo) | Serverless functions; not long-running servers | Serverless Edge Functions (Deno) + Postgres/Auth/Storage; no long-running JVM | Excellent (long-running Node.js, Spring Boot, Python, Docker) | [TO COMPLETE] | [TO COMPLETE] | Excellent (long-running web apps, Java/Docker) | Serverless via Amplify Backend (AppSync, Lambda, Cognito); not for long-running JVM |
| 11 | Database support | Managed PostgreSQL, MySQL, Redis, MongoDB & dev DBs | Managed integrations; not VM-hosted DB | Native managed PostgreSQL (with `pgvector`, RLS, backups) | Built-in managed PostgreSQL, MySQL, Redis, MongoDB + volumes | [TO COMPLETE] | [TO COMPLETE] | Can integrate RDS; decouple DB from app tier | Integrated DynamoDB (via AppSync/Gen 2) and optional RDS/Postgres |
| 12 | Scalability | Global CDN for static; vertical CPU/RAM & horizontal replicas for paid services | Edge CDN + on-demand serverless/Fluid Compute | Auto-scaling Edge Functions; vertical DB compute scaling | Vertical CPU/RAM scaling + horizontal replicas | [TO COMPLETE] | [TO COMPLETE] | Auto Scaling + ALB driven by CloudWatch metrics | Global CloudFront CDN auto-scaling + managed serverless SSR compute |
| 13 | Deployment environment configuration | Single Production environment from `main` (`01-digitalocean`) | Single Production environment from `main` | Single Production project/function (`hello-world`) | Single Production environment from `main` (`04-railway`) | [TO COMPLETE] | [TO COMPLETE] | Single EB environment updated by workflow | Single Production environment from `main` (`AMPLIFY_MONOREPO_APP_ROOT=08-aws-amplify`) |
| 14 | Security | Managed Let's Encrypt HTTPS, Edge DDoS protection, encrypted secrets | HTTPS, isolated builds, headers, no secrets in repo | HTTPS, PostgreSQL RLS, JWT verification on functions, encrypted secrets | HTTPS/TLS proxy, isolated containers, private networking, usage caps | [TO COMPLETE] | [TO COMPLETE] | IAM/S3/EB permissions via GitHub Secrets; VPC/ACM optional | Managed HTTPS/TLS, IAM roles, Cognito auth, env vars in console, custom headers |
| 15 | Log monitoring and visualization | Activity tab, Build Logs, and Runtime Logs in App Platform console | Deployment/build/runtime logs in dashboard | Edge Function Logs Explorer & `supabase functions logs` CLI | Real-time build, deploy, and HTTP runtime logs in dashboard | [TO COMPLETE] | [TO COMPLETE] | CloudWatch + GitHub Actions logs | Amplify Console build/deploy logs (Provision, Build, Deploy, Verify) + CloudWatch |
| 16 | Advantages and disadvantages | Predictable pricing, $0 static sites, monorepo `Source Directory`; no free backend containers | Fast delivery and low operations; reduced low-level control | Instant Postgres + Edge Functions; not for long-running monoliths | Simple monorepo backend + DBs; Free tier sleeps on idle | [TO COMPLETE] | [TO COMPLETE] | Control and runtime breadth; more setup and always-on cost | Easy Git/CDN/AWS ecosystem integration; AWS billing complexity & no long-running JVM |
| 17 | Technical limitations | 1 GiB/mo free static transfer; card required; dynamic services start at $5/mo | No custom Docker/long-running server as primary model | 150s–400s wall-clock / 2s CPU limit per Edge Function; Free pauses 7d | Free tier 0.5 GB RAM / 1 vCPU cap and idle sleep | [TO COMPLETE] | [TO COMPLETE] | Requires AWS resource management and cost control | Free tier expires after 12 mo; metered bandwidth/builds; requires `appRoot` alignment |
| 18 | Applicability to the final project of the course | Strong for static frontend ($0/mo) and viable for Dockerized Spring Boot ($5/mo+) | Strong for frontend (S3 frontend alternative currently used); backend fit limited | Complementary BaaS (Postgres/Storage/Edge Functions); not primary JVM host | Strong for backend services (Spring Boot/Node) and managed DBs | [TO COMPLETE] | [TO COMPLETE] | Strong for Java 21 / Spring Boot backend on EC2/EB | Strong for AWS-hosted frontend (CloudFront/CDN) alongside EB/EC2 backend |

## 8. Selection and Justification of the Platform for the Final Project

### 8.1 Course Project Reference Architecture (ESPACIO)

The group's final course project, *ESPACIO*, currently uses the following architecture:

- **Frontend:** static site hosted on **AWS S3**.
- **Backend:** **Java 21 / Spring Boot** running as a long-lived process.
- **Persistence:** polyglot databases orchestrated with **Docker Compose on Amazon EC2**.
- **Cloud context:** AWS-centered design with IAM and VPC control.

This architecture influences the PaaS comparison because it combines static frontend delivery, a JVM backend, and stateful containers—three workloads with different platform requirements.

### 8.2 Technical Draft (Ready to Finalize)

The most coherent technical decision for ESPACIO is to **retain the existing AWS-centered architecture**: S3 for static frontend distribution and EC2 with Docker Compose for the Java 21/Spring Boot backend and polyglot persistence. This choice preserves architectural control, avoids re-hosting stateful databases on a platform optimized for short-lived functions, and aligns with the team's existing IAM/VPC configuration.

If the priority were to reduce operational work without changing languages, **AWS Elastic Beanstalk** would be the natural managed migration path for the Spring Boot backend: it supports Java platforms, load balancing, health checks, environment properties, and AWS service integration. This migration would require a deliberate decision about where the databases live, because Elastic Beanstalk's guidance favors decoupled managed services such as Amazon RDS rather than co-located Docker Compose databases.

**Vercel** is technically attractive for a new frontend delivery layer (global CDN, automatic HTTPS, Git-driven Production deployments), but it would replace an S3 frontend that already works and would not solve the long-running JVM backend requirement. Therefore, Vercel is recommended only for a future frontend rebuild, not as the platform for ESPACIO as currently designed.

### 8.3 Economic and Operational Criteria

- **Current ESPACIO (S3 + EC2):** [VERIFY OFFICIAL SOURCE/DATA — current AWS prices and Free Tier eligibility for the chosen region/instance types].
- **Elastic Beanstalk backend:** orchestration has no platform fee, but EC2/ALB/EBS/S3/CloudWatch usage must be reviewed; clean up after grading.
- **Vercel frontend:** Hobby entry is $0 with quotas; Pro uses a paid base plus usage [VERIFY OFFICIAL SOURCE/DATA].
- **Heroku:** a paid plan is used for the assignment; its dyno/add-on cost must be reviewed and resources removed after grading [VERIFY OFFICIAL SOURCE/DATA].

### 8.4 Finalization Condition

This section is a technical draft. It must be finalized after all 8 platform columns are completed in Section 7 and after the group verifies current costs and public URLs. Placeholders `[PENDING]`, `[TO COMPLETE]`, and `[VERIFY OFFICIAL SOURCE/DATA]` must not remain in the submitted version.

## 9. Conclusions

1. The eight-platform research exercise shows that the label "PaaS" covers different abstraction levels: fully managed frontend clouds (Vercel), AWS resource orchestration (Elastic Beanstalk), BaaS with HTTP functions (Supabase), managed hosting with serverless add-ons, and Git-driven application platforms.
2. The clean implementations demonstrate that the eight mandatory fields can be displayed consistently from a single canonical source (`shared/group-data.json`) while each platform keeps its own minimal deployment folder.
3. Vercel provides the fastest path from GitHub `main` to a public Production URL, with automatic HTTPS/CDN and no dependency overhead for the static app in `02-vercel/`.
4. AWS Elastic Beanstalk provides a higher-control PaaS model: GitHub Actions packages the Node.js app, stores the bundle in S3, registers an application version, and updates one environment. The cost responsibility remains with the AWS resources used.
5. A single deployment environment per platform satisfies the assignment rule and simplifies verification; no QA/Preview or dual-environment configuration is required.
6. The Section 5.4 update cycle is reproducible by changing one version line (`v1.0.0` → `v1.1.0`) in either `config.js` or `app-config.json`, pushing to `main`, and verifying the new public output.
7. **DigitalOcean App Platform (Sebastián Ismael Escuntar Magno):** DigitalOcean App Platform provides a clean, predictable PaaS workflow with native GitHub `Source Directory` monorepo support, automatic HTTPS/CDN, and a `$0/month` Starter tier for static sites (`01-digitalocean/`). While dynamic backend containers require a paid plan starting at `$5/month`, its simplicity and Managed Databases integration make it a solid alternative for both static frontends and containerized services.
8. **Supabase & Railway (Brayann Rodrigo Sango Pilapaña):** Supabase demonstrates how a BaaS platform can expose a public HTTP "Hello World" through Deno-based Edge Functions without provisioning servers, though it is best suited as a managed database/auth/function complement rather than a primary monolith host. Railway provides a fast, container-based PaaS workflow with native monorepo `Root Directory` support, automatic GitHub builds, and managed databases, making it well suited for long-running Node.js or Spring Boot backend services.
9. [TO COMPLETE: Jhostin Anderson Molina Panchi — conclusions for Netlify and Heroku.]
10. **AWS Amplify (Fernando Santiago Lincango Callatasig):** AWS Amplify simplifies static and SSR frontend hosting inside the AWS ecosystem through native GitHub CI/CD, global CloudFront CDN delivery, managed HTTPS, and monorepo subfolder deployment via `appRoot` (`08-aws-amplify/`). It is a strong alternative for hosting the course project's frontend within AWS, while long-running Java/Spring Boot backends remain better suited for Elastic Beanstalk or EC2.

All conclusions must be reconciled with the final comparative matrix and the verified public URLs before submission.

## 10. Recommendations

1. The group identifier is confirmed as Group 5 and is already applied in `shared/group-data.json`, both applications, and the report. Keep the value consistent if any file is regenerated.
2. Replace every `[PENDING]` public URL with the verified Production URL and check all eight links immediately before the deadline (Monday, December 21, 2026, 16:00 ECT).
3. Complete the six `[TO COMPLETE]` platform research files and the remaining columns of the 18 × 8 comparative matrix with official sources only.
4. Verify real use cases and current pricing/limits from official documentation; keep `[VERIFY OFFICIAL SOURCE/DATA]` visible until confirmation.
5. Preserve the one-environment-per-platform rule (`main` / Production only). Do not create QA, Preview, or staging environments for this delivery.
6. Maintain the no-secrets policy: no tokens, passwords, API keys, Account IDs, or `.env` files in Git; configure AWS credentials as GitHub Secrets/Variables.
7. **AWS cost review and cleanup:** after grading, terminate unnecessary Elastic Beanstalk environments, delete unused application bundles in S3, remove idle load balancers/EIPs, and check CloudWatch charges.
8. **Heroku cost review and cleanup:** the paid Heroku plan is used for the assignment; remove the app/dyno and add-ons after grading if they are no longer needed.
9. Keep the clean, dependency-light code style: no cost calculators, rubric checklists, or dashboards embedded in deployed applications.
10. Regenerate the report with `node scripts/build-report.mjs` after each teammate finishes their section, then (optionally) run `python scripts/build-docx.py` for the local Word base.

## 11. References

Reference style: APA 7th edition. Official technical documentation is prioritized. Retrieved December 21, 2026 from the URLs listed below.

### Vercel (completed)

<p class="apa-ref">Vercel. (n.d.). <em>Pricing</em>. Retrieved December 21, 2026, from https://vercel.com/pricing</p>

<p class="apa-ref">Vercel. (n.d.). <em>Hobby plan</em>. Retrieved December 21, 2026, from https://vercel.com/docs/plans/hobby</p>

<p class="apa-ref">Vercel. (n.d.). <em>Limits</em>. Retrieved December 21, 2026, from https://vercel.com/docs/limits</p>

<p class="apa-ref">Vercel. (n.d.). <em>Git deployments</em>. Retrieved December 21, 2026, from https://vercel.com/docs/deployments/git</p>

<p class="apa-ref">Vercel. (n.d.). <em>Working with SSL</em>. Retrieved December 21, 2026, from https://vercel.com/docs/domains/working-with-ssl</p>

### AWS Elastic Beanstalk (completed)

<p class="apa-ref">Amazon Web Services. (n.d.). <em>AWS Elastic Beanstalk pricing</em>. Retrieved December 21, 2026, from https://aws.amazon.com/elasticbeanstalk/pricing/</p>

<p class="apa-ref">Amazon Web Services. (n.d.). <em>AWS Elastic Beanstalk details</em>. Retrieved December 21, 2026, from https://aws.amazon.com/elasticbeanstalk/details/</p>

<p class="apa-ref">Amazon Web Services. (n.d.). <em>AWS Elastic Beanstalk developer guide</em>. Retrieved December 21, 2026, from https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/Welcome.html</p>

<p class="apa-ref">Amazon Web Services. (n.d.). <em>AWS Elastic Beanstalk platforms</em>. Retrieved December 21, 2026, from https://docs.aws.amazon.com/elasticbeanstalk/latest/platforms/</p>

<p class="apa-ref">Amazon Web Services. (n.d.). <em>Configuring HTTPS for your Elastic Beanstalk environment</em>. Retrieved December 21, 2026, from https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/configuring-https.html</p>

### DigitalOcean App Platform (completed)

<p class="apa-ref">DigitalOcean. (n.d.). <em>App Platform overview</em>. Retrieved December 21, 2026, from https://docs.digitalocean.com/products/app-platform/</p>

<p class="apa-ref">DigitalOcean. (n.d.). <em>App Platform pricing</em>. Retrieved December 21, 2026, from https://www.digitalocean.com/pricing/app-platform</p>

<p class="apa-ref">DigitalOcean. (n.d.). <em>How to manage source directories in monorepos</em>. Retrieved December 21, 2026, from https://docs.digitalocean.com/products/app-platform/how-to/manage-source-directories/</p>

<p class="apa-ref">DigitalOcean. (n.d.). <em>Customer stories — DigitalOcean</em>. Retrieved December 21, 2026, from https://www.digitalocean.com/customers</p>

### Supabase (completed)

<p class="apa-ref">Supabase. (n.d.). <em>Edge Functions documentation</em>. Retrieved December 21, 2026, from https://supabase.com/docs/guides/functions</p>

<p class="apa-ref">Supabase. (n.d.). <em>Edge Functions limits</em>. Retrieved December 21, 2026, from https://supabase.com/docs/guides/functions/limits</p>

<p class="apa-ref">Supabase. (n.d.). <em>Pricing</em>. Retrieved December 21, 2026, from https://supabase.com/pricing</p>

<p class="apa-ref">Supabase. (n.d.). <em>Supabase CLI reference</em>. Retrieved December 21, 2026, from https://supabase.com/docs/reference/cli/introduction</p>

<p class="apa-ref">Supabase. (n.d.). <em>Customer stories</em>. Retrieved December 21, 2026, from https://supabase.com/customers</p>

### Railway (completed)

<p class="apa-ref">Railway. (n.d.). <em>Railway documentation</em>. Retrieved December 21, 2026, from https://docs.railway.com/</p>

<p class="apa-ref">Railway. (n.d.). <em>Deployments and monorepo configuration</em>. Retrieved December 21, 2026, from https://docs.railway.com/guides/monorepo</p>

<p class="apa-ref">Railway. (n.d.). <em>Pricing plans and usage</em>. Retrieved December 21, 2026, from https://railway.com/pricing</p>

<p class="apa-ref">Railway. (n.d.). <em>Customer stories</em>. Retrieved December 21, 2026, from https://railway.com/customers</p>

<p class="apa-ref">Railway. (n.d.). <em>Railway blog — Customer stories</em>. Retrieved December 21, 2026, from https://blog.railway.com/</p>

### Netlify

[TO COMPLETE: Jhostin Anderson Molina Panchi — add APA 7 references from official Netlify documentation.]

### Heroku

[TO COMPLETE: Jhostin Anderson Molina Panchi — add APA 7 references from official Heroku documentation. A paid Heroku plan is used.]

### AWS Amplify (completed)

<p class="apa-ref">Amazon Web Services. (n.d.). <em>AWS Amplify pricing</em>. Retrieved December 21, 2026, from https://aws.amazon.com/amplify/pricing/</p>

<p class="apa-ref">Amazon Web Services. (n.d.). <em>Deploying a monorepo — AWS Amplify Hosting</em>. Retrieved December 21, 2026, from https://docs.aws.amazon.com/amplify/latest/userguide/monorepo-configuration.html</p>

<p class="apa-ref">Amazon Web Services. (n.d.). <em>Neiman Marcus case study — AWS Amplify</em>. Retrieved December 21, 2026, from https://aws.amazon.com/solutions/case-studies/neiman-marcus/</p>

<p class="apa-ref">Amazon Web Services. (2022, September 21). <em>Amazon Music unifies music queuing at scale using AWS AppSync and AWS Amplify</em>. AWS Front-End Web &amp; Mobile Blog. Retrieved December 21, 2026, from https://aws.amazon.com/blogs/mobile/amazon-music-unifies-music-queuing-at-scale-using-aws-appsync-and-aws-amplify/</p>

<p class="apa-ref">Amazon Web Services. (n.d.). <em>AWS solutions case studies</em>. Retrieved December 21, 2026, from https://aws.amazon.com/solutions/case-studies/</p>

[VERIFY OFFICIAL SOURCE/DATA: confirm URLs, page titles, and retrieval dates for all references before final submission.]

## 12. Annexes

### Annex A — No-Secrets Audit

> The audit patterns are written in a fragmented form so this document itself does not contain any literal secret-like string.

| Check | Command / Action | Expected Result |
|---|---|---|
| No AWS-looking keys | `grep -RE "AK""IA" .` | No matches |
| No GitHub tokens | `grep -RE "gh""p_" .` | No matches |
| No JWT-like blobs | `grep -RE "ey""J" .` | No matches |
| No inline secret assignments | Use `grep -RE "AWS_SECRET""_ACCESS_KEY=" .`, `grep -RE "AWS_SESSION""_TOKEN=" .`, and `grep -RE "pass""word=" .` | No real values; only empty example names in `.env.example` or workflow secret expressions |
| No `.env` committed | `git ls-files \| grep -E "(^\|/)\\.env($\|\\.)"` | Only `.env.example` allowed |
| No reference documents | `git status` and `git ls-files \| grep -i "docx\|referencias"` | No matches |

### Annex B — HTTP `curl` Verification Table

Replace `[PENDING]` with the real single Production URL for each platform before verification.

| Platform | URL | Command | Expected evidence |
|---|---|---|---|
| DigitalOcean App Platform | https://octopus-app-levwf.ondigitalocean.app | `curl -i https://octopus-app-levwf.ondigitalocean.app` | `HTTP/1.1 200 OK`, `Hello World!`, 8 fields, `Group 5`, `v1.1.0` (verified) |
| Vercel | [PENDING] | `curl -i [PENDING]` | `200 OK`, `Hello World!`, 8 fields, `v1.0.0`/`v1.1.0` |
| Supabase | https://hrsptoewalpapirffblr.supabase.co/functions/v1/hello-world | `curl -i "https://hrsptoewalpapirffblr.supabase.co/functions/v1/hello-world?format=json"` | `HTTP/1.1 200 OK`, `Hello World!`, 8 fields, `Group 5`, `v1.1.0` (verified) |
| Railway | https://paas-hello-world-uce-production.up.railway.app | `curl -i https://paas-hello-world-uce-production.up.railway.app/api/info` | `HTTP/1.1 200 OK`, `Hello World!`, 8 fields, `Group 5`, `v1.1.0` (verified) |
| Netlify | [PENDING] | `curl -i [PENDING]` | `200 OK`, `Hello World!`, 8 fields |
| Heroku | [PENDING] | `curl -i [PENDING]` | `200 OK`, `Hello World!`, 8 fields (paid plan) |
| AWS Elastic Beanstalk | [PENDING] | `curl -i [PENDING]/health && curl -i [PENDING]/api/info` | `200 OK`, `status: "UP"`, 8 fields, version |
| AWS Amplify | https://paas-hello-world-uce.amplify.app | `curl -i https://paas-hello-world-uce.amplify.app` | `HTTP/1.1 200 OK`, `Hello World!`, 8 fields, `Group 5`, `v1.1.0` (verified) |

### Annex C — Verification Commands

```bash
# Build the consolidated report
node scripts/build-report.mjs

# Optional local Word base
python scripts/build-docx.py

# Validate local Node apps
node --check 02-vercel/config.js
node --check 02-vercel/app.js
cd 07-aws-elastic-beanstalk && npm run check && npm start
curl -i http://localhost:8080/
curl -i http://localhost:8080/health
curl -i http://localhost:8080/api/info

# Verify no secrets are committed (fragmented patterns)
grep -RE "AK""IA|gh""p_|ey""J|AWS_SECRET""_ACCESS_KEY=|AWS_SESSION""_TOKEN=|pass""word=" . || true

# Verify reference documents are not tracked
git status
git ls-files | grep -i "docx\|referencias" || true
```

### Annex D — Placeholder Legend

| Marker | Meaning |
|---|---|
| `Group 5` | Confirmed group identifier (already applied). |
| `[PENDING]` | Public URL or deployment status not yet generated. |
| `[TO COMPLETE]` | Section owned by a teammate and not yet finalized. |
| `[VERIFY OFFICIAL SOURCE/DATA]` | Current pricing, quotas, URLs, or case studies must be confirmed from official sources. |
| `[INSERT SCREENSHOT: ...]` | Real evidence slot to be replaced by a capture from this assignment. |
