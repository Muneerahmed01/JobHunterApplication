const JobApplication = require('../models/JobApplication');

// @desc    Create a new job application
// @route   POST /api/jobs
// @access  Private
const createJob = async (req, res) => {
  try {
    const job = await JobApplication.create({
      ...req.body,
      user: req.user._id,
    });

    return res.status(201).json({
      success: true,
      message: 'Job application created successfully',
      data: job,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message || 'Failed to create job application',
    });
  }
};

// @desc    Get all job applications for logged-in user (with optional status & search filters)
// @route   GET /api/jobs
// @access  Private
const getJobs = async (req, res) => {
  try {
    const query = { user: req.user._id };

    if (req.query.status) {
      query.status = req.query.status;
    }

    if (req.query.search) {
      const regex = new RegExp(req.query.search, 'i');
      query.$or = [{ companyName: regex }, { roleTitle: regex }];
    }

    const jobs = await JobApplication.find(query).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: jobs.length,
      data: jobs,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch job applications',
    });
  }
};

// @desc    Get single job application by ID
// @route   GET /api/jobs/:id
// @access  Private
const getJobById = async (req, res) => {
  try {
    const job = await JobApplication.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job application not found',
      });
    }

    if (job.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this job application',
      });
    }

    return res.status(200).json({
      success: true,
      data: job,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: 'Invalid job ID or error fetching job',
    });
  }
};

// @desc    Update a job application
// @route   PUT /api/jobs/:id
// @access  Private
const updateJob = async (req, res) => {
  try {
    const job = await JobApplication.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job application not found',
      });
    }

    if (job.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this job application',
      });
    }

    const updatedJob = await JobApplication.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    return res.status(200).json({
      success: true,
      message: 'Job application updated successfully',
      data: updatedJob,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message || 'Failed to update job application',
    });
  }
};

// @desc    Delete a job application
// @route   DELETE /api/jobs/:id
// @access  Private
const deleteJob = async (req, res) => {
  try {
    const job = await JobApplication.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job application not found',
      });
    }

    if (job.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this job application',
      });
    }

    await job.deleteOne();

    return res.status(200).json({
      success: true,
      message: 'Job application deleted successfully',
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: 'Invalid job ID or error deleting job',
    });
  }
};

// @desc    Add an interview stage to a job application
// @route   POST /api/jobs/:id/interviews
// @access  Private
const addInterviewStage = async (req, res) => {
  try {
    const job = await JobApplication.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job application not found',
      });
    }

    if (job.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to modify this job application',
      });
    }

    job.interviews.push(req.body);
    await job.save();

    return res.status(201).json({
      success: true,
      message: 'Interview stage added successfully',
      data: job,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message || 'Failed to add interview stage',
    });
  }
};

module.exports = {
  createJob,
  getJobs,
  getJobById,
  updateJob,
  deleteJob,
  addInterviewStage,
};