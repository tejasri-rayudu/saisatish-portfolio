import jwt from "jsonwebtoken";
import User from "../models/User.js";

// Makes a login token that lasts 7 days
const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

// Create the admin account (only works once)
export const registerAdmin = async (req, res) => {
  if ((await User.countDocuments()) > 0) {
    return res.status(403).json({ message: "Admin already exists" });
  }

  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res
      .status(400)
      .json({ message: "Name, email and password are required" });
  }

  const user = await User.create({ name, email, password });
  res.status(201).json({
    _id: user._id,
    name: user.name,
    email: user.email,
    token: signToken(user._id),
  });
};

// Admin login
export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  res.json({
    _id: user._id,
    name: user.name,
    email: user.email,
    token: signToken(user._id),
  });
};

// Get the logged-in admin's details
export const getMe = (req, res) => res.json(req.user);