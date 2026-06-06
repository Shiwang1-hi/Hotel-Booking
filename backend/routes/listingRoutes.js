import express from "express";
import multer from "multer";
import Listing from "../models/listing.js";

import {
  createListing,
  getListings,
  getMyListings,
  updateListing,
  deleteListing,
  addReview,
} from "../controllers/listingController.js";

import { protect, isHost } from "../middleware/authMiddleware.js";
import asyncHandler from "../middleware/asyncHandler.js";

const router = express.Router();

// ✅ MULTER LOCAL STORAGE
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// ================= CREATE =================
router.post(
  "/",
  protect,
  isHost,
  upload.single("image"),
  asyncHandler(createListing)
);

// ================= GET ALL =================
router.get("/", asyncHandler(getListings));

// ================= GET MY =================
router.get("/my", protect, isHost, asyncHandler(getMyListings));

// ================= GET SINGLE =================
router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const listing = await Listing.findById(req.params.id);

    if (!listing) {
      return res.status(404).json({
        message: "Listing not found",
      });
    }

    res.json({
      success: true,
      listing,
    });
  })
);

// ================= UPDATE =================
router.put(
  "/:id",
  protect,
  isHost,
  upload.single("image"),
  asyncHandler(updateListing)
);

// ================= DELETE =================
router.delete("/:id", protect, isHost, asyncHandler(deleteListing));

router.post(
  "/:id/reviews",
  protect,
  asyncHandler(addReview)
);

export default router;

