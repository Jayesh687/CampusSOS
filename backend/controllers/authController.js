const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const validator = require("validator");

// ================= REGISTER USER =================

const registerUser = async (req, res) => {
  try {
  const { name, email, phone, password } = req.body;
  if (!name || !email || !phone || !password) {
  return res.status(400).json({
    success: false,
    message: "All fields are required",
  });
}
if (!validator.isEmail(email)) {
  return res.status(400).json({
    success: false,
    message: "Invalid email address",
  });
}

    const userExists = await User.findOne({
  $or: [{ email }, { phone }],
});

    if (userExists) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    const salt = await bcrypt.genSalt(10);

    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
  name,
  email,
  phone,
  password: hashedPassword,
});

   res.status(201).json({
  success: true,
  message: "User registered successfully",
  user: {
    _id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
  },
});
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ================= LOGIN USER =================

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
  return res.status(400).json({
    success: false,
    message: "Email and Password are required",
  });
}

    const user = await User.findOne({ email });

    console.log("Email received:", email);
    console.log("User found:", user);

    if (!user) {
      return res.status(400).json({
  success: false,
  message: "Invalid email or password",
});
    }
    if (user.isBlocked) {
  return res.status(403).json({
    success: false,
    message: "Your account has been blocked. Please contact the administrator.",
  });
}

    const isMatch = await bcrypt.compare(password, user.password);

console.log("Entered Password:", password);
console.log("Stored Hash:", user.password);
console.log("Password Match:", isMatch);

    if (!isMatch) {
     return res.status(400).json({
  success: false,
  message: "Invalid email or password",
});
    }

    await User.findByIdAndUpdate(user._id, {
  lastLogin: new Date(),
});

   const token = jwt.sign(
  {
    id: user._id,
    role: user.role,
  },
  process.env.JWT_SECRET,
  {
    expiresIn: "7d",
  }
);

 res.status(200).json({
  success: true,
  message: "Login successful",
  token,
 user: {
  _id: user._id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  role: user.role,
},
});
  } catch (error) {
    res.status(500).json({
  success: false,
  message: error.message,
});
  }
};

// ================= GET PROFILE =================

const getProfile = async (req, res) => {
  try {
    res.status(200).json({
      _id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      createdAt: req.user.createdAt,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ================= UPDATE PROFILE =================

const updateProfile = async (req, res) => {
  try {
    req.user.name = req.body.name || req.user.name;
    req.user.email = req.body.email || req.user.email;

    const updatedUser = await req.user.save();

    res.status(200).json({
      message: "Profile updated successfully",
      user: {
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        createdAt: updatedUser.createdAt,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ================= EXPORT =================

module.exports = {
  registerUser,
  loginUser,
  getProfile,
  updateProfile,
};