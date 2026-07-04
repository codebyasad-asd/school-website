const mongoose = require('mongoose');

const feeSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  feeType: {
    type: String,
    required: true,
    enum: ['Tuition', 'Examination', 'Transport', 'Hostel', 'Other']
  },
  amount: {
    type: Number,
    required: true
  },
  dueDate: {
    type: Date,
    required: true
  },
  paidDate: {
    type: Date
  },
  status: {
    type: String,
    enum: ['Paid', 'Unpaid', 'Partial'],
    default: 'Unpaid'
  },
  paidAmount: {
    type: Number,
    default: 0
  },
  receiptNumber: {
    type: String
  },
  academicYear: {
    type: String,
    required: true
  },
  month: {
    type: String
  },
  remarks: {
    type: String
  }
});

module.exports = mongoose.model('Fee', feeSchema);