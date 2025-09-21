const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const {
  submitActivity,
  getUserActivities,
  getUserCarbonSummary,
  calculateCarbonPreview,
} = require("../controllers/activityController");

// Submit new activity
router.post("/submit", authMiddleware, submitActivity);

// Get user's activities
router.get("/my-activities", authMiddleware, getUserActivities);

// Get user's carbon summary
router.get("/carbon-summary", authMiddleware, getUserCarbonSummary);

// Calculate carbon impact preview
router.post("/calculate-carbon", calculateCarbonPreview);

module.exports = router;