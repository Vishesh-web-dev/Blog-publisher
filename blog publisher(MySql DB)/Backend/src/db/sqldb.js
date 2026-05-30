import mysql from 'mysql2/promise';

// Create the connection to database
export const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'vishesh',
    database: 'rapidBuilder',
    password: "Vishesh@1234"
});




