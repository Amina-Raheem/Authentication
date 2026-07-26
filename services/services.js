const argon2 = require('argon2')

async function hashPassword(password){
    return await argon2.hash(password)
    
}
async function verifyPassword(hashedPassword , inputPassword) {
    return await argon2.verify(hashedPassword ,inputPassword)

    
}
module .exports = {hashPassword , verifyPassword};

