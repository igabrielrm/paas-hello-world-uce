## 6. Graphical Evidence of the Deployment Process

This section reserves one evidence frame for each of the six Section 5.4 validation milestones on each of the eight platforms. Replace every `[INSERT SCREENSHOT: ...]` slot with a real capture taken during this assignment. Do not paste screenshots from previous deployments.

### 6.1 Evidence Matrix

| Platform | 1. Successful deploy | 2. Public URL | 3. Hello World! + 8 fields | 4. Source change `v1.0.0` → `v1.1.0` | 5. New deployment | 6. Verification + logs |
|---|---|---|---|---|---|---|
| DigitalOcean App Platform | ![DigitalOcean deploy success v1.0.0](assets/evidence/01-digitalocean/01-digitalocean-deploy-success-v1.0.0.jpg) | ![DigitalOcean public URL v1.0.0](assets/evidence/01-digitalocean/02-digitalocean-url-8fields-v1.0.0.jpg) | ![DigitalOcean 8 fields v1.0.0](assets/evidence/01-digitalocean/02-digitalocean-url-8fields-v1.0.0.jpg) | ![DigitalOcean diff v1.1.0](assets/evidence/01-digitalocean/03-digitalocean-diff-v1.1.0.png) | ![DigitalOcean redeploy v1.1.0](assets/evidence/01-digitalocean/04-digitalocean-url-8fields-v1.1.0.jpg) | ![DigitalOcean logs v1.1.0](assets/evidence/01-digitalocean/05-digitalocean-deploy-logs-v1.1.0.jpg) |
| Vercel | [INSERT SCREENSHOT: Vercel deploy success] | [INSERT SCREENSHOT: Vercel public URL] | [INSERT SCREENSHOT: Vercel page with 8 fields v1.0.0] | [INSERT SCREENSHOT: Vercel config.js change v1.1.0] | [INSERT SCREENSHOT: Vercel redeploy from main] | [INSERT SCREENSHOT: Vercel v1.1.0 + build logs] |
| Supabase | ![Supabase deploy & endpoint](assets/evidence/03-supabase/01-supabase-deploy-details.png) | ![Supabase endpoint URL v1.0.0](assets/evidence/03-supabase/02-supabase-url-v1.0.0.jpg) | ![Supabase 8 fields v1.0.0](assets/evidence/03-supabase/02-supabase-url-v1.0.0.jpg) | ![Supabase diff v1.1.0](assets/evidence/03-supabase/03-supabase-diff-index-ts-v1.1.0.png) | ![Supabase redeploy v1.1.0](assets/evidence/03-supabase/04-supabase-url-v1.1.0.jpg) | ![Supabase logs](assets/evidence/03-supabase/05-supabase-logs.png) |
| Railway | ![Railway deployments](assets/evidence/04-railway/01-railway-deployments-v1.0.0-y-v1.1.0.png) | ![Railway public URL v1.0.0](assets/evidence/04-railway/02-railway-url-8fields-v1.0.0.jpg) | ![Railway 8 fields v1.0.0](assets/evidence/04-railway/02-railway-url-8fields-v1.0.0.jpg) | ![Railway diff v1.1.0](assets/evidence/04-railway/03-railway-diff-app-config-v1.1.0.png) | ![Railway redeploy v1.1.0](assets/evidence/04-railway/04-railway-url-8fields-v1.1.0.jpg) | ![Railway logs](assets/evidence/04-railway/05-railway-deploy-logs-v1.1.0.png) |
| Netlify | [INSERT SCREENSHOT: Netlify deploy success] | [INSERT SCREENSHOT: Netlify public URL] | [INSERT SCREENSHOT: Netlify page with 8 fields v1.0.0] | [INSERT SCREENSHOT: Netlify commit diff v1.1.0] | [INSERT SCREENSHOT: Netlify redeploy] | [INSERT SCREENSHOT: Netlify v1.1.0 + deploy logs] |
| Heroku | [INSERT SCREENSHOT: Heroku deploy success] | [INSERT SCREENSHOT: Heroku public URL] | [INSERT SCREENSHOT: Heroku page with 8 fields v1.0.0] | [INSERT SCREENSHOT: Heroku commit diff v1.1.0] | [INSERT SCREENSHOT: Heroku subtree redeploy] | [INSERT SCREENSHOT: Heroku v1.1.0 + heroku logs] |
| AWS Elastic Beanstalk | [INSERT SCREENSHOT: EB environment Green/Ok] | [INSERT SCREENSHOT: EB public CNAME] | [INSERT SCREENSHOT: EB page with 8 fields v1.0.0] | [INSERT SCREENSHOT: EB app-config.json change v1.1.0] | [INSERT SCREENSHOT: GitHub Actions + EB version update] | [INSERT SCREENSHOT: EB v1.1.0 + CloudWatch/Actions logs] |
| AWS Amplify | ![Amplify deploy success v1.0.0](assets/evidence/08-aws-amplify/01-amplify-deploy-success-v1.0.0.png) | ![Amplify public URL v1.0.0](assets/evidence/08-aws-amplify/02-amplify-public-url-8fields-v1.0.0.jpg) | ![Amplify 8 fields v1.0.0](assets/evidence/08-aws-amplify/02-amplify-public-url-8fields-v1.0.0.jpg) | ![Amplify diff v1.1.0](assets/evidence/08-aws-amplify/03-amplify-diff-v1.1.0.png) | ![Amplify redeploy v1.1.0](assets/evidence/08-aws-amplify/04-amplify-redeploy-success-v1.1.0.png) | ![Amplify v1.1.0](assets/evidence/08-aws-amplify/05-amplify-public-url-8fields-v1.1.0.jpg) ![Amplify access logs](assets/evidence/08-aws-amplify/06-amplify-access-logs.png) |

