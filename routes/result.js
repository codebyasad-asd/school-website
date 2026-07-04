const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

// This stops the crash and shows a basic results page
router.get('/', protect, (req, res) => {
  res.render('admin/results', { title: 'Results' });
});

module.exports = router;