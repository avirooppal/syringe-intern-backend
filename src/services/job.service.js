const Job = require('../models/Job');
const queueService = require('./queue.service');
const { JOB_STATUS } = require('../utils/constants');

const createJob = async () => {
  const jobId = `job_${Date.now()}`;
  const newJob = new Job({
    jobId,
    status: JOB_STATUS.QUEUED,
    progress: 0
  });
  await newJob.save();

  try {
    const messageId = await queueService.publishJob(jobId);
    newJob.qstashMessageId = messageId;
    await newJob.save();
  } catch (error) {
    console.error('Failed to publish to QStash:', error.message);
    newJob.status = JOB_STATUS.FAILED;
    newJob.error = 'Failed to publish to queue';
    await newJob.save();
  }

  return newJob;
};

module.exports = {
  createJob
};
