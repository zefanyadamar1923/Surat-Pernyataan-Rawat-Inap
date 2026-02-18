const loginController = require("../controllers/loginController");
const express = require("express");
const router = express.Router();

// Endpoint: POST /api/login
router.post("/login", loginController.loginUser);

module.exports = router;