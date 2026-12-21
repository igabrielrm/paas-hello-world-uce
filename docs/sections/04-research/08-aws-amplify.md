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
