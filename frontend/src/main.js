import { createApp } from 'vue'
import App from './App.vue'
import router from './router' // Memanggil pengatur halaman kita

const app = createApp(App)
app.use(router) // Memasang pengatur halaman ke aplikasi
app.mount('#app')