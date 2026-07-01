const express = require('express');
const router = express.Router();
const webhookController = require('../controllers/webhook.controller');
const verifyWebhook = require('../middleware/verifyWebhook');

router.post('/process', verifyWebhook, webhookController.processWebhook);

module.exports = router;
