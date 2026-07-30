const express = require("express");
const router = express.Router();

const {
  createSOS,
  getSOSHistory,
  updateSOS,
  deleteSOS,
  getDashboardStats,
} = require("../controllers/sosController");

const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, createSOS);

router.get("/", protect, getSOSHistory);

// Keep this BEFORE the /:id routes
router.get("/dashboard", protect, getDashboardStats);

router.put("/:id", protect, updateSOS);

router.delete("/:id", protect, deleteSOS);
module.exports = router;