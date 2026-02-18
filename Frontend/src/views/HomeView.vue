<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useStatementForm } from '../composables/useStatementForm'
import HeaderForm from '@/components/HeaderForm.vue'
import StatementPrint from '../components/StatementPrint.vue'
import Signature from '@/components/Signature.vue'
import FormInput from '@/components/FormInput.vue'

const router = useRouter()
const goBack = () => router.back()
const { formData, printForm } = useStatementForm()

// LOGIKA DATA SESUAI PERMINTAAN ANDA
onMounted(() => {
  const data = history.state.detailPasien

  if (data) {
    // Data Penanggung Jawab (Mengambil data wali)
    formData.nama = data.wali || ''
    formData.alamat = data.alamat_w || ''
    formData.hubungan = data.hubungan || ''
    formData.no_ktp = data.no_ktp || ''

    // Data Pasien
    formData.penanggungJawab.nama = data.nama || ''
    formData.penanggungJawab.nomorRM = data.no_rm || ''
    formData.penanggungJawab.ruangRawat = data.ruang_rawat || ''
    formData.penanggungJawab.alamat = [
      data.alamat,
      data.kelurahan ? `Kel. ${data.kelurahan}` : null,
      data.kecamatan ? `Kec. ${data.kecamatan}` : null,
      data.kota,
      data.propinsi,
    ]
      .filter(Boolean)
      .join(', ')

    // Sinkronisasi ke baris pertama tabel antrian
    if (formData.antrianRuangan.length > 0) {
      formData.antrianRuangan[0].nama = data.nama || ''
      // formData.antrianRuangan[0].antriRuang = data.ruang_rawat || ''
      if (data.tgl_registrasi) {
        formData.antrianRuangan[0].tanggal = data.tgl_registrasi.substring(0, 10)
      }
    }
  }
})

const addRow = () => {
  formData.antrianRuangan.push({
    tanggal: '',
    nama: '',
    antriRuang: '',
    nomorAntrian: '',
    perawat: '',
    petugas: '',
  })
}
const removeRow = (index) => {
  if (formData.antrianRuangan.length > 1) formData.antrianRuangan.splice(index, 1)
}

const handleSaveSignature = (field, base64Data) => {
  // Menyimpan data base64 ke dalam formData sesuai field-nya
  formData[field] = base64Data
  console.log(`Tanda tangan ${field} berhasil disimpan`)
}

// Fungsi pembantu untuk memetakan v-model Nama (sesuaikan dengan nama field di DB Anda)
const getFieldNameForNama = (label) => {
  const map = {
    'Pemberi Informasi': 'namaPemberiInformasi',
    Saksi: 'namaSaksi',
    'Penanggung Jawab': 'nama',
  }
  return map[label]
}

