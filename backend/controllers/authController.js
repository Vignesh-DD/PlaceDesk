const Student = require('../models/Student');
const Admin = require('../models/Admin');
const generateToken = require('../utils/generateToken');

// Register Student
exports.registerStudent = async (req, res) => {
  try {
    const { name, email, password, phone, registrationNumber, course, branch, yearOfPassing } = req.body;

    const existingStudent = await Student.findOne({ $or: [{ email }, { registrationNumber }] });
    if (existingStudent) {
      return res.status(400).json({ success: false, error: 'Student already exists with this email or registration number' });
    }

    const student = await Student.create({
      name,
      email,
      password,
      phone,
      registrationNumber,
      course,
      branch,
      yearOfPassing
    });

    const token = generateToken(student._id, 'student');

    res.status(201).json({
      success: true,
      message: 'Registration successful',
      token,
      data: {
        id: student._id,
        name: student.name,
        email: student.email,
        role: 'student'
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Login Student
exports.loginStudent = async (req, res) => {
  try {
    const { email, password } = req.body;

    const student = await Student.findOne({ email }).select('+password');
    if (!student) {
      return res.status(401).json({ success: false, error: 'Invalid credentials' });
    }

    const isMatch = await student.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, error: 'Invalid credentials' });
    }

    student.lastLogin = Date.now();
    await student.save();

    const token = generateToken(student._id, 'student');

    req.session.userId = student._id;
    req.session.userRole = 'student';

    res.json({
      success: true,
      token,
      data: {
        id: student._id,
        name: student.name,
        email: student.email,
        role: 'student',
        isPlaced: student.isPlaced
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Login Admin
exports.loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email }).select('+password');
    if (!admin) {
      return res.status(401).json({ success: false, error: 'Invalid credentials' });
    }

    const isMatch = await admin.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, error: 'Invalid credentials' });
    }

    admin.lastLogin = Date.now();
    await admin.save();

    const token = generateToken(admin._id, 'admin');

    req.session.userId = admin._id;
    req.session.userRole = 'admin';

    res.json({
      success: true,
      token,
      data: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: 'admin'
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get Current User
exports.getMe = async (req, res) => {
  try {
    res.json({ success: true, data: req.user, role: req.userRole });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Logout
exports.logout = (req, res) => {
  req.session.destroy();
  res.json({ success: true, message: 'Logged out successfully' });
};