const express = require('express');
const rateLimit = require('express-rate-limit')
const app = express();

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: " Too many requests fro this IP , please try again"
})

module.exports = limiter;