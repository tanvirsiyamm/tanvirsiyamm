'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { Queue } = require('./index');

test('empty desk has no next ticket', () => assert.equal(new Queue().callNext(), null));

test('cancelled tickets are skipped', () => {
  const q = new Queue();
  q.close(q.arrive(), 'cancelled');
  const next = q.arrive();
  assert.equal(q.callNext(), next);
});

test('a waiting ticket cannot be completed', () => {
  const q = new Queue();
  assert.throws(() => q.close(q.arrive(), 'completed'));
});

test('closing a waiting ticket cannot release the desk', () => {
  const q = new Queue();
  const first = q.arrive();
  q.callNext();
  q.close(q.arrive(), 'cancelled');
  assert.throws(() => q.callNext(), /occupied/);
  q.close(first, 'completed');
  assert.equal(q.callNext(), null);
  assert.throws(() => q.close(first, 'completed'));
});
