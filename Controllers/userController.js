import User from "../models/User.js";
import AppError from "../utils/AppError.js";
import redisClient from "../utils/redis.js";
import bcrypt from "bcryptjs";

export const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return next(new AppError("User not found", 404));
    }

    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
};

export const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().select("-password");

    res.status(200).json(users);
  } catch (error) {
    next(error);
  }
};

export const createUser = async (req, res, next) => {
  try {
    const { name, email, age, password } = req.body;

    if (!name || !name.trim() || !email || !age || !password) {
      return res.status(400).json({
        message: "Name, email, age and password are required",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      age,
      password: hashedPassword,
    });

    try {
      await redisClient.del("users:public");
      await redisClient.del("users:admin");
    } catch (error) {
      console.error("Cache invalidation failed:", error.message);
    }
    const userResponse = newUser.toObject();
    delete userResponse.password;

    res.status(201).json(userResponse);
  } catch (error) {
    next(error);
  }
};

export const getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return next(new AppError("User not found", 404));
    }

    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
};

export const updateUser = async (req, res, next) => {
  try {
    const { name } = req.body;

    if (!name || typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        message: "Name is required",
      });
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { name: name.trim() },
      { new: true, runValidators: true },
    );
    await redisClient.del("users");

    if (!updatedUser) {
      return next(new AppError("User not found", 404));
    }

    await redisClient.del("users:public");
    await redisClient.del("users:admin");

    res.status(200).json(updatedUser);
    res.status(200).json(updatedUser);
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);

    if (!deletedUser) {
      return next(new AppError("User not found", 404));
    }
    await redisClient.del("users:public");
    await redisClient.del("users:admin");
    res.status(200).json({
      message: "User deleted successfully",
      user: deletedUser,
    });
  } catch (error) {
    next(error);
  }
};

export const testError = (req, res, next) => {
  next(new AppError("User not found", 404));
};
