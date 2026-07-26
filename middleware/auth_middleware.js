const redisClient  = require('../config/redis.config');

async function requireAuth(req, res, next) {
    const sessionId = req.cookies.session_id;
    if (!sessionId) return res.status(401).json({ error: 'Unauthorized' });

    const sessionData = await redisClient.get(`session:${sessionId}`);
    if (!sessionData) return res.status(401).json({ error: 'Session expired or invalid' });

    req.user = JSON.parse(sessionData);
    next();
}

module.exports = requireAuth;