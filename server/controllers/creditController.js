import Credit from "../models/Credit.js";

// Get all credits (newest year first)
export const getCredits = async (req, res) => {
  res.json(await Credit.find().sort({ year: -1, createdAt: -1 }));
};

// Add a new credit (admin only)
export const createCredit = async (req, res) => {
  if (!req.body.title) {
    return res.status(400).json({ message: "Title is required" });
  }
  res.status(201).json(await Credit.create(req.body));
};

// Edit a credit (admin only)
export const updateCredit = async (req, res) => {
  const credit = await Credit.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!credit) return res.status(404).json({ message: "Credit not found" });
  res.json(credit);
};

// Delete a credit (admin only)
export const deleteCredit = async (req, res) => {
  const credit = await Credit.findByIdAndDelete(req.params.id);
  if (!credit) return res.status(404).json({ message: "Credit not found" });
  res.json({ message: "Credit deleted" });
};