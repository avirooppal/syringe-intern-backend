const Job = require('../models/Job');

const getJobById = async (jobId) => {
  return await Job.findOne({ jobId });
};

module.exports = {
  getJobById
};
