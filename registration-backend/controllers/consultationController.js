const { validationResult } = require('express-validator');
const Consultation = require('../models/Consultation');

exports.scheduleConsultation = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  const { firstName, lastName, email, phone, treatmentInterest, medicalHistory } = req.body;

  try {
    const newConsultation = new Consultation({
      firstName,
      lastName,
      email,
      phone,
      treatmentInterest,
      medicalHistory,
    });

    await newConsultation.save();

    res.status(201).json({ success: true, message: 'Consultation scheduled successfully!' });
  } catch (err) {
    console.error(err.message);
    next(err); // Pass error to the error handling middleware
  }
};

exports.deleteConsultation = async (req, res, next) => {
  try {
    const consultation = await Consultation.findById(req.params.id);

    if (!consultation) {
      return res.status(404).json({ success: false, error: 'Consultation not found' });
    }

    await Consultation.deleteOne({ _id: req.params.id });

    res.json({ success: true, message: 'Consultation removed' });
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ success: false, error: 'Consultation not found' });
    }
    next(err);
  }
};
