const jwt = require('jsonwebtoken');
const logger = require('../config/logger');

module.exports = (req, res, next) => {
  try {
    const authHeader = req.header('Authorization');
    if (!authHeader) {
      return res.status(401).json({ error: 'No authentication token, access denied' });
    }

    const token = authHeader.replace('Bearer ', '');
    const verified = jwt.verify(token, process.env.JWT_SECRET);

    req.userId = verified.userId;
    next();
  } catch (error) {
    logger.warn('Authentication failed', { path: req.path, error: error.message });
    res.status(401).json({ error: 'Token verification failed, authentication denied' });
  }
};