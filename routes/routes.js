const express = require('express');
const router = express.Router();
const controller = require('../controller/controller');
const requireAuth = require('../middleware/auth_middleware');
const {validateSignupInput , validateLoginInput} = require('../middleware/req_valmiddleware'); // something to use instead of writing all the route in the main file 

router.post('/signup' , validateSignupInput ,controller.signup);
router.post('/login' , validateLoginInput , controller.login);
router.post('/logout' , requireAuth, controller.logout);
//session based login 



module.exports = router;
