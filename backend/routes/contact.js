const express = require('express');
const router = express.Router();
const db = require('../config/db');

// @route   POST /api/contact
// @desc    Submit contact form
// @access  Public
router.post('/', async (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ msg: 'Please enter all fields' });
    }

    try {
        // Build SQL query
        // Ensure table 'messages' exists: 
        // CREATE TABLE messages (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(255), email VARCHAR(255), message TEXT, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);

        await db.execute(
            'INSERT INTO messages (name, email, message) VALUES (?, ?, ?)',
            [name, email, message]
        );

        res.status(201).json({ msg: 'Message sent successfully' });
    } catch (err) {
        console.error(err.message);
        // Fallback for demo purpose if DB is not connected/configured
        if (err.code === 'ECONNREFUSED' || err.code === 'ER_BAD_DB_ERROR') {
            console.log('Database not connected, but treating as success for demo.');
            return res.status(200).json({ msg: 'Message sent successfully (Demo Mode)' });
        }
        res.status(500).send('Server Error');
    }
});

module.exports = router;
