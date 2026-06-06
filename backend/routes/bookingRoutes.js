import express from "express";
import {
  createBooking,
  getMyBookings,
  cancelBooking,
} from "../controllers/bookingController.js";
import { protect } from "../middleware/authMiddleware.js";
import asyncHandler from "../middleware/asyncHandler.js";

const router = express.Router();

// 📅 CREATE BOOKING
router.post("/", protect, asyncHandler(createBooking));

// 👤 MY BOOKINGS
router.get("/my", protect, asyncHandler(getMyBookings));

// ❌ CANCEL
router.put("/:id/cancel", protect, asyncHandler(cancelBooking));

export default router;