const mysql = require("mysql2");
require("dotenv").config();

// // Create a MySQL connection pool
const db = mysql.createPool({
    host: '13.234.66.182', // Use the service name from docker-compose
    user: 'root',
    password: 'tRonGlaThBUL',
    database: 'managedb',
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
