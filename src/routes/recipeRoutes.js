const express = require('express');
const router = express.Router();
const recipeController = require('../controllers/recipeController');
const authMiddleware = require('../middleware/authMiddleware');

// Specific routes BEFORE parameterized catch-all
router.post('/custom/create', authMiddleware, recipeController.createCustomRecipe);
router.get('/ingredients/:category', recipeController.getIngredientOptions);
router.get('/recommendations/:category/:base/:currentIngredients', recipeController.getIngredientRecommendations);
router.get('/options/:cuisine?/:dishType?', recipeController.getRecipeOptions);
router.post('/customize/:recipeId', recipeController.customizeRecipe);

// Parameterized catch-all last
router.get('/:name', recipeController.getRecipeByName);

module.exports = router;
