// create-admin.js
// ═══════════════════════════════════════════════════════════
//  FindMate – Admin Account Creation Script  (v6.1)
//
//  Run this ONCE to create the default admin account.
//
//  HOW TO RUN:
//    node create-admin.js
//
//  Set ADMIN_EMAIL and ADMIN_PASSWORD in your .env file
//  (or they fall back to the defaults shown below).
//
//  Make sure your .env file is configured and MongoDB is
//  running before executing this script.
// ═══════════════════════════════════════════════════════════

require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt   = require("bcryptjs");

const MONGO_URI      = process.env.MONGO_URI || "mongodb://localhost:27017/findmate";
const ADMIN_EMAIL    = process.env.ADMIN_EMAIL    || "admin@findmate.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "ChangeMe@123";
const ADMIN_NAME     = process.env.ADMIN_NAME     || "FindMate Admin";

async function createAdmin() {
  try {
    console.log("🔌 Connecting to MongoDB...");
    await mongoose.connect(MONGO_URI);
    console.log("✅ Connected to MongoDB");

    const User = require("./src/models/User");

    const existingAdmin = await User.findOne({ email: ADMIN_EMAIL });

    if (existingAdmin) {
      if (existingAdmin.role !== "admin") {
        existingAdmin.role = "admin";
        await existingAdmin.save();
        console.log(`✅ Upgraded existing account to admin: ${ADMIN_EMAIL}`);
      } else {
        console.log(`ℹ️  Admin account already exists: ${ADMIN_EMAIL}`);
        console.log("   No changes made.");
      }
    } else {
      await User.create({
        name:     ADMIN_NAME,
        email:    ADMIN_EMAIL,
        password: ADMIN_PASSWORD,
        role:     "admin",
      });

      console.log("✅ Admin account created successfully!");
      console.log("─────────────────────────────────────────");
      console.log(`   Email:    ${ADMIN_EMAIL}`);
      console.log(`   Role:     admin`);
      console.log("─────────────────────────────────────────");
      console.log("⚠️  Change the password after first login!");
    }

  } catch (error) {
    console.error("❌ Error creating admin:", error.message);
  } finally {
    await mongoose.disconnect();
    console.log("🔌 Disconnected from MongoDB");
    process.exit(0);
  }
}

createAdmin();
