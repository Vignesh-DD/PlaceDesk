const Job = require('../models/Job');
const Notification = require('../models/Notification');
const Application = require('../models/Application');
const { filterEligibleStudents } = require('../utils/eligibilityFilter');

// Create Job
exports.createJob = async (req, res) => {
  try {
    const jobData = {
      ...req.body,
      postedBy: req.user.id
    };

    if (req.file) {
      jobData.companyLogo = req.file.path;
    }

    const job = await Job.create(jobData);

    const eligibleStudents = await filterEligibleStudents(job.eligibilityCriteria);
    
    job.eligibleStudentsCount = eligibleStudents.length;
    await job.save();

    if (eligibleStudents.length > 0) {
      const notifications = eligibleStudents.map(student => ({
        recipient: student._id,
        title: 'New Job Posting',
        message: `New opportunity: ${job.jobRole} at ${job.companyName}`,
        type: 'job',
        relatedJob: job._id
      }));

      await Notification.insertMany(notifications);
    }

    res.status(201).json({
      success: true,
      message: `Job posted successfully. ${eligibleStudents.length} eligible students notified.`,
      data: job
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Update Job
exports.updateJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!job) {
      return res.status(404).json({ success: false, error: 'Job not found' });
    }

    res.json({ success: true, data: job });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Delete Job
exports.deleteJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id);

    if (!job) {
      return res.status(404).json({ success: false, error: 'Job not found' });
    }

    const applications = await Application.find({ job: req.params.id }).select('student');
    if (applications.length > 0) {
      const notifications = applications.map(app => ({
        recipient: app.student,
        title: 'Job Removed',
        message: `The job ${job.jobRole} at ${job.companyName} has been removed.`,
        type: 'job',
        relatedJob: job._id
      }));
      await Notification.insertMany(notifications);
      await Application.deleteMany({ job: req.params.id });
    }

    res.json({ success: true, message: 'Job deleted successfully and related applications removed' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get All Jobs (Admin)
exports.getAllJobs = async (req, res) => {
  try {
    const { page = 1, limit = 20, isActive } = req.query;

    const query = {};
    if (isActive !== undefined) {
      query.isActive = isActive === 'true';
    }

    const jobs = await Job.find(query)
      .populate('postedBy', 'name position')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ postedAt: -1 });

    const count = await Job.countDocuments(query);

    res.json({
      success: true,
      data: jobs,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      total: count
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get Job Details
exports.getJobDetails = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate('postedBy', 'name position');

    if (!job) {
      return res.status(404).json({ success: false, error: 'Job not found' });
    }

    res.json({ success: true, data: job });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get Public Jobs (No Auth)
exports.getPublicJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ isActive: true })
      .select('companyName jobRole location ctc jobType postedAt')
      .limit(10)
      .sort({ postedAt: -1 });

    res.json({ success: true, data: jobs });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
