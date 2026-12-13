const JobApplication = require('../models/JobApplication');

const createApplication = async (req, res) => {
  try {
    const {
      companyName,
      roleTitle,
      location,
      jobType,
      status,
      applicationDate,
      jobLink,
      salaryRange,
      notes,
    } = req.body;

    if (!companyName || !roleTitle) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both companyName and roleTitle',
      });
    }

    const application = await JobApplication.create({
      user: req.user._id,
      companyName,
      roleTitle,
      location,
      jobType,
      status,
      applicationDate,
      jobLink,
      salaryRange,
      notes,
    });

    return res.status(201).json({
      success: true,
      message: 'Job application created successfully',
      data: application,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Server error while creating job application',
      error: error.message,
    });
  }
};

const getApplications = async (req, res) => {
  try {
    const { status, jobType, search } = req.query;

    const query = { user: req.user._id };

    if (status && status !== 'All') {
      query.status = status;
    }

    if (jobType && jobType !== 'All') {
      query.jobType = jobType;
    }

    if (search) {
      query.$or = [
        { companyName: { $regex: search, $options: 'i' } },
        { roleTitle: { $regex: search, $options: 'i' } },
      ];
    }

    const applications = await JobApplication.find(query).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      count: applications.length,
      data: applications,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Server error while fetching job applications',
      error: error.message,
    });
  }
};

const getApplicationById = async (req, res) => {
  try {
    const application = await JobApplication.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Job application not found',
      });
    }

    if (application.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this application',
      });
    }

    return res.status(200).json({
      success: true,
      data: application,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Server error while fetching job application',
      error: error.message,
    });
  }
};

const updateApplication = async (req, res) => {
  try {
    const application = await JobApplication.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Job application not found',
      });
    }

    if (application.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this application',
      });
    }

    const updatedApplication = await JobApplication.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    return res.status(200).json({
      success: true,
      message: 'Job application updated successfully',
      data: updatedApplication,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Server error while updating job application',
      error: error.message,
    });
  }
};

const deleteApplication = async (req, res) => {
  try {
    const application = await JobApplication.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Job application not found',
      });
    }

    if (application.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this application',
      });
    }

    await application.deleteOne();

    return res.status(200).json({
      success: true,
      message: 'Job application deleted successfully',
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Server error while deleting job application',
      error: error.message,
    });
  }
};

const addInterview = async (req, res) => {
  try {
    const { roundName, scheduledDate, status, notes } = req.body;

    if (!roundName) {
      return res.status(400).json({
        success: false,
        message: 'Please provide roundName',
      });
    }

    const application = await JobApplication.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Job application not found',
      });
    }

    if (application.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this application',
      });
    }

    application.interviews.push({
      roundName,
      scheduledDate,
      status,
      notes,
    });

    await application.save();

    return res.status(201).json({
      success: true,
      message: 'Interview round added successfully',
      data: application,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Server error while adding interview round',
      error: error.message,
    });
  }
};

const updateInterview = async (req, res) => {
  try {
    const application = await JobApplication.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Job application not found',
      });
    }

    if (application.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this application',
      });
    }

    const interview = application.interviews.id(req.params.interviewId);

    if (!interview) {
      return res.status(404).json({
        success: false,
        message: 'Interview round not found',
      });
    }

    const { roundName, scheduledDate, status, notes } = req.body;

    if (roundName !== undefined) interview.roundName = roundName;
    if (scheduledDate !== undefined) interview.scheduledDate = scheduledDate;
    if (status !== undefined) interview.status = status;
    if (notes !== undefined) interview.notes = notes;

    await application.save();

    return res.status(200).json({
      success: true,
      message: 'Interview round updated successfully',
      data: application,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Server error while updating interview round',
      error: error.message,
    });
  }
};

const deleteInterview = async (req, res) => {
  try {
    const application = await JobApplication.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Job application not found',
      });
    }

    if (application.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this application',
      });
    }

    const interview = application.interviews.id(req.params.interviewId);

    if (!interview) {
      return res.status(404).json({
        success: false,
        message: 'Interview round not found',
      });
    }

    interview.deleteOne();
    await application.save();

    return res.status(200).json({
      success: true,
      message: 'Interview round deleted successfully',
      data: application,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Server error while deleting interview round',
      error: error.message,
    });
  }
};

const getDashboardStats = async (req, res) => {
  try {
    const applications = await JobApplication.find({ user: req.user._id });

    const totalApplications = applications.length;

    const statusCounts = {
      Applied: 0,
      Interview: 0,
      Offer: 0,
      Rejected: 0,
    };

    let totalInterviews = 0;

    applications.forEach((app) => {
      if (statusCounts[app.status] !== undefined) {
        statusCounts[app.status] += 1;
      }
      if (Array.isArray(app.interviews)) {
        totalInterviews += app.interviews.length;
      }
    });

    return res.status(200).json({
      success: true,
      data: {
        totalApplications,
        statusCounts,
        totalInterviews,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Server error while fetching dashboard statistics',
      error: error.message,
    });
  }
};

module.exports = {
  createApplication,
  getApplications,
  getApplicationById,
  updateApplication,
  deleteApplication,
  addInterview,
  updateInterview,
  deleteInterview,
  getDashboardStats,
};