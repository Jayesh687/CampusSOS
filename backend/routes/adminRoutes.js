const express = require("express");
const router = express.Router();

const { protect, isAdmin } = require("../middleware/authMiddleware");
const {
  getAdminDashboard,
  getRecentSOS,
  resolveSOS,
  getSOSLocations,
  getAllUsers,
  toggleUserStatus,
  deleteUser,
} = require("../controllers/adminController");

router.get("/dashboard", protect, isAdmin, getAdminDashboard);

router.get("/users", protect, isAdmin, getAllUsers);

router.get("/recent-sos", protect, isAdmin, getRecentSOS);

router.get("/sos-locations", protect, isAdmin, getSOSLocations);

router.put("/resolve/:id", protect, isAdmin, resolveSOS);

router.put("/toggle-user/:id",protect,isAdmin,toggleUserStatus);

router.delete("/delete-user/:id",protect,isAdmin,deleteUser);

module.exports = router;