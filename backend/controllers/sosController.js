const SOSHistory = require("../models/SOSHistory");

// @desc    Create a new SOS
// @route   POST /api/sos
// @access  Private
const createSOS = async (req, res) => {
  try {
    const { latitude, longitude, message } = req.body;

    if (!latitude || !longitude) {
      return res.status(400).json({
        message: "Latitude and Longitude are required",
      });
    }

    const sos = await SOSHistory.create({
      user: req.user._id,
      latitude,
      longitude,
      message,
    });

    const io = req.app.get("io");
io.emit("newSOS");

    res.status(201).json({
      message: "SOS sent successfully",
      sos,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// @desc    Get logged-in user's SOS history
// @route   GET /api/sos
// @access  Private
const getSOSHistory = async (req, res) => {
  try {
    const sosHistory = await SOSHistory.find({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    res.status(200).json(sosHistory);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// @desc    Update SOS Status
// @route   PUT /api/sos/:id
// @access  Private
const updateSOS = async (req, res) => {
  try {
    const sos = await SOSHistory.findById(req.params.id);

    if (!sos) {
      return res.status(404).json({
        message: "SOS not found",
      });
    }

    if (sos.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({
        message: "Not authorized",
      });
    }

    sos.status = req.body.status || sos.status;

    const updatedSOS = await sos.save();

    res.status(200).json({
      message: "SOS updated successfully",
      sos: updatedSOS,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// @desc    Dashboard Statistics
// @route   GET /api/sos/dashboard
// @access  Private
const getDashboardStats = async (req, res) => {
  try {
    const totalSOS = await SOSHistory.countDocuments({
      user: req.user._id,
    });

    const activeSOS = await SOSHistory.countDocuments({
      user: req.user._id,
      status: "Active",
    });

    const resolvedSOS = await SOSHistory.countDocuments({
      user: req.user._id,
      status: "Resolved",
    });

    res.status(200).json({
      totalSOS,
      activeSOS,
      resolvedSOS,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// @desc    Delete SOS
// @route   DELETE /api/sos/:id
// @access  Private
const deleteSOS = async (req, res) => {
  try {
    const sos = await SOSHistory.findById(req.params.id);

    if (!sos) {
      return res.status(404).json({
        message: "SOS not found",
      });
    }

    if (sos.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({
        message: "Not authorized",
      });
    }

    await sos.deleteOne();

    res.status(200).json({
      message: "SOS deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createSOS,
  getSOSHistory,
  updateSOS,
  deleteSOS,
  getDashboardStats,
};