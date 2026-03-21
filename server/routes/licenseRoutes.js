const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');
const { verifyLicense } = require('../controllers/licenseController');

// ROUTE-SPECIFIC RATE LIMITER: 5 req/min per IP
const verifyLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, 
  max: 5, 
  standardHeaders: true, 
  legacyHeaders: false,
  message: { 
    status: 'access_denied', 
    msg: 'Too many verification attempts (MVC Layer). Please wait 1 minute.' 
  }
});

// Defining the POST /v1/verify endpoint
router.post('/verify', verifyLimiter, verifyLicense);

module.exports = router;
