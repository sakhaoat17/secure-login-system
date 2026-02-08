const express = require('express');
const router = express.Router();
const {
  getProfile,
  updateProfile,
  deleteAccount,
  changePassword,
} = require('../controllers/userController');
const { authenticateToken } = require('../middleware/auth');
const {
  validateProfileUpdate,
  handleValidationErrors,
} = require('../middleware/validation');

// All routes in this file are protected
router.use(authenticateToken);

// @route   GET /api/user/profile
// @desc    Get user profile
// @access  Private
router.get('/profile', getProfile);

// @route   PUT /api/user/profile
// @desc    Update user profile
// @access  Private
router.put(
  '/profile',
  validateProfileUpdate,
  handleValidationErrors,
  updateProfile
);

// @route   DELETE /api/user/profile
// @desc    Delete user account
// @access  Private
router.delete('/profile', deleteAccount);

// @route   PUT /api/user/password
// @desc    Change password
// @access  Private
router.put('/password', changePassword);

module.exports = router;
