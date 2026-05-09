<template>
  <div class="login-container">
    <div class="login-card">
      <div class="header">
        <h1>📦 SmartBook</h1>
        <p>Silakan masuk ke akun Anda</p>
      </div>

      <form @submit.prevent="handleLogin">
        <div class="input-group">
          <label>Username</label>
          <input type="text" v-model="username" placeholder="Masukkan username" required />
        </div>
        
        <div class="input-group">
          <label>Password</label>
          <input type="password" v-model="password" placeholder="Masukkan password" required />
        </div>
        
        <button type="submit" :disabled="loading">
          {{ loading ? 'Memproses...' : 'Masuk Sekarang' }}
        </button>
      </form>

      <p v-if="pesanError" class="error-msg">{{ pesanError }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import axios from 'axios';
import { useRouter } from 'vue-router';

const router = useRouter();
const username = ref('');
const password = ref('');
const pesanError = ref('');
const loading = ref(false);

const handleLogin = async () => {
  loading.value = true;
  try {
    const response = await axios.post('http://localhost:5000/api/auth/login', {
      username: username.value,
      password: password.value
    });

    localStorage.setItem('token', response.data.token);
    localStorage.setItem('role', response.data.role);
    localStorage.setItem('username', response.data.username); // Simpan nama asli
    localStorage.setItem('nama_shift', response.data.nama_shift || '');

    router.push('/dashboard');
  } catch (error) {
    pesanError.value = error.response?.data?.pesan || 'Gagal terhubung ke server';
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #f0f2f5;
  padding: 20px;
}

.login-card {
  background: white;
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  width: 100%;
  max-width: 400px;
}

.header { text-align: center; margin-bottom: 30px; }
.header h1 { color: #2c3e50; margin-bottom: 5px; }
.header p { color: #7f8c8d; font-size: 0.9rem; }

.input-group { margin-bottom: 20px; text-align: left; }
.input-group label { display: block; margin-bottom: 8px; font-weight: bold; color: #34495e; }
.input-group input {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  box-sizing: border-box; /* Sangat penting untuk responsif HP */
}

button {
  width: 100%;
  padding: 12px;
  background-color: #3498db;
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.3s;
}

button:hover { background-color: #2980b9; }
.error-msg { color: #e74c3c; margin-top: 15px; font-size: 0.85rem; }
</style>