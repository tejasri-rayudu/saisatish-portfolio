import dotenv from "dotenv";
import connectDB from "../config/db.js";
import Project from "../models/Project.js";
import Credit from "../models/Credit.js";

dotenv.config();

const projects = [
  {
    title: "Hero Roto",
    slug: "hero-roto",
    category: "Roto",
    description: "Detailed hair and motion-blur roto for a hero character.",
    role: "Roto Artist",
    tools: ["Silhouette", "Mocha Pro"],
    year: 2026,
    featured: true,
  },
  {
    title: "Crowd Roto",
    slug: "crowd-roto",
    category: "Roto",
    description: "Clean mattes for a busy crowd scene across 120 frames.",
    role: "Roto Artist",
    tools: ["Silhouette", "Nuke"],
    year: 2025,
    featured: true,
  },
  {
    title: "Night Street Cleanup",
    slug: "night-street-cleanup",
    category: "Paint",
    description: "Wire, rig and crew removal on a night exterior.",
    role: "Paint Artist",
    tools: ["Nuke", "Silhouette"],
    year: 2026,
    featured: true,
  },
  {
    title: "Set Cleanup",
    slug: "set-cleanup",
    category: "Paint",
    description: "Removing modern signs and equipment from a period set.",
    role: "Paint Artist",
    tools: ["Nuke", "Photoshop"],
    year: 2025,
  },
];

const credits = [
  { title: "Sample Film One", type: "Film", role: "Roto", year: 2026 },
  { title: "Sample Series", type: "Series", role: "Roto and Paint", year: 2025 },
  { title: "Sample Ad Campaign", type: "Ad", role: "Paint", year: 2025 },
];

const seed = async () => {
  await connectDB();
  await Project.deleteMany();
  await Credit.deleteMany();
  await Project.insertMany(projects);
  await Credit.insertMany(credits);
  console.log("Sample data added");
  process.exit(0);
};

seed();