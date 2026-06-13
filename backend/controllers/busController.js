const Bus = require("../models/Bus");

exports.getBuses = async (req, res) => {
  const buses = await Bus.find();

  res.json(buses);
};

exports.getBus = async (req, res) => {
  const bus = await Bus.findById(
    req.params.id
  );

  res.json(bus);
};

exports.createBus = async (
  req,
  res
) => {
  const bus = await Bus.create(
    req.body
  );

  res.status(201).json(bus);
};
exports.deleteBus = async (req, res) => {
  await Bus.findByIdAndDelete(req.params.id);
  res.json({ message: "Bus deleted" });
};

exports.updateBus = async (req, res) => {
  const bus = await Bus.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(bus);
};