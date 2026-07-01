const jobService = require('../services/job.service');
const pollingService = require('../services/polling.service');

const createJob = async (req, res, next) => {
  try {
    const job = await jobService.createJob();
    res.status(201).json({ success: true, data: { jobId: job.jobId, status: job.status } });
  } catch (error) {
    next(error);
  }
};

const getJobStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ success: false, message: 'Job ID is required' });
    }
    const job = await pollingService.getJobById(id);
    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }
    res.json({ success: true, data: job });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createJob,
  getJobStatus
};
