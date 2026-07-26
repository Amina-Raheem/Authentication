const mysql = require('mysql2/promise');
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'Hash@349',
    database: 'auth_db'
})

module.exports = pool;
