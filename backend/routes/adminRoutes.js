import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";
import User from "../models/User.js";

const router = express.Router();

// GET all users (admin only)
router.get(
  "/users",
  protect,
  authorizeRoles("admin"),
  async (req, res) => {
    const users = await User.find().select("-password");
    res.json(users);
  }
);

export default router;
