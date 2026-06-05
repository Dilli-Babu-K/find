// src/app.js
// ═══════════════════════════════════════════════════════════
//  FindMate – Express App  (v6.1: Frontend Serving Added)
//
//  Changes from v6.0:
//  ✅ Express now serves the frontend/ folder as static files
//  ✅ GET / redirects to login.html
//  ✅ All API routes remain fully functional
// ═══════════════════════════════════════════════════════════

const express = require("express");
const cors    = require("cors");
const helmet  = require("helmet");
const morgan  = require("morgan");
const path    = require("path");

const authRoutes     = require("./routes/authRoutes");
const listingRoutes  = require("./routes/listingRoutes");
const healthRoutes   = require("./routes/healthRoutes");
const profileRoutes  = require("./routes/profileRoutes");
const matchingRoutes = require("./routes/matchingRoutes");
const chatRoutes     = require("./routes/chatRoutes");
const reviewRoutes   = require("./routes/reviewRoutes");
const supportRoutes  = require("./routes/supportRoutes");
const adminRoutes    = require("./routes/adminRoutes");
const reportRoutes   = require("./routes/reportRoutes");
const statsRoutes    = require("./routes/statsRoutes");
const notFound       = require("./middleware/notFound");
const errorHandler   = require("./middleware/errorHandler");

const app = express();

// ─── SECURITY ─────────────────────────────────────────────
// Relax helmet's CSP for development so Firebase CDN & Google
// fonts load correctly from the frontend pages.
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
    contentSecurityPolicy: false, // configure CSP manually in production
  })
);

const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(",").map(o => o.trim())
  : ["http://localhost:5000"];

app.use(cors({
  origin: function (origin, callback) {
    if (
      !origin ||
      /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin) ||
      allowedOrigins.includes(origin)
    ) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS: " + origin));
    }
  },
  methods:        ["GET", "POST", "PUT", "DELETE", "PATCH"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials:    true,
}));

// ─── LOGGING ──────────────────────────────────────────────
if (process.env.NODE_ENV !== "production") {
  app.use(morgan("dev"));
}

// ─── BODY PARSING ─────────────────────────────────────────
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// ─── STATIC: UPLOADED IMAGES ──────────────────────────────
app.use(
  "/uploads",
  express.static(path.join(__dirname, "../uploads"), {
    maxAge: "1d",
    fallthrough: false,
  })
);

// ─── STATIC: FRONTEND ─────────────────────────────────────
// Serve the entire frontend/ folder at the web root.
// This makes http://localhost:5000/login.html work, etc.
app.use(
  express.static(path.join(__dirname, "../frontend"), {
    maxAge: "0", // no caching in dev — change to "1h" in production
  })
);

// ─── API ROUTES ───────────────────────────────────────────
app.use("/api/health",    healthRoutes);
app.use("/api/auth",      authRoutes);
app.use("/api/listings",  listingRoutes);
app.use("/api/profile",   profileRoutes);
app.use("/api/matchings", matchingRoutes);
app.use("/api/chat",      chatRoutes);
app.use("/api/reviews",   reviewRoutes);
app.use("/api/support",   supportRoutes);
app.use("/api/admin",     adminRoutes);
app.use("/api/reports",   reportRoutes);
app.use("/api/stats",     statsRoutes);

// ─── ROOT REDIRECT → LOGIN ────────────────────────────────
// Visiting http://localhost:5000 opens login.html
app.get("/", (req, res) => {
  res.redirect("/login.html");
});

// ─── ERROR HANDLING (must be LAST) ────────────────────────
app.use(notFound);
app.use(errorHandler);

module.exports = app;
