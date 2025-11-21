// backend/routes/tasks.js
const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Task = require('../models/Task');

const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_change_me';

// simple auth middleware
function auth(req, res, next) {
  try {
    const header = req.headers.authorization;
    if (!header) return res.status(401).json({ message: 'No token' });

    const token = header.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (err) {
    console.error('tasks auth error:', err);
    return res.status(401).json({ message: 'Invalid token' });
  }
}

// GET all tasks for user
router.get('/', auth, async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.userId }).sort({ createdAt: -1 });
    return res.json(tasks);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// CREATE a task
router.post('/', auth, async (req, res) => {
  try {
    const { text, priority, dueDate } = req.body;
    if (!text) return res.status(400).json({ message: 'Text required' });

    const task = await Task.create({
      userId: req.userId,
      text,
      priority: priority || 'medium',
      dueDate: dueDate || null,
    });
    return res.json(task);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// TOGGLE / update (mark complete, edit text)
router.patch('/:id', auth, async (req, res) => {
  try {
    const updates = {};
    if (req.body.text !== undefined) updates.text = req.body.text;
    if (req.body.completed !== undefined) updates.completed = req.body.completed;
    if (req.body.priority !== undefined) updates.priority = req.body.priority;
    if (req.body.dueDate !== undefined) updates.dueDate = req.body.dueDate;

    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      { $set: updates },
      { new: true }
    );
    if (!task) return res.status(404).json({ message: 'Not found' });
    return res.json(task);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// DELETE a task
router.delete('/:id', auth, async (req, res) => {
  try {
    const t = await Task.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!t) return res.status(404).json({ message: 'Not found' });
    return res.json({ deleted: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
