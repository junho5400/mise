const User = require('../models/User');
const Recipe = require('../models/Recipe');
const logger = require('../config/logger');

exports.saveRecipe = async (req, res) => {
  try {
    const { recipeId } = req.params;
    const userId = req.userId;

    const recipe = await Recipe.findById(recipeId);
    if (!recipe) {
      return res.status(404).json({ error: 'Recipe not found' });
    }

    const result = await User.findByIdAndUpdate(
      userId,
      { $addToSet: { savedRecipes: recipeId } },
      { new: true }
    );

    if (!result) {
      return res.status(404).json({ error: 'User not found' });
    }

    return res.status(200).json({ message: 'Recipe saved successfully' });
  } catch (error) {
    logger.error('Error saving recipe', { error: error.message });
    return res.status(500).json({ error: 'Failed to save recipe' });
  }
};

exports.getSavedRecipes = async (req, res) => {
  try {
    const userId = req.userId;
    const user = await User.findById(userId).populate('savedRecipes');

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    return res.status(200).json(user.savedRecipes);
  } catch (error) {
    logger.error('Error getting saved recipes', { error: error.message });
    return res.status(500).json({ error: 'Failed to get saved recipes' });
  }
};

exports.removeRecipe = async (req, res) => {
  try {
    const { recipeId } = req.params;
    const userId = req.userId;

    const result = await User.findByIdAndUpdate(
      userId,
      { $pull: { savedRecipes: recipeId } },
      { new: true }
    );

    if (!result) {
      return res.status(404).json({ error: 'User not found' });
    }

    return res.status(200).json({ message: 'Recipe removed successfully' });
  } catch (error) {
    logger.error('Error removing recipe', { error: error.message });
    return res.status(500).json({ error: 'Failed to remove recipe' });
  }
};

exports.updatePreferences = async (req, res) => {
  try {
    const userId = req.userId;
    const { allergies, dietaryRestrictions, favoriteIngredients, dislikedIngredients } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    if (allergies) user.preferences.allergies = allergies;
    if (dietaryRestrictions) user.preferences.dietaryRestrictions = dietaryRestrictions;
    if (favoriteIngredients) user.preferences.favoriteIngredients = favoriteIngredients;
    if (dislikedIngredients) user.preferences.dislikedIngredients = dislikedIngredients;

    await user.save();

    return res.status(200).json({ message: 'Preferences updated successfully' });
  } catch (error) {
    logger.error('Error updating preferences', { error: error.message });
    return res.status(500).json({ error: 'Failed to update preferences' });
  }
};