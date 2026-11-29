export type PlanId = 'basico' | 'pro';

/** Value of a feature in one plan: included, not included, or a short qualifier (e.g. "Hasta 3"). */
export type CellValue = boolean | string;

export interface ComparisonRow {
  label: string;
  basico: CellValue;
  pro: CellValue;
  /** Short helper shown under the label. */
  hint?: string;
}

export interface ComparisonGroup {
  title: string;
  rows: readonly ComparisonRow[];
}

export interface PlanSummary {
  id: string;
  name: string;
  price: number;
  priceUsd: number;
  tagline: string;
  highlighted: boolean;
}

export interface ModuleSlide {
  icon: string;
  title: string;
  text: string;
  plan: 'both' | 'pro';
  /** Pre-rendered SVG markup for the icon (generated server-side). */
  iconSvg?: string;
}

export type Billing = 'monthly' | 'yearly';

export type PlanKey = 'basico' | 'pro';

export interface PlanComparisonProps {
  plans: readonly PlanSummary[];
  signupUrl: string;
}
