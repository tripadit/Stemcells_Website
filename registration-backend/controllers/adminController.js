const bcrypt = require('bcryptjs');
const Registration = require('../models/Registration');
const Consultation = require('../models/Consultation');
const Question = require('../models/Question');

exports.renderLogin = (req, res) => {
  res.render('login', { message: req.session.message });
  req.session.message = null; // Clear message after rendering
};

exports.login = async (req, res) => {
  const { username, password } = req.body;

  if (username === process.env.ADMIN_USERNAME && password === process.env.ADMIN_PASSWORD) {
    req.session.isAuthenticated = true;
    res.redirect('/admin/dashboard');
  } else {
    req.session.message = 'Invalid credentials';
    res.redirect('/admin/login');
  }
};

exports.renderDashboard = async (req, res, next) => {
  try {
    const registrations = await Registration.find({}).sort({ registeredAt: -1 });
    res.render('dashboard', { registrations, current_page: 'dashboard' });
  } catch (err) {
    next(err);
  }
};

exports.renderConsultations = async (req, res, next) => {
  try {
    const consultations = await Consultation.find({}).sort({ submittedAt: -1 });
    res.render('consultations', { consultations, current_page: 'consultations' });
  } catch (err) {
    next(err);
  }
};

exports.renderQuestions = async (req, res, next) => {
  try {
    const questions = await Question.find({}).sort({ submittedAt: -1 });
    res.render('questions', { questions, current_page: 'questions' });
  } catch (err) {
    next(err);
  }
};

exports.logout = (req, res) => {
  req.session.destroy(err => {
    if (err) {
      return res.redirect('/admin/dashboard');
    }
    res.redirect('/admin/login');
  });
};
