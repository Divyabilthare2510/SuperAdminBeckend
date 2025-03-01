


// Create a MySQL connection pool (Replace with your DB credentials)
const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME
});

const promiseDb = db.promise();
// Test the connection
const testConnection = async () => {
    try {
        const [rows, fields] = await promiseDb.query('SELECT 1');
        console.log("Database connected...");
        
console.log(JSON.stringify(transformedData));

insertMultipleUserLogs(transformedData);

    } catch (err) {
        console.error("Error connecting to the database:", err);
    }
};

testConnection();





// Function to insert multiple users' logs dynamically

