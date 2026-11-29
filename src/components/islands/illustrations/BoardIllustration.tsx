import IllustrationFrame from './IllustrationFrame';
import { BOARD_ILLUSTRATION } from '../constants';

export default function BoardIllustration() {
  const t = BOARD_ILLUSTRATION;
  return (
    <IllustrationFrame label={t.label}>
      <svg viewBox="0 0 240 150" className="w-full text-ink" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="8" y="8" width="224" height="134" rx="8" className="text-muted" />
        <rect x="26" y="24" width="52" height="40" rx="2" />
        <rect x="96" y="52" width="46" height="46" rx="2" className="text-kapton-ink" />
        <rect x="164" y="24" width="48" height="24" rx="2" />
        <rect x="30" y="92" width="34" height="34" rx="2" />
        <path d="M78 44h36V52M142 75h22V48M96 82H64V92M119 98v28h60M164 36h-22" className="ill-trace text-kapton-ink" />
        <circle cx="187" cy="112" r="6" />
        <circle cx="210" cy="112" r="3" />
        <text x="26" y="20" fontSize="7" fill="currentColor" stroke="none" fontFamily="IBM Plex Mono, monospace">{t.model}</text>
      </svg>
    </IllustrationFrame>
  );
}
