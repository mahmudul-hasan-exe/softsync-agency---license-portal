// CONTROLLER: Handle license verification logic
const verifyLicense = (req, res) => {
  const { package_name, secret_key } = req.body;

  console.log(`[MVC-VERIFY] Processing request for: ${package_name}`);

  // Business Logic: Check validity (Mock implementation for production)
  const isValid = secret_key === 'TOP_SECRET' && package_name === 'com.softsync.agency';

  if (isValid) {
    return res.json({
      status: 'active',
      msg: 'License verified successfully via SoftSync MVC Layer.',
      server_time: new Date().toISOString()
    });
  }

  return res.status(401).json({
    status: 'expired',
    msg: 'Unauthorized execution: Invalid secret or unregistered bundle.',
    distribution: 'fraud_detected'
  });
};

module.exports = {
  verifyLicense
};
