const mongoose = require('mongoose');
const Task = require('../models/Task');

async function getTasks(req, res, next) {
  try {
    const filter = {};
    if (req.query.status !== undefined) {
      if (!['pending', 'completed'].includes(req.query.status)) {
        return res.status(400).json({ message: 'Status must be pending or completed.' });
      }
      filter.completed = req.query.status === 'completed';
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    return res.status(200).json(tasks);
  } catch (error) {
    return next(error);
  }
}

async function createTask(req, res, next) {
  try {
    const { title, description } = req.body || {};
    if (typeof title !== 'string' || !title.trim()) {
      return res.status(400).json({ message: 'Title is required.' });
    }
    if (description !== undefined && typeof description !== 'string') {
      return res.status(400).json({ message: 'Description must be a string.' });
    }

    const task = await Task.create({
      title: title.trim(),
      description: description ? description.trim() : '',
    });
    return res.status(201).json(task);
  } catch (error) {
    return next(error);
  }
}

async function updateTask(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid task ID.' });
    }
    const { completed } = req.body || {};
    if (typeof completed !== 'boolean') {
      return res.status(400).json({ message: 'Completed must be a boolean.' });
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { completed },
      { new: true, runValidators: true },
    );
    if (!task) return res.status(404).json({ message: 'Task not found.' });
    return res.status(200).json(task);
  } catch (error) {
    return next(error);
  }
}

async function deleteTask(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid task ID.' });
    }

    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found.' });
    return res.status(204).end();
  } catch (error) {
    return next(error);
  }
}

module.exports = { getTasks, createTask, updateTask, deleteTask };
