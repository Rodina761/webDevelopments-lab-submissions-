const express = require('express');
const courseRoutes = require('./routes/courses');

const app = express();
app.use(express.json());
app.get("/api/health", (req, res) => res.json({ status: "ok" }));
app.get("/", (req, res) => res.redirect("/api/health"));
app.use('/courses', courseRoutes);

app.use((err, req, res, next) => {
  if (err.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid course ID' });
  }
  if (err.name === 'ValidationError' || err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: err.message });
  }
  res.status(500).json({ message: 'Server error' });
});

module.exports = app;
