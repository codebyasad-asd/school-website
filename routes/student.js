const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

router.get('/profile', protect, (req, res) => {
  res.render('student/profile', { title: 'Student Profile' });
});

module.exports = router;