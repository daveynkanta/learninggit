require('dotenv').config();
const express = require('express');
const mysql = require('mysql2');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

// MySQL connection pool
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint for registration
app.post('/api/register', (req, res) => {
    const { firstName, middleName, lastName, phone, address, course } = req.body;
    if (!firstName || !lastName || !phone || !address || !course) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    const sql = `
        INSERT INTO registrations 
        (first_name, middle_name, last_name, phone, address, course) 
        VALUES (?, ?, ?, ?, ?, ?)
    `;
    pool.execute(sql, [firstName, middleName, lastName, phone, address, course], (err, result) => {
        if (err) {
            console.error('Database error:', err);
            return res.status(500).json({ error: 'Database error' });
        }
        res.json({ success: true, id: result.insertId });
    });
});

// Health check endpoint (for ALB)
app.get('/health', (req, res) => {
    res.status(200).send('OK');
});

// Start server – IMPORTANT: bind to 0.0.0.0
app.listen(port, '0.0.0.0', () => {
    console.log(`Server running on port ${port}`);
});