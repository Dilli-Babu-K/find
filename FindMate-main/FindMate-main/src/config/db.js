// src/config/db.js
// ─────────────────────────────────────────────────────────
//  FindMate – MongoDB Connection (v6.1)
//
//  Uses MONGO_URI from .env.
//  Logs connection details on success.
//  Exits the process on failure — nothing works without the DB.
// ─────────────────────────────────────────────────────────

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

// Log disconnect events for visibility
mongoose.connection.on("disconnected", () => {
  console.warn("⚠️  MongoDB disconnected");
});

mongoose.connection.on("reconnected", () => {
  console.log("✅ MongoDB reconnected");
});

module.exports = connectDB;
