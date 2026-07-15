const express = require('express');
const {
  submitContact,
  getContacts,
  updateContactStatus,
} = require('../controllers/contactController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/contact
router.post('/', submitContact);

// @route   GET /api/contact (Admin only)
router.get('/', protect, authorize('admin'), getContacts);

// @route   PATCH /api/contact/:id/status (Admin only)
router.patch('/:id/status', protect, authorize('admin'), updateContactStatus);

module.exports = router;
