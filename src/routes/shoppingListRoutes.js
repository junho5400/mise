const express = require('express');
const router = express.Router();
const shoppingListController = require('../controllers/shoppingListController');
const authMiddleware = require('../middleware/authMiddleware');

router.use(authMiddleware);

router.get('/', shoppingListController.getList);
router.post('/recipe/:recipeId', shoppingListController.addFromRecipe);
router.patch('/item/:itemId/toggle', shoppingListController.toggleItem);
router.delete('/item/:itemId', shoppingListController.removeItem);
router.delete('/checked', shoppingListController.clearChecked);

module.exports = router;
