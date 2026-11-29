import { useEffect, useRef, useState } from 'react';
import { VIDEO_BASE_PATH, VIDEO_VISIBLE_RATIO } from './constants';
import type { VideoMedia } from './types';

/**
 * Muted looping clip. Loads nothing until visible (preload="none"), plays only while at least
 * VIDEO_VISIBLE_RATIO of it is on screen, and falls back to the poster with reduced motion or on error.
 */
export default function VideoClip({ name, alt, width, height, fitClass }: VideoMedia & { fitClass: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [still, setStill] = useState(false);
  const poster = `${VIDEO_BASE_PATH}/${name}.jpg`;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStill(true);
      return;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: VIDEO_VISIBLE_RATIO },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const box = `size-full ${fitClass}`;

  if (still) {
    return <img src={poster} alt="" width={width} height={height} loading="lazy" className={box} />;
  }
  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      width={width}
      height={height}
      onError={() => setStill(true)}
      className={box}
    >
      <source src={`${VIDEO_BASE_PATH}/${name}.webm`} type="video/webm" />
      <source src={`${VIDEO_BASE_PATH}/${name}.mp4`} type="video/mp4" />
    </video>
  );
}
