export type Currency = 'cop' | 'usd';

export const MONTHS_PER_YEAR = 12;
/** Annual billing: the customer pays 10 months and uses 12 ("2 meses gratis"). */
export const ANNUAL_MONTHS_CHARGED = 10;
export const FREE_MONTHS = MONTHS_PER_YEAR - ANNUAL_MONTHS_CHARGED;

export interface YearlyPrice {
  /** What is charged once a year. */
  total: number;
  /** The total spread over twelve months. */
  perMonth: number;
}

const round2 = (n: number): number => Math.round((n + Number.EPSILON) * 100) / 100;
const roundFor = (n: number, currency: Currency): number => (currency === 'cop' ? Math.round(n) : round2(n));

/** Fallback annual price when the API does not send one: monthly x ANNUAL_MONTHS_CHARGED. */
export const annualFromMonthly = (monthly: number, currency: Currency): number =>
  roundFor(monthly * ANNUAL_MONTHS_CHARGED, currency);

/** Annual price shown to the customer: the API's value when present and valid, else the shared rule. */
export function yearlyPrice(monthly: number, currency: Currency, annual?: number | null): YearlyPrice {
  const total = annual != null && annual > 0 ? roundFor(annual, currency) : annualFromMonthly(monthly, currency);
  return { total, perMonth: roundFor(total / MONTHS_PER_YEAR, currency) };
}

/** Saving label, derived from the 10-of-12 rule (e.g. "2 meses gratis"). */
export const freeMonthsLabel = (): string => `${FREE_MONTHS} ${FREE_MONTHS === 1 ? 'mes gratis' : 'meses gratis'}`;
