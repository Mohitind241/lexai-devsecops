const Chat = require('../models/Chat');
const { getAIResponse } = require('../services/openaiService');
const logger = require('../utils/logger');

/**
 * @route   POST /api/chat/ask
 * @desc    Send a question to AI and get response
 * @access  Private (All authenticated users)
 */
const askQuestion = async (req, res, next) => {
  try {
    const { question } = req.body;

    if (!question || question.trim().length < 3) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid question.',
      });
    }

    logger.info(`AI question from ${req.user.email}: ${question.substring(0, 50)}...`);

    const { answer, tokens } = await getAIResponse(question.trim());

    // Save to database
    const chat = await Chat.create({
      user_id: req.user.id,
      question: question.trim(),
      answer,
      tokens_used: tokens,
    });

    res.json({
      success: true,
      data: {
        chat: {
          id: chat.id,
          question: chat.question,
          answer: chat.answer,
          created_at: chat.created_at,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/chat/history
 * @desc    Get current user's chat history
 * @access  Private
 */
const getChatHistory = async (req, res, next) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);

    const { count, rows } = await Chat.findAndCountAll({
      where: { user_id: req.user.id },
      order: [['created_at', 'DESC']],
      limit: parseInt(limit),
      offset,
      attributes: ['id', 'question', 'answer', 'created_at'],
    });

    res.json({
      success: true,
      data: {
        chats: rows,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          pages: Math.ceil(count / parseInt(limit)),
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { askQuestion, getChatHistory };
