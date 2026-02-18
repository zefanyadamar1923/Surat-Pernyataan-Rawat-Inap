const suratService = require("../services/suratService");

const getPasien = async (req, res) => {
  try {
    const { no_reg } = req.params;
    const result = await suratService.getDataPasienDetail(no_reg);

    if (result.recordset.length > 0) {
      res.json({ success: true, data: result.recordset[0] });
    } else {
      res
        .status(404)
        .json({ success: false, message: "Nomor Registrasi tidak ditemukan" });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getPasien };
