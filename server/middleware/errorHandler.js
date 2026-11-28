// Runs when someone opens a URL that doesn't exist
export const notFound = (req, res) => {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
};

// Runs when something goes wrong anywhere in the server
export const errorHandler = (err, req, res, next) => {
  console.error(err.message);

  // Same value used twice (for example two projects with the same slug)
  if (err.code === 11000) {
    return res
      .status(400)
      .json({ message: "That value already exists (duplicate)" });
  }

  // Missing or wrong data
  if (err.name === "ValidationError") {
    return res.status(400).json({ message: err.message });
  }

  res.status(err.status || 500).json({ message: err.message || "Server error" });
};