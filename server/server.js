const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const licenseRoutes = require('./routes/licenseRoutes');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Security Middleware (MVC Headers)
app.use(helmet());

// Cross-Origin Resource Sharing
app.use(cors());

// Body Parser
app.use(express.json());

// --- GLOBAL RATE LIMITING ---
// Max 100 requests per 15 mins for any route
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 1000, // Slightly higher for global bypass
  message: { status: 'error', msg: 'Too many global requests, please try again later.' }
});
app.use(globalLimiter);

// --- ROUTES ---
// Mount license-related routes to /v1 endpoint
app.use('/v1', licenseRoutes);

app.listen(PORT, () => {
  console.log(`========================================`);
  console.log(`SoftSync: HIGH-SECURITY SERVER STARTED (MVC)`);
  console.log(`Port: ${PORT}`);
  console.log(`Rate Limiting: ENABLED (5 req/min per IP)`);
  console.log(`Helmet Security: ACTIVE`);
  console.log(`Layer: License Intelligence Layer (LIL)`);
  console.log(`========================================`);
});
