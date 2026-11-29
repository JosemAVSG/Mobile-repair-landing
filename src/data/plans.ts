import { plans as fallbackPlans } from './site';
import { annualFromMonthly } from '../lib/billing';

// Si el API todavía no informa precioUsd (backend sin actualizar), se usa el de respaldo del mismo plan.
const fallbackUsd = (id: string): number => fallbackPlans.find((f) => f.id === id)?.priceUsd ?? 0;

export interface Plan {
  id: string;
  name: string;
  price: number;
  /** Precio mensual en USD (se paga en USDT fuera de Colombia). */
  priceUsd: number;
  /** Precio anual en COP (2 meses gratis). */
  priceAnnual: number;
  /** Precio anual en USD. */
  priceUsdAnnual: number;
  tagline: string;
  features: readonly string[];
  highlighted: boolean;
}

interface ApiPlan {
  plan: string;
  nombre: string;
  descripcion?: string | null;
  precioCop: number;
  precioUsd?: number | null;
  precioCopAnual?: number | null;
  precioUsdAnual?: number | null;
  features: string[];
  destacado: boolean;
}

// URL del backend. En el deploy se define PUBLIC_API_URL; si no, se usa la del API publicado.
const API_URL = import.meta.env.PUBLIC_API_URL ?? 'https://reparaciones-api.onrender.com';

/**
 * Planes y precios desde GET /api/billing/planes (fuente única, compartida con la app).
 * Se resuelve al compilar la landing; si el API no responde, se usan los valores de site.ts.
 */
export async function getPlans(): Promise<readonly Plan[]> {
  try {
    const res = await fetch(`${API_URL}/api/billing/planes`, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const body = await res.json();
    const list: ApiPlan[] = body?.data ?? body;
    if (!Array.isArray(list) || list.length === 0) throw new Error('catálogo vacío');
    return list.map((p) => {
      const priceUsd = p.precioUsd ?? fallbackUsd(p.plan.toLowerCase());
      return {
        id: p.plan.toLowerCase(),
        name: p.nombre,
        price: p.precioCop,
        priceUsd,
        // Si el API aún no informa el anual, se aplica la regla compartida (mensual x 10).
        priceAnnual: p.precioCopAnual ?? annualFromMonthly(p.precioCop, 'cop'),
        priceUsdAnnual: p.precioUsdAnual ?? annualFromMonthly(priceUsd, 'usd'),
        tagline: p.descripcion ?? '',
        features: p.features,
        highlighted: p.destacado,
      };
    });
  } catch (e) {
    console.warn(`[plans] usando precios de respaldo: ${(e as Error).message}`);
    return fallbackPlans;
  }
}
