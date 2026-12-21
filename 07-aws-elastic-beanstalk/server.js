/**
 * Minimal Hello World server for AWS Elastic Beanstalk.
 * Uses only Node.js built-in modules (no external dependencies).
 * Single Production environment (main). Version bump for Section 5.4:
 *   update "version" in app-config.json from "v1.0.0" to "v1.1.0".
 */
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const HOST = "0.0.0.0";
const PORT = Number(process.env.PORT) || 8080;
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
  <meta name="description" content="Hello World PaaS deployment for Web Programming at Central University of Ecuador, deployed on AWS Elastic Beanstalk." />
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
      <p class="footer-note">Single Production environment (<code>main</code>) · No secrets stored in this repository.</p>
    </footer>
  </main>
</body>
</html>`;
}

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload, null, 2);
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  });
  res.end(body);
}

function sendHtml(res, statusCode, html) {
  res.writeHead(statusCode, {
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  });
  res.end(html);
}

function sendText(res, statusCode, text, contentType) {
  res.writeHead(statusCode, {
    "Content-Type": contentType,
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  });
  res.end(text);
}

const server = http.createServer((req, res) => {
  try {
    const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
    const pathname = url.pathname;

    if (req.method !== "GET") {
      sendJson(res, 405, { error: "Method Not Allowed", method: req.method, path: pathname });
      return;
    }

    if (pathname === "/health") {
      const config = loadConfig();
      sendJson(res, 200, {
        status: "UP",
        platform: config.platform,
        version: config.version
      });
      return;
    }

    if (pathname === "/api/info") {
      const config = loadConfig();
      sendJson(res, 200, {
        message: config.message,
        university: config.university,
        career: config.career,
        subject: config.subject,
        group: config.group,
        members: config.members,
        platform: config.platform,
        version: config.version,
        lastUpdated: config.lastUpdated,
        nodeVersion: process.version,
        uptimeSeconds: Math.floor(process.uptime()),
        timestamp: new Date().toISOString()
      });
      return;
    }

    if (pathname === "/styles.css") {
      const css = fs.readFileSync(STYLES_PATH, "utf8");
      sendText(res, 200, css, "text/css; charset=utf-8");
      return;
    }

    if (pathname === "/" || pathname === "/index.html") {
      const config = loadConfig();
      sendHtml(res, 200, renderPage(config));
      return;
    }

    sendJson(res, 404, {
      error: "Not Found",
      message: "The requested resource was not found.",
      path: pathname
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected server error";
    sendJson(res, 500, { error: "Internal Server Error", message });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Hello World (AWS Elastic Beanstalk) listening on http://${HOST}:${PORT}`);
});
