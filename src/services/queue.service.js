const qstashClient = require('../config/qstash');

const buildPayload = (jobId) => {
  return { jobId };
};

const publishJob = async (jobId) => {
  const payload = buildPayload(jobId);
  const webhookUrl = process.env.PUBLIC_WEBHOOK_URL;
  
  if (!webhookUrl) {
    throw new Error('PUBLIC_WEBHOOK_URL is not set in environment variables');
  }

  const res = await qstashClient.publishJSON({
    url: webhookUrl,
    body: payload,
    headers: {
      "Upstash-Forward-Bypass-Tunnel-Reminder": "true"
    }
  });
  
  return res.messageId;
};

const retry = async () => {
  // To be implemented if manual retry logic is required later
};

module.exports = {
  publishJob,
  buildPayload,
  retry
};
