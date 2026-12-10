import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SCRUB_SENSITIVITY,
  clampTime,
  computeScrubTargetTime,
  hasPendingSeek,
} from './videoScrub';

test('clampTime clamps values between 0 and duration', () => {
  assert.equal(clampTime(-2.5, 10), 0);
  assert.equal(clampTime(4.2, 10), 4.2);
  assert.equal(clampTime(15, 10), 10);
  assert.equal(clampTime(3, 0), 0);
  assert.equal(clampTime(NaN, 10), 0);
});

test('computeScrubTargetTime scales horizontal mouse delta by sensitivity and duration', () => {
  const next = computeScrubTargetTime({
    currentTargetTime: 2,
    prevX: 100,
    currentX: 350,
    viewportWidth: 1000,
    duration: 10,
  });
  // delta = 250 -> (250 / 1000) * 0.8 * 10 = +2.0s => 4.0s
  assert.equal(SCRUB_SENSITIVITY, 0.8);
  assert.equal(next, 4);
});

test('computeScrubTargetTime scrubs backward and clamps at boundaries', () => {
  const backClamped = computeScrubTargetTime({
    currentTargetTime: 1,
    prevX: 500,
    currentX: 0,
    viewportWidth: 1000,
    duration: 10,
  });
  assert.equal(backClamped, 0);

  const forwardClamped = computeScrubTargetTime({
    currentTargetTime: 9,
    prevX: 0,
    currentX: 1000,
    viewportWidth: 1000,
    duration: 10,
  });
  assert.equal(forwardClamped, 10);
});

test('hasPendingSeek detects meaningful drift between currentTime and targetTime', () => {
  assert.equal(hasPendingSeek(2.0, 2.0001), false);
  assert.equal(hasPendingSeek(2.0, 2.15), true);
});
