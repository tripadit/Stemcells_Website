const express = require('express');
const { body } = require('express-validator');
const registrationController = require('../controllers/registrationController');
const consultationController = require('../controllers/consultationController');
const questionController = require('../controllers/questionController');

const router = express.Router();

// @route   POST /api/register
// @desc    Register a new user for book launch
// @access  Public
router.post(
  '/register',
  [
    body('fullName', 'Full Name is required').not().isEmpty().trim(),
    body('contactNumber', 'Contact Number is required').not().isEmpty().trim(),
    body('email', 'Please include a valid email').isEmail().normalizeEmail(),
  ],
  registrationController.registerUser
);

// @route   DELETE /api/register/:id
// @desc    Delete a registration
// @access  Public (consider adding admin protection later)
router.delete('/register/:id', registrationController.deleteRegistration);

// @route   POST /api/consultations
// @desc    Schedule a new consultation
// @access  Public
router.post(
  '/consultations',
  [
    body('firstName', 'First Name is required').not().isEmpty().trim(),
    body('lastName', 'Last Name is required').not().isEmpty().trim(),
    body('email', 'Please include a valid email').isEmail().normalizeEmail(),
    body('phone', 'Phone number is required and must be 10 digits').isLength({ min: 10, max: 10 }).isNumeric().trim(),
    body('treatmentInterest', 'Treatment Interest is required').not().isEmpty().trim(),
    // medicalHistory is optional, so no validation here
  ],
  consultationController.scheduleConsultation
);

// @route   DELETE /api/consultations/:id
// @desc    Delete a consultation
// @access  Public (consider adding admin protection later)
router.delete('/consultations/:id', consultationController.deleteConsultation);

// @route   POST /api/questions
// @desc    Submit a new question
// @access  Public
router.post(
  '/questions',
  [
    body('name', 'Name is required').not().isEmpty().trim(),
    body('phone', 'Phone number is required and must be in +1XXXXXXXXXX format').matches(/^\+\d{11}$/).withMessage('Phone number must be in +1XXXXXXXXXX format').trim(),
    body('message', 'Message is required').not().isEmpty().trim(),
    body('userConsent', 'User consent is required').isBoolean().withMessage('User consent must be a boolean').custom(value => value === true).withMessage('User consent must be checked'),
  ],
  questionController.submitQuestion
);

// @route   DELETE /api/questions/:id
// @desc    Delete a question
// @access  Public (consider adding admin protection later)
router.delete('/questions/:id', questionController.deleteQuestion);

module.exports = router;
