const Student = require('../models/Student');
const Job = require('../models/Job');
const Application = require('../models/Application');
const Notification = require('../models/Notification');
const cloudinary = require('../config/cloudinary');

// Get Profile
exports.getProfile = async (req, res) => {
  try {
    const student = await Student.findById(req.user.id);
    res.json({ success: true, data: student });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Update Profile
exports.updateProfile = async (req, res) => {
  try {
    const { name, phone, socialMedia } = req.body;
    
    const student = await Student.findByIdAndUpdate(
      req.user.id,
      { name, phone, socialMedia },
      { new: true, runValidators: true }
    );

    res.json({ success: true, data: student });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Upload Profile Picture
exports.uploadProfilePicture = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, error: 'Please upload an image' });
    }

    const student = await Student.findByIdAndUpdate(
      req.user.id,
      { profilePicture: req.file.path },
      { new: true }
    );

    res.json({ success: true, data: { profilePicture: student.profilePicture } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Update Academic Details
exports.updateAcademicDetails = async (req, res) => {
  try {
    const academicFields = {
      course: req.body.course,
      branch: req.body.branch,
      currentSemester: req.body.currentSemester,
      cgpa: req.body.cgpa,
      tenthMarks: req.body.tenthMarks,
      twelfthMarks: req.body.twelfthMarks,
      currentBacklogs: req.body.currentBacklogs,
      totalBacklogs: req.body.totalBacklogs,
      yearOfPassing: req.body.yearOfPassing
    };

    const student = await Student.findByIdAndUpdate(
      req.user.id,
      academicFields,
      { new: true, runValidators: true }
    );

    res.json({ success: true, data: student });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Upload Resume
exports.uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, error: 'Please upload a PDF file' });
    }

    const student = await Student.findByIdAndUpdate(
      req.user.id,
      { 
        resume: req.file.path,
        resumeUploadedAt: Date.now()
      },
      { new: true }
    );

    res.json({ 
      success: true, 
      message: 'Resume uploaded successfully',
      data: { resume: student.resume }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Delete Resume
exports.deleteResume = async (req, res) => {
  try {
    const student = await Student.findById(req.user.id);
    
    if (student.resume) {
      const publicId = student.resume.split('/').slice(-2).join('/').split('.')[0];
      await cloudinary.uploader.destroy(publicId, { resource_type: 'raw' });
    }

    student.resume = undefined;
    student.resumeUploadedAt = undefined;
    await student.save();

    res.json({ success: true, message: 'Resume deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Add Internship
exports.addInternship = async (req, res) => {
  try {
    const student = await Student.findById(req.user.id);
    student.internships.push(req.body);
    await student.save();

    res.json({ success: true, data: student.internships });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Update Internship
exports.updateInternship = async (req, res) => {
  try {
    const student = await Student.findById(req.user.id);
    const internship = student.internships.id(req.params.id);
    
    if (!internship) {
      return res.status(404).json({ success: false, error: 'Internship not found' });
    }

    Object.assign(internship, req.body);
    await student.save();

    res.json({ success: true, data: student.internships });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Delete Internship
exports.deleteInternship = async (req, res) => {
  try {
    const student = await Student.findById(req.user.id);
    student.internships.pull(req.params.id);
    await student.save();

    res.json({ success: true, message: 'Internship deleted' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Add Project
exports.addProject = async (req, res) => {
  try {
    const student = await Student.findById(req.user.id);
    student.projects.push(req.body);
    await student.save();

    res.json({ success: true, data: student.projects });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Update Project
exports.updateProject = async (req, res) => {
  try {
    const student = await Student.findById(req.user.id);
    const project = student.projects.id(req.params.id);
    
    if (!project) {
      return res.status(404).json({ success: false, error: 'Project not found' });
    }

    Object.assign(project, req.body);
    await student.save();

    res.json({ success: true, data: student.projects });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Delete Project
exports.deleteProject = async (req, res) => {
  try {
    const student = await Student.findById(req.user.id);
    student.projects.pull(req.params.id);
    await student.save();

    res.json({ success: true, message: 'Project deleted' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.getAllActiveJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ isActive: true }).populate('postedBy', 'name position').sort({ postedAt: -1 });
    res.json({ success: true, count: jobs.length, data: jobs });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get Eligible Jobs
exports.getEligibleJobs = async (req, res) => {
  try {
    const student = await Student.findById(req.user.id);

    if (student.isPlaced) {
      return res.json({ success: true, data: [], message: 'You are already placed' });
    }

    const jobs = await Job.find({ isActive: true }).populate('postedBy', 'name position');

    const eligibleJobs = jobs.filter(job => {
      const criteria = job.eligibilityCriteria;

      if (criteria.minimumCGPA && student.cgpa < criteria.minimumCGPA) {
        return false;
      }

      if (criteria.allowedBranches?.length > 0 && !criteria.allowedBranches.includes(student.branch)) {
        return false;
      }

      if (criteria.maximumBacklogs !== undefined && student.currentBacklogs > criteria.maximumBacklogs) {
        return false;
      }

      if (criteria.yearOfPassing?.length > 0 && !criteria.yearOfPassing.includes(student.yearOfPassing)) {
        return false;
      }

      return true;
    });

    res.json({ success: true, count: eligibleJobs.length, data: eligibleJobs });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Apply for Job
exports.applyForJob = async (req, res) => {
  try {
    const student = await Student.findById(req.user.id);

    if (student.isPlaced) {
      return res.status(400).json({ success: false, error: 'You are already placed' });
    }

    const job = await Job.findById(req.params.jobId);
    if (!job || !job.isActive) {
      return res.status(404).json({ success: false, error: 'Job not found or inactive' });
    }

    const criteria = job.eligibilityCriteria || {};
    if (criteria.minimumCGPA && student.cgpa < criteria.minimumCGPA) {
      return res.status(400).json({ success: false, error: 'You are not eligible for this job' });
    }
    if (criteria.allowedBranches?.length > 0 && !criteria.allowedBranches.includes(student.branch)) {
      return res.status(400).json({ success: false, error: 'You are not eligible for this job' });
    }
    if (criteria.maximumBacklogs !== undefined && student.currentBacklogs > criteria.maximumBacklogs) {
      return res.status(400).json({ success: false, error: 'You are not eligible for this job' });
    }
    if (criteria.yearOfPassing?.length > 0 && !criteria.yearOfPassing.includes(student.yearOfPassing)) {
      return res.status(400).json({ success: false, error: 'You are not eligible for this job' });
    }

    const existingApplication = await Application.findOne({
      student: req.user.id,
      job: req.params.jobId
    });

    if (existingApplication) {
      return res.status(400).json({ success: false, error: 'You have already applied for this job' });
    }

    const application = await Application.create({
      student: req.user.id,
      job: req.params.jobId,
      coverLetter: req.body.coverLetter
    });

    await Job.findByIdAndUpdate(req.params.jobId, { $inc: { totalApplications: 1 } });

    await Notification.create({
      recipient: req.user.id,
      title: 'Application Submitted',
      message: 'Your application has been submitted successfully',
      type: 'application',
      relatedApplication: application._id
    });

    res.status(201).json({ success: true, message: 'Application submitted successfully', data: application });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Withdraw Application
exports.withdrawApplication = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({ success: false, error: 'Application not found' });
    }

    if (application.student.toString() !== req.user.id) {
      return res.status(403).json({ success: false, error: 'Not authorized to withdraw this application' });
    }

    if (['selected', 'rejected', 'withdrawn'].includes(application.status)) {
      return res.status(400).json({ success: false, error: 'Cannot withdraw application at this stage' });
    }

    application.status = 'withdrawn';
    application.statusUpdatedAt = Date.now();
    await application.save();

    // Decrement job application count
    await Job.findByIdAndUpdate(application.job, { $inc: { totalApplications: -1 } });

    res.json({ success: true, message: 'Application withdrawn successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get My Applications
exports.getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ student: req.user.id })
      .populate('job', 'companyName jobRole ctc location lastDateToApply')
      .sort({ appliedAt: -1 });

    res.json({ success: true, count: applications.length, data: applications });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get Notifications
exports.getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({
      $or: [
        { recipient: req.user.id },
        { recipientType: 'all' }
      ]
    }).sort({ createdAt: -1 }).limit(50);

    res.json({ success: true, count: notifications.length, data: notifications });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Mark Notification as Read - THIS WAS MISSING!
exports.markNotificationRead = async (req, res) => {
  try {
    await Notification.findByIdAndUpdate(req.params.id, { isRead: true });
    res.json({ success: true, message: 'Notification marked as read' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
