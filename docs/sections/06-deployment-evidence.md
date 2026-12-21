## 6. Graphical Evidence of the Deployment Process

This section reserves one evidence frame for each of the six Section 5.4 validation milestones on each of the eight platforms. Replace every `[INSERT SCREENSHOT: ...]` slot with a real capture taken during this assignment. Do not paste screenshots from previous deployments.

### 6.1 Evidence Matrix

| Platform | 1. Successful deploy | 2. Public URL | 3. Hello World! + 8 fields | 4. Source change `v1.0.0` → `v1.1.0` | 5. New deployment | 6. Verification + logs |
|---|---|---|---|---|---|---|
| DigitalOcean App Platform | [INSERT SCREENSHOT: DO deploy success] | [INSERT SCREENSHOT: DO public URL] | [INSERT SCREENSHOT: DO page with 8 fields v1.0.0] | [INSERT SCREENSHOT: DO commit diff v1.1.0] | [INSERT SCREENSHOT: DO redeploy] | [INSERT SCREENSHOT: DO v1.1.0 + logs] |
| Vercel | [INSERT SCREENSHOT: Vercel deploy success] | [INSERT SCREENSHOT: Vercel public URL] | [INSERT SCREENSHOT: Vercel page with 8 fields v1.0.0] | [INSERT SCREENSHOT: Vercel config.js change v1.1.0] | [INSERT SCREENSHOT: Vercel redeploy from main] | [INSERT SCREENSHOT: Vercel v1.1.0 + build logs] |
| Supabase | [INSERT SCREENSHOT: Supabase function deploy success] | [INSERT SCREENSHOT: Supabase endpoint URL] | [INSERT SCREENSHOT: Supabase response with 8 fields v1.0.0] | [INSERT SCREENSHOT: Supabase code change v1.1.0] | [INSERT SCREENSHOT: Supabase redeploy] | [INSERT SCREENSHOT: Supabase v1.1.0 + logs] |
| Railway | [INSERT SCREENSHOT: Railway deploy success] | [INSERT SCREENSHOT: Railway public URL] | [INSERT SCREENSHOT: Railway page with 8 fields v1.0.0] | [INSERT SCREENSHOT: Railway commit diff v1.1.0] | [INSERT SCREENSHOT: Railway redeploy] | [INSERT SCREENSHOT: Railway v1.1.0 + logs] |
| Netlify | [INSERT SCREENSHOT: Netlify deploy success] | [INSERT SCREENSHOT: Netlify public URL] | [INSERT SCREENSHOT: Netlify page with 8 fields v1.0.0] | [INSERT SCREENSHOT: Netlify commit diff v1.1.0] | [INSERT SCREENSHOT: Netlify redeploy] | [INSERT SCREENSHOT: Netlify v1.1.0 + deploy logs] |
| Heroku | [INSERT SCREENSHOT: Heroku deploy success] | [INSERT SCREENSHOT: Heroku public URL] | [INSERT SCREENSHOT: Heroku page with 8 fields v1.0.0] | [INSERT SCREENSHOT: Heroku commit diff v1.1.0] | [INSERT SCREENSHOT: Heroku subtree redeploy] | [INSERT SCREENSHOT: Heroku v1.1.0 + heroku logs] |
| AWS Elastic Beanstalk | [INSERT SCREENSHOT: EB environment Green/Ok] | [INSERT SCREENSHOT: EB public CNAME] | [INSERT SCREENSHOT: EB page with 8 fields v1.0.0] | [INSERT SCREENSHOT: EB app-config.json change v1.1.0] | [INSERT SCREENSHOT: GitHub Actions + EB version update] | [INSERT SCREENSHOT: EB v1.1.0 + CloudWatch/Actions logs] |
| AWS Amplify | [INSERT SCREENSHOT: Amplify build success] | [INSERT SCREENSHOT: Amplify public URL] | [INSERT SCREENSHOT: Amplify page with 8 fields v1.0.0] | [INSERT SCREENSHOT: Amplify commit diff v1.1.0] | [INSERT SCREENSHOT: Amplify redeploy] | [INSERT SCREENSHOT: Amplify v1.1.0 + build logs] |

### 6.2 Detailed Captions

**Figure 1. DigitalOcean App Platform.** [INSERT SCREENSHOT: successful deployment, public URL, page with all 8 fields, `v1.0.0` → `v1.1.0` source change, redeployment, verification and logs.]

**Figure 2. Vercel.** [INSERT SCREENSHOT: successful Production deployment from `main`, `*.vercel.app` URL, page with all 8 fields at `v1.0.0`, `config.js` version change, automatic redeployment, page at `v1.1.0`, and build logs.]

**Figure 3. Supabase.** [INSERT SCREENSHOT: Edge Function deployment, public endpoint, response with all 8 fields, source change, redeployment, updated response and logs.]

**Figure 4. Railway.** [INSERT SCREENSHOT: successful deployment, public URL, page with all 8 fields, source change, redeployment, updated page and logs.]

**Figure 5. Netlify.** [INSERT SCREENSHOT: successful deployment, public URL, page with all 8 fields, source change, redeployment, updated page and deploy logs.]

**Figure 6. Heroku.** [INSERT SCREENSHOT: successful paid-plan deployment via `git subtree push --prefix 06-heroku heroku main`, public URL, page with all 8 fields, source change, redeployment, updated page and `heroku logs --tail`.]

**Figure 7. AWS Elastic Beanstalk.** [INSERT SCREENSHOT: GitHub Actions workflow success, single healthy EB environment, CNAME URL, page with all 8 fields at `v1.0.0`, `app-config.json` change, new EB application version, `/health` and `/api/info` at `v1.1.0`, CloudWatch/Actions logs.]

**Figure 8. AWS Amplify.** [INSERT SCREENSHOT: successful build with `appRoot` subfolder, public URL, page with all 8 fields, source change, redeployment, updated page and build logs.]
