const mongoose = require('mongoose');

const profileRequestSchema = new mongoose.Schema(
  {
    requestNumber: {
      type: String,
      unique: true,
      default: () => {
        const year = new Date().getFullYear();
        const randomDigits = Math.floor(100000 + Math.random() * 900000);
        return `REQ-${year}-${randomDigits}`;
      },
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    currentData: {
      name: String,
      phone: String,
      address: String,
    },
    requestedData: {
      name: { type: String, required: true, trim: true },
      phone: { type: String, default: '', trim: true },
      address: { type: String, default: '', trim: true },
    },
    reason: { type: String, default: '' },
    status: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected'],
      default: 'Pending',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.models.ProfileRequest || mongoose.model('ProfileRequest', profileRequestSchema);