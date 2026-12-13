import bcrypt from "bcryptjs";
import User from "../models/User.js";
import jwt from "jsonwebtoken";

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

    // DEBUG 1
    console.log("Email received:", email);
    console.log("User found:", !!user);

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    // DEBUG 2
    console.log("Password matches:", isPasswordValid);

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const safeUser = user.toObject();
    delete safeUser.password;

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.status(200).json({
      message: "Login successful",
      token,
      user: safeUser,
    });
  } catch (error) {
    next(error);
  }
};
