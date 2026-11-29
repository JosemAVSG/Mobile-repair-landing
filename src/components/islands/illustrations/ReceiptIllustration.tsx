import IllustrationFrame from './IllustrationFrame';
import { RECEIPT_ILLUSTRATION } from '../constants';

export default function ReceiptIllustration() {
  const t = RECEIPT_ILLUSTRATION;
  return (
    <IllustrationFrame label={t.label}>
      <div className="flex items-center gap-4 font-mono text-[0.6875rem]">
        <div className="w-[38%] shrink-0 rounded-sm border border-border bg-surface p-2.5">
          <div className="mb-2 h-1.5 w-2/3 rounded-full bg-border" />
          <div className="mb-1.5 h-1 w-full rounded-full bg-border" />
          <div className="mb-1.5 h-1 w-5/6 rounded-full bg-border" />
          <div className="mb-3 h-1 w-3/4 rounded-full bg-border" />
          <div className="h-2 w-1/2 rounded-full bg-subtle" />
        </div>
        <div className="flex flex-1 flex-col gap-2">
          <p className="text-muted">{t.caption}</p>
          <span className="ill-pulse rounded-sm bg-success px-2 py-1.5 text-center font-semibold text-surface">{t.approve}</span>
          <span className="rounded-sm border border-danger px-2 py-1.5 text-center font-semibold text-danger">{t.reject}</span>
        </div>
      </div>
    </IllustrationFrame>
  );
}
