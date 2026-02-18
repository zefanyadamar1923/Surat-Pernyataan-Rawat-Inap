<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import Swal from 'sweetalert2'
import logoRS from '@/assets/logo.png'
import api from '@/services/api'

const router = useRouter()
const regNumber = ref('')
const isLoading = ref(false)

// --- LOGIKA UTAMA ---
const alertError = (title, message) => {
  Swal.fire({
    icon: 'error',
    title: title,
    text: message,
    confirmButtonColor: '#2563EB',
  })
}

const handleSearch = async () => {
  if (!regNumber.value) return
  isLoading.value = true
  try {
    const res = await api.getPasien(regNumber.value)
    if (res.data.success) {
      const dbData = res.data.data
      const dataPasien = {
        no_reg: dbData.vc_no_reg,
        no_rm: dbData.vc_no_rm,
        nama: dbData.vc_nama_p,
        alamat: dbData.vc_alamat,
        wali: dbData.vc_n_wali,
        hubungan: dbData.vc_hubungan,
        ruang_rawat: dbData.Ruang,
        kelurahan: dbData.vc_kelurahan,
        kecamatan: dbData.vc_kecamatan,
        kota: dbData.vc_kota,
        propinsi: dbData.vc_propinsi,
        alamat_w: dbData.vc_alamat_w,
        nama_wali: dbData.vc_n_wali,
        no_ktp: dbData.vc_no_ktp,
      }
      Swal.fire({
        icon: 'success',
        title: 'Data Ditemukan',
        text: `Pasien: ${dataPasien.nama}`,
        showConfirmButton: false,
        timer: 1500,
      })
      router.push({
        name: 'home',
        state: { detailPasien: dataPasien },
      })
    } else {
      alertError('Data Tidak Ditemukan', 'Nomor registrasi tidak ada dalam database.')
    }
  } catch (error) {
    console.error('Search Error:', error)
    const msg = error.response?.data?.message || 'Nomor Registrasi tidak ditemukan.'
    alertError('Pencarian Gagal', msg)
  } finally {
    isLoading.value = false
  }
}

const handleLogout = async () => {
  const result = await Swal.fire({
    title: 'Konfirmasi Logout',
    text: 'Apakah Anda yakin ingin keluar?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#2563EB',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Ya, Logout',
  })
  if (!result.isConfirmed) return
  localStorage.removeItem('token')
  localStorage.removeItem('user_data')
  router.push({ name: 'login' })
}
</script>

