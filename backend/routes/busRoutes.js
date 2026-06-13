const express = require("express");
const router = express.Router();

const {
  getBuses,
  getBus,
  createBus,
  deleteBus,
  updateBus
} = require("../controllers/busController");

router.get("/", getBuses);
router.get("/:id", getBus);
router.post("/", createBus);
router.delete("/:id", deleteBus);
router.put("/:id", updateBus);

module.exports = router;