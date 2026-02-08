const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, select: false },
  phone: String,
  profilePicture: String,
  socialMedia: {
    linkedin: String,
    github: String,
    portfolio: String
  },
  registrationNumber: { type: String, required: true, unique: true },
  course: String,
  branch: String,
  currentSemester: Number,
  cgpa: Number,
  tenthMarks: Number,
  twelfthMarks: Number,
  currentBacklogs: { type: Number, default: 0 },
  totalBacklogs: { type: Number, default: 0 },
  yearOfPassing: Number,
  resume: String,
  resumeUploadedAt: Date,
  internships: [{
    companyName: String,
    role: String,
    duration: String,
    startDate: Date,
    endDate: Date,
    isCurrent: Boolean,
    description: String
  }],
  projects: [{
    title: String,
    description: String,
    technologies: [String],
    githubLink: String,
    liveLink: String,
    startDate: Date,
    endDate: Date
  }],
  isPlaced: { type: Boolean, default: false },
  placedCompany: String,
  package: Number,
  placedAt: Date,
  isApproved: { type: Boolean, default: true },
  registeredAt: { type: Date, default: Date.now },
  lastLogin: Date
}, { timestamps: true });

studentSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
});

studentSchema.methods.matchPassword = async function(password) {
  return await bcrypt.compare(password, this.password);
};

module.exports = mongoose.model('Student', studentSchema);