const financingOptions = [
  {
    id: 1,
    label: '1. BPJS JKN PBI',
    desc: 'Memiliki kartu peserta BPJS JKN PBI akan menggunakannya dan bersedia mengumpulkan persyaratan dalam waktu 3 x 24 jam hari kerja.',
  },
  {
    id: 2,
    label: '2. BPJS JKN PBI/Non PBI (Tidak Menggunakan)',
    desc: 'Memiliki kartu peserta BPJS JKN PBI atau Non PBI, tetapi tidak akan menggunakannya dan bersedia membayar seluruh biaya perawatan.',
  },
  {
    id: 3,
    label: '3. BPJS Sesuai Hak Kelas',
    desc: 'Memiliki kartu peserta BPJS JKN PBI atau Non PBI, golongan kelas ... Akan menggunakan sesuai haknya yaitu di kelas ...... dan bersedia mengumpulkan persyaratan dalam waktu 3 x 24 jam hari kerja.',
  },
  {
    id: 4,
    label: '4. BPJS Naik Kelas 1',
    desc: 'Memiliki kartu peserta BPJS Non PBI, golongan/kelas II dan menghendaki untuk naik ke kelas 1, bersedia mengumpulkan persyaratan dalam waktu 3 x 24 jam hari kerja, dan bersedia membayar selisih tarif INA-CBGs pada kelas rawat inap kelas I dengan tarif INA CBGs pada kelas rawat inap kelas II.',
  },
  {
    id: 5,
    label: '5. BPJS Naik Kelas VIP',
    desc: 'Memiliki kartu peserta BPJS Non PBI Kelas II dan menghendaki untuk naik ke kelas VIP, bersedia mengumpulkan persyaratan dalam waktu 3 x 24 jam hari kerja, dan bersedia membayar iur biaya sebesar selisih tarif INA-CBGs antara kelas 1 dengan kelas 2 ditambah 55% dari tarif INA CBGs kelas 1 atau tarif ril rumah sakit dikurangi tarif INA CBGs kelas II.',
  },
  {
    id: 6,
    label: '6. BPJS Naik Kelas VVIP',
    desc: 'Memiliki kartu peserta BPJS Non PBI Kelas II dan menghendaki untuk naik ke kelas VVIP, bersedia mengumpulkan persyaratan dalam waktu 3 x 24 jam hari kerja, dan bersedia membayar iur biaya sebesar selisih tarif INA-CBGs antara kelas 1 dengan kelas 2 ditambah 65% dari tarif INA CBGs kelas 1 atau tarif ril rumah sakit dikurangi tarif INA CBGs kelas II.',
  },
  {
    id: 7,
    label: '7. BPJS Naik Kelas Executive',
    desc: 'Memiliki kartu peserta BPJS Non PBI Kelas II dan menghendaki untuk naik ke kelas EXECUTIVE, bersedia mengumpulkan persyaratan dalam waktu 3 x 24 jam hari kerja, dan bersedia membayar iur biaya sebesar selisih tarif INA-CBGs antara kelas 1 dengan kelas 2 ditambah 75% dari tarif INA-CBGs kelas I atau tarif ril rumah sakit dikurangi tarif INA CBGs kelas II.',
  },
  {
    id: 8,
    label: '8. BPJS Non PBI Kelas 1',
    desc: 'Memiliki kartu peserta BPJS Non PBI Kelas I dan menghendaki untuk naik ke kelas VIP, bersedia mengumpulkan persyaratan dalam waktu 3 x 24 jam hari kerja, dan bersedia membayar iur biaya sebesar 55% dari tarif INA CBGs kelas 1 atau tarif ril rumah sakit dikurangi tarif INA CBGs kelas 1.',
  },
  {
    id: 9,
    label: '9. BPJS Non PBI Kelas 1',
    desc: 'Memiliki kartu peserta BPJS Non PBI Kelas I dan menghendaki untuk naik ke kelas VVIP, bersedia mengumpulkan persyaratan dalam waktu 3 x 24 jam hari kerja, dan bersedia membayar iur biaya sebesar 65% dari tarif INA CBGs kelas 1 atau tarif ril rumah sakit dikurangi tarif INA CBGs kelas 1.',
  },
  {
    id: 10,
    label: '10. BPJS Non PBI Kelas 1',
    desc: 'Memilki kartu peserta BPJS Non PBI Kelas I dan menghendaki untuk naik ke kelas EXECUTIVE, bersedia mengumpulkan persyaratan dalam waktu 3 x 24 jam hari kerja, dan bersedia membayar iur biaya sebesar 75% dari tarif INA CBGs kelas 1 atau tarif ril rumah sakit dikurangi tarif INA CBGs kelas I.',
  },
  { id: 11, label: '11. Jaminan Kesehatan', desc: 'Memiliki jaminan kesehatan lain(......).' },
  {
    id: 12,
    label: '12. Pasien Umum / Mandiri',
    desc: 'Pasien umum (tidak memiliki/memiliki asuransi), bersedia membayar seluruh biaya perawatan.',
  },
  {
    id: 13,
    label: '13. Pasien Umum (Non-Prosedural)',
    desc: 'Pasien umum (memiliki kartu BPJS Kesehatan, namun tidak prosedural, misal: tidak gawat darurat, tidak ada laporan polisi, dsb), bersedia membayar seluruh biaya perawatan.',
  },
  {
    id: 14,
    label: '14. BPJS Pulang Atas Permintaan Sendiri',
    desc: 'Pembiayaan Pasien BPJS tidak dijamin oleh BPJS Kesehatan jika pasien ingin pulang atas permintaan sendiri, bukan atas anjuran dokter dan bersedia membayar seluruh biaya perawatan rumah sakit',
  },
]
</script>

