const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();
const RAHASIA_JWT = "kunci_rahasia_aplikasi_pembukuan_kita";

// Rute Login
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username });
        
        if (!user) return res.status(400).json({ pesan: 'Username tidak ditemukan!' });

        const passwordCocok = await bcrypt.compare(password, user.password);
        if (!passwordCocok) return res.status(400).json({ pesan: 'Password salah!' });

        const token = jwt.sign(
            { id: user._id, role: user.role, nama_shift: user.nama_shift },
            RAHASIA_JWT,
            { expiresIn: '1d' }
        );

        res.json({ 
            pesan: 'Login berhasil!', 
            token, 
            role: user.role, 
            username: user.username, // <-- Tambahkan ini
            nama_shift: user.nama_shift // <-- Tambahkan ini juga
        });
    } catch (error) {
        res.status(500).json({ pesan: 'Terjadi kesalahan pada server' });
    }
});

// Rute Buat User Baru (Oleh Admin)
router.post('/buat-user', async (req, res) => {
    try {
        const { username, password, nama_shift } = req.body;
        
        const userAda = await User.findOne({ username });
        if (userAda) return res.status(400).json({ pesan: 'Username sudah digunakan!' });

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new User({ username, password: hashedPassword, role: 'user', nama_shift });
        await newUser.save();
        
        res.status(201).json({ pesan: `Akun untuk shift ${nama_shift} berhasil dibuat!` });
    } catch (error) {
        res.status(500).json({ pesan: 'Terjadi kesalahan saat membuat akun' });
    }
});

module.exports = router;