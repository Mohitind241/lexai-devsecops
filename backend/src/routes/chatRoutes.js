const express = require('express');
const { askQuestion, getChatHistory } = require('../controllers/chatController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// All chat routes require authentication
router.use(protect);

// @route   POST /api/chat/ask
router.post('/ask', askQuestion);

// @route   GET /api/chat/history
router.get('/history', getChatHistory);

module.exports = router;
