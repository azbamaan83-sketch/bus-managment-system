const mongoose = require("mongoose");

const busSchema = new mongoose.Schema({
  busName:String,
  source:String,
  destination:String,
  departureTime:String,
  arrivalTime:String,
  seats:Number,
  fare:Number
});

module.exports = mongoose.model("Bus",busSchema);