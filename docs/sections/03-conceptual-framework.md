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
