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
