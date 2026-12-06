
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

const protect = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');
const upload = require('../middleware/uploadMiddleware');

// All routes require login
router.use(protect);

// Admin and Member can view tasks
router.get('/', authorizeRoles('admin', 'member'), getTasks);
router.get('/:id', authorizeRoles('admin', 'member'), getTaskById);

// Only Admin can manage tasks
router.post('/', authorizeRoles('admin'), createTask);
router.put('/:id', authorizeRoles('admin'), updateTask);
router.delete('/:id', authorizeRoles('admin'), deleteTask);

// Only Admin can upload attachments
router.post(
    '/:id/attachment',
    authorizeRoles('admin'),
    upload.single('attachment'),
    uploadTaskAttachment
);

module.exports = router;
