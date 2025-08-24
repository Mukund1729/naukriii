require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
app.use(cors());
app.use(express.json());

const JOOBLE_API_KEY = process.env.JOOBLE_API_KEY;

app.post('/api/jobs', async (req, res) => {
  try {
    const { keywords = '', location = '' } = req.body;
    const joobleRes = await fetch(`https://jooble.org/api/${JOOBLE_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ keywords, location })
    });
    const data = await joobleRes.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch jobs from Jooble.' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
