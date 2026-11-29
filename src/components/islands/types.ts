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
  priceAnnual: number;
  priceUsdAnnual: number;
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
  /** Optional visual: a looping clip or an HTML/CSS illustration. */
  media?: SlideMedia;
}

export type Billing = 'monthly' | 'yearly';

export type PlanKey = 'basico' | 'pro';

export interface PlanComparisonProps {
  plans: readonly PlanSummary[];
  signupUrl: string;
}

export type IllustrationId = 'receipt' | 'board';

/** Short muted clip: files live at public/videos/<name>.{webm,mp4,jpg}. */
export type MediaFit = 'cover' | 'contain';

export interface VideoMedia {
  kind: 'video';
  /** How the media fills the fixed card box. Default: video 'contain', image 'cover' (top-aligned). */
  fit?: MediaFit;
  name: string;
  alt: string;
  width: number;
  height: number;
}

export interface IllustrationMedia {
  kind: 'illustration';
  id: IllustrationId;
}

/** Real app screenshot: files live at public/images/dashboard/<name>.jpg. */
export interface ImageMedia {
  kind: 'image';
  fit?: MediaFit;
  name: string;
  alt: string;
  width: number;
  height: number;
}

export type SlideMedia = VideoMedia | IllustrationMedia | ImageMedia;
