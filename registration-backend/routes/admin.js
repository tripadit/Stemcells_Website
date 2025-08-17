const express = require('express');
const adminController = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Redirect /admin to /admin/login
router.get('/', (req, res) => {
    res.redirect('/admin/login');
});

// Admin Login Page
router.get('/login', adminController.renderLogin);

// Admin Login Post
router.post('/login', adminController.login);

// Admin Dashboard (Protected)
router.get('/dashboard', protect, adminController.renderDashboard);

// Admin Consultations Dashboard (Protected)
router.get('/consultations', protect, adminController.renderConsultations);

// Admin Questions Dashboard (Protected)
router.get('/questions', protect, adminController.renderQuestions);

// Admin Logout
router.get('/logout', adminController.logout);

module.exports = router;
