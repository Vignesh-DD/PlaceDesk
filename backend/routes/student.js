const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const { uploadResume } = require('../middleware/upload');
const studentController = require('../controllers/studentController');

// Apply middleware to all routes
router.use(protect);
router.use(authorize('student'));

// Profile Routes
router.get('/profile', studentController.getProfile);
router.put('/profile', studentController.updateProfile);
// router.post('/profile/picture', uploadImage.single('image'), studentController.uploadProfilePicture); // TEMPORARILY DISABLED

// Academic Details Routes
router.put('/academic', studentController.updateAcademicDetails);

// Resume Routes
router.post('/resume', uploadResume.single('resume'), studentController.uploadResume);
router.delete('/resume', studentController.deleteResume);

// Internship Routes
router.post('/internship', studentController.addInternship);
router.put('/internship/:id', studentController.updateInternship);
router.delete('/internship/:id', studentController.deleteInternship);

// Project Routes
router.post('/project', studentController.addProject);
router.put('/project/:id', studentController.updateProject);
router.delete('/project/:id', studentController.deleteProject);

// Jobs & Applications Routes
router.get('/jobs', studentController.getAllActiveJobs);
router.get('/jobs/eligible', studentController.getEligibleJobs);
router.post('/apply/:jobId', studentController.applyForJob);
router.put('/application/:id/withdraw', studentController.withdrawApplication);
router.get('/applications', studentController.getMyApplications);

// Notifications Routes
router.get('/notifications', studentController.getNotifications);
router.put('/notifications/:id/read', studentController.markNotificationRead);

module.exports = router;
