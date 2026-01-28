const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
<<<<<<< HEAD
=======
const { protect } = require('../middleware/auth');
>>>>>>> admin_side

// @route   POST api/auth/register
// @desc    Register user
// @access  Public
router.post('/register', authController.register);

// @route   POST api/auth/login
// @desc    Authenticate user & get token
// @access  Public
router.post('/login', authController.login);

<<<<<<< HEAD
=======
// @route   POST api/auth/logout
// @desc    Log logout activity (token is still stateless)
// @access  Private
router.post('/logout', protect, authController.logout);

>>>>>>> admin_side
module.exports = router;
