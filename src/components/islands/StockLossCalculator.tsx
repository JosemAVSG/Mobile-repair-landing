import { useEffect, useId, useState } from 'react';
import { signupHref, guessCountry } from '@/lib/geo';
import { currentRef } from '@/lib/referral';

interface Props {
  signupUrl: string;
  trialDays: number;
}

const cop = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });

/** Parses a user-typed number; empty, negative or invalid input counts as "not provided". */
const toNumber = (raw: string): number | null => {
  const n = Number(raw.replace(',', '.'));
  return raw.trim() !== '' && Number.isFinite(n) && n >= 0 ? n : null;
};

/** Output is only the user's own inputs multiplied; no default values are shown as facts. */
export default function StockLossCalculator({ signupUrl, trialDays }: Props) {
  const id = useId();
  const [lost, setLost] = useState('');
  const [profit, setProfit] = useState('');
  const [href, setHref] = useState(`${signupUrl}?plan=pro`);

  useEffect(() => {
    let tz: string | undefined;
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch { /* no Intl */ }
    setHref(signupHref(signupUrl, 'pro', guessCountry(tz), currentRef(window.location.search)));
  }, [signupUrl]);

  const lostN = toNumber(lost);
  const profitN = toNumber(profit);
  const monthly = lostN !== null && profitN !== null ? lostN * profitN : null;

  const inputClass = 'mt-2 block min-h-12 w-full rounded-md border border-border bg-bench px-4 text-lg';

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="rounded-lg border border-border bg-surface p-6 sm:p-8 lg:col-span-7">
        <div className="grid gap-6 sm:grid-cols-2">
          <label className="block" htmlFor={`${id}-lost`}>
            <span className="font-semibold">Reparaciones perdidas al mes por falta de repuesto</span>
            <input id={`${id}-lost`} type="number" min="0" step="1" inputMode="numeric" placeholder="Ej: 4" value={lost} onChange={(e) => setLost(e.target.value)} className={inputClass} />
          </label>
          <label className="block" htmlFor={`${id}-profit`}>
            <span className="font-semibold">Ganancia promedio por reparación (COP)</span>
            <input id={`${id}-profit`} type="number" min="0" step="1000" inputMode="numeric" placeholder="Ej: 50000" value={profit} onChange={(e) => setProfit(e.target.value)} className={inputClass} />
          </label>
        </div>
        <p className="mt-4 text-sm text-muted">Los valores de ejemplo son solo una guía de formato: escribe los números de tu taller.</p>
      </div>
      <div className="on-kapton rounded-lg bg-kapton p-6 text-ink sm:p-8 lg:col-span-5">
        <p className="label-mono">Lo que dejarías de ganar</p>
        <p className="mt-3 text-4xl font-extrabold tracking-[-0.02em] sm:text-5xl" aria-live="polite">
          {monthly === null ? '—' : cop.format(monthly)}
        </p>
        <p className="mt-1 text-sm">al mes</p>
        <p className="mt-4 border-t border-ink/20 pt-4 text-sm" aria-live="polite">
          {monthly === null ? 'Completa los dos datos para ver el cálculo.' : `${cop.format(monthly * 12)} al año (el valor mensual por 12).`}
        </p>
        <a
          href={href}
          data-signup-plan="pro"
          className="mt-6 inline-flex min-h-12 items-center justify-center rounded-md bg-ink px-6 font-semibold text-on-dark transition-[filter] duration-[120ms] hover:brightness-125"
        >
          Empezar prueba gratis de {trialDays} días
        </a>
      </div>
    </div>
  );
}
