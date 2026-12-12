import type { ComparisonGroup } from './types';

// Source of truth: what the app does today (single plan; see the plan catalog in src/data/site.ts).
export const INCLUDED_GROUPS: readonly ComparisonGroup[] = [
  {
    title: 'Operación del taller',
    rows: [
      { label: 'Órdenes de reparación con historial' },
      { label: 'Seguimiento público por QR con fotos' },
      { label: 'Clientes, marcas y modelos' },
      { label: 'Inventario operativo de repuestos' },
      { label: 'Técnicos con usuario propio', value: 'Hasta 5 (incluye al administrador)' },
    ],
  },
  {
    title: 'Cobros',
    rows: [
      { label: 'Anticipos' },
      { label: 'Métodos de cobro' },
      { label: 'Comprobantes de pago' },
      { label: 'Cobra al aprobar el presupuesto con tu propia cuenta Wompi' },
      { label: 'Branding de tu taller (logo y color)' },
    ],
  },
  {
    title: 'Control y crecimiento',
    rows: [
      { label: 'Dashboard del taller' },
      { label: 'Sabe cuánto ganas por reparación (ingresos, costo de repuestos y margen)' },
      { label: 'Alertas de stock bajo' },
      { label: 'Pide al proveedor por WhatsApp en un clic' },
    ],
  },
];

export const CAROUSEL_LABEL = 'Módulos de Fixtri';

export const CURRENCY_OPTIONS = [
  { value: 'cop', label: 'COP · pesos' },
  { value: 'usd', label: 'USD · dólares' },
];

export const IMAGE_BASE_PATH = '/images/dashboard';
export const VIDEO_BASE_PATH = '/videos';
/** Fraction of a clip that must be on screen before it plays. */
export const VIDEO_VISIBLE_RATIO = 0.6;

export const MEDIA_FIT_CLASS = {
  cover: 'object-cover object-top',
  contain: 'object-contain',
} as const;
export const VIEWER_CLOSE_LABEL = 'Cerrar';
export const VIEWER_OPEN_PREFIX = 'Ampliar: ';

// Illustrative placeholders only; none of this is real data.
export const RECEIPT_ILLUSTRATION = {
  label: 'Ilustración: la foto de un comprobante de pago con los botones aprobar y rechazar.',
  caption: 'Comprobante recibido',
  approve: 'Aprobar',
  reject: 'Rechazar',
};
