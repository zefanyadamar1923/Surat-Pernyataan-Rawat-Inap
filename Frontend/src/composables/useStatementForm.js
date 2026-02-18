import { reactive } from 'vue'

export function useStatementForm() {
  const formData = reactive({
    nama: '',
    noIdentitas: '',
    alamat: '',
    hubungan: '',
    penanggungJawab: {
      namapj: '',
      alamat: '',
      nomorRM: '',
      ruangRawat: '',
    },
    antrianRuangan: [
      {
        tanggal: new Date().toISOString().substr(0, 10),
        nama: '',
        antriRuang: '',
        nomorAntrian: '',
        perawat: '',
        petugas: '',
      },
    ],
    pilihanOpsi: [],
    tandaTanganPemberi: null, // Petugas
    tandaTanganSaksi: null, // Saksi
    tandaTanganPasien: null, // Penanggung Jawab
  })

  const printForm = () => {
    const originalTitle = document.title
    const safeName = formData.nama.replace(/[^a-zA-Z0-9 ]/g, '').trim()
    document.title = `${formData.penanggungJawab.nomorRM} - ${safeName}`

    console.log(formData)
    window.print()

    setTimeout(() => {
      document.title = originalTitle
    }, 1000)
  }

  return { formData, printForm }
}
