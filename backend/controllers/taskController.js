const Task = require('../models/Task');
const cloudinary = require('../config/cloudinary');
const { Readable } = require('stream');

// Create Task
const createTask = async (req, res, next) => {
    try {
        const task = await Task.create(req.body);
        res.status(201).json(task);
    } catch (error) {
        next(error);
    }
};

// Get All Tasks
const getTasks = async (req, res, next) => {
    try {
        const tasks = await Task.find();
        res.json(tasks);
    } catch (error) {
        next(error);
    }
};

// Get Single Task
const getTaskById = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            res.status(404);
            throw new Error('Task not found');
        }

        res.json(task);
    } catch (error) {
        next(error);
    }
};

// Update Task
const updateTask = async (req, res, next) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!task) {
            res.status(404);
            throw new Error('Task not found');
        }

        res.json(task);
    } catch (error) {
        next(error);
    }
};

// Delete Task
const deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            res.status(404);
            throw new Error('Task not found');
        }

        res.json({ message: 'Task deleted successfully' });
    } catch (error) {
        next(error);
    }
};

// Upload Task Attachment
const uploadTaskAttachment = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            res.status(404);
            throw new Error('Task not found');
        }

        if (!req.file) {
            res.status(400);
            throw new Error('Please select an image');
        }

        const uploadStream = cloudinary.uploader.upload_stream(
            {
                folder: 'inventory_task_attachments',
                resource_type: 'image'
            },
            async (error, result) => {
                if (error) return next(error);

                try {
                    task.attachmentUrl = result.secure_url;
                    await task.save();

                    res.status(200).json({
                        message: 'Attachment uploaded successfully',
                        attachmentUrl: result.secure_url,
                        task
                    });
                } catch (err) {
                    next(err);
                }
            }
        );

        Readable.from(req.file.buffer).pipe(uploadStream);

    } catch (error) {
        next(error);
    }
};

module.exports = {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask,
    uploadTaskAttachment
};