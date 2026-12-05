const express = require('express');
const router = express.Router();
const {
  createJob,
  getJobs,
  getJobById,
  updateJob,
  deleteJob,
  addInterviewStage,
} = require('../controllers/jobController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.route('/').post(createJob).get(getJobs);
router.route('/:id').get(getJobById).put(updateJob).delete(deleteJob);
router.route('/:id/interviews').post(addInterviewStage);

module.exports = router;