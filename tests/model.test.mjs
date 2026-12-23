import test from 'node:test';
import assert from 'node:assert/strict';
import { appointmentTool } from '../src/model.mjs';

test('availability, booking conflict and cancellation', () => {
  const run = appointmentTool();
  assert.equal(run('availability').length, 3);
  assert.throws(() => run('book', '23:00'));
  const { reference } = run('book', '09:00');
  assert.throws(() => run('book', '09:00'));
  assert.equal(run('availability').length, 2);
  assert.deepEqual(run('cancel', reference), { time: '09:00' });
  assert.throws(() => run('cancel', reference));
  assert.equal(run('availability').length, 3);
});
