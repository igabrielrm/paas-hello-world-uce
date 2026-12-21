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
