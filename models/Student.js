const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rollNo: { type: String, required: true, unique: true },
  fatherName: { type: String, required: true },
  class: { type: String, required: true },
  
  // We make these optional (required: false) so the form doesn't crash
  contactNumber: { type: String, required: false },
  address: { type: String, required: false },
  gender: { type: String, required: false },
  dateOfBirth: { type: Date, required: false },
  registrationNumber: { type: String, required: false },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false }
  
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);