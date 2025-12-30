require('dotenv').config(); // 
const express = require('express');
const mongoose = require('mongoose'); // 
const cors = require('cors'); // 
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors()); // 
app.use(express.json()); // 
A
// Middleware សម្រាប់ការពារ Route
const auth = (req, res, next) => {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) return res.status(401).json({ message: 'គ្មានសិទ្ធិចូលប្រើ!' });

    try {
        const verified = jwt.verify(token, process.env.JWT_SECRET); // 
        req.user = verified;
        next();
    } catch (err) {
        res.status(400).json({ message: 'Token មិនត្រឹមត្រូវ!' });
    }
};
mongoose.connect(process.env.MONGO_URI) // 
  .then(() => console.log('MongoDB Connected'));

// Route សម្រាប់ Login (ឧទាហរណ៍)
app.post('/api/login', (req, res) => {
    // ក្នុងករណីនេះ យើងឧបមាថា User ត្រឹមត្រូវ
    const token = jwt.sign({ id: 'user_id' }, process.env.JWT_SECRET, { expiresIn: '1d' }); // 
    res.json({ token });
});
// Route ដែលការពារដោយ Token
app.get('/api/profile', auth, (req, res) => {
    res.json({ message: 'នេះជាទិន្នន័យសម្ងាត់របស់អ្នក', user: req.user });
});
app.listen(3000, () => console.log('API running on 3000'));
