import "dotenv/config";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import User from "./models/User.js";

const resetPassword = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const admin = await User.findOne({ role: "admin" });

    if (!admin) {
      console.log("No admin account found in this database");
      return;
    }

    const newPassword = "AdminPass123!";
    admin.password = await bcrypt.hash(newPassword, 10);

    await admin.save();

    console.log("Password reset successfully");
    console.log("Admin email:", admin.email);
    console.log("Account role:", admin.role);
  } catch (error) {
    console.error("Password reset failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

resetPassword();
