import Booking from "../models/booking.js";
import Listing from "../models/listing.js";

// CREATE BOOKING
export const createBooking = async (req, res) => {
  const { listingId, roomType, checkIn, checkOut } = req.body;

  if (new Date(checkOut) <= new Date(checkIn)) {
    return res.status(400).json({ message: "Invalid dates" });
  }

  const listing = await Listing.findById(listingId);
  const room = listing.rooms.find((r) => r.type === roomType);

  const bookings = await Booking.find({
    listing: listingId,
    roomType,
    status: { $ne: "cancelled" },
    $or: [
      {
        checkIn: { $lt: new Date(checkOut) },
        checkOut: { $gt: new Date(checkIn) },
      },
    ],
  });

  if (bookings.length >= room.totalRooms) {
    return res.status(400).json({ message: "Room not available" });
  }

  const days =
    (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24);

  const booking = await Booking.create({
    user: req.user.id,
    listing: listingId,
    roomType,
    checkIn,
    checkOut,
    totalPrice: days * room.price,
    status: "confirmed", 
  });

  room.availableRooms -= 1;
  await listing.save();

  res.status(201).json(booking);
};

// MY BOOKINGS
export const getMyBookings = async (req, res) => {
  const bookings = await Booking.find({ user: req.user.id }).populate("listing");
  res.json(bookings);
};

// CANCEL
export const cancelBooking = async (req, res) => {
  const booking = await Booking.findOne({
    _id: req.params.id,
    user: req.user.id,
  });

  if (!booking) {
    return res.status(404).json({ message: "Not found" });
  }

  booking.status = "cancelled";
  await booking.save();

  const listing = await Listing.findById(booking.listing);
  const room = listing.rooms.find((r) => r.type === booking.roomType);

  if (room) {
    room.availableRooms += 1;
    await listing.save();
  }

  res.json(booking);
};