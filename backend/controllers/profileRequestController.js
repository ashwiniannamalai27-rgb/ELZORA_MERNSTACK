const ProfileRequest = require('../models/ProfileRequest');
const User = require('../models/User');

// @desc    Customer submits a profile update request
// @route   POST /api/profile-requests
exports.createProfileRequest = async (req, res) => {
  try {
    const { name, phone, address, reason } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ success: false, message: 'Name is required' });
    }

    // Prevent duplicate pending requests from the same user
    const existingPending = await ProfileRequest.findOne({
      userId: req.user._id,
      status: 'Pending',
    });

    if (existingPending) {
      return res.status(400).json({
        success: false,
        message: `You already have a pending request (${existingPending.requestNumber}). Please wait for admin review.`,
      });
    }

    const request = await ProfileRequest.create({
      userId: req.user._id,
      currentData: {
        name: req.user.name,
        phone: req.user.phone || '',
        address: req.user.address || '',
      },
      requestedData: {
        name: name.trim(),
        phone: (phone || '').trim(),
        address: (address || '').trim(),
      },
      reason: (reason || '').trim(),
    });

    res.status(201).json({
      success: true,
      message: 'Profile update request sent to ELZORA Admin for approval.',
      request,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error submitting request', error: error.message });
  }
};

// @desc    Get logged-in customer's own requests
// @route   GET /api/profile-requests/my
exports.getMyProfileRequests = async (req, res) => {
  try {
    const requests = await ProfileRequest.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, requests });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching requests', error: error.message });
  }
};

// @desc    Admin gets all profile update requests (populated with unique user email)
// @route   GET /api/profile-requests
exports.getAllProfileRequests = async (req, res) => {
  try {
    const requests = await ProfileRequest.find()
      .populate('userId', 'name email phone address')
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, requests });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching all requests', error: error.message });
  }
};

// @desc    Admin approves or rejects a profile request (updates exact User by userId)
// @route   PATCH /api/profile-requests/:id
exports.reviewProfileRequest = async (req, res) => {
  try {
    const { status } = req.body; // 'Approved' or 'Rejected'

    if (!['Approved', 'Rejected'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const request = await ProfileRequest.findById(req.params.id);
    if (!request) {
      return res.status(404).json({ success: false, message: 'Request not found' });
    }

    if (request.status !== 'Pending') {
      return res.status(400).json({ success: false, message: 'This request has already been reviewed' });
    }

    // If Approved, update the exact User document using the unique userId
    if (status === 'Approved') {
      await User.findByIdAndUpdate(request.userId, {
        name: request.requestedData.name,
        phone: request.requestedData.phone,
        address: request.requestedData.address,
      });
    }

    request.status = status;
    await request.save();

    res.status(200).json({
      success: true,
      message: `Request ${request.requestNumber} ${status.toLowerCase()}!`,
      request,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error reviewing request', error: error.message });
  }
};