const express = require("express");
const Booking = require("../models/Booking");
const { auth, requireAdmin } = require("../middleware/authMiddleware");

const router = express.Router();

// POST /api/bookings  (pa login)
router.post("/", async (req, res) => {
  try {
    const {
      fullName,
      phone,
      email,
      room,
      pricePerNight,
      nights,
      totalPrice,
      checkIn,
      checkOut,
      notes,
    } = req.body;

    if (!fullName || !phone || !email || !room || !pricePerNight || !nights || !totalPrice || !checkIn || !checkOut) {
      return res.status(400).json({ message: "All required fields must be provided" });
    }

    const booking = await Booking.create({
      fullName,
      phone,
      email,
      room,
      pricePerNight: Number(pricePerNight),
      nights: Number(nights),
      totalPrice: Number(totalPrice),
      checkIn: new Date(checkIn),
      checkOut: new Date(checkOut),
      notes: notes || "",
    });

    res.status(201).json(booking);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// Admin (i lë siç i ke)
router.get("/", auth, requireAdmin, async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

router.put("/:id", auth, requireAdmin, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    Object.assign(booking, req.body);
    const updated = await booking.save();
    res.json(updated);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

router.delete("/:id", auth, requireAdmin, async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    res.json({ message: "Booking deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;