const express = require("express");
const multer = require("multer");
const path = require("path");

const router = express.Router();

// Storage settings
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, "../uploads")),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});

const upload = multer({ storage });

// Upload + Analyze
router.post("/", upload.single("image"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No image uploaded" });
  }

  // Demo response (replace with real AI analysis later)
  res.json({
    message: "✅ Image uploaded successfully",
    filePath: `/uploads/${req.file.filename}`,
    ecoScore: Math.floor(Math.random() * 100), // Random eco-score
    description: "This is a sample eco-analysis result."
  });
});

module.exports = router;
