const express = require('express');
const router = express.Router();
const Job = require('../models/Job');
const Notice = require('../models/Notice');
const Contact = require('../models/Contact');

// Browse Jobs (No Auth Required)
router.get('/jobs', async (req, res) => {
  try {
    const { search, location, jobType } = req.query;
    
    let query = { status: 'active' };

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    if (location) {
      query['location.city'] = { $regex: location, $options: 'i' };
    }

    if (jobType) {
      query.jobType = jobType;
    }

    const jobs = await Job.find(query)
      .populate('company', 'companyName logo location')
      .limit(20)
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: jobs.length,
      data: jobs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get Featured Jobs
router.get('/featured-jobs', async (req, res) => {
  try {
    const jobs = await Job.find({ status: 'active' })
      .populate('company', 'companyName logo')
      .limit(6)
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: jobs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get Public Notices
router.get('/notices', async (req, res) => {
  try {
    const notices = await Notice.find({
      targetAudience: 'all',
      isActive: true
    })
      .select('title content priority createdAt')
      .limit(10)
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: notices.length,
      data: notices
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Submit Contact Form
router.post('/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        error: 'Please provide all required fields'
      });
    }

    const contact = await Contact.create({
      name,
      email,
      subject,
      message
    });

    res.status(201).json({
      success: true,
      message: 'Your message has been sent successfully. We will get back to you soon.',
      data: contact
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get Job Statistics
router.get('/stats', async (req, res) => {
  try {
    const totalJobs = await Job.countDocuments({ status: 'active' });
    const totalCompanies = await Job.distinct('company');
    
    res.status(200).json({
      success: true,
      data: {
        activeJobs: totalJobs,
        totalCompanies: totalCompanies.length
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router;