<template>
  <div class="min-h-screen bg-[#F8FAFC] print:hidden font-sans relative overflow-x-hidden">
    <HeaderForm />

    <div class="max-w-7xl mx-auto px-4 md:px-6 space-y-6 md:space-y-8 pb-32">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
        <section
          class="bg-white rounded-3xl md:rounded-4xl p-5 md:p-8 shadow-sm border border-slate-100"
        >
          <div class="flex items-center gap-4 mb-6 pb-2 border-b border-slate-50 lg:border-none">
            <span
              class="bg-blue-600 text-white w-7 h-7 md:w-8 md:h-8 rounded-lg md:rounded-xl flex items-center justify-center text-[10px] md:text-xs font-black shadow-lg shadow-blue-200 shrink-0"
            >
              01
            </span>
            <h2 class="text-xs md:text-sm font-black text-slate-800 uppercase tracking-widest">
              Data Penanggung Jawab
            </h2>
          </div>
          <div class="space-y-4 md:space-y-5">
            <FormInput label="Nama Lengkap" v-model="formData.nama" placeholder="Sesuai KTP" />
            <FormInput label="NIK" v-model="formData.no_ktp" placeholder="16 Digit Angka" />
            <FormInput label="Alamat" v-model="formData.alamat" :isTextarea="true" />
            <FormInput
              label="Hubungan dengan Pasien"
              v-model="formData.hubungan"
              placeholder="Contoh: Suami/Istri/Anak"
            />
          </div>
        </section>

        <section
          class="bg-white rounded-3xl md:rounded-4xl p-5 md:p-8 shadow-sm border border-slate-100"
        >
          <div class="flex items-center gap-4 mb-6 pb-2 border-b border-slate-50 lg:border-none">
            <span
              class="bg-indigo-600 text-white w-7 h-7 md:w-8 md:h-8 rounded-lg md:rounded-xl flex items-center justify-center text-[10px] md:text-xs font-black shadow-lg shadow-indigo-200 shrink-0"
            >
              02
            </span>
            <h2 class="text-xs md:text-sm font-black text-slate-800 uppercase tracking-widest">
              Data Pasien
            </h2>
          </div>
          <div class="space-y-4 md:space-y-5">
            <FormInput label="Nama Pasien" v-model="formData.penanggungJawab.nama" />
            <FormInput
              label="Alamat Pasien"
              v-model="formData.penanggungJawab.alamat"
              :isTextarea="true"
            />
            <FormInput label="Nomor Rekam Medis" v-model="formData.penanggungJawab.nomorRM" />
            <FormInput label="Ruang Rawat Inap" v-model="formData.penanggungJawab.ruangRawat" />
          </div>
        </section>
      </div>

      <section
        class="bg-white rounded-3xl md:rounded-4xl p-5 md:p-8 shadow-sm border border-slate-100"
      >
        <div class="flex items-center gap-4 mb-6">
          <span
            class="bg-orange-500 text-white w-7 h-7 md:w-8 md:h-8 rounded-lg md:rounded-xl flex items-center justify-center text-[10px] md:text-xs font-black shadow-lg shadow-orange-200 shrink-0"
          >
            03
          </span>
          <h2 class="text-xs md:text-sm font-black text-slate-800 uppercase tracking-widest">
            Opsi Pembiayaan
          </h2>
        </div>
        <div
          class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 max-h-100 lg:max-h-80 overflow-y-auto custom-scrollbar pr-2"
        >
          <label
            v-for="option in financingOptions"
            :key="option.id"
            class="group relative flex cursor-pointer rounded-xl border p-3 md:p-4 transition-all duration-200"
            :class="
              formData.pilihanOpsi?.includes(option.id)
                ? 'bg-blue-50 border-blue-500 ring-2 ring-blue-500/10'
                : 'bg-white border-slate-100 hover:border-blue-200'
            "
          >
            <input
              type="checkbox"
              :value="option.id"
              v-model="formData.pilihanOpsi"
              class="hidden"
            />
            <div class="flex gap-3 items-start">
              <div
                class="mt-1 w-4 h-4 md:w-5 md:h-5 shrink-0 rounded border flex items-center justify-center transition-colors"
                :class="
                  formData.pilihanOpsi?.includes(option.id)
                    ? 'bg-blue-600 border-blue-600'
                    : 'border-slate-300 bg-slate-50'
                "
              >
                <svg
                  v-if="formData.pilihanOpsi?.includes(option.id)"
                  class="w-3 h-3 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  stroke-width="4"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div class="min-w-0">
                <span
                  class="block font-bold text-slate-800 text-[11px] md:text-xs mb-1 truncate group-hover:whitespace-normal"
                  >{{ option.label }}</span
                >
                <p class="text-[10px] text-slate-500 leading-tight">{{ option.desc }}</p>
              </div>
            </div>
          </label>
        </div>
      </section>

      <section
        class="bg-white rounded-3xl md:rounded-4xl p-5 md:p-8 shadow-sm border border-slate-100"
      >
        <div class="flex items-center justify-between mb-6">
          <div class="flex items-center gap-4">
            <span
              class="bg-emerald-500 text-white w-7 h-7 md:w-8 md:h-8 rounded-lg md:rounded-xl flex items-center justify-center text-[10px] md:text-xs font-black shadow-lg shadow-emerald-200 shrink-0"
            >
              04
            </span>
            <h2 class="text-xs md:text-sm font-black text-slate-800 uppercase tracking-widest">
              Antrian Ruangan
            </h2>
          </div>
          <button
            @click="addRow"
            class="text-emerald-600 bg-emerald-50 hover:bg-emerald-100 px-3 py-2 rounded-lg text-[10px] font-bold transition-colors flex items-center gap-1.5"
          >
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 4v16m8-8H4"
              />
            </svg>
            Tambah
          </button>
        </div>
        <div class="overflow-x-auto rounded-xl border border-slate-100">
          <table class="w-full text-[11px] md:text-xs border-collapse">
            <thead class="bg-slate-50 text-slate-500 font-bold uppercase">
              <tr>
                <th class="p-3 text-center">Tanggal</th>
                <th class="p-3 text-center">Nama Pasien</th>
                <th class="p-3 text-center">Antri Ruang</th>
                <th class="p-3 text-center">Nomor Antrian</th>
                <th class="p-3 text-center">Perawat</th>
                <th class="p-3 text-center">Petugas</th>
                <th class="p-3 w-12 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr
                v-for="(row, index) in formData.antrianRuangan"
                :key="index"
                class="group hover:bg-slate-50/50"
              >
                <td class="p-2">
                  <input
                    type="date"
                    v-model="row.tanggal"
                    class="w-full bg-transparent border-none focus:ring-0 p-1 font-medium"
                  />
                </td>
                <td class="p-2">
                  <input
                    type="text"
                    v-model="row.nama"
                    class="w-full bg-transparent border-none focus:ring-0 p-1 text-center"
                  />
                </td>
                <td class="p-2">
                  <input
                    type="text"
                    v-model="row.antriRuang"
                    class="w-full bg-transparent border-none focus:ring-0 p-1 text-center"
                  />
                </td>
                <td class="p-2">
                  <input
                    type="text"
                    v-model="row.nomorAntrian"
                    class="w-full bg-blue-50/50 rounded text-center font-bold text-blue-600 border-none focus:ring-0 p-1"
                  />
                </td>
                <td class="p-2">
                  <input
                    type="text"
                    v-model="row.perawat"
                    class="w-full bg-transparent border-none focus:ring-0 p-1 text-center"
                  />
                </td>
                <td class="p-2">
                  <input
                    type="text"
                    v-model="row.petugas"
                    class="w-full bg-transparent border-none focus:ring-0 p-1 text-center"
                  />
                </td>
                <td class="p-2 text-center">
                  <button
                    @click="removeRow(index)"
                    class="text-slate-300 hover:text-red-500 transition-colors p-1"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section
        class="bg-white rounded-3xl md:rounded-4xl p-5 md:p-8 shadow-sm border border-slate-100 mb-10"
      >
        <div class="flex items-center gap-4 mb-8">
          <span
            class="bg-pink-500 text-white w-7 h-7 md:w-8 md:h-8 rounded-lg md:rounded-xl flex items-center justify-center text-[10px] md:text-xs font-black shadow-lg shadow-pink-200 shrink-0"
          >
            05
          </span>
          <h2 class="text-xs md:text-sm font-black text-slate-800 uppercase tracking-widest">
            Tanda Tangan Elektronik
          </h2>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div
            v-for="(fieldName, label) in {
              'Pemberi Informasi': 'tandaTanganPemberi',
              Saksi: 'tandaTanganSaksi',
              'Penanggung Jawab': 'tandaTanganPasien',
            }"
            :key="label"
            class="space-y-3"
          >
            <div
              class="h-40 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 relative hover:border-pink-300 transition-colors"
            >
              <Signature @save="handleSaveSignature(fieldName, $event)" />
            </div>

            <input
              type="text"
              v-model="formData[getFieldNameForNama(label)]"
              :placeholder="'Nama ' + label"
              class="w-full text-center text-xs font-bold bg-white border border-slate-200 rounded-lg py-2.5 outline-none"
            />
          </div>
        </div>
      </section>
    </div>

    <div
      class="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-xl border-t border-slate-200 px-4 py-3 md:py-4 z-50 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.08)]"
    >
      <div class="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div class="hidden lg:flex items-center gap-4">
          <div class="flex flex-col">
            <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest"
              >Status Pengisian</span
            >
            <span class="text-xs font-bold text-blue-600 flex items-center gap-1.5">
              <span class="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse"></span> Siap Dicetak
            </span>
          </div>
        </div>

        <div class="flex items-center gap-3 w-full lg:w-auto">
          <button
            @click="goBack"
            class="flex-1 lg:flex-none px-5 py-3 rounded-xl border border-slate-200 text-slate-600 text-[11px] font-bold uppercase tracking-wider hover:bg-slate-50 transition-colors"
          >
            Batal
          </button>
          <button
            @click="printForm"
            class="flex-2 lg:flex-none px-8 py-3 rounded-xl bg-blue-600 text-white text-[11px] font-bold uppercase tracking-wider hover:bg-blue-700 shadow-lg shadow-blue-500/30 transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
              />
            </svg>
            <span class="whitespace-nowrap">Cetak Dokumen</span>
          </button>
        </div>
      </div>
    </div>
  </div>
  <StatementPrint :data="formData" />
</template>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 10px;
}
input:focus {
  outline: none !important;
}
</style>
