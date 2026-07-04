const Student = require('../models/Student');

// GET ALL STUDENTS
exports.getStudents = async (req, res) => {
  try {
    // 1. Fetch all students from MongoDB
    const students = await Student.find().sort({ createdAt: -1 });

    // 2. Send the students data to the "students.ejs" page
    res.render('admin/students', {
      title: 'Manage Students',
      students: students // This is the data being sent to the page
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).send("Internal Server Error");
  }
};

// CREATE NEW STUDENT
exports.createStudent = async (req, res) => {
  try {
    const { name, rollNo, fatherName, class: studentClass } = req.body;
    await Student.create({
      name,
      rollNo,
      fatherName,
      class: studentClass
    });
    // After saving, go back to the list page
    res.redirect('/admin/students');
  } catch (error) {
    console.error('Error creating student:', error);
    res.status(500).send("Error saving student");
  }
};