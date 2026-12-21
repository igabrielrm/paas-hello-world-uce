## 9. Conclusions

1. The eight-platform research exercise shows that the label "PaaS" covers different abstraction levels: fully managed frontend clouds (Vercel), AWS resource orchestration (Elastic Beanstalk), BaaS with HTTP functions (Supabase), managed hosting with serverless add-ons, and Git-driven application platforms.
2. The clean implementations demonstrate that the eight mandatory fields can be displayed consistently from a single canonical source (`shared/group-data.json`) while each platform keeps its own minimal deployment folder.
3. Vercel provides the fastest path from GitHub `main` to a public Production URL, with automatic HTTPS/CDN and no dependency overhead for the static app in `02-vercel/`.
4. AWS Elastic Beanstalk provides a higher-control PaaS model: GitHub Actions packages the Node.js app, stores the bundle in S3, registers an application version, and updates one environment. The cost responsibility remains with the AWS resources used.
5. A single deployment environment per platform satisfies the assignment rule and simplifies verification; no QA/Preview or dual-environment configuration is required.
6. The Section 5.4 update cycle is reproducible by changing one version line (`v1.0.0` → `v1.1.0`) in either `config.js` or `app-config.json`, pushing to `main`, and verifying the new public output.
7. [TO COMPLETE: Sebastián Ismael Escuntar Magno — conclusion for DigitalOcean App Platform.]
8. **Supabase & Railway (Brayann Rodrigo Sango Pilapaña):** Supabase demonstrates how a BaaS platform can expose a public HTTP "Hello World" through Deno-based Edge Functions without provisioning servers, though it is best suited as a managed database/auth/function complement rather than a primary monolith host. Railway provides a fast, container-based PaaS workflow with native monorepo `Root Directory` support, automatic GitHub builds, and managed databases, making it well suited for long-running Node.js or Spring Boot backend services.
9. [TO COMPLETE: Jhostin Anderson Molina Panchi — conclusions for Netlify and Heroku.]
10. **AWS Amplify (Fernando Santiago Lincango Callatasig):** AWS Amplify simplifies static and SSR frontend hosting inside the AWS ecosystem through native GitHub CI/CD, global CloudFront CDN delivery, managed HTTPS, and monorepo subfolder deployment via `appRoot` (`08-aws-amplify/`). It is a strong alternative for hosting the course project's frontend within AWS, while long-running Java/Spring Boot backends remain better suited for Elastic Beanstalk or EC2.

All conclusions must be reconciled with the final comparative matrix and the verified public URLs before submission.
