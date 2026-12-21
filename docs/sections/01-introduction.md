## 1. Introduction

This report documents the research, implementation, and deployment of a minimal "Hello World" web application on eight cloud platforms, with emphasis on the Platform as a Service (PaaS) model. It was developed for the *Web Programming* course (SI7-001, Seventh Semester, academic period 2026-2027) at the Central University of Ecuador (Universidad Central del Ecuador), Faculty of Engineering and Applied Sciences.

The assignment requires each group to investigate eight platforms, deploy one functional application per platform, and demonstrate a complete validation cycle: successful deployment, public access, display of the required information, a source-code change, redeployment, and verification of the change. A single deployment environment per platform (`main` / Production) is used for this delivery.

The report is organized into 13 sections: institutional cover, introduction, objectives, conceptual framework, research on the eight platforms, implementation and deployment, graphical evidence, comparative matrix, final-project platform selection, conclusions, recommendations, references, and annexes. Official technical documentation is prioritized in the references, and all missing or unverified data are explicitly marked with `[GROUP_NUMBER]`, `[PENDING]`, `[TO COMPLETE]`, or `[VERIFY OFFICIAL SOURCE/DATA]` rather than invented.

Two applications were written from scratch for this monorepo: a zero-dependency static site for Vercel (`02-vercel/`) and a zero-dependency Node.js HTTP server for AWS Elastic Beanstalk (`07-aws-elastic-beanstalk/`). Both display the eight mandatory fields in English and keep the version in a single editable source so the update/redeployment validation can be performed by changing `v1.0.0` to `v1.1.0`.
