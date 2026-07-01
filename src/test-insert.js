require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Job = require('./models/Job');

const run = async () => {
  await connectDB();
  
  const newJob = new Job({
    jobId: `job_${Date.now()}`,
    status: 'QUEUED',
    progress: 0
  });

  await newJob.save();
  console.log('Test Job inserted:', newJob);
  
  process.exit();
};

run();
