
const User = require("../models/User");
const bcrypt = require("bcryptjs");

// Register User
exports.registerUser = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      whatsappNumber,
      password,
      confirmPassword,
      locality,
      role,
    } = req.body;

    // Validate required fields
    if (
      !name || !email || !phone ||
      !whatsappNumber || !password ||
      !confirmPassword || !locality || !role
    ) {
      return res.status(400).send("All fields are required.");
    }

    // Validate role
    if (!["customer", "provider"].includes(role)) {
      return res.status(400).send("Invalid account type.");
    }

    // Check password
    if (password.length < 8) {
      return res.status(400).send("Password must be at least 8 characters.");
    }

    if (password !== confirmPassword) {
      return res.status(400).send("Passwords do not match.");
    }

    // Check existing user
    const existingUser = await User.findOne({
      email: email.toLowerCase(),
    });

    if (existingUser) {
      return res.status(409).send("Email already registered.");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user
    const newUser = new User({
      name,
      email,
      phone,
      whatsappNumber,
      password: hashedPassword,
      locality,
      role,
    });

    await newUser.save();

    return res.status(201).send("Registration successful!");

  } catch (error) {
    console.error("Registration Error:", error);
    return res.status(500).send("Something went wrong.");
  }
};
