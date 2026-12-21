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
