const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  userId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
  },
  busId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Bus"
  },
  seatNumber:Number
});

module.exports = mongoose.model("Booking",bookingSchema);