const test = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const { once } = require('node:events');
const { app } = require('../server');
const localMongo = require('../localMongo');

test('Course management API', async t => {
  const mongo = await localMongo();
  const uri = mongo.getUri('lab9_test');
  const server = app.listen(0, '127.0.0.1');
  t.after(async () => {
    server.close();
    await mongoose.disconnect();
    await mongo.stop();
  });
  await once(server, 'listening');
  await mongoose.connect(uri);
  const base = 'http://127.0.0.1:' + server.address().port + '/courses';
  async function request(method, suffix, status, body) {
    const res = await fetch(base + suffix, {
      method, headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    const result = await res.json();
    console.log(method, '/courses' + suffix, res.status, result);
    assert.equal(res.status, status);
    return result;
  }
  const sample = { title: 'Express Basics', description: 'Build a REST API',
    instructorName: 'Sara Ali', price: 350, category: 'Web Development' };
  assert.deepEqual(await request('GET', '', 200), []);
  await request('POST', '', 400, { ...sample, title: ' ' });
  const course = await request('POST', '', 201, sample);
  assert.deepEqual(course, { ...sample, enrolledStudents: 0, _id: course._id });
  const id = '/' + course._id;
  assert.deepEqual(await request('GET', '', 200), [course]);
  assert.deepEqual(await request('GET', id, 200), course);
  await request('PATCH', id, 400, { price: -1 });
  await request('PATCH', id, 400, { enrolledStudents: 1.5 });
  const updated = await request('PATCH', id, 200, { price: 275 });
  assert.deepEqual(updated, { ...course, price: 275 });
  await mongoose.disconnect();
  await mongoose.connect(uri);
  assert.deepEqual(await request('GET', id, 200), updated);
  await request('GET', '/abc', 400);
  assert.equal((await request('DELETE', id, 200)).id, course._id);
  await request('GET', id, 404);
  await request('PATCH', id, 404, { price: 300 });
  await request('DELETE', id, 404);
  assert.deepEqual(await request('GET', '', 200), []);
});
