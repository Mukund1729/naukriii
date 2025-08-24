// Job routes
const express = require('express');
const Job = require('../models/Job');
const router = express.Router();

// Post a new job (employer)
router.post('/', async (req, res) => {
  try {
    const job = new Job(req.body);
    await job.save();
    res.status(201).json(job);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all jobs (with search & filter)
router.get('/', async (req, res) => {
  try {
    const { q, location, skills, salary } = req.query;
    let filter = {};
    if (q) filter.$text = { $search: q };
    if (location) filter.location = location;
    if (skills) filter.skillsRequired = { $in: skills.split(',') };
    if (salary) filter.salaryRange = salary;
    const jobs = await Job.find(filter).populate('employer', 'name email');
    res.json(jobs);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// TODO: Add edit, delete, view applicants, etc.

module.exports = router;
