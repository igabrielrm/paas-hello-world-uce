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
