const Admin = require('../models/Admin');
const Student = require('../models/Student');
const Job = require('../models/Job');
const Application = require('../models/Application');
const Notification = require('../models/Notification');
const { exportStudentsToExcel } = require('../utils/excelExport');

// Get Profile
exports.getProfile = async (req, res) => {
  try {
    const admin = await Admin.findById(req.user.id);
    res.json({ success: true, data: admin });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Update Profile
exports.updateProfile = async (req, res) => {
  try {
    const { name, phone, position, department } = req.body;
    
    const admin = await Admin.findByIdAndUpdate(
      req.user.id,
      { name, phone, position, department },
      { new: true, runValidators: true }
    );

    res.json({ success: true, data: admin });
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

    const admin = await Admin.findByIdAndUpdate(
      req.user.id,
      { profilePicture: req.file.path },
      { new: true }
    );

    res.json({ success: true, data: { profilePicture: admin.profilePicture } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get All Students
exports.getAllStudents = async (req, res) => {
  try {
    const { search, branch, isPlaced, page = 1, limit = 20 } = req.query;

    const query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { registrationNumber: { $regex: search, $options: 'i' } }
      ];
    }

    if (branch) {
      query.branch = branch;
    }

    if (isPlaced !== undefined) {
      query.isPlaced = isPlaced === 'true';
    }

    const students = await Student.find(query)
      .select('-password')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ registeredAt: -1 });

    const count = await Student.countDocuments(query);

    res.json({
      success: true,
      data: students,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      total: count
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get Student Details
exports.getStudentDetails = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({ success: false, error: 'Student not found' });
    }

    const applications = await Application.find({ student: req.params.id })
      .populate('job', 'companyName jobRole ctc location')
      .sort({ appliedAt: -1 });

    res.json({
      success: true,
      data: {
        student,
        applications
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Update Student Status
exports.updateStudentStatus = async (req, res) => {
  try {
    const { isApproved } = req.body;

    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { isApproved },
      { new: true }
    );

    if (!student) {
      return res.status(404).json({ success: false, error: 'Student not found' });
    }

    res.json({ success: true, data: student });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get All Applications
exports.getAllApplications = async (req, res) => {
  try {
    const { status, jobId, page = 1, limit = 50 } = req.query;

    const query = {};

    if (status) {
      query.status = status;
    }

    if (jobId) {
      query.job = jobId;
    }

    const applications = await Application.find(query)
      .populate('student', 'name email registrationNumber branch cgpa resume')
      .populate('job', 'companyName jobRole ctc')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ appliedAt: -1 });

    const count = await Application.countDocuments(query);

    res.json({
      success: true,
      data: applications,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      total: count
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get Job Applications
exports.getJobApplications = async (req, res) => {
  try {
    const applications = await Application.find({ job: req.params.jobId })
      .populate('student', 'name email phone registrationNumber branch cgpa currentBacklogs resume')
      .sort({ appliedAt: -1 });

    res.json({ success: true, count: applications.length, data: applications });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Update Application Status
exports.updateApplicationStatus = async (req, res) => {
  try {
    const { status, adminComments, interviewSchedule } = req.body;

    const updateData = {
      status,
      statusUpdatedAt: Date.now(),
      reviewedBy: req.user.id,
      reviewedAt: Date.now()
    };

    if (adminComments) {
      updateData.adminComments = adminComments;
    }

    if (interviewSchedule) {
      updateData.interviewSchedule = interviewSchedule;
    }

    const application = await Application.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    ).populate('student job');

    if (!application) {
      return res.status(404).json({ success: false, error: 'Application not found' });
    }

    if (status === 'selected') {
      const student = await Student.findById(application.student._id);
      student.isPlaced = true;
      student.placedCompany = application.job.companyName;
      student.package = application.job.ctc;
      student.placedAt = Date.now();
      await student.save();

      await Application.updateMany(
        {
          student: application.student._id,
          _id: { $ne: application._id },
          status: { $in: ['pending', 'shortlisted'] }
        },
        { status: 'withdrawn' }
      );

      await Notification.create({
        recipient: application.student._id,
        title: 'Congratulations! You are Selected',
        message: `You have been selected for ${application.job.jobRole} at ${application.job.companyName}`,
        type: 'placement',
        relatedApplication: application._id
      });
    } else {
      let message = '';
      if (status === 'shortlisted') {
        message = `You have been shortlisted for ${application.job.jobRole}`;
      } else if (status === 'rejected') {
        message = `Your application for ${application.job.jobRole} has been rejected`;
      }

      if (message) {
        await Notification.create({
          recipient: application.student._id,
          title: 'Application Status Update',
          message,
          type: 'application',
          relatedApplication: application._id
        });
      }
    }

    res.json({ success: true, data: application });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Export Students Data
exports.exportStudentsData = async (req, res) => {
  try {
    const { branch, isPlaced } = req.query;

    const query = {};
    if (branch) query.branch = branch;
    if (isPlaced !== undefined) query.isPlaced = isPlaced === 'true';

    const students = await Student.find(query).select('-password');

    const workbook = await exportStudentsToExcel(students);

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=students.xlsx');

    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Export Job Applicants
exports.exportJobApplicants = async (req, res) => {
  try {
    const applications = await Application.find({ job: req.params.jobId })
      .populate('student', 'name email phone registrationNumber branch cgpa currentBacklogs resume');

    const students = applications.map(app => app.student);

    const workbook = await exportStudentsToExcel(students);

    const job = await Job.findById(req.params.jobId);
    const filename = `${job.companyName}_${job.jobRole}_applicants.xlsx`.replace(/\s+/g, '_');

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', `attachment; filename=${filename}`);

    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Send Notification
exports.sendNotification = async (req, res) => {
  try {
    const { title, message, recipientType, recipients, type } = req.body;

    if (recipientType === 'all') {
      await Notification.create({
        title,
        message,
        type,
        recipientType: 'all'
      });
    } else if (recipients && recipients.length > 0) {
      const notifications = recipients.map(recipientId => ({
        recipient: recipientId,
        title,
        message,
        type,
        recipientType: 'student'
      }));

      await Notification.insertMany(notifications);
    }

    res.json({ success: true, message: 'Notifications sent successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get Dashboard Statistics
exports.getDashboardStats = async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments();
    const placedStudents = await Student.countDocuments({ isPlaced: true });
    const activeStudents = await Student.countDocuments({ isPlaced: false, isApproved: true });

    const totalJobs = await Job.countDocuments();
    const activeJobs = await Job.countDocuments({ isActive: true });

    const totalApplications = await Application.countDocuments();
    const pendingApplications = await Application.countDocuments({ status: 'pending' });
    const selectedApplications = await Application.countDocuments({ status: 'selected' });

    const branchStats = await Student.aggregate([
      { $match: { isPlaced: true } },
      { $group: { _id: '$branch', count: { $sum: 1 } } }
    ]);

    const recentPlacements = await Student.find({ isPlaced: true })
      .select('name branch placedCompany package placedAt')
      .sort({ placedAt: -1 })
      .limit(10);

    const topCompanies = await Application.aggregate([
      {
        $lookup: {
          from: 'jobs',
          localField: 'job',
          foreignField: '_id',
          as: 'jobDetails'
        }
      },
      { $unwind: '$jobDetails' },
      {
        $group: {
          _id: '$jobDetails.companyName',
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    res.json({
      success: true,
      data: {
        students: {
          total: totalStudents,
          placed: placedStudents,
          active: activeStudents,
          placementRate: totalStudents > 0 ? ((placedStudents / totalStudents) * 100).toFixed(2) : 0
        },
        jobs: {
          total: totalJobs,
          active: activeJobs
        },
        applications: {
          total: totalApplications,
          pending: pendingApplications,
          selected: selectedApplications
        },
        branchStats,
        recentPlacements,
        topCompanies
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};