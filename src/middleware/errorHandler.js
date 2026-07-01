const logger = require('../utils/logger');

const errorHandler = (err, req, res, next) => {
  // Handle JSON parse errors for malformed requests (Task 2.2)
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ success: false, message: 'Bad Request: Malformed JSON' });
  }

  logger.error(err.message, { stack: err.stack });
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
};

module.exports = errorHandler;
