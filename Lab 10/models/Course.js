const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  instructorName: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 0 },
  category: { type: String, required: true, trim: true },
  enrolledStudents: {
    type: Number, default: 0, required: true, min: 0,
    validate: Number.isSafeInteger
  }
}, { versionKey: false, collection: 'courses' });

module.exports = mongoose.model('Course', courseSchema);
