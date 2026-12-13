import express from "express";
import { registerUser, loginUser } from "../Controllers/authController.js";
import validate from "../validations/validate.js";
import registerSchema, { loginSchema } from "../validations/userValidation.js";

const router = express.Router();

router.post("/register", validate(registerSchema), registerUser);
router.post("/login", validate(loginSchema), loginUser);
export default router;
