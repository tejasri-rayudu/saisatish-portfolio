import express from "express";
import {
  sendMessage,
  getMessages,
  deleteMessage,
} from "../controllers/contactController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Anyone can send a message from the contact form
router.post("/", sendMessage);

// Only the logged-in admin can read or delete messages
router.get("/", protect, getMessages);
router.delete("/:id", protect, deleteMessage);

export default router;