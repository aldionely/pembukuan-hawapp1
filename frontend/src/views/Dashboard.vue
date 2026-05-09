<template>
  <div class="dashboard-container">
    <header class="navbar">
      <div class="user-info">
        <h3>Halo, {{ namaUser }}!</h3>
        <span class="badge">{{ rolePengguna }}</span>
      </div>
      <button @click="handleLogout" class="btn-logout">Keluar</button>
    </header>

    <nav v-if="rolePengguna === 'admin'" class="tab-menu">
      <button :class="{ active: tabAktif === 'laporan' }" @click="tabAktif = 'laporan'">Laporan</button>
      <button :class="{ active: tabAktif === 'users' }" @click="tabAktif = 'users'">Kelola User</button>
    </nav>

    <main class="content">
      
      <section v-if="tabAktif === 'laporan'">
        <div class="card">
          <h4>Rekap Pembukuan</h4>
          <p v-if="rolePengguna === 'user'">Shift: <strong>{{ namaShift }}</strong></p>
          <div class="placeholder-content">
            Fitur pencatatan real-time akan ada di sini.
          </div>
        </div>
      </section>

      <section v-if="tabAktif === 'users' && rolePengguna === 'admin'">
        <div class="card">
          <h4>Daftarkan Akun Shift Baru</h4>
          <form @submit.prevent="tambahUser" class="form-tambah">
            <input type="text" v-model="form.username" placeholder="Username" required />
            <input type="password" v-model="form.password" placeholder="Password" required />
            <input type="text" v-model="form.nama_shift" placeholder="Nama Shift (Pagi/Malam)" required />
            <button type="submit">Daftarkan</button>
          </form>
          <p v-if="pesanStatus" class="status-msg">{{ pesanStatus }}</p>
        </div>
      </section>

    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import axios from 'axios';

const router = useRouter();
const tabAktif = ref('laporan');
const rolePengguna = ref('');
const namaUser = ref('');
const namaShift = ref('');
const pesanStatus = ref('');

const form = ref({ username: '', password: '', nama_shift: '' });

onMounted(() => {
  rolePengguna.value = localStorage.getItem('role');
  namaUser.value = localStorage.getItem('username'); // Mengambil nama Budi, dll
  namaShift.value = localStorage.getItem('nama_shift');
});

const tambahUser = async () => {
  try {
    const response = await axios.post('http://localhost:5000/api/auth/buat-user', form.value);
    pesanStatus.value = response.data.pesan;
    form.value = { username: '', password: '', nama_shift: '' };
  } catch (error) {
    pesanStatus.value = error.response?.data?.pesan || 'Gagal';
  }
};

const handleLogout = () => {
  localStorage.clear();
  router.push('/');
};
</script>

<style scoped>
.dashboard-container { min-height: 100vh; background-color: #f8f9fa; }

/* Navbar Responsif */
.navbar {
  background: #2c3e50;
  color: white;
  padding: 15px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.user-info h3 { margin: 0; font-size: 1.1rem; }
.badge { background: #3498db; font-size: 0.7rem; padding: 2px 8px; border-radius: 10px; text-transform: uppercase; }

/* Tab Menu */
.tab-menu { display: flex; background: white; border-bottom: 1px solid #ddd; }
.tab-menu button {
  flex: 1;
  padding: 15px;
  border: none;
  background: none;
  cursor: pointer;
  font-weight: bold;
  color: #7f8c8d;
}
.tab-menu button.active { color: #3498db; border-bottom: 3px solid #3498db; }

/* Content & Cards */
.content { padding: 20px; }
.card {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.05);
  margin-bottom: 20px;
}

.form-tambah input {
  display: block; width: 100%; padding: 12px; margin-bottom: 10px;
  border: 1px solid #ddd; border-radius: 6px; box-sizing: border-box;
}

.btn-logout { background: #e74c3c; border: none; color: white; padding: 8px 15px; border-radius: 5px; cursor: pointer; }

/* Responsif Mobile */
@media (max-width: 600px) {
  .navbar { flex-direction: row; }
  .content { padding: 10px; }
}
</style>