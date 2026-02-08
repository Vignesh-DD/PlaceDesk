const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { protect } = require('../middleware/auth');

router.post('/student/register', authController.registerStudent);
router.post('/student/login', authController.loginStudent);
router.post('/admin/login', authController.loginAdmin);
router.get('/me', protect, authController.getMe);
router.post('/logout', authController.logout);

module.exports = router;
