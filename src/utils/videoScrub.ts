export const SCRUB_SENSITIVITY = 0.8;

export function clampTime(time: number, duration: number): number {
  if (!Number.isFinite(duration) || duration <= 0) {
    return 0;
  }
  if (!Number.isFinite(time)) {
    return 0;
  }
  return Math.min(Math.max(time, 0), duration);
}

export function computeScrubTargetTime(params: {
  currentTargetTime: number;
  prevX: number;
  currentX: number;
  viewportWidth: number;
  duration: number;
  sensitivity?: number;
}): number {
  const {
    currentTargetTime,
    prevX,
    currentX,
    viewportWidth,
    duration,
    sensitivity = SCRUB_SENSITIVITY,
  } = params;

  if (!Number.isFinite(duration) || duration <= 0 || viewportWidth <= 0) {
    return 0;
  }

  const delta = currentX - prevX;
  const timeOffset = (delta / viewportWidth) * sensitivity * duration;
  return clampTime(currentTargetTime + timeOffset, duration);
}

export function hasPendingSeek(
  videoCurrentTime: number,
  targetTime: number,
  epsilon = 0.001
): boolean {
  return Math.abs(targetTime - videoCurrentTime) > epsilon;
}
