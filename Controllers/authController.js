import bcrypt from "bcryptjs";
import User from "../models/User.js";
import crypto from "node:crypto";
import jwt from "jsonwebtoken";

import generateTokens from "../utils/generateTokens.js";
// REGISTER
export const registerUser = async (req, res, next) => {
  try {
    const { name, email, age, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      age,
      password: hashedPassword,
    });

    const safeUser = newUser.toObject();
    delete safeUser.password;

    res.status(201).json({
      message: "Registration successful",
      user: safeUser,
    });
  } catch (error) {
    next(error);
  }
};

// LOGIN
export const loginUser = async (req, res, next) => {
  console.log("LOGIN CONTROLLER REACHED");

  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select("+password");

    console.log("Email received:", email);
    console.log("User found:", !!user);

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    console.log("Password matches:", isPasswordValid);

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const safeUser = user.toObject();
    delete safeUser.password;

    const { accessToken, refreshToken, refreshTokenHash } = generateTokens(
      user._id.toString(),
    );

    user.refreshTokenHash = refreshTokenHash;
    user.refreshTokenExpires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    await user.save();

    res.status(200).json({
      message: "Login successful",
      accessToken,
      refreshToken,
      user: safeUser,
    });
  } catch (error) {
    next(error);
  }
};

export const refreshAccessToken = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken || typeof refreshToken !== "string") {
      return res.status(400).json({
        message: "Refresh token is required",
      });
    }

    // 1. Verify the refresh token
    const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);

    // 2. Hash the received refresh token
    const refreshTokenHash = crypto
      .createHash("sha256")
      .update(refreshToken)
      .digest("hex");

    // 3. Find the user and compare the stored hash
    const user = await User.findById(decoded.id).select(
      "+refreshTokenHash +refreshTokenExpires",
    );

    if (
      !user ||
      user.refreshTokenHash !== refreshTokenHash ||
      !user.refreshTokenExpires ||
      user.refreshTokenExpires <= new Date()
    ) {
      return res.status(401).json({
        message: "Invalid or expired refresh token",
      });
    }

    // 4. Generate new tokens
    const {
      accessToken,
      refreshToken: newRefreshToken,
      refreshTokenHash: newRefreshTokenHash,
    } = generateTokens(user._id.toString());

    // 5. Replace the old refresh token
    user.refreshTokenHash = newRefreshTokenHash;
    user.refreshTokenExpires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    await user.save();

    // 6. Return the new tokens
    res.status(200).json({
      message: "Tokens refreshed successfully",
      accessToken,
      refreshToken: newRefreshToken,
    });
  } catch (error) {
    if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError"
    ) {
      return res.status(401).json({
        message: "Invalid or expired refresh token",
      });
    }
    next(error);
  }
};
export const logoutUser = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken || typeof refreshToken !== "string") {
      return res.status(400).json({
        message: "Refresh token is required",
      });
    }

    const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);

    const user = await User.findById(decoded.id).select("+refreshTokenHash");

    if (!user) {
      return res.status(401).json({
        message: "Invalid refresh token",
      });
    }

    const tokenHash = crypto
      .createHash("sha256")
      .update(refreshToken)
      .digest("hex");

    if (user.refreshTokenHash !== tokenHash) {
      return res.status(401).json({
        message: "Invalid refresh token",
      });
    }

    user.refreshTokenHash = undefined;
    user.refreshTokenExpires = undefined;

    await user.save();

    res.status(200).json({
      message: "Logout successful",
    });
  } catch (error) {
    if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError"
    ) {
      return res.status(401).json({
        message: "Invalid or expired refresh token",
      });
    }

    next(error);
  }
};
