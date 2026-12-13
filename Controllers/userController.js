import User from "../models/User.js";
import AppError from "../utils/AppError.js";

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
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    next(error);
  }
};

export const createUser = async (req, res, next) => {
  try {
    const { name, email, age } = req.body;

    if (!name || !name.trim() || !email || !age) {
      return res.status(400).json({
        message: "Name, email and age are required",
      });
    }

    const newUser = await User.create({ name, email, age });

    res.status(201).json(newUser);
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
s;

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

    if (!updatedUser) {
      return next(new AppError("User not found", 404));
    }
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
