import assert from 'node:assert/strict';
import test from 'node:test';
import { panGains } from './app.mjs';
test('the endpoints put all gain in one channel', () => {
  assert.deepEqual(panGains(-1, 'equal'), [1, 0]);
  assert.deepEqual(panGains(1, 'linear'), [0, 1]);
});
test('the pan laws differ at center and equal power holds across the interval', () => {
  assert.deepEqual(panGains(0, 'linear'), [.5, .5]);
  for (let i = -100; i <= 100; i++) {
    const [left, right] = panGains(i / 100, 'equal');
    assert.ok(Math.abs(left ** 2 + right ** 2 - 1) < 1e-12);
  }
  assert.throws(() => panGains(2, 'linear'), RangeError);
});
