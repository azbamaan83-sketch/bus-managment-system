const Bus = require("../models/Bus");

exports.createBooking = async (req, res) => {
  const { busId } = req.body;

  const bus = await Bus.findById(busId);

  if (bus.seats <= 0) {
    return res.status(400).json({ message: "No seats available" });
  }

  bus.seats -= 1;
  await bus.save();

  res.json({ message: "Seat booked successfully" });
};