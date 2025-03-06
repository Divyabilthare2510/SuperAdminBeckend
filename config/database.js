const mysql = require("mysql2");
require("dotenv").config();

// // Create a MySQL connection pool
// const db = mysql.createPool({
//   host: 'mysql', // Use the service name from docker-compose
//   user: 'root',
//   password: 'tRonGlaThBUL',
//   database: 'attendancedb',
// });

// Create a MySQL connection pool
const db = mysql.createPool({
    host: process.env.DB_HOST, // Use the service name from docker-compose
    user: process.env.DB_USER,
    password:process.env.DB_PASS,
    database:process.env.DB_NAME,
  });
  

// Use the promise-based API
const promiseDb = db.promise();

// Test the connection
const testConnection = async () => {
    try {
        const [rows, fields] = await promiseDb.query('SELECT 1');
        console.log("Database connected...");
    } catch (err) {
        console.error("Error connecting to the database:", err);
    }
};

testConnection();

// Export the promise-based db connection
module.exports = promiseDb;
