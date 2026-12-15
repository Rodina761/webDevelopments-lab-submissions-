const mongoose = require('mongoose');
const app = require('./app');

const port = process.env.PORT || 5000;
const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/lab10';

async function start() {
  await mongoose.connect(uri);
  app.listen(port, '0.0.0.0', () => console.log('API listening on port', port));
}

start().catch(() => {
  console.error('Could not connect to MongoDB. Check MONGO_URI and the database.');
  process.exit(1);
});
