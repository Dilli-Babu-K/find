// src/middleware/errorHandler.js
// ═══════════════════════════════════════════════════════════
//  FindMate – Global Error Handler (v6.1)
//
//  Catches all errors passed via next(error).
//  Hides stack traces in production.
//  Handles common Mongoose and JWT errors gracefully.
// ═══════════════════════════════════════════════════════════

const errorHandler = (err, req, res, next) => {
  const isProd = process.env.NODE_ENV === "production";

  // Default status and message
  let statusCode = err.statusCode || err.status || 500;
  let message    = err.message    || "Internal Server Error";

  // ── Mongoose: duplicate key (e.g. email already exists) ──
  if (err.code === 11000) {
    statusCode = 400;
    const field = Object.keys(err.keyValue || {})[0] || "field";
    message = `A record with that ${field} already exists.`;
  }

  // ── Mongoose: validation error ────────────────────────────
  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors)
      .map(e => e.message)
      .join(". ");
  }

  // ── Mongoose: invalid ObjectId ────────────────────────────
  if (err.name === "CastError") {
    statusCode = 400;
    message = `Invalid value for field: ${err.path}`;
  }

  // ── JWT: token expired ────────────────────────────────────
  if (err.name === "TokenExpiredError") {
    statusCode = 401;
    message = "Your session has expired. Please log in again.";
  }

  // ── JWT: invalid signature ────────────────────────────────
  if (err.name === "JsonWebTokenError") {
    statusCode = 401;
    message = "Invalid token. Please log in again.";
  }

  // ── Multer: file too large ────────────────────────────────
  if (err.code === "LIMIT_FILE_SIZE") {
    statusCode = 413;
    message = `File too large. Maximum size is ${process.env.MAX_IMAGE_SIZE_MB || 5} MB.`;
  }

  // Log full error details server-side (never send stack to client)
  if (!isProd) {
    console.error(`[${req.method}] ${req.originalUrl} → ${statusCode}`, err);
  } else if (statusCode >= 500) {
    console.error(`[ERROR] ${req.method} ${req.originalUrl}:`, err.message);
  }

  res.status(statusCode).json({
    success: false,
    message,
    // Include stack only in development for easier debugging
    ...((!isProd && err.stack) && { stack: err.stack }),
  });
};

module.exports = errorHandler;
