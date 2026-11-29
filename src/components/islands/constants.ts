import type { ComparisonGroup } from './types';

// Source of truth: what the app does today (see .agents/odd/tasks/planes-basico-pro.md).
export const COMPARISON_GROUPS: readonly ComparisonGroup[] = [
  {
    title: 'Operación del taller',
    rows: [
      { label: 'Órdenes de reparación con historial', basico: true, pro: true },
      { label: 'Seguimiento público por QR con fotos', basico: true, pro: true },
      { label: 'Clientes, marcas y modelos', basico: true, pro: true },
      { label: 'Inventario operativo de repuestos', basico: true, pro: true },
      { label: 'Técnicos con usuario propio', basico: 'Hasta 3', pro: 'Hasta 8', hint: 'Incluye al administrador' },
    ],
  },
  {
    title: 'Cobros',
    rows: [
      { label: 'Anticipos', basico: true, pro: true },
      { label: 'Métodos de cobro', basico: true, pro: true },
      { label: 'Comprobantes de pago', basico: true, pro: true },
      { label: 'Wompi propio del taller', basico: true, pro: true },
      { label: 'Branding de tu taller (logo y color)', basico: true, pro: true },
    ],
  },
  {
    title: 'Control y crecimiento',
    rows: [
      { label: 'Dashboard esencial', basico: true, pro: true },
      { label: 'Dashboard completo: ingresos, costos y ganancia', basico: false, pro: true },
      { label: 'Alertas de stock bajo', basico: false, pro: true },
      { label: 'Reposición: pedido a proveedores por WhatsApp', basico: false, pro: true },
      { label: 'Esquemáticos y boardview por modelo', basico: false, pro: true },
    ],
  },
];

export const CAROUSEL_LABEL = 'Módulos de Fixtra';

/**
 * PLACEHOLDER pending product decision: yearly = monthly * 12 * (1 - ANNUAL_DISCOUNT).
 * The billing API does not support annual billing yet; the yearly view is a price reference only.
 */
export const ANNUAL_DISCOUNT = 2 / 12; // "2 meses gratis" (~16,7 %): paga 10 meses, usa 12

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

export const BOARD_ILLUSTRATION = {
  label: 'Ilustración: esquema simplificado de una placa electrónica con chips y pistas.',
  model: 'MODELO',
};
