const { body, param } = require('express-validator');
const { validationResult } = require('express-validator');
const mongoose = require('mongoose');

function handleValidationErrors(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: 'Validation failed', details: errors.array() });
  }
  next();
}

const registerValidation = [
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
  body('name').trim().notEmpty().withMessage('Name is required'),
  handleValidationErrors,
];

const loginValidation = [
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required'),
  handleValidationErrors,
];

const chatValidation = [
  body('message').trim().notEmpty().withMessage('Message is required')
    .isLength({ max: 2000 }).withMessage('Message must be under 2000 characters'),
  body('conversationHistory').optional().isArray({ max: 50 }).withMessage('conversationHistory must be an array (max 50 entries)'),
  body('conversationHistory.*.role').isIn(['user', 'assistant']).withMessage('Invalid role in conversationHistory'),
  body('conversationHistory.*.content').isString().isLength({ max: 2000 }).withMessage('Content must be a string under 2000 chars'),
  handleValidationErrors,
];

const preferencesValidation = [
  body('allergies').optional().isArray({ max: 50 }).withMessage('Allergies must be an array (max 50)'),
  body('allergies.*').isString().isLength({ max: 100 }).withMessage('Each allergy must be a string under 100 chars'),
  body('dietaryRestrictions').optional().isArray({ max: 50 }).withMessage('Dietary restrictions must be an array (max 50)'),
  body('dietaryRestrictions.*').isString().isLength({ max: 100 }).withMessage('Each restriction must be a string under 100 chars'),
  body('favoriteIngredients').optional().isArray({ max: 50 }).withMessage('Favorite ingredients must be an array (max 50)'),
  body('favoriteIngredients.*').isString().isLength({ max: 100 }).withMessage('Each ingredient must be a string under 100 chars'),
  body('dislikedIngredients').optional().isArray({ max: 50 }).withMessage('Disliked ingredients must be an array (max 50)'),
  body('dislikedIngredients.*').isString().isLength({ max: 100 }).withMessage('Each ingredient must be a string under 100 chars'),
  handleValidationErrors,
];

const objectIdValidation = (paramName) => [
  param(paramName).custom((value) => mongoose.Types.ObjectId.isValid(value))
    .withMessage(`Invalid ${paramName}`),
  handleValidationErrors,
];

const fridgeItemValidation = [
  body('name').trim().notEmpty().withMessage('Name is required')
    .isString().withMessage('Name must be a string')
    .isLength({ max: 100 }).withMessage('Name must be under 100 characters'),
  body('quantity').optional().isNumeric().withMessage('Quantity must be a number'),
  body('unit').optional().isString().withMessage('Unit must be a string')
    .isLength({ max: 50 }).withMessage('Unit must be under 50 characters'),
  body('category').optional().isIn(['produce', 'dairy', 'meat', 'pantry', 'frozen', 'beverages', 'condiments', 'other'])
    .withMessage('Invalid category'),
  body('expiryDate').optional().isISO8601().withMessage('Expiry date must be a valid ISO 8601 date'),
  handleValidationErrors,
];

module.exports = {
  registerValidation,
  loginValidation,
  chatValidation,
  preferencesValidation,
  objectIdValidation,
  fridgeItemValidation,
  handleValidationErrors,
};
