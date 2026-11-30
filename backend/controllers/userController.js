
const User = require('../models/User')

// Create User
const createUser = async (req, res, next) => {
  try {
    const user = await User.create(req.body)
    res.status(201).json(user)
  } catch (error) {
    next(error)
  }
}

// Read All Users
const getUsers = async (req, res, next) => {
  try {
    const users = await User.find()
    res.json(users)
  } catch (error) {
    next(error)
  }
}

// Read Single User
const getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id)

    if (!user) {
      res.status(404)
      throw new Error('User not found')
    }

    res.json(user)
  } catch (error) {
    next(error)
  }
}

// Update User
const updateUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )

    if (!user) {
      res.status(404)
      throw new Error('User not found')
    }

    res.json(user)
  } catch (error) {
    next(error)
  }
}

// Delete User
const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id)

    if (!user) {
      res.status(404)
      throw new Error('User not found')
    }

    res.json({ message: 'User deleted successfully' })
  } catch (error) {
    next(error)
  }
}

module.exports = {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser
}