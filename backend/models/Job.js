const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  companyName: { type: String, required: true },
  companyLogo: String,
  jobRole: { type: String, required: true },
  jobDescription: String,
  jobType: { type: String, enum: ['Full-time', 'Internship'], default: 'Full-time' },
  ctc: Number,
  stipend: Number,
  eligibilityCriteria: {
    minimumCGPA: Number,
    allowedBranches: [String],
    maximumBacklogs: Number,
    requiredSkills: [String],
    yearOfPassing: [Number]
  },
  location: String,
  workMode: { type: String, enum: ['On-site', 'Remote', 'Hybrid'] },
  numberOfOpenings: Number,
  lastDateToApply: Date,
  selectionProcess: String,
  bondDuration: Number,
  otherDetails: String,
  isActive: { type: Boolean, default: true },
  postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' },
  postedAt: { type: Date, default: Date.now },
  totalApplications: { type: Number, default: 0 },
  eligibleStudentsCount: Number
}, { timestamps: true });

module.exports = mongoose.model('Job', jobSchema);