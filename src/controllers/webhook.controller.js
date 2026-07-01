const processingService = require('../services/processing.service');
const logger = require('../utils/logger');

const processWebhook = async (req, res, next) => {
  try {
    const { jobId } = req.body;
    logger.webhook(`Received webhook for Job ID: ${jobId}`);
    
    // Process asynchronously so we can return 200 immediately
    processingService.processJob(jobId).catch(err => console.error(`Error processing job ${jobId}:`, err));

    res.status(200).json({ success: true, message: 'Webhook received' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  processWebhook
};
