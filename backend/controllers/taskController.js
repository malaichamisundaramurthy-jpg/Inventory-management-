
const Task = require('../models/Task')

// Create Task
const createTask = async (req, res, next) => {
  try {
    const task = await Task.create(req.body)
    res.status(201).json(task)
  } catch (error) {
    next(error)
  }
}

// Read All Tasks
const getTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find()
    res.json(tasks)
  } catch (error) {
    next(error)
  }
}

// Read Single Task
const getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id)

    if (!task) {
      res.status(404)
      throw new Error('Task not found')
    }

    res.json(task)
  } catch (error) {
    next(error)
  }
}

// Update Task
const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )

    if (!task) {
      res.status(404)
      throw new Error('Task not found')
    }

    res.json(task)
  } catch (error) {
    next(error)
  }
}

// Delete Task
const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id)

    if (!task) {
      res.status(404)
      throw new Error('Task not found')
    }

    res.json({ message: 'Task deleted successfully' })
  } catch (error) {
    next(error)
  }
}

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask
}