
const express = require('express');
const router = express.Router();

const { summarizeTask } = require('../controllers/aiController');
const protect = require('../middleware/authMiddleware');
const { rateLimit } = require('express-rate-limit');

const aiRateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: {
        message: 'Too many AI requests. Please try again after 15 minutes.'
    }
});

// Login required + maximum 10 AI requests per 15 minutes
router.post('/summarize', protect, aiRateLimiter, summarizeTask);

module.exports = router;
