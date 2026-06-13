const mongoose = require("mongoose");
const Bus = require("./models/Bus");

mongoose.connect("mongodb://127.0.0.1:27017/busmanagement");

const seedData = async () => {
  await Bus.deleteMany();

  await Bus.insertMany([
    {
      busName: "Daewoo Express",
      source: "Karachi",
      destination: "Lahore",
      departureTime: "08:00 AM",
      arrivalTime: "06:00 PM",
      seats: 40,
      fare: 3500,
    },
    {
      busName: "Faisal Movers",
      source: "Islamabad",
      destination: "Multan",
      departureTime: "09:00 AM",
      arrivalTime: "03:00 PM",
      seats: 32,
      fare: 2200,
    },
    {
      busName: "Daewoo Express",
      source: "Lahore",
      destination: "Sheikhupura",
      departureTime: "08:00 AM",
      arrivalTime: "06:00 PM",
      seats: 30,
      fare: 500,
    },
  ]);

  console.log("Data Inserted");
  process.exit();
};

seedData();