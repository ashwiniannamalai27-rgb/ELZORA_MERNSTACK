const express = require('express');
const router = express.Router();
const {
  createProfileRequest,
  getMyProfileRequests,
  getAllProfileRequests,
  reviewProfileRequest,
} = require('../controllers/profileRequestController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.post('/', protect, createProfileRequest);
router.get('/my', protect, getMyProfileRequests);
router.get('/', protect, adminOnly, getAllProfileRequests);
router.patch('/:id', protect, adminOnly, reviewProfileRequest);

module.exports = router;