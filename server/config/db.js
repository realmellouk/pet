// config/db.js — MySQL connection pool using mysql2/promise
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host:               process.env.DB_HOST     || 'localhost',
  port:               parseInt(process.env.DB_PORT) || 3306,
  user:               process.env.DB_USER     || 'root',
  password:           process.env.DB_PASSWORD || '',
  database:           process.env.DB_NAME     || 'pet_marketplace',
  waitForConnections: true,
  connectionLimit:    10,
  queueLimit:         0,
  // Return dates as strings (avoids timezone issues)
  dateStrings:        true,
  // Enable SSL for cloud databases (TiDB Cloud, PlanetScale, Aiven, etc.)
  ...(process.env.DB_SSL === 'true' && { ssl: { rejectUnauthorized: false } }),
});

// Verify connection on startup (non-fatal in serverless environments)
pool.getConnection()
  .then(conn => {
    console.log('✅ MySQL connected');
    conn.release();
  })
  .catch(err => {
    console.error('❌ MySQL connection failed:', err.message);
    if (!process.env.VERCEL) process.exit(1);
  });

module.exports = pool;
