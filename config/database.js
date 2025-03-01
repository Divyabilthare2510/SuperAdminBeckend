const mysql = require("mysql2");
require("dotenv").config();

// Create a MySQL connection pool
const db = mysql.createPool({
    host: "3.92.191.173",
    user: "madhvi",
    password: "Madhvi@1234#",
    database: "superadminattendance"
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
