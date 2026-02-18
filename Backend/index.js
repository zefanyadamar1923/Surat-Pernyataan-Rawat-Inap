const express = require("express");
const cors = require("cors");
const loginRoutes = require("./src/routes/loginRoutes");
const suratRoutes = require("./src/routes/suratRoutes");
const regisRoutes = require("./src/routes/regisRoutes");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// Gunakan Routes
app.use("/api", suratRoutes);
app.use("/api", loginRoutes);
app.use("/api", regisRoutes);

const PORT = 3001; // Gunakan port berbeda dari Frontend (3000/5173)
app.listen(PORT, () => {
  console.log(`🚀 Backend Surat jalan di http://localhost:${PORT}`);
});
