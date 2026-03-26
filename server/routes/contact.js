const express = require('express');
const { body, validationResult } = require('express-validator');

const router = express.Router();

// Contact form submission
router.post('/', [
  body('name').trim().isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters'),
  body('email').isEmail().normalizeEmail().withMessage('Please enter a valid email'),
  body('phone').optional().trim().isLength({ min: 10 }),
  body('company').optional().trim().isLength({ max: 100 }),
  body('subject').trim().isLength({ min: 5, max: 200 }).withMessage('Subject must be between 5 and 200 characters'),
  body('message').trim().isLength({ min: 10, max: 1000 }).withMessage('Message must be between 10 and 1000 characters'),
  body('serviceType').optional().isIn(['air', 'land', 'sea', 'general']),
  body('language').isIn(['en', 'ru', 'am']).withMessage('Invalid language selection')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, phone, company, subject, message, serviceType, language } = req.body;

    // Here you would typically save to database and/or send email
    // For now, we'll just return success
    console.log('Contact form submission:', {
      name,
      email,
      phone,
      company,
      subject,
      message,
      serviceType,
      language,
      timestamp: new Date()
    });

    res.status(200).json({
      message: 'Thank you for your message. We will get back to you soon!',
      success: true
    });

  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({ message: 'Server error while processing contact form' });
  }
});

// Quote request
router.post('/quote', [
  body('name').trim().isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters'),
  body('email').isEmail().normalizeEmail().withMessage('Please enter a valid email'),
  body('phone').trim().isLength({ min: 10 }).withMessage('Please enter a valid phone number'),
  body('company').optional().trim().isLength({ max: 100 }),
  body('serviceType').isIn(['air', 'land', 'sea']).withMessage('Please select a valid service type'),
  body('origin').trim().isLength({ min: 2, max: 100 }).withMessage('Origin must be between 2 and 100 characters'),
  body('destination').trim().isLength({ min: 2, max: 100 }).withMessage('Destination must be between 2 and 100 characters'),
  body('cargoType').trim().isLength({ min: 2, max: 100 }).withMessage('Cargo type must be between 2 and 100 characters'),
  body('weight').isNumeric().withMessage('Weight must be a number'),
  body('dimensions').optional().trim(),
  body('specialRequirements').optional().trim().isLength({ max: 500 }),
  body('language').isIn(['en', 'ru', 'am']).withMessage('Invalid language selection')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      name, email, phone, company, serviceType, origin, destination,
      cargoType, weight, dimensions, specialRequirements, language
    } = req.body;

    // Here you would typically save to database and/or send email
    console.log('Quote request:', {
      name,
      email,
      phone,
      company,
      serviceType,
      origin,
      destination,
      cargoType,
      weight,
      dimensions,
      specialRequirements,
      language,
      timestamp: new Date()
    });

    res.status(200).json({
      message: 'Thank you for your quote request. We will provide you with a detailed quote within 24 hours.',
      success: true
    });

  } catch (error) {
    console.error('Quote request error:', error);
    res.status(500).json({ message: 'Server error while processing quote request' });
  }
});

module.exports = router; 