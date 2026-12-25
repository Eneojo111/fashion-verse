const express = require("express");
const { registerUser, loginUser } = require("../controllers/authController");

const router = express.Router();

router.post("/register", registerUser); // create account
router.post("/login", loginUser);       // login

module.exports = router;
