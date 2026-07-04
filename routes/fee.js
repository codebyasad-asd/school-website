const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

// This stops the crash and shows a basic fee page
router.get('/', protect, (req, res) => {
  res.render('admin/fees', { title: 'Fees' });
});

module.exports = router;