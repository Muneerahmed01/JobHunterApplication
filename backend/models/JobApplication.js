const mongoose = require('mongoose');

const interviewStageSchema = new mongoose.Schema(
  {
    roundName: {
      type: String,
      required: [true, 'Please provide interview round name'],
      trim: true,
    },
    scheduledDate: {
      type: Date,
    },
    status: {
      type: String,
      enum: ['Pending', 'Completed', 'Passed', 'Failed'],
      default: 'Pending',
    },
    notes: {
      type: String,
      trim: true,
    },
  },
  { _id: true }
);

const jobApplicationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    companyName: {
      type: String,
      required: [true, 'Please provide company name'],
      trim: true,
    },
    roleTitle: {
      type: String,
      required: [true, 'Please provide job role or title'],
      trim: true,
    },
    location: {
      type: String,
      trim: true,
      default: 'Remote',
    },
    jobType: {
      type: String,
      enum: ['Internship', 'Full-Time', 'Part-Time', 'Contract', 'Freelance'],
      default: 'Internship',
    },
    status: {
      type: String,
      enum: ['Applied', 'Screening', 'Interview', 'Offer', 'Rejected'],
      default: 'Applied',
    },
    applicationDate: {
      type: Date,
      default: Date.now,
    },
    jobLink: {
      type: String,
      trim: true,
    },
    salaryRange: {
      type: String,
      trim: true,
    },
    notes: {
      type: String,
      trim: true,
    },
    interviews: [interviewStageSchema],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('JobApplication', jobApplicationSchema);