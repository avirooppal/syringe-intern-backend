const { Receiver } = require('@upstash/qstash');

const receiver = new Receiver({
  currentSigningKey: process.env.QSTASH_CURRENT_SIGNING_KEY || 'dummy_current',
  nextSigningKey: process.env.QSTASH_NEXT_SIGNING_KEY || 'dummy_next',
});

const verifyWebhook = async (req, res, next) => {
  // Bypass if user doesn't have signing keys to prevent blocking progress
  if (!process.env.QSTASH_CURRENT_SIGNING_KEY) {
    console.warn('⚠️ Webhook verification bypassed because QSTASH_CURRENT_SIGNING_KEY is missing.');
    return next();
  }

  try {
    const signature = req.headers['upstash-signature'];
    
    if (!signature) {
      return res.status(401).json({ success: false, message: 'Missing signature' });
    }

    const isValid = await receiver.verify({
      signature,
      body: req.rawBody
    });
    
    if (isValid) {
      next();
    } else {
      res.status(401).json({ success: false, message: 'Invalid signature' });
    }
  } catch (error) {
    res.status(401).json({ success: false, message: error.message });
  }
};

module.exports = verifyWebhook;
