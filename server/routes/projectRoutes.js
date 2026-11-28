import express from "express";
import {
  getProjects,
  getProjectBySlug,
  createProject,
  updateProject,
  deleteProject,
  uploadImage,
} from "../controllers/projectController.js";
import { protect } from "../middleware/authMiddleware.js";
import { upload } from "../middleware/uploadMiddleware.js";

const router = express.Router();

// Anyone can view projects
router.get("/", getProjects);
router.get("/:slug", getProjectBySlug);

// Only the logged-in admin can do these
router.post("/upload", protect, upload.single("image"), uploadImage);
router.post("/", protect, createProject);
router.put("/:id", protect, updateProject);
router.delete("/:id", protect, deleteProject);

export default router;