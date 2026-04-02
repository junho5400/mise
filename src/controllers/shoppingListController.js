const ShoppingList = require('../models/ShoppingList');
const Recipe = require('../models/Recipe');
const User = require('../models/User');
const logger = require('../config/logger');

exports.getList = async (req, res) => {
  try {
    let list = await ShoppingList.findOne({ user: req.userId });
    if (!list) {
      list = await ShoppingList.create({ user: req.userId, items: [] });
    }
    return res.status(200).json(list);
  } catch (error) {
    logger.error('Error getting shopping list', { error: error.message });
    return res.status(500).json({ error: 'Failed to get shopping list' });
  }
};

exports.addFromRecipe = async (req, res) => {
  try {
    const { recipeId } = req.params;
    const recipe = await Recipe.findById(recipeId);
    if (!recipe) {
      return res.status(404).json({ error: 'Recipe not found' });
    }

    let list = await ShoppingList.findOne({ user: req.userId });
    if (!list) {
      list = await ShoppingList.create({ user: req.userId, items: [] });
    }

    // Load user's fridge to check for matching ingredients
    const user = await User.findById(req.userId).select('fridge').lean();
    const fridgeNames = (user?.fridge || []).map((item) => item.name.toLowerCase());

    const newItems = recipe.ingredients.map((ing) => ({
      ingredient: ing.ingredient,
      amount: ing.amount,
      unit: ing.unit || '',
      checked: false,
      inFridge: fridgeNames.some((fname) => fname === ing.ingredient.toLowerCase()),
      fromRecipe: recipe.name,
    }));

    list.items.push(...newItems);
    await list.save();

    return res.status(200).json(list);
  } catch (error) {
    logger.error('Error adding recipe to shopping list', { error: error.message });
    return res.status(500).json({ error: 'Failed to add recipe to shopping list' });
  }
};

exports.toggleItem = async (req, res) => {
  try {
    const { itemId } = req.params;
    const list = await ShoppingList.findOne({ user: req.userId });
    if (!list) {
      return res.status(404).json({ error: 'Shopping list not found' });
    }

    const item = list.items.id(itemId);
    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }

    item.checked = !item.checked;
    await list.save();

    return res.status(200).json(list);
  } catch (error) {
    logger.error('Error toggling item', { error: error.message });
    return res.status(500).json({ error: 'Failed to toggle item' });
  }
};

exports.clearChecked = async (req, res) => {
  try {
    const list = await ShoppingList.findOne({ user: req.userId });
    if (!list) {
      return res.status(404).json({ error: 'Shopping list not found' });
    }

    list.items = list.items.filter((item) => !item.checked);
    await list.save();

    return res.status(200).json(list);
  } catch (error) {
    logger.error('Error clearing checked items', { error: error.message });
    return res.status(500).json({ error: 'Failed to clear checked items' });
  }
};

exports.removeItem = async (req, res) => {
  try {
    const { itemId } = req.params;
    const list = await ShoppingList.findOne({ user: req.userId });
    if (!list) {
      return res.status(404).json({ error: 'Shopping list not found' });
    }

    list.items = list.items.filter((item) => item._id.toString() !== itemId);
    await list.save();

    return res.status(200).json(list);
  } catch (error) {
    logger.error('Error removing item', { error: error.message });
    return res.status(500).json({ error: 'Failed to remove item' });
  }
};
