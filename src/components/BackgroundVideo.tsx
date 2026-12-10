import { useEffect, useRef } from 'react';
import {
  SCRUB_SENSITIVITY,
  computeScrubTargetTime,
  hasPendingSeek,
} from '../utils/videoScrub';

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260826_041744_63efcd78-bf7d-4039-99e2-2461e8a61903.mp4';

export function BackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prevXRef = useRef<number | null>(null);
  const targetTimeRef = useRef<number>(0);
  const isSeekingRef = useRef<boolean>(false);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const video = videoRef.current;
      if (!video) {
        return;
      }

      const currentX = event.clientX;
      if (prevXRef.current === null) {
        prevXRef.current = currentX;
        return;
      }

      const prevX = prevXRef.current;
      prevXRef.current = currentX;

      if (!Number.isFinite(video.duration) || video.duration <= 0) {
        return;
      }

      const nextTarget = computeScrubTargetTime({
        currentTargetTime: targetTimeRef.current,
        prevX,
        currentX,
        viewportWidth: window.innerWidth,
        duration: video.duration,
        sensitivity: SCRUB_SENSITIVITY,
      });

      targetTimeRef.current = nextTarget;

      if (!isSeekingRef.current && hasPendingSeek(video.currentTime, nextTarget)) {
        isSeekingRef.current = true;
        video.currentTime = nextTarget;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (!video) {
      return;
    }
    video.pause();
  };

  const handleSeeked = () => {
    const video = videoRef.current;
    if (!video) {
      isSeekingRef.current = false;
      return;
    }

    if (hasPendingSeek(video.currentTime, targetTimeRef.current)) {
      isSeekingRef.current = true;
      video.currentTime = targetTimeRef.current;
    } else {
      isSeekingRef.current = false;
    }
  };

  return (
    <video
      ref={videoRef}
      src={VIDEO_URL}
      muted
      playsInline
      preload="auto"
      onLoadedMetadata={handleLoadedMetadata}
      onSeeked={handleSeeked}
      aria-hidden="true"
      className="fixed inset-0 z-0 w-full h-full object-cover object-[70%_center] pointer-events-none"
    />
  );
}
