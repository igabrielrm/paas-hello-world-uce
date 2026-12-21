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
