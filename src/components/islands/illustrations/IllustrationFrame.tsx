import type { ReactNode } from 'react';

interface Props {
  label: string;
  children: ReactNode;
}

/** Shared frame: fixed aspect ratio (no layout shift), decorative content hidden from AT, one text label. */
export default function IllustrationFrame({ label, children }: Props) {
  return (
    <div
      role="img"
      aria-label={label}
      className="relative grid aspect-[4/3] w-full place-items-center overflow-hidden rounded-md border border-border bg-bench p-4"
    >
      <div aria-hidden="true" className="w-full">
        {children}
      </div>
    </div>
  );
}
