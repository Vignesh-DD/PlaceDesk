const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  job: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
  coverLetter: String,
  appliedAt: { type: Date, default: Date.now },
  status: {
    type: String,
    enum: ['pending', 'shortlisted', 'rejected', 'selected', 'withdrawn'],
    default: 'pending'
  },
  statusUpdatedAt: Date,
  reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' },
  reviewedAt: Date,
  adminComments: String,
  interviewSchedule: {
    date: Date,
    time: String,
    mode: String,
    link: String
  }
}, { timestamps: true });

applicationSchema.index({ student: 1, job: 1 }, { unique: true });

module.exports = mongoose.model('Application', applicationSchema);