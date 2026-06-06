import express from "express";
import {
  getUsers,
  deleteUser,
  getListingsAdmin,
  deleteListingAdmin,
  getBookingsAdmin,
  updateBookingStatus,
  getDashboardStats,
} from "../controllers/adminController.js";
import { protect, isAdmin } from "../middleware/authMiddleware.js";
import asyncHandler from "../middleware/asyncHandler.js";

const router = express.Router();

// 📊 DASHBOARD STATS
router.get("/stats", protect, isAdmin, asyncHandler(getDashboardStats));

// 👥 USERS
router.get("/users", protect, isAdmin, asyncHandler(getUsers));
router.delete("/users/:id", protect, isAdmin, asyncHandler(deleteUser));

// 🏨 LISTINGS
router.get("/listings", protect, isAdmin, asyncHandler(getListingsAdmin));
router.delete("/listings/:id", protect, isAdmin, asyncHandler(deleteListingAdmin));

// 📅 BOOKINGS
router.get("/bookings", protect, isAdmin, asyncHandler(getBookingsAdmin));
router.put("/bookings/:id/status", protect, isAdmin, asyncHandler(updateBookingStatus));

export default router;