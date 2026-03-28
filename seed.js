const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

async function runSeed() {
    try {
        const db = await mysql.createConnection({
            host: 'localhost',
            user: 'root',      
            password: '',      
            multipleStatements: true 
        });

        const schemaPath = path.join(__dirname, 'schema.sql');
        const sqlString = fs.readFileSync(schemaPath, 'utf8');

        await db.query(sqlString);

        console.log('Mengeksekusi query dari schema.sql ke MySQL Selesai!');
        
        await db.end();
        process.exit(0);

    } catch (error) {
        console.error('Terjadi kesalahan saat seeding:', error.message);
        process.exit(1);
    }
}

runSeed();

