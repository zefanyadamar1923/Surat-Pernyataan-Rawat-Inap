<script setup>
import logo from '../assets/logo.png'
import { computed } from 'vue'
const props = defineProps(['data'])

const formattedDate = computed(() => {
  return new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'long',
  }).format(new Date())
})

const statementPoints = [
  {
    id: 1,
    text: 'Memiliki kartu peserta BPJS JKN PBI akan menggunakannya dan bersedia mengumpulkan persyaratan dalam waktu 3 x 24 jam hari kerja.',
  },
  {
    id: 2,
    text: 'Memiliki kartu peserta BPJS JKN PBI atau Non PBI, tetapi tidak akan menggunakannya dan bersedia membayar seluruh biaya perawatan.',
  },
  {
    id: 3,
    text: 'Memiliki kartu peserta BPJS JKN PBI atau Non PBI, golongan / kelas .................... Akan menggunakan sesuai haknya yaitu di kelas ........................... dan bersedia mengumpulkan persyaratan dalam waktu 3 x 24 jam hari kerja.',
  },
  {
    id: 4,
    text: 'Memiliki kartu peserta BPJS Non PBI, golongan / kelas II dan menghendaki untuk naik ke kelas I, bersedia mengumpulkan persyaratan dalam waktu 3 x 24 jam hari kerja, dan bersedia membayar selisih tarif INA-CBGs pada kelas rawat inap kelas I dengan tarif INA CBGs pada kelas rawat inap kelas II.',
  },
  {
    id: 5,
    text: 'Memiliki kartu peserta BPJS Non PBI Kelas II dan menghendaki untuk naik ke kelas VIP, bersedia mengumpulkan persyaratan dalam waktu 3 x 24 jam hari kerja, dan bersedia membayar iur biaya sebesar selisih tarif INA-CBGs antara kelas 1 dengan kelas 2 ditambah 55% (lima puluh lima perseratus) dari tarif INA CBGs kelas I atau tarif riil rumah sakit dikurangi tarif INA CBGs kelas II pembayaran selisih biaya pasien adalah jumlah yang terendah.',
  },
  {
    id: 6,
    text: 'Memiliki kartu peserta BPJS Non PBI Kelas II dan menghendaki untuk naik ke kelas VVIP, bersedia mengumpulkan persyaratan dalam waktu 3 x 24 jam hari kerja, dan bersedia membayar iur biaya sebesar selisih tarif INA-CBGs antara kelas 1 dengan kelas 2 ditambah 65% (enam puluh lima perseratus) dari tarif INA CBGs kelas I atau tarif riil rumah sakit dikurangi tarif INA CBGs kelas II pembayaran selisih biaya pasien adalah jumlah yang terendah.',
  },
  {
    id: 7,
    text: 'Memiliki kartu peserta BPJS Non PBI Kelas II dan menghendaki untuk naik ke kelas EXECUTIVE, bersedia mengumpulkan persyaratan dalam waktu 3 x 24 jam hari kerja, dan bersedia membayar iur biaya sebesar selisih tarif INA-CBGs antara kelas 1 dengan kelas 2 ditambah 75% (tujuh puluh lima perseratus).',
  },
  {
    id: 8,
    text: 'Memiliki kartu peserta BPJS Non PBI Kelas I dan menghendaki untuk naik ke kelas VIP, bersedia mengumpulkan persyaratan dalam waktu 3 x 24 jam hari kerja, dan bersedia membayar iur biaya sebesar 55% (lima puluh lima perseratus) dari tarif INA CBGs kelas 1 atau tarif riil rumah sakit dikurangi tarif INA CBGs kelas I pembayaran selisih biaya pasien adalah jumlah yang terendah.',
  },
  {
    id: 9,
    text: 'Memiliki kartu peserta BPJS Non PBI Kelas I dan menghendaki untuk naik ke kelas VVIP, bersedia mengumpulkan persyaratan dalam waktu 3 x 24 jam hari kerja, dan bersedia membayar iur biaya sebesar 65% (enam puluh lima perseratus) dari tarif INA CBGs kelas 1 atau tarif riil rumah sakit dikurangi tarif INA CBGs kelas I pembayaran selisih biaya pasien adalah jumlah yang terendah.',
  },
  {
    id: 10,
    text: 'Memiliki kartu peserta BPJS Non PBI Kelas I dan menghendaki untuk naik ke kelas EXECUTIVE, bersedia mengumpulkan persyaratan dalam waktu 3 x 24 jam hari kerja, dan bersedia membayar iur biaya sebesar 75% (tujuh puluh lima perseratus) dari tarif INA CBGs kelas 1 atau tarif riil rumah sakit dikurangi tarif INA CBGs kelas I pembayaran selisih biaya pasien adalah jumlah yang terendah.',
  },
  {
    id: 11,
    text: 'Memiliki jaminan kesehatan lain (................................................................................................)',
  },
  {
    id: 12,
    text: 'Pasien umum (tidak memiliki / memiliki asuransi), bersedia membayar seluruh biaya perawatan.',
  },
  {
    id: 13,
    text: 'Pasien umum (memiliki kartu BPJS Kesehatan, namun tidak prosedural, misal : tidak termasuk kriteria kasus Penyakit Gawat Darurat, tidak ada laporan kecelakaan dari Kantor Polisi setempat, dsb), bersedia membayar seluruh biaya perawatan.',
  },
  {
    id: 14,
    text: 'Pembiayaan Pasien BPJS tidak dijamin oleh BPJS Kesehatan jika pasien ingin pulang atas permintaan sendiri, bukan atas anjuran dokter dan bersedia membayar seluruh biaya perawatan rumah sakit',
  },
]
</script>

