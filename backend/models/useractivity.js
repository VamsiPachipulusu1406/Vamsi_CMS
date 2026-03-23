import mongoose from "mongoose";

const userActivitySchema = new mongoose.Schema({
  userId: { type: String, required: true },
  clicks: { type: Number, required: true },
  timeSpent: { type: Number, required: true },
  timestamp: { type: Date, default: Date.now }
});

const UserActivity = mongoose.model("UserActivity", userActivitySchema);
export default UserActivity;
