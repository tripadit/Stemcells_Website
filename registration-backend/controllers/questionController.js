const { validationResult } = require('express-validator');
const Question = require('../models/Question');

exports.submitQuestion = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  const { name, phone, message, userConsent } = req.body;

  try {
    const newQuestion = new Question({
      name,
      phone,
      message,
      userConsent,
    });

    await newQuestion.save();

    res.status(201).json({ success: true, message: 'Question submitted successfully!' });
  } catch (err) {
    console.error(err.message);
    next(err); // Pass error to the error handling middleware
  }
};

exports.deleteQuestion = async (req, res, next) => {
  try {
    const question = await Question.findById(req.params.id);

    if (!question) {
      return res.status(404).json({ success: false, error: 'Question not found' });
    }

    await Question.deleteOne({ _id: req.params.id });

    res.json({ success: true, message: 'Question removed' });
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ success: false, error: 'Question not found' });
    }
    next(err);
  }
};
