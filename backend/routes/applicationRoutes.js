const express = require('express');
const router = express.Router();
const {
  createApplication,
  getApplications,
  getApplicationById,
  updateApplication,
  deleteApplication,
  addInterview,
  updateInterview,
  deleteInterview,
  getDashboardStats,
} = require('../controllers/applicationController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, createApplication);
router.get('/', protect, getApplications);
router.get('/stats', protect, getDashboardStats);
router.get('/:id', protect, getApplicationById);
router.put('/:id', protect, updateApplication);
router.delete('/:id', protect, deleteApplication);
router.post('/:id/interviews', protect, addInterview);
router.put('/:id/interviews/:interviewId', protect, updateInterview);
router.delete('/:id/interviews/:interviewId', protect, deleteInterview);

module.exports = router;