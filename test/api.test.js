const test = require('node:test');
const assert = require('node:assert/strict');

const BASE_URL = process.env.API_URL || 'http://localhost:3000';

test('GET /health responde 200 y un objeto JSON', async () => {
  const res = await fetch(`${BASE_URL}/health`);
  assert.equal(res.status, 200);

  const data = await res.json();
  assert.equal(typeof data, 'object');
  assert.notEqual(data, null);
});

test('GET /authors responde 200 y un array', async () => {
  const res = await fetch(`${BASE_URL}/authors`);
  assert.equal(res.status, 200);

  const data = await res.json();
  assert.ok(Array.isArray(data));
});

test('GET /posts responde 200 y un array', async () => {
  const res = await fetch(`${BASE_URL}/posts`);
  assert.equal(res.status, 200);

  const data = await res.json();
  assert.ok(Array.isArray(data));
});
