const User = require('../models/User');
const logger = require('../config/logger');

exports.getFridge = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('fridge');
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    return res.status(200).json(user.fridge);
  } catch (error) {
    logger.error('Error getting fridge', { error: error.message });
    return res.status(500).json({ error: 'Failed to get fridge' });
  }
};

exports.addFridgeItem = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const items = Array.isArray(req.body) ? req.body : [req.body];
    for (const item of items) {
      user.fridge.push({
        name: item.name,
        quantity: item.quantity,
        unit: item.unit,
        category: item.category,
        expiryDate: item.expiryDate,
      });
    }

    await user.save();

    return res.status(200).json(user.fridge);
  } catch (error) {
    logger.error('Error adding fridge item', { error: error.message });
    return res.status(500).json({ error: 'Failed to add fridge item' });
  }
};

exports.updateFridgeItem = async (req, res) => {
  try {
    const { itemId } = req.params;
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const item = user.fridge.id(itemId);
    if (!item) {
      return res.status(404).json({ error: 'Fridge item not found' });
    }

    if (req.body.name !== undefined) item.name = req.body.name;
    if (req.body.quantity !== undefined) item.quantity = req.body.quantity;
    if (req.body.unit !== undefined) item.unit = req.body.unit;
    if (req.body.category !== undefined) item.category = req.body.category;
    if (req.body.expiryDate !== undefined) item.expiryDate = req.body.expiryDate;

    await user.save();

    return res.status(200).json(user.fridge);
  } catch (error) {
    logger.error('Error updating fridge item', { error: error.message });
    return res.status(500).json({ error: 'Failed to update fridge item' });
  }
};

exports.removeFridgeItem = async (req, res) => {
  try {
    const { itemId } = req.params;
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    user.fridge = user.fridge.filter((item) => item._id.toString() !== itemId);
    await user.save();

    return res.status(200).json(user.fridge);
  } catch (error) {
    logger.error('Error removing fridge item', { error: error.message });
    return res.status(500).json({ error: 'Failed to remove fridge item' });
  }
};

exports.clearExpired = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const now = new Date();
    user.fridge = user.fridge.filter((item) => !item.expiryDate || item.expiryDate >= now);
    await user.save();

    return res.status(200).json(user.fridge);
  } catch (error) {
    logger.error('Error clearing expired fridge items', { error: error.message });
    return res.status(500).json({ error: 'Failed to clear expired items' });
  }
};
