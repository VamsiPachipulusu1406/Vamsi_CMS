import express from 'express'
import UserActivity from '../models/useractivity.js';

const router6 = express.Router();



router6.post("/add", async (req, res) => {
    try {
        console.log("user activity is running")
      const { userId, clicks, timeSpent } = req.body;
      const activity = new UserActivity({ userId, clicks, timeSpent });
      await activity.save();
      res.status(201).json({ message: "Activity Logged Successfully!" });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  
  // API Route to Get User Activity Data (For Analysis)
router6.get("/get", async (req, res) => {
    try {
      const data = await UserActivity.find();
      res.json(data);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  export {router6}