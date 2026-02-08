const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const { uploadImage } = require('../middleware/upload');
const jobController = require('../controllers/jobController');

// Public routes (no auth required)
router.get('/public', jobController.getPublicJobs);

// Admin routes
router.post('/', protect, authorize('admin'), uploadImage.single('companyLogo'), jobController.createJob);
router.put('/:id', protect, authorize('admin'), jobController.updateJob);
router.delete('/:id', protect, authorize('admin'), jobController.deleteJob);
router.get('/', protect, authorize('admin'), jobController.getAllJobs);
router.get('/:id', protect, jobController.getJobDetails);

module.exports = router;