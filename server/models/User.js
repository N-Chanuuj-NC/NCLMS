const mongoose = require('mongoose');

<<<<<<< HEAD
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ['student', 'trainer', 'admin'],
        default: 'student',
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});
=======
const userSchema = new mongoose.Schema(
  {
    // Common fields (Admin / Trainer / Student)
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ['student', 'trainer', 'admin'],
      default: 'student',
      index: true,
    },

    // Profile fields (used by Trainer profile, and Admin profile as reference)
    phone: { type: String, default: '', trim: true },
    expertise: { type: String, default: '', trim: true },
    experienceYears: { type: Number, default: 0, min: 0 },
    linkedin: { type: String, default: '', trim: true },
    website: { type: String, default: '', trim: true },
    bio: { type: String, default: '', trim: true },

    // Access control
    isBlocked: { type: Boolean, default: false, index: true },
    blockedReason: { type: String, default: '', trim: true },

    // Activity tracking (for Recent Activity)
    lastLoginAt: { type: Date, default: null },
    lastLoginIp: { type: String, default: '', trim: true },
    lastUserAgent: { type: String, default: '', trim: true },
  },
  {
    timestamps: true,
  }
);
>>>>>>> admin_side

module.exports = mongoose.model('User', userSchema);
