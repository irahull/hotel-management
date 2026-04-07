#!/usr/bin/env node
/**
 * Setup script to make a user an admin
 * Run: npx ts-node scripts/make-admin.ts <email>
 */

import mongoose from "mongoose";
import { User } from "@/lib/models";

async function makeAdmin(email: string) {
  try {
    await mongoose.connect(process.env.MONGODB_URI || "");

    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      console.error(`❌ User with email ${email} not found`);
      process.exit(1);
    }

    user.role = "admin";
    await user.save();

    console.log(`✅ User ${email} has been promoted to admin`);
    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
}

const email = process.argv[2];
if (!email) {
  console.error("Usage: npx ts-node scripts/make-admin.ts <email>");
  console.error("Example: npx ts-node scripts/make-admin.ts admin@example.com");
  process.exit(1);
}

makeAdmin(email);
