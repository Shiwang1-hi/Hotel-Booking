import User from "../models/user.js";
import Listing from "../models/listing.js";

export const toggleWishlist = async (req, res) => {
  const user = await User.findById(req.user.id);

  const listingId = req.params.id;

  const exists = user.favorites.includes(listingId);

  if (exists) {
    user.favorites = user.favorites.filter(
      (id) => id.toString() !== listingId
    );
  } else {
    user.favorites.push(listingId);
  }

  await user.save();

  res.json({
    success: true,
    favorites: user.favorites,
  });
};

export const getWishlist = async (req, res) => {
  const user = await User.findById(req.user.id)
    .populate("favorites");

  res.json(user.favorites);
};