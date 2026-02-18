const express = require("express");
const router = express.Router();
const suratController = require("../controllers/suratController");

// Endpoint: POST /api/surat
router.post("/surat", suratController.simpanSurat);

module.exports = router;
