import { v2 as cloudinary } from "cloudinary";
import Project from "../models/Project.js";

const slugify = (text) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

// Get all projects (can filter by category)
export const getProjects = async (req, res) => {
  const { category, featured, limit } = req.query;
  const filter = {};
  if (category && category !== "All") filter.category = category;
  if (featured === "true") filter.featured = true;

  let query = Project.find(filter).sort({ createdAt: -1 });
  if (limit) query = query.limit(Number(limit));

  res.json(await query);
};

// Get one project by its slug
export const getProjectBySlug = async (req, res) => {
  const project = await Project.findOne({ slug: req.params.slug });
  if (!project) return res.status(404).json({ message: "Project not found" });
  res.json(project);
};

// Add a new project (admin only)
export const createProject = async (req, res) => {
  const data = { ...req.body };
  if (!data.title) return res.status(400).json({ message: "Title is required" });
  data.slug = slugify(data.slug || data.title);
  const project = await Project.create(data);
  res.status(201).json(project);
};

// Edit a project (admin only)
export const updateProject = async (req, res) => {
  const data = { ...req.body };
  if (data.slug) data.slug = slugify(data.slug);
  const project = await Project.findByIdAndUpdate(req.params.id, data, {
    new: true,
    runValidators: true,
  });
  if (!project) return res.status(404).json({ message: "Project not found" });
  res.json(project);
};

// Delete a project (admin only)
export const deleteProject = async (req, res) => {
  const project = await Project.findByIdAndDelete(req.params.id);
  if (!project) return res.status(404).json({ message: "Project not found" });
  res.json({ message: "Project deleted" });
};

// Upload a picture or video to Cloudinary (admin only)
export const uploadImage = async (req, res) => {
  if (!req.file) return res.status(400).json({ message: "No file uploaded" });

  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } =
    process.env;

  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
    return res
      .status(500)
      .json({ message: "Cloudinary is not set up on the server" });
  }

  cloudinary.config({
    cloud_name: CLOUDINARY_CLOUD_NAME,
    api_key: CLOUDINARY_API_KEY,
    api_secret: CLOUDINARY_API_SECRET,
    secure: true,
  });

  try {
    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: "vfx-portfolio", resource_type: "auto" },
        (error, uploaded) => (error ? reject(error) : resolve(uploaded))
      );
      stream.end(req.file.buffer);
    });

    res.status(201).json({ url: result.secure_url });
  } catch (error) {
    res.status(500).json({ message: error.message || "Upload failed" });
  }
};