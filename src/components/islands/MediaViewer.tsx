import { useEffect, useRef } from 'react';
import { IMAGE_BASE_PATH, VIDEO_BASE_PATH, VIEWER_CLOSE_LABEL } from './constants';
import type { ImageMedia, VideoMedia } from './types';

interface Props {
  media: ImageMedia | VideoMedia;
  open: boolean;
  onClose: () => void;
}

/** Native <dialog> viewer: focus trap and Esc come from showModal(); closed (and empty) on the server. */
export default function MediaViewer({ media, open, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (open && !dlg.open) {
      dlg.showModal();
      document.body.style.overflow = 'hidden';
    } else if (!open && dlg.open) {
      dlg.close();
    }
    if (!open) document.body.style.overflow = '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={media.alt}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      className="m-auto max-h-[94vh] max-w-[96vw] overflow-auto rounded-lg border border-border bg-surface p-0 backdrop:bg-graphite/80"
    >
      {open && (
        <div className="relative">
          {/* h-0 + sticky: the button floats over the media and stays visible while scrolling, without taking space. */}
          <div className="sticky top-0 z-10 h-0">
            <button
              type="button"
              autoFocus
              onClick={onClose}
              aria-label={VIEWER_CLOSE_LABEL}
              className="absolute top-3 right-3 grid size-10 cursor-pointer place-items-center rounded-full bg-graphite/80 text-on-dark shadow-lg ring-1 ring-on-dark/30 outline-none backdrop-blur-sm transition-[background-color,transform] duration-150 hover:scale-105 hover:bg-graphite hover:ring-on-dark/60 focus-visible:bg-graphite focus-visible:ring-2 focus-visible:ring-on-dark motion-reduce:transition-none motion-reduce:hover:scale-100">
              <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="2.25" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /></svg>
            </button>
          </div>
          {media.kind === 'image' ? (
            <img
              src={`${IMAGE_BASE_PATH}/${media.name}.jpg`}
              alt={media.alt}
              width={media.width}
              height={media.height}
              className="block h-auto max-w-full"
            />
          ) : (
            <video
              muted
              loop
              playsInline
              autoPlay
              controls
              aria-label={media.alt}
              width={media.width}
              height={media.height}
              className="block h-auto max-h-[90vh] max-w-full"
            >
              <source src={`${VIDEO_BASE_PATH}/${media.name}.webm`} type="video/webm" />
              <source src={`${VIDEO_BASE_PATH}/${media.name}.mp4`} type="video/mp4" />
            </video>
          )}
        </div>
      )}
    </dialog>
  );
}
