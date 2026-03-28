const mysql = require('mysql2/promise');


const db = mysql.createPool({
    host: 'localhost',
    user: 'root',      
    password: '',      
    database: 'db_tokobersama',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

db.getConnection()
    .then(() => {
        console.log('Successfully connecting');
    })
    .catch((err) => {
        console.error('Error connecting to database', err.message);
    });

module.exports = db;