const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const { uploadImage } = require('../middleware/upload');
const adminController = require('../controllers/adminController');

router.use(protect);
router.use(authorize('admin'));

// Profile
router.get('/profile', adminController.getProfile);
router.put('/profile', adminController.updateProfile);
router.post('/profile/picture', uploadImage.single('image'), adminController.uploadProfilePicture);

// Students Management
router.get('/students', adminController.getAllStudents);
router.get('/student/:id', adminController.getStudentDetails);
router.put('/student/:id/status', adminController.updateStudentStatus);

// Applications Management
router.get('/applications', adminController.getAllApplications);
router.get('/job/:jobId/applications', adminController.getJobApplications);
router.put('/application/:id/status', adminController.updateApplicationStatus);

// Data Export
router.get('/export/students', adminController.exportStudentsData);
router.get('/export/job/:jobId/applicants', adminController.exportJobApplicants);

// Notifications
router.post('/notification/send', adminController.sendNotification);

// Dashboard Statistics
router.get('/dashboard/stats', adminController.getDashboardStats);

module.exports = router;