const User = require("../models/User");
const Contact = require("../models/Contact");
const SOSHistory = require("../models/SOSHistory");

const getAdminDashboard = async (req, res) => {
  try {
    // Users
    const totalUsers = await User.countDocuments();

    const totalAdmins = await User.countDocuments({
      role: "admin",
    });

    const activeUsers = await User.countDocuments({
      role: "user",
      isBlocked: false,
    });

    const blockedUsers = await User.countDocuments({
      role: "user",
      isBlocked: true,
    });

    // SOS
    const activeSOS = await SOSHistory.countDocuments({
      status: "Active",
    });

    const resolvedSOS = await SOSHistory.countDocuments({
      status: "Resolved",
    });

    // Contacts
    const totalContacts = await Contact.countDocuments();

    res.status(200).json({
      totalUsers,
      totalAdmins,
      activeUsers,
      blockedUsers,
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
// ================= BLOCK / UNBLOCK USER =================

const toggleUserStatus = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Don't allow blocking another admin
    if (user.role === "admin") {
      return res.status(400).json({
        success: false,
        message: "Admin account cannot be blocked.",
      });
    }

    user.isBlocked = !user.isBlocked;

    await user.save();

    res.status(200).json({
      success: true,
      message: user.isBlocked
        ? "User blocked successfully."
        : "User unblocked successfully.",
      user,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= DELETE USER =================

const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Don't allow deleting another admin
    if (user.role === "admin") {
      return res.status(400).json({
        success: false,
        message: "Admin account cannot be deleted.",
      });
    }

    await User.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "User deleted successfully.",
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
  toggleUserStatus,
  deleteUser,
};