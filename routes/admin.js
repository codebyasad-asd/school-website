const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');

// Import Controllers (The brains that handle data)
const studentController = require('../controllers/studentController');
const feeController = require('../controllers/feeController');
const resultController = require('../controllers/resultController');

// --- DASHBOARD ---
router.get('/dashboard', protect, authorize('admin'), (req, res) => {
  res.render('admin/dashboard', { title: 'Admin Dashboard' });
});

// --- STUDENT ROUTES ---
// 1. Show the list of students (This calls the controller to get data from MongoDB)
router.get('/students', protect, authorize('admin'), studentController.getStudents);

// 2. Show the "Add Student" form page
router.get('/students/add', protect, authorize('admin'), (req, res) => {
  res.render('admin/add-student', { title: 'Add New Student' });
});

// 3. Handle the "Save" button when you submit the student form
router.post('/students', protect, authorize('admin'), studentController.createStudent);


// --- FEE ROUTES ---
// 1. Show fee list
router.get('/fees', protect, authorize('admin'), (req, res) => {
  res.render('admin/fees', { title: 'Manage Fees' });
});

// 2. Show "Add Fee" form
router.get('/fees/add', protect, authorize('admin'), (req, res) => {
  res.render('admin/add-fee', { title: 'Add New Fee' });
});


// --- RESULT ROUTES ---
// 1. Show result list
router.get('/results', protect, authorize('admin'), (req, res) => {
  res.render('admin/results', { title: 'Manage Results' });
});

// 2. Show "Add Result" form
router.get('/results/add', protect, authorize('admin'), (req, res) => {
  res.render('admin/add-result', { title: 'Add New Result' });
});

module.exports = router;