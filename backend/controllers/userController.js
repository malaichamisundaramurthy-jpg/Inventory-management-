
const User = require('../models/User');
const logger = require('../config/logger');
const { getIO } = require('../config/socket');

// Send live activity and save audit log
const sendActivity = (req, action, user) => {
    const activity = {
        action,
        message: `${req.user?.name || req.user?.email || 'Admin'} ${action.toLowerCase()} a user`,
        user: req.user?.name || req.user?.email || 'Admin',
        timestamp: new Date()
    };

    getIO().to('workspace').emit('activity:new', activity);

    logger.info({
        message: activity.message,
        userId: req.user?._id?.toString(),
        targetUserId: user._id.toString(),
        action
    });
};

// Create User
const createUser = async (req, res, next) => {
    try {
        const user = await User.create(req.body);

        sendActivity(req, 'Created', user);

        res.status(201).json(user);
    } catch (error) {
        logger.error({
            message: 'User creation failed',
            error: error.message
        });
        next(error);
    }
};

// Read All Users
const getUsers = async (req, res, next) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (error) {
        next(error);
    }
};

// Read Single User
const getUserById = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            res.status(404);
            throw new Error('User not found');
        }

        res.json(user);
    } catch (error) {
        next(error);
    }
};

// Update User
const updateUser = async (req, res, next) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!user) {
            res.status(404);
            throw new Error('User not found');
        }

        sendActivity(req, 'Updated', user);

        res.json(user);
    } catch (error) {
        logger.error({
            message: 'User update failed',
            error: error.message
        });
        next(error);
    }
};

// Delete User
const deleteUser = async (req, res, next) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) {
            res.status(404);
            throw new Error('User not found');
        }

        sendActivity(req, 'Deleted', user);

        res.json({ message: 'User deleted successfully' });
    } catch (error) {
        logger.error({
            message: 'User deletion failed',
            error: error.message
        });
        next(error);
    }
};

module.exports = {
    createUser,
    getUsers,
    getUserById,
    updateUser,
    deleteUser
};