### 6.2 Detailed Captions

**Figure 1. DigitalOcean App Platform.** Initial Production deployment (`octopus-app`, `$0.00/mo` Static Site, `v1.0.0`), public URL `https://octopus-app-levwf.ondigitalocean.app` displaying all 8 mandatory fields (`v1.0.0`), GitHub commit `e8b4e93` diff (`v1.0.0` → `v1.1.0`), redeployed `v1.1.0` page at the same public URL, and App Platform Build Logs (`Uploaded 7 files`, `build complete`).

![DigitalOcean deploy success v1.0.0](assets/evidence/01-digitalocean/01-digitalocean-deploy-success-v1.0.0.jpg)
![DigitalOcean public URL and 8 fields v1.0.0](assets/evidence/01-digitalocean/02-digitalocean-url-8fields-v1.0.0.jpg)
![DigitalOcean source change v1.0.0 to v1.1.0](assets/evidence/01-digitalocean/03-digitalocean-diff-v1.1.0.png)
![DigitalOcean public URL and 8 fields v1.1.0](assets/evidence/01-digitalocean/04-digitalocean-url-8fields-v1.1.0.jpg)
![DigitalOcean build and deploy logs v1.1.0](assets/evidence/01-digitalocean/05-digitalocean-deploy-logs-v1.1.0.jpg)

**Figure 2. Vercel.** [INSERT SCREENSHOT: successful Production deployment from `main`, `*.vercel.app` URL, page with all 8 fields at `v1.0.0`, `config.js` version change, automatic redeployment, page at `v1.1.0`, and build logs.]

**Figure 3. Supabase.** Edge Function deployment details and endpoint URL, public response with all 8 fields (`v1.0.0`), `index.ts` source change (`v1.0.0` → `v1.1.0`), redeployed `v1.1.0` response, and Edge Function invocation logs (`200 GET`).

![Supabase deploy and endpoint details](assets/evidence/03-supabase/01-supabase-deploy-details.png)
![Supabase public URL and 8 fields v1.0.0](assets/evidence/03-supabase/02-supabase-url-v1.0.0.jpg)
![Supabase source change v1.0.0 to v1.1.0](assets/evidence/03-supabase/03-supabase-diff-index-ts-v1.1.0.png)
![Supabase public URL and 8 fields v1.1.0](assets/evidence/03-supabase/04-supabase-url-v1.1.0.jpg)
![Supabase Edge Function invocation logs](assets/evidence/03-supabase/05-supabase-logs.png)

**Figure 4. Railway.** Deployment history (`v1.0.0` and `v1.1.0`), public URL with all 8 fields (`v1.0.0`), `app-config.json` source change (`v1.0.0` → `v1.1.0`), redeployed `v1.1.0` page, and Railway Deploy Logs (`v1.1.0`).

![Railway deployments history v1.0.0 and v1.1.0](assets/evidence/04-railway/01-railway-deployments-v1.0.0-y-v1.1.0.png)
![Railway public URL and 8 fields v1.0.0](assets/evidence/04-railway/02-railway-url-8fields-v1.0.0.jpg)
![Railway source change v1.0.0 to v1.1.0](assets/evidence/04-railway/03-railway-diff-app-config-v1.1.0.png)
![Railway public URL and 8 fields v1.1.0](assets/evidence/04-railway/04-railway-url-8fields-v1.1.0.jpg)
![Railway deploy logs v1.1.0](assets/evidence/04-railway/05-railway-deploy-logs-v1.1.0.png)

**Figure 5. Netlify.** [INSERT SCREENSHOT: successful deployment, public URL, page with all 8 fields, source change, redeployment, updated page and deploy logs.]

**Figure 6. Heroku.** [INSERT SCREENSHOT: successful paid-plan deployment via `git subtree push --prefix 06-heroku heroku main`, public URL, page with all 8 fields, source change, redeployment, updated page and `heroku logs --tail`.]

**Figure 7. AWS Elastic Beanstalk.** [INSERT SCREENSHOT: GitHub Actions workflow success, single healthy EB environment, CNAME URL, page with all 8 fields at `v1.0.0`, `app-config.json` change, new EB application version, `/health` and `/api/info` at `v1.1.0`, CloudWatch/Actions logs.]

**Figure 8. AWS Amplify.** Production deployment (`fa8k9t14nn`, `v1.0.0`) from monorepo subfolder `08-aws-amplify`, public URL `https://paas-hello-world-uce.amplify.app` displaying all 8 mandatory fields (`v1.0.0`), GitHub commit `383b116` diff (`v1.0.0` → `v1.1.0`), automatic redeployment (`1l9kadax4k`, `v1.1.0`, Active), verified `v1.1.0` page, and CloudWatch access logs (`GET /app.js` 304, `GET /styles.css` 200).

![Amplify deploy success v1.0.0](assets/evidence/08-aws-amplify/01-amplify-deploy-success-v1.0.0.png)
![Amplify public URL and 8 fields v1.0.0](assets/evidence/08-aws-amplify/02-amplify-public-url-8fields-v1.0.0.jpg)
![Amplify source change v1.0.0 to v1.1.0](assets/evidence/08-aws-amplify/03-amplify-diff-v1.1.0.png)
![Amplify automatic redeployment v1.1.0](assets/evidence/08-aws-amplify/04-amplify-redeploy-success-v1.1.0.png)
![Amplify public URL and 8 fields v1.1.0](assets/evidence/08-aws-amplify/05-amplify-public-url-8fields-v1.1.0.jpg)
![Amplify CloudWatch access logs](assets/evidence/08-aws-amplify/06-amplify-access-logs.png)
