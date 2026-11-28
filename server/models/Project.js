import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    category: {
      type: String,
      enum: ["Prep", "Paint","Roto","Other"],
      default: "Prep",
    },
    description: { type: String, default: "" },
    role: { type: String, default: "" },
    tools: [{ type: String }],
    year: { type: Number },
    thumbnail: { type: String, default: "" },
    beforeImage: { type: String, default: "" },
    afterImage: { type: String, default: "" },
    videoUrl: { type: String, default: "" },
    videoFile:{type:String,default:""},
    gallery:[{type:String}],
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("Project", projectSchema);