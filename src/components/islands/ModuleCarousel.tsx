import { useCallback, useEffect, useRef, useState } from 'react';
import { CAROUSEL_LABEL } from './constants';
import SlideMedia from './SlideMedia';
import type { ModuleSlide } from './types';

interface Props {
  slides: readonly ModuleSlide[];
}

export default function ModuleCarousel({ slides }: Props) {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  const goTo = useCallback((i: number) => {
    const el = track.current;
    const child = el?.children[i] as HTMLElement | undefined;
    if (!el || !child) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: child.offsetLeft - el.offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
  }, []);

  // Keep the active dot in sync with manual scrolling / swiping.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const first = el.children[0] as HTMLElement | undefined;
      if (!first) return;
      const step = (el.children[1] as HTMLElement | undefined)?.offsetLeft ?? first.offsetWidth;
      setIndex(Math.min(slides.length - 1, Math.round(el.scrollLeft / Math.max(1, step - first.offsetLeft))));
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [slides.length]);

  return (
    <div role="region" aria-roledescription="carrusel" aria-label={CAROUSEL_LABEL}>
      <ul
        ref={track}
        tabIndex={0}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:thin]"
      >
        {slides.map((s, i) => (
          <li
            key={s.title}
            aria-roledescription="diapositiva"
            aria-label={`${i + 1} de ${slides.length}`}
            className={`flex w-[85%] shrink-0 snap-start flex-col rounded-lg border border-border bg-surface p-6 sm:w-[24rem]`}
          >
            <div className="flex items-start justify-between gap-3">
              <span className="text-kapton-ink" dangerouslySetInnerHTML={{ __html: s.iconSvg ?? '' }} />
              <span
                className={`label-mono rounded-sm border px-2 py-0.5 ${s.plan === 'pro' ? 'border-kapton-ink text-kapton-ink' : 'border-border text-muted'}`}
              >
                {s.plan === 'pro' ? 'Solo Pro' : 'Básico y Pro'}
              </span>
            </div>
            {s.media && (
              <div className="mt-5">
                <SlideMedia media={s.media} title={s.title} />
              </div>
            )}
            <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
          </li>
        ))}
      </ul>
      <div className="mt-2 flex items-center justify-between gap-4">
        <div className="flex gap-1" aria-hidden="true">
          {slides.map((s, i) => (
            <span key={s.title} className={`h-1.5 rounded-full transition-[width,background-color] duration-150 motion-reduce:transition-none ${i === index ? 'w-6 bg-ink' : 'w-1.5 bg-border'}`} />
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => goTo(Math.max(0, index - 1))}
            disabled={index === 0}
            aria-label="Módulo anterior"
            className="grid size-11 place-items-center rounded-md border-2 border-ink text-ink disabled:opacity-30"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button
            type="button"
            onClick={() => goTo(Math.min(slides.length - 1, index + 1))}
            disabled={index === slides.length - 1}
            aria-label="Módulo siguiente"
            className="grid size-11 place-items-center rounded-md border-2 border-ink text-ink disabled:opacity-30"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}
