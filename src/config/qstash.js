const { Client } = require('@upstash/qstash');

const qstashClient = new Client({
  token: process.env.QSTASH_TOKEN,
  baseUrl: process.env.QSTASH_URL || 'https://qstash.upstash.io'
});

module.exports = qstashClient;
