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
import ownerOrAdminMiddleware from "../ownerOrAdminMiddleware.js";
const router = express.Router();

// Profile
router.get("/profile", authMiddleware, getProfile);

// Admin
router.get(
  "/admin/users",
  authMiddleware,
  adminMiddleware,
  ownerOrAdminMiddleware,
  cacheMiddleware("users:admin"),
  getAllUsers,
);
// CRUD
router.post("/users", createUser);
router.get("/users", cacheMiddleware("users:public"), getAllUsers);
router.get("/users/:id", authMiddleware, ownerOrAdminMiddleware, getUserById);
router.patch("/users/:id", ownerOrAdminMiddleware, updateUser);
router.delete("/users/:id", ownerOrAdminMiddleware, deleteUser);
router.get("/test-error", testError);

export default router;
