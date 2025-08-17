const mongoose = require('mongoose');

const QuestionSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  phone: {
    type: String,
    required: true,
    trim: true,
    // Regex for +1XXXXXXXXXX format
    match: [/^\+\d{11}$/, 'Phone number must be in +1XXXXXXXXXX format'],
  },
  message: {
    type: String,
    required: true,
    trim: true,
  },
  userConsent: {
    type: Boolean,
    required: true,
    validate: {
      validator: function(v) {
        return v === true; // Must be true
      },
      message: 'User consent must be given.'
    }
  },
  submittedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Question', QuestionSchema);
