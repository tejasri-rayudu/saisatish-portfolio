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

// Upload an image (admin only)
export const uploadImage = (req, res) => {
  if (!req.file) return res.status(400).json({ message: "No image uploaded" });
  res.status(201).json({ url: `/uploads/${req.file.filename}` });
};