/**
 * Minimal Hello World server for Railway.
 * Uses only Node.js built-in modules (no external dependencies).
 * Single Production environment (main). Version bump for Section 5.4:
 *   update "version" in app-config.json from "v1.0.0" to "v1.1.0".
 */
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const HOST = "0.0.0.0";
const PORT = Number(process.env.PORT) || 3000;
const CONFIG_PATH = path.join(__dirname, "app-config.json");
const STYLES_PATH = path.join(__dirname, "styles.css");

function loadConfig() {
  const raw = fs.readFileSync(CONFIG_PATH, "utf8");
  return JSON.parse(raw);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderPage(config) {
  const members = Array.isArray(config.members) ? config.members : [];
  const membersHtml = members
    .map((name) => `            <li>${escapeHtml(name)}</li>`)
    .join("\n");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="Hello World PaaS deployment for Web Programming at Central University of Ecuador, deployed on Railway." />
  <title>${escapeHtml(config.message)} | ${escapeHtml(config.platform)} | UCE</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/styles.css" />
</head>
<body>
  <div class="page-bg" aria-hidden="true"></div>
  <main class="shell">
    <header class="hero card">
      <p class="eyebrow">Platform as a Service (PaaS) · Group Assignment</p>
      <p class="badge">${escapeHtml(config.platform)}</p>
      <h1>${escapeHtml(config.message)}</h1>
      <p class="subtitle">Minimal Node.js deployment for the Web Programming course.</p>
      <div class="meta-row">
        <span class="meta-pill">Version: <strong>${escapeHtml(config.version)}</strong></span>
        <span class="meta-pill">Last updated: <strong>${escapeHtml(config.lastUpdated)}</strong></span>
      </div>
    </header>

    <section class="grid">
      <article class="card">
        <h2 class="card-title">Institutional Information</h2>
        <dl class="details">
          <div class="detail-row">
            <dt>University</dt>
            <dd>${escapeHtml(config.university)}</dd>
          </div>
          <div class="detail-row">
            <dt>Degree / Career</dt>
            <dd>${escapeHtml(config.career)}</dd>
          </div>
          <div class="detail-row">
            <dt>Subject</dt>
            <dd>Subject: ${escapeHtml(config.subject)}</dd>
          </div>
          <div class="detail-row">
            <dt>Group</dt>
            <dd>${escapeHtml(config.group)}</dd>
          </div>
          <div class="detail-row">
            <dt>Platform</dt>
            <dd>${escapeHtml(config.platform)}</dd>
          </div>
          <div class="detail-row">
            <dt>Application version</dt>
            <dd>${escapeHtml(config.version)}</dd>
          </div>
        </dl>
      </article>

      <article class="card">
        <h2 class="card-title">Team Members</h2>
        <p class="muted">Full names of the 5 group members:</p>
        <ol class="members">
${membersHtml}
        </ol>
      </article>
    </section>

    <footer class="footer">
      <p>Central University of Ecuador (UCE) · Faculty of Engineering and Applied Sciences · 2026</p>
      <p class="footer-note">Single Production environment (<code>main</code>) · Endpoints: <code>/</code>, <code>/health</code>, <code>/api/info</code></p>
    </footer>
  </main>
</body>
</html>`;
}

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(JSON.stringify(payload, null, 2));
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || "/").split("?")[0];

  try {
    if (urlPath === "/health") {
      const config = loadConfig();
      sendJson(res, 200, {
        status: "UP",
        platform: config.platform,
        version: config.version,
        timestamp: new Date().toISOString(),
      });
      return;
    }

    if (urlPath === "/api/info") {
      const config = loadConfig();
      sendJson(res, 200, {
        ...config,
        nodeVersion: process.version,
        uptimeSeconds: Math.round(process.uptime()),
        timestamp: new Date().toISOString(),
      });
      return;
    }

    if (urlPath === "/styles.css") {
      const css = fs.readFileSync(STYLES_PATH, "utf8");
      res.writeHead(200, {
        "Content-Type": "text/css; charset=utf-8",
        "Cache-Control": "public, max-age=300",
      });
      res.end(css);
      return;
    }

    if (urlPath === "/" || urlPath === "/index.html") {
      const config = loadConfig();
      console.log(`[${new Date().toISOString()}] GET ${urlPath} -> ${config.platform} ${config.version}`);
      res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
      });
      res.end(renderPage(config));
      return;
    }

    sendJson(res, 404, { error: "Not Found", path: urlPath });
  } catch (err) {
    console.error("Request error:", err);
    sendJson(res, 500, { error: "Internal Server Error" });
  }
});

server.listen(PORT, HOST, () => {
  const config = loadConfig();
  console.log(
    `[${new Date().toISOString()}] ${config.platform} Hello World (${config.version}) listening on http://${HOST}:${PORT}`
  );
});
