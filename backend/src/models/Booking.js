 const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    // opsionale (nese je i loguar e vendos, nese jo rri bosh)
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
    },

    fullName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },

    // ruajme emrin qe vjen nga forma (Dhome Standarte, Dhome Deluxe, Suite)
    room: { type: String, required: true, trim: true },

    // cmimet sipas formes
    pricePerNight: { type: Number, required: true, min: 0 },
    nights: { type: Number, required: true, min: 1 },
    totalPrice: { type: Number, required: true, min: 0 },

    checkIn: { type: Date, required: true },
    checkOut: { type: Date, required: true },

    notes: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);