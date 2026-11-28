import express from "express";
import {
  getCredits,
  createCredit,
  updateCredit,
  deleteCredit,
} from "../controllers/creditController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Anyone can view credits
router.get("/", getCredits);

// Only the logged-in admin can do these
router.post("/", protect, createCredit);
router.put("/:id", protect, updateCredit);
router.delete("/:id", protect, deleteCredit);

export default router;