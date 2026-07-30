const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
  try {
    console.log("=== AUTH MIDDLEWARE START ===");

    let token;

    console.log("Authorization:", req.headers.authorization);

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
      console.log("Token:", token);

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      console.log("Decoded:", decoded);

      req.user = await User.findById(decoded.id).select("-password");
      console.log("User Found:", req.user);
    }

    if (!token) {
      console.log("No token received");
      return res.status(401).json({
        message: "Not authorized, no token",
      });
    }

    console.log("Passing to next()");
    next();

  } catch (error) {
    console.log("AUTH ERROR:", error);
    res.status(401).json({
      message: "Not authorized",
    });
  }
};

const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403).json({
      message: "Access denied. Admin only.",
    });
  }
};

module.exports = {
  protect,
  isAdmin,
};