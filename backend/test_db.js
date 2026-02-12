const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
dotenv.config();

async function testConnection() {
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            database: process.env.DB_NAME || 'portfolio_db'
        });
        console.log('Database connection successful!');
        await connection.end();
    } catch (error) {
        console.error('Database connection failed:', error.message);
    }
}

testConnection();
