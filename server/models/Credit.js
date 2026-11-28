import mongoose from "mongoose";

const creditSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    type: {
      type: String,
      enum: ["Film", "Series", "Ad", "Other"],
      default: "Film",
    },
    role: { type: String, default: "" },
    year: { type: Number },
    image: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.model("Credit", creditSchema);