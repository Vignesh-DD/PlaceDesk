const express = require('express');
const router = express.Router();
const { protect, authorize, checkApproval } = require('../middleware/auth');
const companyController = require('../controllers/companyController');

router.use(protect);
router.use(authorize('company'));
router.use(checkApproval);

// Job Management
router.post('/job', companyController.createJob);
router.get('/jobs', companyController.getMyJobs);
router.get('/job/:id', companyController.getJob);
router.put('/job/:id', companyController.updateJob);
router.delete('/job/:id', companyController.deleteJob);

// Application Management
router.get('/applications', companyController.getAllApplications);
router.get('/job/:jobId/applications', companyController.getJobApplications);
router.put('/application/:id/status', companyController.updateApplicationStatus);

// Profile
router.get('/profile', companyController.getProfile);
router.put('/profile', companyController.updateProfile);

module.exports = router;
