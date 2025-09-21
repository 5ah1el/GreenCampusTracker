const Activity = require("../models/Activity");
const User = require("../models/User");
const { calculateCarbonImpact, getCategoryDetails } = require("../utils/carbonCalculator");

// Submit a new activity
const submitActivity = async (req, res) => {
  try {
    const { title, description, category, subcategory, quantity, unit, videoFile, videoFileName, videoFileType } = req.body;
    const { email } = req.user; // From auth middleware

    // Calculate carbon impact
    const carbonImpact = calculateCarbonImpact(category, subcategory || "default", quantity || 1, unit);

    // Create new activity
    const activity = new Activity({
      title,
      description,
      category,
      quantity: quantity || 1,
      unit: unit || getCategoryDetails(category).unit,
      carbonImpact,
      submittedBy: email,
      videoFile,
      videoFileName,
      videoFileType,
    });

    await activity.save();

    res.status(201).json({
      message: "Activity submitted successfully",
      activity: {
        id: activity._id,
        title: activity.title,
        carbonImpact: activity.carbonImpact,
        status: activity.status,
      },
    });
  } catch (error) {
    console.error("Error submitting activity:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get user's activities
const getUserActivities = async (req, res) => {
  try {
    const { email } = req.user;

    const activities = await Activity.find({ submittedBy: email }).sort({ createdAt: -1 });

    res.json({ activities });
  } catch (error) {
    console.error("Error fetching user activities:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get user's carbon summary
const getUserCarbonSummary = async (req, res) => {
  try {
    const { email } = req.user;

    const user = await User.findOne({ email });
    const activities = await Activity.find({ submittedBy: email });

    const approvedActivities = activities.filter((activity) => activity.status === "approved");
    const totalCarbonSaved = approvedActivities.reduce((sum, activity) => sum + activity.carbonImpact, 0);
    const totalPoints = approvedActivities.length * 10; // 10 points per approved activity

    const summary = {
      totalActivities: activities.length,
      approvedActivities: approvedActivities.length,
      pendingActivities: activities.filter((activity) => activity.status === "pending").length,
      rejectedActivities: activities.filter((activity) => activity.status === "rejected").length,
      totalCarbonSaved: Math.round(totalCarbonSaved * 100) / 100,
      totalPoints,
      recentActivities: approvedActivities.slice(0, 5), // Last 5 approved activities
    };

    res.json({ summary });
  } catch (error) {
    console.error("Error fetching carbon summary:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Calculate carbon impact for preview (without saving)
const calculateCarbonPreview = async (req, res) => {
  try {
    const { category, subcategory, quantity, unit } = req.body;

    const carbonImpact = calculateCarbonImpact(category, subcategory || "default", quantity || 1, unit);
    const categoryDetails = getCategoryDetails(category);

    res.json({
      carbonImpact: Math.round(carbonImpact * 100) / 100,
      unit: "kg CO₂",
      categoryDetails,
    });
  } catch (error) {
    console.error("Error calculating carbon preview:", error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  submitActivity,
  getUserActivities,
  getUserCarbonSummary,
  calculateCarbonPreview,
};