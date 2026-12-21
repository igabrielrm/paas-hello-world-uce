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
