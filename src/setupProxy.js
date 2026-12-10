const http = require("http");
const { createProxyServer } = require("http-proxy");

// Candidate local ports for the Django API. The frontend's own port is irrelevant.
const candidatePorts = [
  ...Array.from({ length: 21 }, (_, i) => 3000 + i),
  ...Array.from({ length: 21 }, (_, i) => 4000 + i),
  ...Array.from({ length: 21 }, (_, i) => 5000 + i),
  ...Array.from({ length: 21 }, (_, i) => 7000 + i),
  ...Array.from({ length: 31 }, (_, i) => 8000 + i),
  ...Array.from({ length: 21 }, (_, i) => 8080 + i),
  ...Array.from({ length: 21 }, (_, i) => 9000 + i),
  8888,
];

function probe(port, path) {
  return new Promise((resolve) => {
    const req = http.get(
      {
        hostname: "127.0.0.1",
        port,
        path,
        timeout: 650,
        headers: { Accept: "application/json" },
      },
      (res) => {
        let body = "";
        res.setEncoding("utf8");
        res.on("data", (chunk) => {
          body += chunk;
          if (body.length > 8192) req.destroy();
        });
        res.on("end", () => {
          let data = null;
          try { data = JSON.parse(body); } catch {}
          resolve({ status: res.statusCode, data, headers: res.headers });
        });
      }
    );
    req.on("timeout", () => req.destroy());
    req.on("error", () => resolve(null));
  });
}

async function checkDjangoAuth(port) {
  // The auth session route is the decisive check. A generic health page
  // is not enough: stale or unrelated Django instances may answer health.
  const paths = ["/api/v1/auth/session", "/api/v1/auth/session/"];
  for (const path of paths) {
    const result = await probe(port, path);
    if (
      result &&
      result.status === 200 &&
      result.data &&
      typeof result.data.csrfToken === "string" &&
      result.data.csrfToken.length > 0
    ) {
      return { target: `http://127.0.0.1:${port}`, sessionPath: path };
    }
  }
  return null;
}

let cachedTarget = null;
let cachedAt = 0;
let detecting = null;

async function findBackend() {
  if (cachedTarget && Date.now() - cachedAt < 4000) return cachedTarget;
  if (detecting) return detecting;

  detecting = (async () => {
    // Probe in parallel; accept only the instance that serves the real
    // authentication session JSON, not merely a matching health endpoint.
    const results = await Promise.all(candidatePorts.map(checkDjangoAuth));
    const found = results.find(Boolean) || null;
    cachedTarget = found;
    cachedAt = Date.now();
    return found;
  })();

  try {
    return await detecting;
  } finally {
    detecting = null;
  }
}

const proxy = createProxyServer({ changeOrigin: true, xfwd: true });

proxy.on("proxyReq", (proxyReq, req) => {
  const target = req.__djangoTarget;
  if (target) {
    proxyReq.setHeader("Origin", target.target);
    proxyReq.setHeader("Referer", `${target.target}/`);
  }
});

proxy.on("error", (error, req, res) => {
  cachedTarget = null;
  if (!res.headersSent) {
    res.writeHead(502, { "Content-Type": "application/json; charset=utf-8" });
  }
  if (!res.writableEnded) {
    res.end(JSON.stringify({
      detail: "اتصال به بک‌اند احراز هویت قطع شد. سرور Django را بررسی و دوباره تلاش کنید."
    }));
  }
});

module.exports = function (app) {
  app.use(async (req, res, next) => {
    if (!req.url || !req.url.startsWith("/api/")) return next();

    const backend = await findBackend();
    if (!backend) {
      res.status(502).json({
        detail:
          "هیچ بک‌اندی با مسیر واقعی /api/v1/auth/session پیدا نشد. سرور Django یا مسیرهای احراز هویت آن را بررسی کنید.",
      });
      return;
    }

    req.__djangoTarget = backend;
    proxy.web(req, res, { target: backend.target, changeOrigin: true });
  });
};
