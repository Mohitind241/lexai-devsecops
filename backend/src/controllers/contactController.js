const Contact = require('../models/Contact');
const logger = require('../utils/logger');

/**
 * @route   POST /api/contact
 * @desc    Submit contact form
 * @access  Public
 */
const submitContact = async (req, res, next) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and message are required.',
      });
    }

    const contact = await Contact.create({ name, email, message });

    logger.info(`Contact form submitted by: ${email}`);

    res.status(201).json({
      success: true,
      message: 'Your message has been received. We will get back to you soon.',
      data: { id: contact.id },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/contact
 * @desc    Get all contact submissions
 * @access  Private (Admin only)
 */
const getContacts = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const where = {};

    if (status) {
      where.status = status;
    }

    const offset = (parseInt(page) - 1) * parseInt(limit);

    const { count, rows } = await Contact.findAndCountAll({
      where,
      order: [['created_at', 'DESC']],
      limit: parseInt(limit),
      offset,
    });

    res.json({
      success: true,
      data: {
        contacts: rows,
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
 * @route   PATCH /api/contact/:id/status
 * @desc    Update contact status
 * @access  Private (Admin only)
 */
const updateContactStatus = async (req, res, next) => {
  try {
    const contact = await Contact.findByPk(req.params.id);

    if (!contact) {
      return res.status(404).json({ success: false, message: 'Contact not found.' });
    }

    await contact.update({ status: req.body.status });

    res.json({ success: true, message: 'Status updated.', data: { contact } });
  } catch (error) {
    next(error);
  }
};

module.exports = { submitContact, getContacts, updateContactStatus };
