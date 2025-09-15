const express = require("express");
const router = express.Router();
const Booking = require("../models/bookings");

// Create booking
router.post("/", async (req, res) => {
  try {
    console.log("Received booking data:", req.body);
    const booking = new Booking(req.body);
    await booking.save();
    res.status(201).json({ success: true, message: "Booking created", booking });
  } catch (err) {
    console.error("Booking creation error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// Get all bookings
router.get("/", async (req, res) => {
  try {
    const bookings = await Booking.find();
    res.json({ success: true, bookings });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Delete booking (optional)
router.delete("/:id", async (req, res) => {
  try {
    await Booking.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Booking deleted" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;