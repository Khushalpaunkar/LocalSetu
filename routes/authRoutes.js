const express = require("express");
const router = express.Router();

const {
  registerUser,
} = require("../controllers/authController");

// Registration route
router.post("/register", registerUser);

router.get("/register", (req, res) => {
  res.render("auth/register");
});

module.exports = router;