const Recipe = require('../models/Recipe');
const Ingredient = require('../models/Ingredient');
const logger = require('../config/logger');

// Escape regex special characters to prevent ReDoS
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

exports.getRecipeOptions = async (req, res) => {
  try {
    const { cuisine, dishType } = req.params;
    const searchQuery = cuisine && dishType
      ? `${cuisine} ${dishType}`
      : cuisine || dishType;

    if (!searchQuery) {
      return res.status(400).json({ error: 'Provide a cuisine or dish type' });
    }

    const recipeOptions = await Recipe.find({
      tags: { $in: [searchQuery.toLowerCase()] },
    }).select('name nutrition prepTime difficulty');

    if (recipeOptions.length > 0) {
      return res.status(200).json(recipeOptions);
    }

    return res.status(200).json([
      { name: 'Create my own recipe', description: 'Customize your own dish' },
    ]);
  } catch (error) {
    logger.error('Error getting recipe options', { error: error.message });
    return res.status(500).json({ error: 'Failed to get recipe options' });
  }
};

exports.getRecipeByName = async (req, res) => {
  try {
    const { name } = req.params;
    const escapedName = escapeRegex(name);
    const recipe = await Recipe.findOne({
      name: { $regex: new RegExp(escapedName, 'i') },
    });

    if (recipe) {
      return res.status(200).json(recipe);
    }

    return res.status(404).json({ error: 'Recipe not found' });
  } catch (error) {
    logger.error('Error getting recipe', { error: error.message });
    return res.status(500).json({ error: 'Failed to get recipe' });
  }
};

exports.customizeRecipe = async (req, res) => {
  try {
    const { recipeId } = req.params;
    const { customizations } = req.body;

    if (!customizations || !customizations.length) {
      return res.status(400).json({ error: 'Customizations are required' });
    }

    const originalRecipe = await Recipe.findById(recipeId);
    if (!originalRecipe) {
      return res.status(404).json({ error: 'Recipe not found' });
    }

    return res.status(200).json(originalRecipe);
  } catch (error) {
    logger.error('Error customizing recipe', { error: error.message });
    return res.status(500).json({ error: 'Failed to customize recipe' });
  }
};

exports.getIngredientOptions = async (req, res) => {
  try {
    const { category } = req.params;
    const ingredientOptions = await Ingredient.find({ category }).select('name');

    return res.status(200).json(ingredientOptions);
  } catch (error) {
    logger.error('Error getting ingredient options', { error: error.message });
    return res.status(500).json({ error: 'Failed to get ingredient options' });
  }
};

exports.getIngredientRecommendations = async (req, res) => {
  try {
    const { base, category, currentIngredients } = req.params;

    const ingredients = await Ingredient.find({
      category,
      tags: { $in: [base, ...currentIngredients.split(',')] },
    }).select('name');

    return res.status(200).json(ingredients);
  } catch (error) {
    logger.error('Error getting recommendations', { error: error.message });
    return res.status(500).json({ error: 'Failed to get recommendations' });
  }
};

exports.createCustomRecipe = async (req, res) => {
  try {
    const {
      name,
      ingredients,
      instructions,
      nutrition,
      prepTime,
      cookTime,
      servings,
      difficulty,
      type,
    } = req.body;

    const validatedIngredients = Array.isArray(ingredients)
      ? ingredients.map((ing) => {
          if (typeof ing === 'string') {
            return { ingredient: ing, amount: '1', unit: '' };
          }
          return {
            ingredient: ing.ingredient || 'Unknown ingredient',
            amount: ing.amount || '1',
            unit: ing.unit || '',
          };
        })
      : [{ ingredient: 'Main ingredient', amount: '1', unit: 'serving' }];

    const validatedInstructions = Array.isArray(instructions)
      ? instructions.filter((inst) => inst && typeof inst === 'string')
      : ['Combine all ingredients and cook until done.'];

    const tags = ['custom'];
    if (type) tags.push(type.toLowerCase());

    const newRecipe = new Recipe({
      name: name || 'Custom Recipe',
      ingredients: validatedIngredients,
      instructions: validatedInstructions,
      nutrition: nutrition || { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 },
      prepTime: prepTime || 30,
      cookTime: cookTime || 30,
      servings: servings || 4,
      difficulty: difficulty || 'medium',
      type: type || 'complete',
      tags,
      createdBy: req.userId,
    });

    const savedRecipe = await newRecipe.save();
    logger.info('Custom recipe created', { recipeId: savedRecipe._id });

    return res.status(201).json(savedRecipe);
  } catch (error) {
    logger.error('Error creating custom recipe', { error: error.message });
    return res.status(500).json({ error: 'Failed to create custom recipe' });
  }
};
