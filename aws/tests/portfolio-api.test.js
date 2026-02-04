const test = require('node:test');
const assert = require('node:assert/strict');

const { normalizePath } = require('../dist/handlers/portfolio-api');

test('normalizePath strips stage prefix from rawPath', () => {
  const result = normalizePath('/Prod/api/profile', 'Prod');
  assert.equal(result, '/api/profile');
});

test('normalizePath leaves rawPath unchanged when stage missing', () => {
  const result = normalizePath('/api/profile', undefined);
  assert.equal(result, '/api/profile');
});

test('normalizePath leaves rawPath unchanged when stage does not match', () => {
  const result = normalizePath('/api/profile', 'Prod');
  assert.equal(result, '/api/profile');
});
