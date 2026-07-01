const Job = require('../models/Job');
const { JOB_STATUS } = require('../utils/constants');
const logger = require('../utils/logger');

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const processJob = async (jobId) => {
  const job = await Job.findOne({ jobId });
  
  if (!job) {
    throw new Error('Job not found');
  }

  // Task 9.3: Prevent Duplicate Processing
  if (job.status === JOB_STATUS.COMPLETED || job.status === JOB_STATUS.FAILED) {
    logger.warn(`Job ${jobId} already ${job.status}. Skipping.`);
    return;
  }

  // Task 10.2: Transition to PROCESSING
  job.status = JOB_STATUS.PROCESSING;
  job.startedAt = new Date();
  await job.save();
  logger.info(`Job ${jobId} started processing.`);

  try {
    // Task 10.3 & 10.4
    await delay(2000); 
    job.progress = 25; 
    await job.save();
    logger.info(`Job ${jobId} progress: 25%`);

    // Task 10.5
    await delay(2000);
    job.progress = 50; 
    await job.save();
    logger.info(`Job ${jobId} progress: 50%`);

    // Task 10.6
    await delay(2000);
    job.progress = 75; 
    await job.save();
    logger.info(`Job ${jobId} progress: 75%`);

    // Task 10.7: Complete Job
    await delay(2000);
    job.status = JOB_STATUS.COMPLETED;
    job.progress = 100;
    job.completedAt = new Date();
    await job.save();
    logger.info(`Job ${jobId} completed successfully.`);

  } catch (error) {
    job.status = JOB_STATUS.FAILED;
    job.error = error.message;
    await job.save();
    logger.error(`Job ${jobId} failed: ${error.message}`);
  }
};

module.exports = {
  processJob
};
