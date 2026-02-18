const suratService = require("../services/suratService");

const simpanSurat = async (req, res) => {
  try {
    // 1. Validasi Sederhana (Opsional tapi disarankan)
    const { penanggungJawab, nama, hubungan } = req.body;

    if (!penanggungJawab?.nomorRM || !nama) {
      return res.status(400).json({
        status: "error",
        message:
          "Data tidak lengkap. Nomor RM dan Nama Penanggung Jawab wajib diisi.",
      });
    }

    // 2. Panggil Service
    const result = await suratService.createSurat(req.body);

    // 3. Kirim Response Sukses
    res.status(201).json({
      status: "success",
      message: "Surat Pernyataan berhasil disimpan!",
      rowsAffected: result.rowsAffected, // Mengembalikan jumlah baris yang tersimpan
    });
  } catch (err) {
    console.error("Error simpanSurat:", err); // Log error di console server
    res.status(500).json({
      status: "error",
      message: "Gagal menyimpan surat.",
      error: err.message,
    });
  }
};

module.exports = { simpanSurat };
