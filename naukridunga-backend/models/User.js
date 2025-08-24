// User Schema (Job Seeker, Employer, Admin)
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'employer', 'jobseeker'], default: 'jobseeker' },
  skills: [String],
  experience: String,
  location: String,
  resumeUrl: String, // For resume upload
  approved: { type: Boolean, default: false }, // For employer approval
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
