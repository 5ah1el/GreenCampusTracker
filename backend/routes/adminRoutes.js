const express = require("express");
const router = express.Router();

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

module.exports = router;
