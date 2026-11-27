const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

const authRoutes = require('./routers/authRoutes');
const taskRoutes = require('./routers/taskRoutes');
const { applyTimestamps } = require('./models/Task');

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('Berhasil terhubung ke database');
    })
    .catch((error) => {
        console.log('Gagal terhubung ke database:', error);
    });

app.get('/', (req, res) => {
    res.json({ message: 'TEST' });
});

if (process.env.NODE_ENV !== 'production') {
    const PORT = process.env.PORT || 5000;
    app.Listen(PORT, () => {
        console.log('Server berhasil berjalan di port ${PORT}');
    });
}

module.exports = app;