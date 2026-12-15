const express = require('express');
const mongoose = require('mongoose');
const courseRoutes = require('./routes/courses');

const app = express();
app.use(express.json());
app.use('/courses', courseRoutes);
app.use(express.static('public'));

app.use((err, req, res, next) => {
  if (err.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid course ID' });
  }
  if (err.name === 'ValidationError' || err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: err.message });
  }
  res.status(500).json({ message: 'Server error' });
});

async function start(uri) {
  await mongoose.connect(uri);
  return app.listen(5009, '127.0.0.1', () => {
    console.log('Courses server running at http://127.0.0.1:5009');
  });
}

if (require.main === module) {
  start(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/lab9')
    .catch(() => console.log('Start MongoDB or use npm run demo'));
}

module.exports = { app, start };
