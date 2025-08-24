// Application routes (apply for job, track applications)
const express = require('express');
const Application = require('../models/Application');
const router = express.Router();

// Apply for a job
router.post('/', async (req, res) => {
  try {
    const application = new Application(req.body);
    await application.save();
    res.status(201).json(application);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all applications for a user
router.get('/user/:userId', async (req, res) => {
  try {
    const applications = await Application.find({ applicant: req.params.userId }).populate('job');
    res.json(applications);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
