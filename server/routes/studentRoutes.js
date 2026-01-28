const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const { protect, studentOnly } = require('../middleware/auth');

// All student endpoints require auth + student role
router.use(protect, studentOnly);

// @route   GET api/student/courses (For CourseLibrary.jsx)
router.get('/courses', studentController.getAllCourses);

// @route   GET api/student/enrolled (For StudentHome.jsx)
router.get('/enrolled', studentController.getEnrolledCourses);

// @route   POST api/student/enroll (For CourseDetails.jsx)
router.post('/enroll', studentController.enrollInCourse);

// @route   GET api/student/lessons/:id (For LessonViewer.jsx)
router.get('/lessons/:id', studentController.getLessonContent);

// @route   POST api/student/feedback (For StudentFeedback.jsx)
router.post('/feedback', studentController.submitFeedback);

// @route   PUT api/student/profile (For ProfileSettings.jsx)
router.put('/profile', studentController.updateProfile);

module.exports = router;
