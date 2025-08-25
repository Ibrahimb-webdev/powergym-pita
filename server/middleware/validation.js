const { body, validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: 'Erreurs de validation',
      errors: errors.array()
    });
  }
  next();
};

const validateRegistration = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Le nom doit contenir entre 2 et 50 caractères'),
  
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Email invalide'),
  
  body('password')
    .isLength({ min: 6 })
    .withMessage('Le mot de passe doit contenir au moins 6 caractères')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('Le mot de passe doit contenir au moins une minuscule, une majuscule et un chiffre'),
  
  body('fitnessLevel')
    .isIn(['beginner', 'intermediate', 'advanced'])
    .withMessage('Niveau de fitness invalide'),
  
  handleValidationErrors
];

const validateLogin = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Email invalide'),
  
  body('password')
    .notEmpty()
    .withMessage('Le mot de passe est requis'),
  
  handleValidationErrors
];

const validateContact = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Le nom doit contenir entre 2 et 100 caractères'),
  
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Email invalide'),
  
  body('subject')
    .isIn(['inscription', 'programmes', 'tarifs', 'coaching', 'technique', 'autre'])
    .withMessage('Sujet invalide'),
  
  body('message')
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage('Le message doit contenir entre 10 et 1000 caractères'),
  
  body('phone')
    .optional()
    .isMobilePhone()
    .withMessage('Numéro de téléphone invalide'),
  
  handleValidationErrors
];

const validateTestimonial = [
  body('testimonial')
    .trim()
    .isLength({ min: 50, max: 1000 })
    .withMessage('Le témoignage doit contenir entre 50 et 1000 caractères'),
  
  body('achievement')
    .trim()
    .isLength({ min: 10, max: 200 })
    .withMessage('L\'accomplissement doit contenir entre 10 et 200 caractères'),
  
  body('rating')
    .isInt({ min: 1, max: 5 })
    .withMessage('La note doit être entre 1 et 5'),
  
  body('category')
    .isIn(['weight-loss', 'muscle-gain', 'strength', 'endurance', 'flexibility', 'health', 'transformation'])
    .withMessage('Catégorie invalide'),
  
  body('program')
    .trim()
    .isLength({ min: 5, max: 100 })
    .withMessage('Le programme doit contenir entre 5 et 100 caractères'),
  
  handleValidationErrors
];

const validateMotivationTest = [
  body('answers')
    .isArray({ min: 5, max: 5 })
    .withMessage('Le test doit contenir exactement 5 réponses'),
  
  body('answers.*.questionId')
    .isInt({ min: 1, max: 5 })
    .withMessage('ID de question invalide'),
  
  body('answers.*.points')
    .isInt({ min: 1, max: 5 })
    .withMessage('Points invalides'),
  
  handleValidationErrors
];

const validateWorkoutSession = [
  body('programId')
    .isMongoId()
    .withMessage('ID de programme invalide'),
  
  body('totalDuration')
    .isInt({ min: 1, max: 300 })
    .withMessage('La durée doit être entre 1 et 300 minutes'),
  
  body('difficulty')
    .isIn(['very-easy', 'easy', 'medium', 'hard', 'very-hard'])
    .withMessage('Difficulté invalide'),
  
  body('mood')
    .isIn(['excellent', 'good', 'okay', 'tired', 'exhausted'])
    .withMessage('Humeur invalide'),
  
  body('caloriesBurned')
    .optional()
    .isInt({ min: 0, max: 2000 })
    .withMessage('Calories brûlées invalides'),
  
  handleValidationErrors
];

module.exports = {
  validateRegistration,
  validateLogin,
  validateContact,
  validateTestimonial,
  validateMotivationTest,
  validateWorkoutSession,
  handleValidationErrors
};