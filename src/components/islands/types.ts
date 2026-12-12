export type PlanId = 'pro';

export interface ComparisonRow {
  label: string;
  /** Short qualifier shown next to the label (e.g. "Hasta 5"). */
  value?: string;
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
  /** Pre-rendered SVG markup for the icon (generated server-side). */
  iconSvg?: string;
  /** Optional visual: a looping clip or an HTML/CSS illustration. */
  media?: SlideMedia;
}

export type Billing = 'monthly' | 'yearly';

export interface PlanComparisonProps {
  plans: readonly PlanSummary[];
  signupUrl: string;
  /** Link (WhatsApp or mailto) for shops with more than 5 technicians. */
  contactUrl: string;
}

export type IllustrationId = 'receipt';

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
