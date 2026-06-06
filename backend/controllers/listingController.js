import Listing from "../models/listing.js";
import APIFeatures from "../utils/apiFeatures.js";

// ================= CREATE =================
export const createListing = async (req, res) => {
  try {
   const {
  title,
  description,
  location,
  state,
  rooms,
} = req.body;

    let parsedRooms = [];
    try {
      parsedRooms =
        typeof rooms === "string" ? JSON.parse(rooms) : rooms || [];
    } catch {
      return res.status(400).json({ message: "Invalid rooms format" });
    }

    const listing = await Listing.create({
      title,
      description,
      location,
      state,
      latitude,
      longitude,
      rooms: parsedRooms,
      host: req.user.id,
      image: req.file ? `/uploads/${req.file.filename}` : "",
    });

    res.status(201).json({ success: true, listing });
  } catch (err) {
    console.error("CREATE ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

// ================= GET ALL =================
export const getListings = async (req, res) => {
  const features = new APIFeatures(Listing.find(), req.query)
    .search()
.filter()
.sort()
.paginate(20);

  const listings = await features.query;

  res.json({ success: true, listings });
};

// ================= GET MY =================
export const getMyListings = async (req, res) => {
  const listings = await Listing.find({ host: req.user.id });
  res.json({ success: true, listings });
};

// ================= UPDATE =================
export const updateListing = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);

    console.log("USER:", req.user.id);
    console.log("OWNER:", listing?.host?.toString());

    if (!listing) {
      return res.status(404).json({ message: "Hotel not found" });
    }

    // ✅ ONLY OWNER CAN EDIT
    if (listing.host.toString() !== req.user.id.toString()) {
      return res.status(403).json({
        message: "You can update only your own hotel",
      });
    }

   const updateData = {
  title: req.body.title,
  description: req.body.description,
  location: req.body.location,
  state: req.body.state,
};
    if (req.body.rooms) {
      updateData.rooms =
        typeof req.body.rooms === "string"
          ? JSON.parse(req.body.rooms)
          : req.body.rooms;
    }

    if (req.file) {
      updateData.image = `/uploads/${req.file.filename}`;
    }

    const updated = await Listing.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    res.json({ success: true, listing: updated });
  } catch (err) {
    console.error("UPDATE ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

// ================= DELETE =================
export const deleteListing = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ message: 'Hotel not found' });
    
    // Add this ownership check
    if (listing.host.toString() !== req.user.id.toString()) {
      return res.status(403).json({ message: 'You can delete only your own hotel' });
    }
    
    await listing.deleteOne();
    res.json({ success: true });
  } catch (err) {
    console.error('DELETE ERROR', err);
    res.status(500).json({ message: err.message });
  }
};
export const addReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;

    const listing = await Listing.findById(
      req.params.id
    );

    if (!listing) {
      return res.status(404).json({
        message: "Hotel not found",
      });
    }

    // check existing review
    const alreadyReviewed =
      listing.reviews.find(
        (r) =>
          r.user.toString() ===
          req.user.id.toString()
      );

    if (alreadyReviewed) {
      return res.status(400).json({
        message:
          "You already reviewed this hotel",
      });
    }

    const review = {
      user: req.user.id,
      rating: Number(rating),
      comment,
    };

    listing.reviews.push(review);

    // calculate average
    listing.averageRating =
      listing.reviews.reduce(
        (acc, item) => acc + item.rating,
        0
      ) / listing.reviews.length;

    await listing.save();

    res.status(201).json({
      success: true,
      message: "Review added",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};