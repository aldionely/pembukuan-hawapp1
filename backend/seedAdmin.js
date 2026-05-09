const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

mongoose.connect('mongodb+srv://hawapp_db_user:12345Jkl@hawweb.wwxckg4.mongodb.net/?appName=hawweb')
    .then(async () => {
        const adminExists = await User.findOne({ role: 'admin' });
        if (adminExists) {
            console.log('⚠️ Akun Admin sudah ada!');
            process.exit();
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('admin123', salt);

        const adminUser = new User({
            username: 'admin',
            password: hashedPassword,
            role: 'admin'
        });

        await adminUser.save();
        console.log('🎉 Berhasil membuat akun Admin! (Username: admin | Pass: admin123)');
        process.exit();
    })
    .catch(err => {
        console.error('❌ Gagal:', err);
        process.exit(1);
    });