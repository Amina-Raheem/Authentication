const express = require('express');
const cookieParser = require('cookie-parser');
const app = express();
const authRoutes = require('../routes/routes');
const limiter = require('../ratelimiter/ratelimiter');


app.use(limiter);
app.use(express.json());
app.use(cookieParser());
app.use('/auth' , authRoutes);

app.listen(3000, ()=> {
    console.log('Server runningon port 3000');
});

