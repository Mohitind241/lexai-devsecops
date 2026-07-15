const { Op } = require('sequelize');
const Article = require('../models/Article');
const User = require('../models/User');
const logger = require('../utils/logger');

/**
 * @route   GET /api/articles
 * @desc    Get all articles with optional filters and pagination
 * @access  Public
 */
const getArticles = async (req, res, next) => {
  try {
    const {
      category,
      search,
      page = 1,
      limit = 10,
    } = req.query;

    const where = {};

    if (category) {
      where.category = category;
    }

    if (search) {
      where[Op.or] = [
        { title: { [Op.iLike]: `%${search}%` } },
        { content: { [Op.iLike]: `%${search}%` } },
        { excerpt: { [Op.iLike]: `%${search}%` } },
      ];
    }

    const offset = (parseInt(page) - 1) * parseInt(limit);

    const { count, rows } = await Article.findAndCountAll({
      where,
      include: [{ model: User, as: 'author', attributes: ['id', 'name', 'role'] }],
      order: [['created_at', 'DESC']],
      limit: parseInt(limit),
      offset,
    });

    res.json({
      success: true,
      data: {
        articles: rows,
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

/**
 * @route   GET /api/articles/:id
 * @desc    Get single article by ID
 * @access  Public
 */
const getArticle = async (req, res, next) => {
  try {
    const article = await Article.findByPk(req.params.id, {
      include: [{ model: User, as: 'author', attributes: ['id', 'name', 'role'] }],
    });

    if (!article) {
      return res.status(404).json({
        success: false,
        message: 'Article not found.',
      });
    }

    res.json({ success: true, data: { article } });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/articles
 * @desc    Create a new article
 * @access  Private (Admin, Lawyer)
 */
const createArticle = async (req, res, next) => {
  try {
    const { title, category, content, excerpt, tags, read_time } = req.body;

    const article = await Article.create({
      title,
      category,
      content,
      excerpt: excerpt || content.substring(0, 200) + '...',
      tags: tags || [],
      read_time: read_time || Math.ceil(content.split(' ').length / 200),
      author_id: req.user.id,
    });

    logger.info(`Article created: ${title} by ${req.user.email}`);

    res.status(201).json({
      success: true,
      message: 'Article created successfully.',
      data: { article },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PUT /api/articles/:id
 * @desc    Update an article
 * @access  Private (Admin, Lawyer - own articles)
 */
const updateArticle = async (req, res, next) => {
  try {
    const article = await Article.findByPk(req.params.id);

    if (!article) {
      return res.status(404).json({ success: false, message: 'Article not found.' });
    }

    // Lawyers can only edit their own articles
    if (req.user.role === 'lawyer' && article.author_id !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to edit this article.' });
    }

    await article.update(req.body);

    res.json({
      success: true,
      message: 'Article updated successfully.',
      data: { article },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   DELETE /api/articles/:id
 * @desc    Delete an article
 * @access  Private (Admin only)
 */
const deleteArticle = async (req, res, next) => {
  try {
    const article = await Article.findByPk(req.params.id);

    if (!article) {
      return res.status(404).json({ success: false, message: 'Article not found.' });
    }

    await article.destroy();

    logger.info(`Article deleted: ${req.params.id} by ${req.user.email}`);

    res.json({ success: true, message: 'Article deleted successfully.' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getArticles, getArticle, createArticle, updateArticle, deleteArticle };
