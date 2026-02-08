const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  recipient: { type: mongoose.Schema.Types.ObjectId, ref: 'Student' },
  recipientType: { type: String, enum: ['student', 'all'], default: 'student' },
  title: { type: String, required: true },
  message: { type: String, required: true },
  type: { type: String, enum: ['job', 'application', 'placement', 'general'], default: 'general' },
  relatedJob: { type: mongoose.Schema.Types.ObjectId, ref: 'Job' },
  relatedApplication: { type: mongoose.Schema.Types.ObjectId, ref: 'Application' },
  isRead: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Notification', notificationSchema);