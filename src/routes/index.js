const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();
const { processCulinaryChat } = require('../services/llamaService');
const { chatValidation } = require('../middleware/validators');
const User = require('../models/User');
const logger = require('../config/logger');

// Optional auth — sets req.userId if valid token present, continues either way
function optionalAuth(req, res, next) {
  try {
    const authHeader = req.header('Authorization');
    if (authHeader) {
      const token = authHeader.replace('Bearer ', '');
      const verified = jwt.verify(token, process.env.JWT_SECRET);
      req.userId = verified.userId;
    }
  } catch (e) {
    // Token invalid — proceed without auth
  }
  next();
}

// Health check
router.get('/', (req, res) => {
  res.json({ message: 'Culinary Assistant API is running' });
});

// Main chat endpoint
router.post('/api/chat', optionalAuth, chatValidation, async (req, res, next) => {
  try {
    const { message, conversationHistory = [] } = req.body;

    // Fetch user preferences and fridge if authenticated
    let userPreferences = null;
    let fridgeContents = null;
    if (req.userId) {
      const user = await User.findById(req.userId).select('preferences fridge').lean();
      if (user?.preferences) {
        userPreferences = user.preferences;
      }
      if (user?.fridge?.length) {
        fridgeContents = user.fridge;
      }
    }

    const response = await processCulinaryChat(message, conversationHistory, userPreferences, fridgeContents);
    res.json(response);
  } catch (error) {
    logger.error('Error processing chat', { error: error.message });
    next(error);
  }
});

// Sub-routes
router.use('/recipes', require('./recipeRoutes'));
router.use('/users', require('./userRoutes'));
router.use('/auth', require('./authRoutes'));
router.use('/shopping-list', require('./shoppingListRoutes'));

module.exports = router;
