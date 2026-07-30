const User = require("../models/User");
const Contact = require("../models/Contact");
const SOSHistory = require("../models/SOSHistory");

const getAdminDashboard = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();

    const activeSOS = await SOSHistory.countDocuments({
      status: "Active",
    });

    const resolvedSOS = await SOSHistory.countDocuments({
      status: "Resolved",
    });

    const totalContacts = await Contact.countDocuments();

    res.status(200).json({
      totalUsers,
      activeSOS,
      resolvedSOS,
      totalContacts,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getRecentSOS = async (req, res) => {
  try {
    const sos = await SOSHistory.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 })
      .limit(10);

    res.status(200).json(sos);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const resolveSOS = async (req, res) => {
  try {
    const sos = await SOSHistory.findById(req.params.id);

    if (!sos) {
      return res.status(404).json({
        message: "SOS not found",
      });
    }

    sos.status = "Resolved";

await sos.save();

// Emit live update
const io = req.app.get("io");
io.emit("sosResolved");

res.status(200).json({
  message: "SOS resolved successfully",
});

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getSOSLocations = async (req, res) => {
  try {
    const sos = await SOSHistory.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(sos);
  } catch (error) {
    console.error("Error fetching SOS locations:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// ================= GET ALL USERS =================

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select("-password")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getAdminDashboard,
  getRecentSOS,
  resolveSOS,
  getSOSLocations,
  getAllUsers,
};