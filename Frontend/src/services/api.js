import axios from 'axios'

const apiClient = axios.create({
  baseURL: 'http://localhost:3001/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Hapus token jika sudah tidak valid
      localStorage.removeItem('token')
      localStorage.removeItem('user_data')
    }
    return Promise.reject(error)
  },
)

export default {
  login(credentials) {
    return apiClient.post('/login', credentials)
  },
  getPasien(no_reg) {
    return apiClient.get(`/pasien/${no_reg}`) // Sesuaikan path-nya
  },
}
