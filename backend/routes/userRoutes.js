import express from "express";
import {
  getProfile,
  updateProfile,
} from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";
import asyncHandler from "../middleware/asyncHandler.js";

const router = express.Router();

router.get("/me", protect, asyncHandler(getProfile));
router.put("/me", protect, asyncHandler(updateProfile));

export default router;