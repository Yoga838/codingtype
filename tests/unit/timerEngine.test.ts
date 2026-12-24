import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createTimerEngine } from '../../src/engines/timerEngine.ts';

describe('timerEngine', () => {
  it('tracks elapsed and remaining time using monotonic clock and resets cleanly', () => {
    let fakeNow = 1000;
    let completedCount = 0;

    const timer = createTimerEngine(
      30,
      {
        onTick: () => {},
        onComplete: () => {
          completedCount++;
        },
      },
      () => fakeNow,
    );

    assert.equal(timer.getElapsedSeconds(), 0);
    assert.equal(timer.getRemainingSeconds(), 30);

    timer.start();
    fakeNow = 11000; // +10s
    assert.equal(timer.getElapsedSeconds(), 10);
    assert.equal(timer.getRemainingSeconds(), 20);

    fakeNow = 45000; // beyond 30s
    assert.equal(timer.getElapsedSeconds(), 30);
    assert.equal(timer.getRemainingSeconds(), 0);
    assert.equal(completedCount, 0); // only fires on interval tick

    timer.reset(60);
    assert.equal(timer.getElapsedSeconds(), 0);
    assert.equal(timer.getRemainingSeconds(), 60);
    timer.stop();
  });

  it('supports count-up mode when duration is null', () => {
    let fakeNow = 500;
    const timer = createTimerEngine(
      null,
      {
        onTick: () => {},
        onComplete: () => {},
      },
      () => fakeNow,
    );

    timer.start();
    fakeNow = 125500; // +125s
    assert.equal(timer.getElapsedSeconds(), 125);
    assert.equal(timer.getRemainingSeconds(), 0);
    timer.stop();
  });
});
