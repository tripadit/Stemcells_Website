const { validationResult } = require('express-validator');
const Registration = require('../models/Registration');

exports.registerUser = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  const { fullName, contactNumber, email } = req.body;

  try {
    // Check if email already exists
    let registration = await Registration.findOne({ email });
    if (registration) {
      return res.status(400).json({ success: false, error: 'Email already registered.' });
    }

    registration = new Registration({
      fullName,
      contactNumber,
      email
    });

    await registration.save();

    res.status(201).json({ success: true, message: 'Registration successful!' });
  } catch (err) {
    console.error(err.message);
    next(err); // Pass error to the error handling middleware
  }
};

exports.deleteRegistration = async (req, res, next) => {
  try {
    const registration = await Registration.findById(req.params.id);

    if (!registration) {
      return res.status(404).json({ success: false, error: 'Registration not found' });
    }

    await Registration.deleteOne({ _id: req.params.id });

    res.json({ success: true, message: 'Registration removed' });
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ success: false, error: 'Registration not found' });
    }
    next(err);
  }
};
