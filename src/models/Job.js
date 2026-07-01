const mongoose = require('mongoose');
const { JOB_STATUS } = require('../utils/constants');

const jobSchema = new mongoose.Schema(
  {
    jobId: { type: String, required: true, unique: true },
    qstashMessageId: { type: String, unique: true, sparse: true },
    status: {
      type: String,
      enum: Object.values(JOB_STATUS),
      default: JOB_STATUS.PENDING,
      index: true
    },
    progress: { type: Number, default: 0 },
    error: { type: String },
    startedAt: { type: Date },
    completedAt: { type: Date }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Job', jobSchema);
