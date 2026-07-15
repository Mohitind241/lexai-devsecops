const express = require('express');
const {
  getArticles,
  getArticle,
  createArticle,
  updateArticle,
  deleteArticle,
} = require('../controllers/articleController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/articles
router.get('/', getArticles);

// @route   GET /api/articles/:id
router.get('/:id', getArticle);

// @route   POST /api/articles
router.post('/', protect, authorize('admin', 'lawyer'), createArticle);

// @route   PUT /api/articles/:id
router.put('/:id', protect, authorize('admin', 'lawyer'), updateArticle);

// @route   DELETE /api/articles/:id
router.delete('/:id', protect, authorize('admin'), deleteArticle);

module.exports = router;
