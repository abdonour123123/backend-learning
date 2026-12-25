import express from "express";
import {
  getProfile,
  getAllUsers,
  createUser,
  getUserById,
  updateUser,
  deleteUser,
} from "../Controllers/userController.js";
import authMiddleware from "../authMiddleware.js";
import adminMiddleware from "../adminMiddleware.js";
import cacheMiddleware from "../cacheMiddleware.js";
import { testError } from "../Controllers/userController.js";
const router = express.Router();

// Profile
router.get("/profile", authMiddleware, getProfile);

// Admin
router.get(
  "/admin/users",
  authMiddleware,
  adminMiddleware,
  cacheMiddleware("users:admin"),
  getAllUsers,
);  
// CRUD
router.post("/users", createUser);
router.get("/users", cacheMiddleware("users:public"), getAllUsers);
router.get("/users/:id", getUserById);
router.patch("/users/:id", updateUser);
router.delete("/users/:id", deleteUser);
router.get("/test-error", testError);

export default router;
