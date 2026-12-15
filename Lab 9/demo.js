const fs = require('node:fs');
const path = require('node:path');
const mongoose = require('mongoose');
const localMongo = require('./localMongo');
const { start } = require('./server');

async function demo() {
  const folder = path.join(__dirname, '.data');
  fs.mkdirSync(folder, { recursive: true });
  const mongo = await localMongo(folder);
  const server = await start(mongo.getUri('lab9'));
  async function stop() {
    server.close();
    await mongoose.disconnect();
    await mongo.stop({ doCleanup: false });
  }
  process.once('SIGINT', stop);
  process.once('SIGTERM', stop);
}

demo().catch(err => { console.error(err); process.exit(1); });
