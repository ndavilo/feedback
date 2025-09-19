require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Serve static frontend files
app.use(express.static(path.join(__dirname, 'public')));

const APIENDPOINT = process.env.APIENDPOINT;

// Save feedback
app.post('/feedback', async (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    const response = await fetch(APIENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, message }),
    });
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to save feedback' });
  }
});

// Fetch all feedbacks
app.get('/api/feedbacks', async (req, res) => {
  try {
    const response = await fetch(APIENDPOINT);
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch feedbacks' });
  }
});

// Delete feedback
app.post('/api/feedbacks/delete', async (req, res) => {
  const { feedbackId, date } = req.body;
  if (!feedbackId || !date) {
    return res.status(400).json({ error: 'feedbackId and date are required' });
  }

  try {
    const response = await fetch(APIENDPOINT, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ feedbackId, date }),
    });
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete feedback' });
  }
});


// Mark feedback as read
app.put('/api/feedbacks/read', async (req, res) => {
  const { feedbackId, date } = req.body;
  if (!feedbackId || !date) {
    return res.status(400).json({ error: 'feedbackId and date are required' });
  }

  try {
    const response = await fetch(APIENDPOINT, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ feedbackId, date, isRead: true }),
    });
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to mark as read' });
  }
});



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));