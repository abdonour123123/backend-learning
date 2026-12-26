import express from "express";
import authRateLimiter from "../authRateLimiter.js";
import {
  registerUser,
  loginUser,
  refreshAccessToken,
  logoutUser,
} from "../Controllers/authController.js";
import validate from "../validations/validate.js";
import registerSchema, { loginSchema } from "../validations/userValidation.js";

const router = express.Router();

router.post("/register", validate(registerSchema), registerUser);
router.post("/login", authRateLimiter, validate(loginSchema), loginUser);
router.post("/refresh", authRateLimiter, refreshAccessToken);
router.post("/logout", logoutUser);
export default router;
