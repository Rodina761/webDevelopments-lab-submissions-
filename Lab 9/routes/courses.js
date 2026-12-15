const express = require('express');
const Course = require('../models/Course');

const router = express.Router();

router.get('/', async (req, res) => {
  const courses = await Course.find();
  res.json(courses);
});

router.get('/:id', async (req, res) => {
  const course = await Course.findById(req.params.id);

  if (!course) {
    return res.status(404).json({ message: 'Course not found' });
  }

  res.json(course);
});

router.post('/', async (req, res) => {
  const { title, description, instructorName, price, category, enrolledStudents } = req.body || {};
  const course = await Course.create({
    title, description, instructorName, price, category, enrolledStudents
  });

  res.status(201).json(course);
});

router.patch('/:id', async (req, res) => {
  const course = await Course.findById(req.params.id);

  if (!course) {
    return res.status(404).json({ message: 'Course not found' });
  }

  const fields = ['title', 'description', 'instructorName', 'price', 'category', 'enrolledStudents'];
  const changes = Object.keys(req.body || {});

  if (changes.length === 0) {
    return res.status(400).json({ message: 'Enter a field to update' });
  }

  for (const field of changes) {
    if (!fields.includes(field)) {
      return res.status(400).json({ message: 'Invalid field' });
    }
    course[field] = req.body[field];
  }

  await course.save();
  res.json(course);
});

router.delete('/:id', async (req, res) => {
  const course = await Course.findByIdAndDelete(req.params.id);

  if (!course) {
    return res.status(404).json({ message: 'Course not found' });
  }

  res.json({ message: 'Course deleted', id: course._id });
});

module.exports = router;
