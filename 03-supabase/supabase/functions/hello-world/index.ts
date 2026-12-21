/**
 * Minimal Hello World HTTP Edge Function for Supabase.
 * Single Production deployment environment.
 * Section 5.4 update validation:
 *   1) Change `version` in APP_CONFIG from "v1.0.0" to "v1.1.0"
 *   2) Update `lastUpdated`
 *   3) Redeploy: `supabase functions deploy hello-world --no-verify-jwt`
 */
import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const APP_CONFIG = {
  message: "Hello World!",
  university: "Central University of Ecuador (Universidad Central del Ecuador)",
  career: "Information Systems Engineering",
  subject: "Web Programming",
  group: "Group 5",
  members: [
    "Sebastián Ismael Escuntar Magno",
    "Ioshua Gabriel Rosero Montaño",
    "Brayann Rodrigo Sango Pilapaña",
    "Jhostin Anderson Molina Panchi",
    "Fernando Santiago Lincango Callatasig",
  ],
  platform: "Supabase",
  version: "v1.1.0",
  lastUpdated: "December 21, 2026",
};

function escapeHtml(value: string): string {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderHtml(): string {
  const membersHtml = APP_CONFIG.members
    .map((name) => `          <li>${escapeHtml(name)}</li>`)
    .join("\n");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="Hello World PaaS deployment for Web Programming at Central University of Ecuador, deployed on Supabase Edge Functions." />
  <title>${escapeHtml(APP_CONFIG.message)} | ${escapeHtml(APP_CONFIG.platform)} | UCE</title>
  <style>
    :root {
      --bg: #0b1220;
      --card: #121c31;
      --border: #24314d;
      --text: #e8eef8;
      --muted: #a9b7ce;
      --accent: #3ecf8e;
      --pill: #18243d;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      font-family: system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif;
      background: radial-gradient(900px 500px at 10% -10%, rgba(62, 207, 142, 0.14), transparent 60%), var(--bg);
      color: var(--text);
      line-height: 1.6;
    }
    .shell { max-width: 980px; margin: 0 auto; padding: 48px 20px 40px; }
    .card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 28px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.28);
    }
    .hero { text-align: center; margin-bottom: 24px; }
    .eyebrow { margin: 0 0 12px; font-size: 0.85rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: var(--accent); }
    .badge {
      display: inline-block;
      margin: 0 0 16px;
      padding: 6px 14px;
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--accent);
      background: rgba(62, 207, 142, 0.12);
      border: 1px solid rgba(62, 207, 142, 0.32);
      border-radius: 999px;
    }
    h1 { margin: 0; font-size: clamp(2.2rem, 6vw, 3.6rem); line-height: 1.1; }
    .subtitle { margin: 14px 0 0; color: var(--muted); }
    .meta-row { margin-top: 20px; display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; }
    .meta-pill { padding: 8px 14px; font-size: 0.86rem; color: var(--muted); background: var(--pill); border: 1px solid #22314f; border-radius: 10px; }
    .meta-pill strong { color: var(--text); }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 20px; }
    .card-title { margin: 0 0 16px; font-size: 1.1rem; }
    dl { margin: 0; }
    .detail-row { display: flex; justify-content: space-between; gap: 12px; padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.06); }
    .detail-row:last-child { border-bottom: none; }
    dt { color: var(--muted); font-size: 0.9rem; }
    dd { margin: 0; text-align: right; font-weight: 500; }
    ol { margin: 10px 0 0; padding-left: 20px; }
    li { padding: 4px 0; }
    .footer { margin-top: 24px; text-align: center; color: var(--muted); font-size: 0.85rem; }
  </style>
</head>
<body>
  <main class="shell">
    <header class="hero card">
      <p class="eyebrow">Platform as a Service (PaaS) / BaaS · Group Assignment</p>
      <p class="badge">${escapeHtml(APP_CONFIG.platform)}</p>
      <h1>${escapeHtml(APP_CONFIG.message)}</h1>
      <p class="subtitle">Minimal HTTP Edge Function (Deno runtime) for the Web Programming course.</p>
      <div class="meta-row">
        <span class="meta-pill">Version: <strong>${escapeHtml(APP_CONFIG.version)}</strong></span>
        <span class="meta-pill">Last updated: <strong>${escapeHtml(APP_CONFIG.lastUpdated)}</strong></span>
      </div>
    </header>

    <section class="grid">
      <article class="card">
        <h2 class="card-title">Institutional Information</h2>
        <dl>
          <div class="detail-row">
            <dt>University</dt>
            <dd>${escapeHtml(APP_CONFIG.university)}</dd>
          </div>
          <div class="detail-row">
            <dt>Degree / Career</dt>
            <dd>${escapeHtml(APP_CONFIG.career)}</dd>
          </div>
          <div class="detail-row">
            <dt>Subject</dt>
            <dd>Subject: ${escapeHtml(APP_CONFIG.subject)}</dd>
          </div>
          <div class="detail-row">
            <dt>Group</dt>
            <dd>${escapeHtml(APP_CONFIG.group)}</dd>
          </div>
          <div class="detail-row">
            <dt>Platform</dt>
            <dd>${escapeHtml(APP_CONFIG.platform)}</dd>
          </div>
          <div class="detail-row">
            <dt>Application version</dt>
            <dd>${escapeHtml(APP_CONFIG.version)}</dd>
          </div>
        </dl>
      </article>

      <article class="card">
        <h2 class="card-title">Team Members</h2>
        <p style="margin:0;color:var(--muted);font-size:0.9rem;">Full names of the 5 group members:</p>
        <ol>
${membersHtml}
        </ol>
      </article>
    </section>

    <footer class="footer">
      <p>Central University of Ecuador (UCE) · Faculty of Engineering and Applied Sciences · 2026</p>
      <p>Single Production Edge Function · Append <code>?format=json</code> for JSON output.</p>
    </footer>
  </main>
</body>
</html>`;
}

Deno.serve((req: Request) => {
  const url = new URL(req.url);
  const accept = req.headers.get("accept") || "";
  const wantsJson =
    url.searchParams.get("format") === "json" ||
    (!accept.includes("text/html") && accept.includes("application/json"));

  console.log(
    JSON.stringify({
      event: "hello_world_request",
      method: req.method,
      path: url.pathname,
      platform: APP_CONFIG.platform,
      version: APP_CONFIG.version,
      timestamp: new Date().toISOString(),
    })
  );

  if (wantsJson) {
    return new Response(
      JSON.stringify(
        {
          ...APP_CONFIG,
          runtime: "Deno (Supabase Edge Functions)",
          timestamp: new Date().toISOString(),
        },
        null,
        2
      ),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "no-store",
        },
      }
    );
  }

  return new Response(renderHtml(), {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
});
