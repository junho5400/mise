const mongoose = require('mongoose');

const ShoppingListSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  items: [{
    ingredient: { type: String, required: true },
    amount: { type: String, required: true },
    unit: { type: String, default: '' },
    checked: { type: Boolean, default: false },
    inFridge: { type: Boolean, default: false },
    fromRecipe: { type: String },
  }],
}, { timestamps: true });

ShoppingListSchema.index({ user: 1 });

module.exports = mongoose.model('ShoppingList', ShoppingListSchema);
