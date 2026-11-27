const express = require('express');
const router = express.Router();
const ContactMessage = require('../models/ContactMessage');
const NewsletterSubscriber = require('../models/NewsletterSubscriber');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// @desc    Save contact form submission to MongoDB
// @route   POST /api/contact
router.post('/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ success: false, message: 'All fields are required' });
    }

    const savedMessage = await ContactMessage.create({
      name,
      email,
      subject,
      message,
    });

    res.status(201).json({
      success: true,
      message: 'Message saved to database successfully',
      data: savedMessage,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error saving contact message',
      error: error.message,
    });
  }
});

// @desc    Get all contact messages (Admin only)
// @route   GET /api/contact
router.get('/contact', protect, adminOnly, async (req, res) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, messages });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error fetching contact messages',
      error: error.message,
    });
  }
});

// @desc    Save newsletter subscription to MongoDB
// @route   POST /api/newsletter
router.post('/newsletter', async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ success: false, message: 'Email address is required' });
    }

    const existing = await NewsletterSubscriber.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(200).json({
        success: true,
        message: 'You are already subscribed to the ELZORA newsletter!',
      });
    }

    await NewsletterSubscriber.create({ email });

    res.status(201).json({
      success: true,
      message: 'Thank you for subscribing to ELZORA!',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error subscribing to newsletter',
      error: error.message,
    });
  }
});

// @desc    Get all newsletter subscribers (Admin only)
// @route   GET /api/newsletter
router.get('/newsletter', protect, adminOnly, async (req, res) => {
  try {
    const subscribers = await NewsletterSubscriber.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, subscribers });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error fetching subscribers',
      error: error.message,
    });
  }
});

module.exports = router;