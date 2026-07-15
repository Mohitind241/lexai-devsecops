const express = require('express');
const {
  getDashboardStats,
  getUsers,
  deleteUser,
  updateUserRole,
  getAllChats,
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// All admin routes require authentication and admin role
router.use(protect, authorize('admin'));

// @route   GET /api/admin/stats
router.get('/stats', getDashboardStats);

// @route   GET /api/admin/users
router.get('/users', getUsers);

// @route   DELETE /api/admin/users/:id
router.delete('/users/:id', deleteUser);

// @route   PATCH /api/admin/users/:id/role
router.patch('/users/:id/role', updateUserRole);

// @route   GET /api/admin/chats
router.get('/chats', getAllChats);

module.exports = router;
