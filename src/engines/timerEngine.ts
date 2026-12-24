export interface TimerCallbacks {
  onTick: (remainingSeconds: number, elapsedSeconds: number) => void;
  onComplete: (elapsedSeconds: number) => void;
}

export interface TimerEngine {
  start: () => void;
  stop: () => void;
  reset: (newDurationSeconds?: number | null) => void;
  getElapsedSeconds: () => number;
  getRemainingSeconds: () => number;
  isRunning: () => boolean;
}

export function createTimerEngine(
  durationSeconds: number | null,
  callbacks: TimerCallbacks,
  nowFn: () => number = () => performance.now(),
): TimerEngine {
  let duration: number | null =
    durationSeconds === null ? null : Math.max(1, durationSeconds);
  let startTimeMs: number | null = null;
  let intervalId: ReturnType<typeof setInterval> | null = null;
  let completed = false;

  const getElapsedSeconds = (): number => {
    if (startTimeMs === null) return 0;
    const elapsed = Math.max(0, (nowFn() - startTimeMs) / 1000);
    return duration === null ? elapsed : Math.min(duration, elapsed);
  };

  const getRemainingSeconds = (): number => {
    if (duration === null) return 0;
    return Math.max(0, duration - getElapsedSeconds());
  };

  const clearTimerInterval = (): void => {
    if (intervalId !== null) {
      clearInterval(intervalId);
      intervalId = null;
    }
  };

  const tick = (): void => {
    if (startTimeMs === null || completed) return;
    const elapsed = getElapsedSeconds();
    if (duration === null) {
      callbacks.onTick(0, elapsed);
      return;
    }
    const remaining = Math.max(0, duration - elapsed);
    callbacks.onTick(remaining, elapsed);

    if (remaining <= 0) {
      completed = true;
      clearTimerInterval();
      callbacks.onComplete(duration);
    }
  };

  const start = (): void => {
    if (startTimeMs !== null || completed) return;
    startTimeMs = nowFn();
    intervalId = setInterval(tick, 100);
  };

  const stop = (): void => {
    clearTimerInterval();
  };

  const reset = (newDurationSeconds?: number | null): void => {
    clearTimerInterval();
    if (newDurationSeconds !== undefined) {
      duration =
        newDurationSeconds === null ? null : Math.max(1, newDurationSeconds);
    }
    startTimeMs = null;
    completed = false;
  };

  return {
    start,
    stop,
    reset,
    getElapsedSeconds,
    getRemainingSeconds,
    isRunning: () => startTimeMs !== null && !completed && intervalId !== null,
  };
}