<template>
  <div class="min-h-screen w-full flex bg-slate-50 font-sans overflow-x-hidden">
    <div class="hidden lg:flex lg:w-1/2 relative p-16 items-center justify-center overflow-hidden">
      <div
        class="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-[20s] hover:scale-110"
        style="
          background-image: url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80');
        "
      ></div>
      <div class="absolute inset-0 z-10 bg-slate-900/80 backdrop-blur-[2px]"></div>

      <div class="relative z-20 w-full max-w-lg">
        <div
          class="inline-flex p-4 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 mb-12"
        >
          <img :src="logoRS" alt="Logo" class="w-16 h-16 object-contain" />
        </div>

        <div class="space-y-6">
          <div class="space-y-1">
            <p class="text-blue-400 font-bold tracking-[0.4em] uppercase text-xs">
              Database Management
            </p>
            <h1 class="text-6xl font-black text-white leading-[0.9] tracking-tighter">
              MANAJEMEN <br />
              <span class="text-blue-500">DATA PASIEN</span>
            </h1>
          </div>
          <div class="h-1.5 w-24 bg-blue-600 rounded-full"></div>
          <p class="text-slate-300 text-lg leading-relaxed max-w-sm font-medium">
            Tarik informasi pasien secara akurat dari server pusat RSK Ngesti Waluyo hanya dengan
            nomor registrasi.
          </p>
        </div>

        <div class="mt-20 grid grid-cols-2 gap-8 border-t border-white/10 pt-10">
          <div>
            <p class="text-2xl font-bold text-white tracking-tighter uppercase italic">Integrity</p>
            <p class="text-[10px] text-blue-400 font-bold uppercase tracking-widest mt-1">
              Validated Source
            </p>
          </div>
          <div>
            <p class="text-2xl font-bold text-white tracking-tighter uppercase italic">
              Fast Search
            </p>
            <p class="text-[10px] text-blue-400 font-bold uppercase tracking-widest mt-1">
              High-Speed Retrieval
            </p>
          </div>
        </div>
      </div>
    </div>

    <div class="flex-1 flex flex-col bg-slate-50 relative min-w-0">
      <header
        class="w-full flex justify-between items-center px-4 md:px-12 py-4 md:py-6 relative z-50"
      >
        <div class="flex items-center gap-3">
          <img :src="logoRS" alt="Logo" class="lg:hidden w-10 h-10 object-contain" />
          <div class="hidden md:flex">
            <span
              class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] bg-white border border-slate-200 px-4 py-1.5 rounded-full shadow-sm"
            >
              Dashboard Petugas
            </span>
          </div>
        </div>

        <button
          @click="handleLogout"
          class="flex items-center gap-2 md:gap-3 group bg-white hover:bg-red-50 px-4 py-2 md:px-5 md:py-2.5 rounded-xl border border-slate-200 transition-all shadow-sm"
        >
          <span
            class="text-[10px] md:text-xs font-bold text-slate-500 group-hover:text-red-600 uppercase tracking-widest"
            >Logout</span
          >
          <div class="p-1.5 bg-slate-100 rounded-lg group-hover:bg-red-100 transition-colors">
            <svg
              class="w-4 h-4 text-slate-400 group-hover:text-red-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
          </div>
        </button>
      </header>

      <main
        class="flex-1 flex items-center justify-center p-4 md:p-6 relative z-30 -mt-10 md:-mt-20"
      >
        <div class="w-full max-w-md space-y-8 md:space-y-10">
          <div class="text-center">
            <h1
              class="text-3xl md:text-4xl font-black text-slate-900 tracking-tighter uppercase leading-tight"
            >
              Selamat <span class="text-blue-600">Datang</span>
            </h1>
            <p class="text-xs md:text-sm text-slate-400 font-medium mt-3 italic px-4">
              Input nomor registrasi untuk mencari data pasien.
            </p>
          </div>

          <div
            class="bg-white/80 backdrop-blur-xl rounded-4xl md:rounded-[3rem] shadow-xl border border-white p-6 md:p-14"
          >
            <div class="space-y-6 md:space-y-8">
              <div class="space-y-3">
                <label
                  class="text-[10px] md:text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] ml-2"
                  >Nomor Registrasi Pasien</label
                >
                <div class="relative group">
                  <div
                    class="absolute inset-y-0 left-0 pl-5 md:pl-7 flex items-center pointer-events-none"
                  >
                    <svg
                      class="w-5 md:w-6 h-6 text-slate-300 group-focus-within:text-blue-500 transition-colors"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                      />
                    </svg>
                  </div>
                  <input
                    v-model="regNumber"
                    @keyup.enter="handleSearch"
                    type="text"
                    placeholder="Contoh: 250121008"
                    class="w-full pl-12 md:pl-16 pr-6 py-4 md:py-5.5 bg-slate-50/50 border-2 border-slate-100 rounded-2xl md:rounded-[2.2rem] text-slate-800 font-bold focus:bg-white focus:outline-none focus:border-blue-500 transition-all text-base md:text-xl tracking-wider placeholder:text-slate-300"
                  />
                </div>
              </div>

              <button
                @click="handleSearch"
                :disabled="isLoading || !regNumber"
                class="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 text-white font-black py-4 md:py-5.5 rounded-2xl md:rounded-[2.2rem] shadow-xl active:scale-[0.97] transition-all flex justify-center items-center gap-3 uppercase tracking-widest text-xs md:text-sm"
              >
                <span v-if="!isLoading">Cari Data Pasien</span>
                <span v-else class="italic font-medium">Memproses...</span>
                <svg
                  v-if="!isLoading"
                  class="w-5 h-5 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </button>
            </div>
          </div>

          <p
            class="text-[9px] md:text-[10px] text-center text-slate-300 font-black uppercase tracking-[0.4em]"
          >
            Patient Data System • 2026
          </p>
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
.py-5\.5 {
  padding-top: 1.375rem;
  padding-bottom: 1.375rem;
}
.min-h-screen {
  animation: pageReveal 0.8s ease-out;
}
@keyframes pageReveal {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
</style>
