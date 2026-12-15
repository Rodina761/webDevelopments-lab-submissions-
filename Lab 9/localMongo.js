const { MongoMemoryServer } = require('mongodb-memory-server-core');
const path = require('node:path');

module.exports = function localMongo(dbPath) {
  return MongoMemoryServer.create({
    binary: {
      version: '7.0.24',
      downloadDir: path.join(__dirname, 'node_modules/.cache/mongodb-binaries')
    },
    instance: { dbPath, storageEngine: 'wiredTiger' }
  });
};
