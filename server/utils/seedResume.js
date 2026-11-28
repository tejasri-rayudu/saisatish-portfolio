import dotenv from "dotenv";
import connectDB from "../config/db.js";
import Credit from "../models/Credit.js";
import Project from "../models/Project.js";

dotenv.config();

const role = "VFX Prep & Paint";

const credits = [
  { title: "John Wick: Chapter 4", type: "Film" },
  { title: "Extraction 2", type: "Film" },
  { title: "The Lord of the Rings: The Rings of Power", type: "Series" },
  { title: "Hocus Pocus 2", type: "Film" },
  { title: "The Kitchen", type: "Film" },
  { title: "Kingdom (Korean web series)", type: "Series" },
  { title: "Kantara: Chapter 1", type: "Film" },
  { title: "The Raja Saab", type: "Film" },
  { title: "Lucky Baskhar", type: "Film" },
  { title: "Jaat", type: "Film" },
  { title: "Mirai", type: "Film" },
  { title: "Telusu Kada", type: "Film" },
].map((c) => ({ ...c, role }));

const sampleSlugs = [
  "hero-roto",
  "crowd-roto",
  "night-street-cleanup",
  "set-cleanup",
  "ember-run",
  "rooftop-track",
];

const run = async () => {
  await connectDB();
  await Credit.deleteMany();
  await Credit.insertMany(credits);
  await Project.deleteMany({ slug: { $in: sampleSlugs } });
  console.log("Real credits added and sample projects removed");
  process.exit(0);
};

run();