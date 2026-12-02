const express = require('express');
const router = express.Router();

const {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask,
    uploadTaskAttachment
} = require('../controllers/taskController');

const upload = require('../middleware/uploadMiddleware');

// Task CRUD Routes
router.post('/', createTask);
router.get('/', getTasks);
router.get('/:id', getTaskById);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);

// Task Attachment Upload Route
router.post(
    '/:id/attachment',
    upload.single('attachment'),
    uploadTaskAttachment
);

module.exports = router;