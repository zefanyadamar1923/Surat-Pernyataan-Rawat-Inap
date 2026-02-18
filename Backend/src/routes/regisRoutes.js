// Backend/src/routes/regisRoutes.js
const express = require("express");
const router = express.Router();
const { getPasien } = require("../controllers/regisController");

router.get("/pasien/:no_reg", getPasien);

module.exports = router;
