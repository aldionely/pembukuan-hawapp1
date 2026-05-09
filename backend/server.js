const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Hubungkan ke Database MongoDB
mongoose.connect('mongodb+srv://hawapp_db_user:12345Jkl@hawweb.wwxckg4.mongodb.net/?appName=hawweb')
    .then(() => console.log('✅ Berhasil terhubung ke database MongoDB!'))
    .catch((err) => console.error('❌ Gagal terhubung ke MongoDB:', err));

// Panggil rute login
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
    res.send('Server Pembukuan Berjalan!');
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
});