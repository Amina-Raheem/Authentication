const userRepository = require('../repository/user.repository')
const {hashPassword, verifyPassword} = require('../services/services');
const redisClient = require('../config/redis.config')
const crypto =require('crypto');

async function signup(req,res){
    try{
        const { email, password} = req.body;
        const existingUser = await userRepository.findByEmail(email);

        if(existingUser){
            return res.status(409).json({error: 'Email already registered'});
        }

        const passwordHash = await hashPassword(password);
        const newUser = await userRepository.create({email,passwordHash});

        const sessionId = crypto.randomUUID();

        await redisClient.set(
            `session:${sessionId}`,
            JSON.stringify({userId: newUser.id}),
            { EX : 3600 }
        );

        res.cookie('session_id' , sessionId, {
            httpOnly: true,
            secure: true,
            sameSite: 'strict',
            maxAge: 3600000
        })

        res.status(201).json({message: 'User registred successfully'});
    }

    catch(error){
        console.error('Signup error: ' ,error);
        res.status(500).json({message: error.message});
    }
}










async function login (req,res){
    try {
        const {email , password} = req.body;
        
    //Finding user
        const user = await userRepository.findByEmail(email);
      
        if(!user) return res.status(401).json({error:'Invalid credentials'});

    //Verifying Password
        const isMatch = await verifyPassword(user.password_hash , password);
     
        if (!isMatch) return res.status(401).json({error: 'Invalid credentials'});


    
    
    
    //Set HttpCookie 
        const sessionId = crypto.randomUUID();
        await redisClient.set(`session:${sessionId}` ,
            JSON.stringify({userId: user.id}),
            {EX: 3600}
        );

        res.cookie('session_id' , sessionId , {
            httpOnly: true,
            secure: false,
            sameSite: 'strict',
            maxAge: 3600000
        });

        res.json({message: 'Authenticated'});
    }

    catch (error){
        console.error('Login error:' ,error);
        res.status(500).json({message: error.message});
    }
};

async function admin_login(req,res){
    if(req.body.username === 'admin' && req.body.password === 'password'){
        req.session.userId = 123;
        res.send('Login succesful');

    }
    else{
        res.status(401) . send('Invalid credentials');
    }
};


async function logout(req, res) {
    try {
        const sessionId = req.cookies.session_id;
        if (sessionId) {
            await redisClient.del(`session:${sessionId}`);
        }
        res.clearCookie('session_id');
        res.json({ message: 'Logged out' });
    } catch (error) {
        console.error('Logout error:', error);
        res.status(500).json({ message: error.message });
    }
}


module.exports = {signup , login , logout} ;
