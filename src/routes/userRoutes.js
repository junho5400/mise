const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const fridgeController = require('../controllers/fridgeController');
const authMiddleware = require('../middleware/authMiddleware');
const { preferencesValidation, objectIdValidation, fridgeItemValidation } = require('../middleware/validators');

router.use(authMiddleware);

router.post('/me/recipes/:recipeId', ...objectIdValidation('recipeId'), userController.saveRecipe);
router.delete('/me/recipes/:recipeId', ...objectIdValidation('recipeId'), userController.removeRecipe);
router.get('/me/recipes', userController.getSavedRecipes);
router.put('/me/preferences', preferencesValidation, userController.updatePreferences);

// Fridge routes
router.get('/me/fridge', fridgeController.getFridge);
router.post('/me/fridge', fridgeItemValidation, fridgeController.addFridgeItem);
router.put('/me/fridge/:itemId', fridgeItemValidation, fridgeController.updateFridgeItem);
router.delete('/me/fridge/expired', fridgeController.clearExpired);
router.delete('/me/fridge/:itemId', fridgeController.removeFridgeItem);

module.exports = router;