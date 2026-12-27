'use strict';

function conflicts(slots) {
  const ids = new Set();
  for (const { id, start, end, room, group } of slots) {
    if (!id || ids.has(id) || !room || !group || !Number.isInteger(start) ||
        !Number.isInteger(end) || start < 0 || end > 1440 || start >= end) {
      throw new Error('Invalid slot');
    }
    ids.add(id);
  }
  const result = [];
  for (let i = 0; i < slots.length; i++) {
    const a = slots[i];
    for (let j = i + 1; j < slots.length; j++) {
      const b = slots[j];
      if (a.end <= b.start || b.end <= a.start) continue;
      const reasons = ['room', 'group'].filter(key => a[key] === b[key]);
      if (reasons.length) result.push({ pair: [a.id, b.id], reasons });
    }
  }
  return result;
}

module.exports = { conflicts };

if (require.main === module) {
  const exams = [
    { id: 'Writing', start: 540, end: 600, room: 'A', group: 'Blue' },
    { id: 'Reading', start: 570, end: 630, room: 'B', group: 'Blue' },
    { id: 'Listening', start: 600, end: 630, room: 'B', group: 'Green' }
  ];
  for (const { pair, reasons } of conflicts(exams)) {
    console.log(pair.join(' + '), '=>', reasons.join(', '));
  }
}
