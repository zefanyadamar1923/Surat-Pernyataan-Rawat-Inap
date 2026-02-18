import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
// 1. Import komponen RegisView
import RegisView from '../views/RegisView.vue'
import LoginView from '@/views/LoginView.vue'

const router = createRouter({
  // import.meta.env.BASE_URL disarankan jika menggunakan Vite
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/login',
    },
    {
      path: '/login', // Ini alamat URL di browser nanti
      name: 'login', // Nama unik untuk route ini
      component: LoginView, // Komponen yang akan ditampilkan
    },
    {
      path: '/home',
      name: 'home',
      component: HomeView,
      meta: { requiresAuth: true },
    },
    // 2. Tambahkan rute baru di sini
    {
      path: '/regis', // Ini alamat URL di browser nanti
      name: 'regis', // Nama unik untuk route ini
      component: RegisView, // Komponen yang akan ditampilkan
      meta: { requiresAuth: true },
    },
    {},
  ],
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')

  if (to.meta.requiresAuth && !token) {
    next({ name: 'login' })
  } else if (to.name === 'login' && token) {
    next({ name: 'regis' })
  } else {
    next()
  }
})

export default router
