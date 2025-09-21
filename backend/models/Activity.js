const mongoose = require("mongoose");

const activitySchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  quantity: { type: Number, default: 1 },
  unit: { type: String, default: "units" },
  carbonImpact: { type: Number, required: true }, // CO2 in kg (negative = emission, positive = reduction)
  submittedBy: { type: String, required: true }, // User email
  status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
  videoFile: { type: String }, // Base64 video data
  videoFileName: { type: String },
  videoFileType: { type: String },
  reviewedBy: { type: String }, // Admin email who reviewed
  reviewedAt: { type: Date },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Activity", activitySchema);