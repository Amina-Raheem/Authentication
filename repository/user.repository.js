const pool = require('../config/db.config');

async function findByEmail(email){
    const[rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0];

}

async function create({email , passwordHash}){
    const [result] = await pool.query(
        'INSERT INTO users (email,password_hash) VALUES (?,?)',
        [email , passwordHash]
    );
    return {id : result.insertId , email};
}






module.exports = {findByEmail , create};