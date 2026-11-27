const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

const generateOtpCode = () => {
  return crypto.randomInt(100000, 999999).toString();
};

// @desc    Register a new customer & generate OTP
// @route   POST /api/auth/register
exports.registerUser = async (req, res) => {
  try {
    const { name, email, password, phone, address } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Name, email, and password are required' });
    }

    const cleanEmail = email.toLowerCase().trim();
    let user = await User.findOne({ email: cleanEmail });

    if (user && user.isVerified) {
      return res.status(400).json({ success: false, message: 'An account with this email already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);
    const otp = generateOtpCode();
    const otpExpires = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

    if (user && !user.isVerified) {
      user.name = name;
      user.passwordHash = passwordHash;
      user.phone = phone || '';
      user.address = address || '';
      user.otp = otp;
      user.otpExpires = otpExpires;
      await user.save();
    } else {
      user = await User.create({
        name,
        email: cleanEmail,
        passwordHash,
        phone: phone || '',
        address: address || '',
        role: 'customer',
        isVerified: false,
        otp,
        otpExpires,
      });
    }

    console.log(`[ELZORA OTP] Registration OTP for ${cleanEmail}: ${otp}`);

    res.status(200).json({
      success: true,
      otpRequired: true,
      email: cleanEmail,
      name: user.name,
      demoOtp: otp,
      message: 'OTP generated! Enter the 6-digit code to complete registration.',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error during registration', error: error.message });
  }
};

// @desc    Login (Admin logs in directly; Customer receives OTP)
// @route   POST /api/auth/login
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    const cleanEmail = email.toLowerCase().trim();
    const user = await User.findOne({ email: cleanEmail });

    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    // ADMIN: Direct login with email & password only (no OTP)
    if (user.role === 'admin') {
      return res.status(200).json({
        success: true,
        otpRequired: false,
        token: generateToken(user._id, user.role),
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          address: user.address,
          role: user.role,
        },
      });
    }

    // CUSTOMER: Generate 6-digit OTP and require verification
    const otp = generateOtpCode();
    user.otp = otp;
    user.otpExpires = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes
    await user.save();

    console.log(`[ELZORA OTP] Login OTP for ${cleanEmail}: ${otp}`);

    res.status(200).json({
      success: true,
      otpRequired: true,
      email: cleanEmail,
      name: user.name,
      demoOtp: otp,
      message: 'Credentials verified! Enter the 6-digit OTP to continue.',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error during login', error: error.message });
  }
};

// @desc    Verify 6-digit OTP and issue JWT token
// @route   POST /api/auth/verify-otp
exports.verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({ success: false, message: 'Email and 6-digit OTP are required' });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(404).json({ success: false, message: 'User account not found' });
    }

    if (!user.otp || user.otp !== otp.trim()) {
      return res.status(400).json({ success: false, message: 'Invalid OTP code. Please try again.' });
    }

    if (user.otpExpires < new Date()) {
      return res.status(400).json({ success: false, message: 'OTP has expired. Please request a new one.' });
    }

    user.isVerified = true;
    user.otp = null;
    user.otpExpires = null;
    await user.save();

    res.status(200).json({
      success: true,
      token: generateToken(user._id, user.role),
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error verifying OTP', error: error.message });
  }
};

// @desc    Get logged-in user profile
// @route   GET /api/auth/profile
exports.getUserProfile = async (req, res) => {
  res.status(200).json({ success: true, user: req.user });
};