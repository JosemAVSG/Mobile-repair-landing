export interface YearlyPrice {
  /** Total for twelve months with the discount applied. */
  total: number;
  /** The total spread over twelve months. */
  perMonth: number;
}

const round2 = (n: number): number => Math.round((n + Number.EPSILON) * 100) / 100;

/** Yearly price = monthly * 12 * (1 - discount). COP rounds to whole pesos, USD to 2 decimals. */
export function yearlyPrice(monthly: number, discount: number, currency: 'cop' | 'usd'): YearlyPrice {
  const raw = monthly * 12 * (1 - discount);
  if (currency === 'cop') {
    const total = Math.round(raw);
    return { total, perMonth: Math.round(total / 12) };
  }
  const total = round2(raw);
  return { total, perMonth: round2(total / 12) };
}

/** Discount as a whole percentage for display, e.g. 0.05 -> 5. */
export const discountPercent = (discount: number): number => Math.round(discount * 100);
