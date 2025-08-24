// Job Schema
const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  location: String,
  skillsRequired: [String],
  salaryRange: String,
  employer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  applicants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  status: { type: String, enum: ['open', 'closed'], default: 'open' },
}, { timestamps: true });

jobSchema.index({ title: 'text', description: 'text' }); // For full-text search

module.exports = mongoose.model('Job', jobSchema);
