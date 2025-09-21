const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const {
  getPendingActivities,
  getAllActivities,
  reviewActivity,
  getAdminStats,
  getLeaderboard,
} = require("../controllers/adminController");

// Hardcoded admin credentials
const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "admin123";

// POST /api/admin/login
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    return res.status(200).json({
      message: "Admin login successful",
      admin: {
        username: ADMIN_USERNAME,
        role: "admin",
        name: "Administrator",
      },
    });
  } else {
    return res.status(401).json({ message: "Invalid admin credentials" });
  }
});

// Get pending activities for review
router.get("/pending-activities", authMiddleware, getPendingActivities);

// Get all activities with optional status filter
router.get("/activities", authMiddleware, getAllActivities);

// Review activity (approve/reject)
router.put("/review-activity/:activityId", authMiddleware, reviewActivity);

// Get admin dashboard stats
router.get("/stats", authMiddleware, getAdminStats);

// Get leaderboard
router.get("/leaderboard", authMiddleware, getLeaderboard);

module.exports = router;
