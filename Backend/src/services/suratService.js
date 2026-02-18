const { poolPromise } = require("../config/db");

// Fungsi untuk mengambil detail data pasien dari RMKUNJUNG dan RMPasien
const getDataPasienDetail = async (no_reg) => {
  const pool = await poolPromise;
  return await pool.request().input("noreg", no_reg).query(`
       SELECT 
          a.vc_no_reg,
          b.vc_no_rm,
          b.vc_nama_p,
          b.vc_alamat,
          b.vc_kelurahan,
          b.vc_kecamatan,
          b.vc_kota,
          b.vc_propinsi,
          
          a.vc_n_wali,
          hub.vc_hubungan,
          a.vc_alamat_w,
          b.vc_no_ktp,
					ruang.VC_n_ruang AS Ruang

        FROM RMP_inap a 
        LEFT JOIN RMPasien b ON a.vc_no_rm = b.vc_no_rm
        LEFT JOIN PubHubungan hub ON a.vc_hub_wali = hub.vc_kode
        LEFT JOIN RMRuang ruang ON CASE 
					WHEN ISNULL(a.vc_kd_ruang_Mutasi, '') = '' THEN a.vc_kd_ruang_Masuk
					ELSE a.vc_kd_ruang_Mutasi     
					END = ruang.VC_k_ruang
  
        WHERE a.vc_no_reg = @noReg
    `);
};

// Fungsi untuk menyimpan surat pernyataan
const createSurat = async (data) => {
  const pool = await poolPromise;
  return await // Menyesuaikan dengan kolom VC_ dan DT_ sesuai database Anda
  pool
    .request()
    .input("no_rm", data.no_rm)
    .input("nama_pasien", data.nama_pasien)
    .input("pj_nama", data.pj_nama)
    .input("pj_hubungan", data.pj_hubungan)
    .input("pj_alamat", data.pj_alamat).query(`
      INSERT INTO TrSuratPernyataan 
      (VC_NO_RM, VC_NAMA_PASIEN, VC_PJ_NAMA, VC_PJ_HUBUNGAN, VC_PJ_ALAMAT, DT_TGL_SURAT) 
      VALUES 
      (@no_rm, @nama_pasien, @pj_nama, @pj_hubungan, @pj_alamat, GETDATE())
    `);
};

module.exports = { createSurat, getDataPasienDetail };