<template>
  <div
    class="print-area hidden print:block bg-white text-black absolute top-0 left-0 w-full min-h-screen"
  >
    <div class="w-full mx-auto">
      <div class="flex justify-between items-center mb-6 border-b-2 border-black pb-3">
        <div class="flex items-center gap-5">
          <img :src="logo" alt="Logo RS" class="h-20 w-auto object-contain grayscale" />
          <div class="leading-tight">
            <h1 class="font-bold text-xl tracking-widest uppercase">Surat Pernyataan</h1>
            <h2 class="font-bold text-xl uppercase">Rawat Inap</h2>
            <p class="text-[10pt] mt-1 font-bold">RS KRISTEN NGESTI WALUYO</p>
          </div>
        </div>
        <div class="">
          <div class="border-2 border-black p-2 min-w-70 text-xs font-sans">
            <div class="grid grid-cols-[70px_10px_1fr]">
              <span>Nama</span>
              <span class="text-center">:</span>
              <span class="uppercase wrap-break-words leading-tight">
                {{ data.penanggungJawab?.nama || '' }}
              </span>
            </div>

            <div class="grid grid-cols-[70px_10px_1fr]">
              <span>NIK</span>
              <span class="text-center">:</span>
              <span class="font-mono tracking-wide">{{ data.no_ktp || '' }}</span>
            </div>

            <div class="grid grid-cols-[70px_10px_1fr]">
              <span>No. RM</span>
              <span class="text-center">:</span>
              <span>
                {{ data.penanggungJawab?.nomorRM || '' }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div class="text-[10pt] leading-[1.35]">
        <p class="mb-3">Yang bertanda tangan di bawah ini :</p>

        <div class="pl-4 mb-5">
          <table class="w-full table-fixed">
            <tr
              v-for="(val, label) in {
                Nama: data.nama,
                NIK: data.no_ktp,
                Alamat: data.alamat,
                'Hubungan dengan pasien': data.hubungan,
              }"
              :key="label"
            >
              <td class="w-45 py-1 align-top">{{ label }}</td>
              <td class="w-3.75 py-1 align-top">:</td>
              <td class="py-1">{{ val }}</td>
            </tr>
          </table>
        </div>

        <p class="font-bold mb-2">Penanggung jawab dari pasien :</p>
        <div class="pl-4 mb-5">
          <table class="w-full table-fixed">
            <tr
              v-for="(val, label) in {
                Nama: data.penanggungJawab?.nama,
                Alamat: data.penanggungJawab?.alamat || data.alamat,
                'Nomor RM': data.penanggungJawab?.nomorRM,
                'Ruang Rawat Inap': data.penanggungJawab?.ruangRawat,
              }"
              :key="label"
            >
              <td class="w-45 py-1 align-top" :class="label === 'Nomor RM' ? 'font-bold' : ''">
                {{ label }}
              </td>
              <td class="w-3.75 py-1 align-top">:</td>
              <td class="py-1" :class="label === 'Nomor RM' ? 'font-bold' : ''">
                {{ val }}
              </td>
            </tr>
          </table>
        </div>

        <p class="mb-3">Dengan ini menyatakan bahwa :</p>

        <div class="space-y-1.5 text-[9.5pt] p-0.5">
          <template v-for="poin in statementPoints" :key="poin.id">
            <div v-if="poin.id !== 14" class="flex gap-3 items-start">
              <div
                class="w-5 h-5 mt-0.5 border border-black shrink-0 flex items-center justify-center text-[11pt] font-bold"
              >
                <span v-if="data.pilihanOpsi?.includes(poin.id)">&#10003;</span>
              </div>

              <!-- GRID UNTUK ANGKA & TEKS -->
              <div class="grid grid-cols-[18px_1fr] gap-1 flex-1 leading-tight text-justify mt-1.5">
                <span class="font-bold">{{ poin.id }}.</span>
                <span>{{ poin.text }}</span>
              </div>
            </div>
          </template>
        </div>

        <div class="flex gap-3 items-start mt-4">
          <div
            class="w-5 h-5 mt-0.5 border border-black shrink-0 flex items-center justify-center text-[11pt] font-bold"
          >
            <span v-if="data.pilihanOpsi?.includes(14)">&#10003;</span>
          </div>

          <!-- GRID ANGKA & TEKS (SAMA SEPERTI DI ATAS) -->
          <div class="grid grid-cols-[18px_1fr] gap-1 flex-1 leading-tight text-justify italic">
            <span class="font-bold underline"> </span>
            <span class="font-bold underline">
              {{ statementPoints[13].text }}
            </span>
          </div>
        </div>

        <p class="mt-5 text-[10pt] italic">
          Demikian surat pernyataan ini dibuat dengan sebenarnya.
        </p>

        <div class="mt-8 grid grid-cols-3 gap-4 text-center text-[10pt]">
          <div class="flex flex-col justify-between h-36">
            <div class="flex-1 flex items-center justify-center relative my-2">
              <img
                v-if="data.tandaTanganPemberi"
                :src="data.tandaTanganPemberi"
                class="h-20 max-w-full object-contain"
              />
            </div>
            <div class="border-b border-black w-40 mx-auto font-bold uppercase truncate">
              {{ data.namaPemberiInformasi || '' }}
            </div>
            <p>Pemberi Informasi</p>
          </div>

          <div class="flex flex-col justify-between h-36">
            <div class="flex-1 flex items-center justify-center relative my-2">
              <img
                v-if="data.tandaTanganSaksi"
                :src="data.tandaTanganSaksi"
                class="h-20 max-w-full object-contain"
              />
            </div>
            <div class="border-b border-black w-40 mx-auto font-bold uppercase truncate">
              {{ data.namaSaksi || '' }}
            </div>
            <p>Saksi</p>
          </div>

          <div class="flex flex-col justify-between h-36 leading-tight">
            <div>
              <p>
                Parakan, <span>{{ formattedDate }}</span>
              </p>
            </div>
            <div class="flex-1 flex items-center justify-center relative my-2">
              <img
                v-if="data.tandaTanganPasien"
                :src="data.tandaTanganPasien"
                class="h-20 max-w-full object-contain"
              />
            </div>
            <div class="border-b border-black w-40 mx-auto font-bold uppercase truncate">
              {{ data.nama || '' }}
            </div>
            <p>Pasien / Keluarga pasien</p>
          </div>
        </div>

        <div class="mt-10">
          <div class="w-full flex justify-center mt-5">
            <p class="font-bold text-[9pt] mb-2 uppercase">Daftar Antrian Ruangan Yang Dituju :</p>
          </div>
          <table class="w-full border-collapse border border-black text-[9pt]">
            <thead>
              <tr class="bg-gray-100">
                <th class="border border-black p-2 w-28">Tanggal</th>
                <th class="border border-black p-2">Nama Pasien</th>
                <th class="border border-black p-2 w-28">Antri Ruang</th>
                <th class="border border-black p-2 w-28">Nomor Antrian</th>
                <th class="border border-black p-2">Perawat</th>
                <th class="border border-black p-2">Petugas</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(row, index) in data.antrianRuangan" :key="index" class="h-10 text-center">
                <td class="border border-black">{{ row.tanggal }}</td>
                <td class="border border-black px-2 font-medium">{{ row.nama }}</td>
                <td class="border border-black">{{ row.antriRuang }}</td>
                <td class="border border-black font-bold">{{ row.nomorAntrian }}</td>
                <td class="border border-black">{{ row.perawat }}</td>
                <td class="border border-black">{{ row.petugas }}</td>
              </tr>
              <tr v-if="!data.antrianRuangan || data.antrianRuangan.length === 0" class="h-12">
                <td class="border border-black text-center text-gray-400 italic" colspan="6">
                  Data antrian belum diisi
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Tinos:wght@400;700&display=swap');

.print-area {
  font-family: 'Tinos', 'Times New Roman', serif;
}

@media print {
  @page {
    size: A4;
    margin: 2cm 2cm 2.5cm 2cm;
  }

  body {
    margin: 0;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}
</style>
