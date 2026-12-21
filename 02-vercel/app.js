/**
 * Renders the 8 mandatory fields from the single APP_CONFIG source.
 * Keeps the static HTML fallback in sync for deployments without JS execution.
 */
(function renderApp() {
  if (typeof APP_CONFIG === "undefined") return;

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el && typeof value === "string") el.textContent = value;
  };

  setText("message", APP_CONFIG.message);
  setText("platform-badge", APP_CONFIG.platform);
  setText("platform", APP_CONFIG.platform);
  setText("university", APP_CONFIG.university);
  setText("career", APP_CONFIG.career);
  setText("subject", `Subject: ${APP_CONFIG.subject}`);
  setText("group", APP_CONFIG.group);
  setText("version", APP_CONFIG.version);
  setText("version-detail", APP_CONFIG.version);
  setText("last-updated", APP_CONFIG.lastUpdated);

  const list = document.getElementById("members-list");
  if (list && Array.isArray(APP_CONFIG.members)) {
    list.innerHTML = "";
    APP_CONFIG.members.forEach((name) => {
      const li = document.createElement("li");
      li.textContent = name;
      list.appendChild(li);
    });
  }

  document.title = `${APP_CONFIG.message} | ${APP_CONFIG.platform} | UCE`;
})();
