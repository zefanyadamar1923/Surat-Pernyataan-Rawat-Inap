<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import Swal from 'sweetalert2'
import logoRS from '@/assets/logo.png'
import api from '@/services/api'

const router = useRouter()
const isLoading = ref(false)

const form = reactive({
  username: '',
  password: '',
})

// --- LOGIKA TETAP SAMA ---
const alertError = (title, text) => {
  Swal.fire({
    icon: 'error',
    title: title,
    text: text,
    confirmButtonColor: '#2563EB',
  })
}

const alertAutoClose = (title, text, icon, timer) => {
  return Swal.fire({
    icon: icon,
    title: title,
    text: text,
    timer: timer,
    showConfirmButton: false,
  })
}

const handleLogin = async () => {
  if (!form.username.trim() || !form.password.trim()) {
    return alertError('Input Belum Lengkap', 'Username dan Password wajib diisi.')
  }
  isLoading.value = true
  try {
    const res = await api.login({ username: form.username, password: form.password })
    if (res.status === 200 && (res.data.success || res.data.token)) {
      const apiData = res.data.data || res.data
      const userData = apiData.user || apiData.response?.user || apiData
      const token = apiData.token || apiData.response?.token
      if (token) {
        localStorage.setItem('token', token)
        localStorage.setItem('user_data', JSON.stringify(userData))
        await alertAutoClose('Login Berhasil', `Selamat datang kembali!`, 'success', 1500)
        router.push({ name: 'regis' })
      }
    } else {
      throw new Error(res.data.message || 'Kredensial tidak valid.')
    }
  } catch (error) {
    alertError('Gagal Masuk', error.response?.data?.message || 'Periksa kembali akun Anda.')
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="min-h-screen w-full flex bg-slate-50 font-sans overflow-x-hidden">
    <div class="hidden lg:flex lg:w-1/2 relative p-16 items-center justify-center overflow-hidden">
      <div
        class="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-[20s] hover:scale-110"
        style="
          background-image: url('https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80');
        "
      ></div>
      <div class="absolute inset-0 z-10 bg-blue-900/80 backdrop-blur-[2px]"></div>
      <div class="relative z-20 w-full max-w-lg">
        <div
          class="inline-flex p-4 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 mb-12"
        >
          <img :src="logoRS" alt="Logo" class="w-16 h-16 object-contain" />
        </div>
        <div class="space-y-6">
          <div class="space-y-1">
            <p class="text-blue-300 font-bold tracking-[0.4em] uppercase text-xs">
              Surat Pernyataan Rawat Inap
            </p>
            <h1 class="text-6xl font-black text-white leading-[0.9] tracking-tighter">
              RSK NGESTI <br />
              <span class="text-blue-400">WALUYO</span>
            </h1>
          </div>
          <div class="h-1 w-20 bg-blue-500 rounded-full"></div>
          <p class="text-blue-100/70 text-lg leading-relaxed max-w-sm font-medium">
            Akses portal aman untuk manajemen data pasien, integrasi layanan, dan dukungan medis 24
            jam.
          </p>
        </div>
      </div>
    </div>

    <div class="w-full lg:w-1/2 flex items-center justify-center p-4 md:p-12">
      <div class="w-full max-w-md space-y-6 md:space-y-10">
        <div class="lg:hidden flex flex-col items-center text-center space-y-3">
          <img :src="logoRS" alt="Logo" class="w-16 h-16 md:w-20 md:h-20 object-contain" />
          <div class="space-y-1">
            <h2 class="text-xl md:text-2xl font-black text-slate-800 tracking-tighter uppercase">
              RSK Ngesti Waluyo
            </h2>
            <p class="text-[9px] md:text-[10px] text-blue-600 font-bold tracking-[0.3em] uppercase">
              Portal Petugas
            </p>
          </div>
        </div>

        <div class="text-center">
          <h2
            class="text-2xl md:text-4xl font-black text-slate-800 tracking-tighter leading-none mb-3"
          >
            SILAHKAN <span class="text-blue-600">MASUK</span>
          </h2>
          <p class="text-xs md:text-sm text-slate-400 font-medium px-4">
            Masukkan kredensial akun petugas untuk mengakses sistem.
          </p>
        </div>

        <div
          class="bg-white rounded-4xl md:rounded-[2.5rem] shadow-xl border border-slate-100 p-6 md:p-12"
        >
          <form @submit.prevent="handleLogin" class="space-y-6 md:space-y-8">
            <div class="space-y-2 md:space-y-3">
              <label
                class="text-[10px] md:text-[11px] font-black text-slate-400 uppercase tracking-widest ml-2"
                >ID Petugas</label
              >
              <input
                v-model="form.username"
                type="text"
                placeholder="Username"
                class="w-full px-5 py-4 md:py-5 bg-slate-50 border-2 border-transparent rounded-xl md:rounded-2xl font-bold text-slate-700 outline-none transition-all focus:bg-white focus:border-blue-500 text-sm md:text-base"
              />
            </div>

            <div class="space-y-2 md:space-y-3">
              <div class="flex justify-between items-center px-2">
                <label
                  class="text-[10px] md:text-[11px] font-black text-slate-400 uppercase tracking-widest"
                  >Kata Sandi</label
                >
                <a
                  href="#"
                  class="text-[9px] md:text-[10px] text-blue-600 font-black tracking-widest"
                  >LUPA?</a
                >
              </div>
              <input
                v-model="form.password"
                type="password"
                placeholder="••••••••"
                class="w-full px-5 py-4 md:py-5 bg-slate-50 border-2 border-transparent rounded-xl md:rounded-2xl font-bold text-slate-700 outline-none transition-all focus:bg-white focus:border-blue-500 text-sm md:text-base"
              />
            </div>

            <button
              type="submit"
              :disabled="isLoading"
              class="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 text-white font-black py-4 md:py-5 rounded-xl md:rounded-2xl shadow-lg transition-all flex justify-center items-center gap-3 active:scale-95"
            >
              <span class="tracking-widest text-xs md:text-sm uppercase">{{
                isLoading ? 'Verifikasi...' : 'Masuk Ke Sistem'
              }}</span>
              <svg
                v-if="!isLoading"
                class="w-4 h-4 md:w-5 md:h-5"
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
          </form>
        </div>

        <div
          class="flex flex-col md:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-200/60"
        >
          <div class="flex items-center gap-3">
            <span
              class="px-2 py-1 bg-slate-100 text-slate-500 text-[8px] md:text-[9px] font-black rounded uppercase"
              >Secure v1.0.4</span
            >
            <p class="text-[10px] md:text-[11px] text-slate-400 font-bold">© 2026 IT RSK NW</p>
          </div>
          <div class="flex gap-4 text-[10px] md:text-[11px] text-slate-400 font-bold">
            <a href="#" class="hover:text-blue-600">Bantuan</a>
            <a href="#" class="hover:text-blue-600">Privasi</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.min-h-screen {
  animation: fadeIn 0.8s ease-out;
}
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

/* Menghilangkan icon eye bawaan browser pada input password */
input[type='password']::-ms-reveal,
input[type='password']::-ms-clear {
  display: none;
}
</style>
