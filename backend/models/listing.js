import mongoose from "mongoose";

const roomSchema = new mongoose.Schema({
  type: {
    type: String, // AC / Non-AC / Deluxe
    required: true,
  },

  price: {
    type: Number,
    required: true,
  },

  totalRooms: {
    type: Number,
    required: true,
  },

  availableRooms: {
    type: Number,
    required: true,
  },
});

const listingSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      trim: true,
    },

    location: {
  type: String,
  required: true,
  trim: true,
},

state: {
  type: String,
  required: true,
  trim: true,
},

    image: {
      type: String,
      default: "",
    },

    // 👤 Owner (Host)
    host: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // 🏨 Room Types
    rooms: [roomSchema],
    reviews: [
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    rating: {
      type: Number,
      required: true,
    },

    comment: {
      type: String,
      required: true,
    },

    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
],

averageRating: {
  type: Number,
  default: 0,
},
  },
  { timestamps: true }
);

export default mongoose.model("Listing", listingSchema);