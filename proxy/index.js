const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();

const PORT = process.env.PORT || 10000;

const BACKEND_URL = "https://zerodha-clone-7e2t.onrender.com";
const FRONTEND_URL = "https://zerodha-clone-1-frontend-565p.onrender.com";
const DASHBOARD_URL = "https://zerodha-clone-1-dashboard-ig1b.onrender.com";

app.get("/health", (req, res) => {
  res.send("Proxy server is running");
});

// Backend API
app.use(
  "/api",
  createProxyMiddleware({
    target: BACKEND_URL,
    changeOrigin: true,
  }),
);

// Dashboard
app.use(
  "/dashboard",
  createProxyMiddleware({
    target: DASHBOARD_URL,
    changeOrigin: true,
    pathRewrite: {
      "^/dashboard": "",
    },
  }),
);

// Frontend
app.use(
  "/",
  createProxyMiddleware({
    target: FRONTEND_URL,
    changeOrigin: true,
  }),
);

app.listen(PORT, () => {
  console.log(`Proxy server running on port ${PORT}`);
});
