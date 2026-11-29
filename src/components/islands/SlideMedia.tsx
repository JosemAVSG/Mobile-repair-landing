import { useRef, useState, type ComponentType } from 'react';
import BoardIllustration from './illustrations/BoardIllustration';
import ReceiptIllustration from './illustrations/ReceiptIllustration';
import { IMAGE_BASE_PATH, MEDIA_FIT_CLASS, VIEWER_OPEN_PREFIX } from './constants';
import MediaViewer from './MediaViewer';
import VideoClip from './VideoClip';
import type { IllustrationId, SlideMedia as Media } from './types';

const ILLUSTRATIONS: Record<IllustrationId, ComponentType> = {
  receipt: ReceiptIllustration,
  board: BoardIllustration,
};

export default function SlideMedia({ media, title }: { media: Media; title: string }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  if (media.kind === 'illustration') {
    const Illustration = ILLUSTRATIONS[media.id];
    return <Illustration />;
  }

  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };
  const fit = MEDIA_FIT_CLASS[media.fit ?? (media.kind === 'video' ? 'contain' : 'cover')];

  return (
    <>
      <button
        ref={trigger}
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`${VIEWER_OPEN_PREFIX}${title}`}
        aria-haspopup="dialog"
        className="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-md border border-border bg-bench p-0"
      >
        {media.kind === 'video' ? (
          <VideoClip {...media} fitClass={fit} />
        ) : (
          <img
            src={`${IMAGE_BASE_PATH}/${media.name}.jpg`}
            alt=""
            width={media.width}
            height={media.height}
            loading="lazy"
            decoding="async"
            className={`size-full ${fit}`}
          />
        )}
        <span
          aria-hidden="true"
          className="absolute bottom-2 right-2 grid size-8 place-items-center rounded-md bg-ink text-surface opacity-100 transition-opacity motion-reduce:transition-none [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 group-focus-visible:!opacity-100"
        >
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" /></svg>
        </span>
      </button>
      <MediaViewer media={media} open={open} onClose={close} />
    </>
  );
}
