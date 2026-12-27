'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { conflicts } = require('./index');
const a = { id: 'A', start: 30, end: 60, room: '1', group: 'X' };
const b = { ...a, id: 'B' };

test('adjacent exams are allowed', () => {
  assert.deepEqual(conflicts([a, { ...b, start: 60, end: 90 }]), []);
});

test('one pair can conflict on both resources', () => {
  assert.deepEqual(conflicts([a, b]), [{ pair: ['A', 'B'], reasons: ['room', 'group'] }]);
});

test('nested times in different rooms still conflict for one group', () => {
  assert.deepEqual(conflicts([a, { ...b, start: 40, end: 50, room: '2' }])[0].reasons, ['group']);
});

test('rejects empty slots and duplicate IDs', () => {
  assert.throws(() => conflicts([{ ...a, end: 30 }]));
  assert.throws(() => conflicts([a, a]));
});
