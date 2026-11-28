import express from "express";
import { registerAdmin, login, getMe } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Create the admin account (works only once)
router.post("/register", registerAdmin);

// Admin login
router.post("/login", login);

// Check who is logged in (needs the login token)
router.get("/me", protect, getMe);

export default router;