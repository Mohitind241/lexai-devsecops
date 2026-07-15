const User = require('../models/User');
const Article = require('../models/Article');
const Contact = require('../models/Contact');
const Chat = require('../models/Chat');
const { sequelize } = require('../config/database');
const logger = require('../utils/logger');

/**
 * @route   GET /api/admin/stats
 * @desc    Get dashboard statistics
 * @access  Private (Admin)
 */
const getDashboardStats = async (req, res, next) => {
  try {
    const [totalUsers, totalArticles, totalContacts, totalChats] = await Promise.all([
      User.count(),
      Article.count(),
      Contact.count(),
      Chat.count(),
    ]);

    const newContacts = await Contact.count({ where: { status: 'new' } });
    const recentUsers = await User.findAll({
      order: [['created_at', 'DESC']],
      limit: 5,
      attributes: ['id', 'name', 'email', 'role', 'created_at'],
    });

    res.json({
      success: true,
      data: {
        stats: { totalUsers, totalArticles, totalContacts, totalChats, newContacts },
        recentUsers,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/admin/users
 * @desc    Get all users
 * @access  Private (Admin)
 */
const getUsers = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, search } = req.query;
    const { Op } = require('sequelize');

    const where = {};
    if (search) {
      where[Op.or] = [
        { name: { [Op.iLike]: `%${search}%` } },
        { email: { [Op.iLike]: `%${search}%` } },
      ];
    }

    const offset = (parseInt(page) - 1) * parseInt(limit);

    const { count, rows } = await User.findAndCountAll({
      where,
      attributes: ['id', 'name', 'email', 'role', 'created_at'],
      order: [['created_at', 'DESC']],
      limit: parseInt(limit),
      offset,
    });

    res.json({
      success: true,
      data: {
        users: rows,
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
 * @route   DELETE /api/admin/users/:id
 * @desc    Delete a user
 * @access  Private (Admin)
 */
const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    if (user.role === 'admin') {
      return res.status(403).json({ success: false, message: 'Cannot delete an admin user.' });
    }

    await user.destroy();

    logger.info(`User deleted: ${user.email} by admin ${req.user.email}`);

    res.json({ success: true, message: 'User deleted successfully.' });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PATCH /api/admin/users/:id/role
 * @desc    Update user role
 * @access  Private (Admin)
 */
const updateUserRole = async (req, res, next) => {
  try {
    const { role } = req.body;
    const user = await User.findByPk(req.params.id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    await user.update({ role });

    res.json({
      success: true,
      message: `User role updated to ${role}.`,
      data: { user: user.toJSON() },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/admin/chats
 * @desc    Get all chat history
 * @access  Private (Admin)
 */
const getAllChats = async (req, res, next) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);

    const { count, rows } = await Chat.findAndCountAll({
      include: [{ model: User, attributes: ['id', 'name', 'email'] }],
      order: [['created_at', 'DESC']],
      limit: parseInt(limit),
      offset,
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

module.exports = { getDashboardStats, getUsers, deleteUser, updateUserRole, getAllChats };
