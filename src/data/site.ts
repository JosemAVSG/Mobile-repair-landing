// Datos centralizados de la landing. Cambia acá nombre, links y contacto.
export const site = {
  name: 'Fixtra',
  brand: 'JG Labs',
  title: 'Fixtra | Software para servicio técnico',
  description:
    'Órdenes, seguimiento por QR, repuestos, técnicos y facturación para talleres de celulares, computadores y consolas.',
  appUrl: 'https://repair.jglabs.tech',
  loginUrl: 'https://repair.jglabs.tech/login',
  signupUrl: 'https://repair.jglabs.tech/registro',
  // URL absoluta del aviso de privacidad. La app (otro dominio) la usa para enlazar.
  privacyUrl: 'https://fixtra.jglabs.tech/privacidad',
  trialDays: 7,
  contactEmail: 'jmgg.95n@gmail.com',
  // Número en formato internacional sin "+" (ej: 573001234567). Vacío = no se muestra el botón.
  whatsapp: '573114390119',
  ctaLabel: 'Pedir demo',
};

// Estados tal como los nombra la app (StatusBadge.tsx del front)
export const ticketSteps = [
  { label: 'Registrado', tone: 'muted' },
  { label: 'En diagnóstico', tone: 'info' },
  { label: 'En reparación', tone: 'warning' },
  { label: 'Control de calidad', tone: 'info' },
  { label: 'Lista para retiro', tone: 'success' },
] as const;

export const devices = [
  { icon: 'Smartphone', name: 'Celulares', detail: 'iPhone, Samsung, Xiaomi, Motorola' },
  { icon: 'Laptop', name: 'Computadores', detail: 'Portátiles y PC de escritorio' },
  { icon: 'Gamepad2', name: 'Consolas', detail: 'PlayStation, Xbox, Nintendo Switch' },
  { icon: 'Tablet', name: 'Tablets', detail: 'iPad y tablets Android' },
];

export const comparison = [
  {
    situation: 'El cliente pregunta por su equipo',
    before: 'Te llama o te escribe varias veces al día',
    after: 'Escanea el QR del ticket y lo ve por su cuenta',
  },
  {
    situation: 'Encontrar un equipo',
    before: 'Revisar el cuaderno y buscar en los estantes',
    after: 'Buscar por orden, cliente o modelo',
  },
  {
    situation: 'Saber si hay un repuesto',
    before: 'Ir a mirar la caja',
    after: 'Stock al día; con Pro, alertas de faltantes',
  },
  {
    situation: 'Quién está con qué equipo',
    before: 'Preguntar en el taller',
    after: 'Cada orden tiene su técnico asignado',
  },
  {
    situation: 'Cobrar la reparación',
    before: 'Factura a mano o en otro programa',
    after: 'Factura impresa desde la misma orden',
  },
];

export const features = [
  {
    icon: 'ClipboardList',
    title: 'Órdenes con historial',
    text: 'Cada equipo con su falla, cliente, técnico y una línea de tiempo de todo lo que pasó.',
  },
  {
    icon: 'Package',
    title: 'Repuestos e inventario',
    text: 'Entradas, salidas y stock al día en todos los planes. Con Pro, además, alertas de stock bajo y pedidos a tus proveedores por WhatsApp.',
    tag: 'Alertas: Pro',
  },
  {
    icon: 'Users',
    title: 'Técnicos y roles',
    text: 'Usuarios de administrador y de técnico, cada uno con lo que necesita ver.',
  },
  {
    icon: 'Receipt',
    title: 'Facturación y pagos',
    text: 'Imprime la factura, recibe anticipos, elige el método de cobro y deja el comprobante de pago en la misma orden.',
  },
  {
    icon: 'ChartLine',
    title: 'Métricas del taller',
    text: 'Dashboard esencial con equipos activos y entregados. Con Pro, el tablero completo con ingresos, costos y ganancia.',
    tag: 'Completo: Pro',
  },
];

// Módulos del carrusel. plan: 'both' = Básico y Pro, 'pro' = solo Pro.
export const modules = [
  { icon: 'HandCoins', title: 'Anticipos', text: 'Recibe un abono al ingresar el equipo y queda descontado del total al cobrar.', plan: 'both' },
  { icon: 'Wallet', title: 'Métodos de cobro', text: 'Registra cómo te pagó el cliente en cada cobro y mantén tus cierres ordenados.', plan: 'both' },
  { icon: 'FileCheck', title: 'Comprobantes de pago', text: 'Adjunta el comprobante a la orden y mantén el respaldo de cada cobro.', plan: 'both' },
  { icon: 'BellRing', title: 'Alertas de stock', text: 'Te avisa cuando un repuesto se está acabando, antes de quedarte sin él.', plan: 'pro' },
  { icon: 'MessageCircle', title: 'Reposición por WhatsApp', text: 'Arma el pedido de repuestos y envíalo a tus proveedores por WhatsApp.', plan: 'pro' },
  { icon: 'CircuitBoard', title: 'Esquemáticos por modelo', text: 'Guarda esquemáticos y boardview por modelo y ábrelos desde la orden.', plan: 'pro' },
  { icon: 'ChartLine', title: 'Ingresos, costos y ganancia', text: 'El dashboard completo muestra cuánto entra, cuánto cuesta y cuánto ganas.', plan: 'pro' },
] as const;

export const steps = [
  { title: 'Recibes el equipo', text: 'Creas la orden con marca, modelo, falla y datos del cliente.' },
  { title: 'Entregas el ticket', text: 'El cliente se lleva su ticket con el código QR.' },
  { title: 'Diagnosticas y reparas', text: 'El técnico actualiza el estado y descuenta los repuestos.' },
  { title: 'Controlas la calidad', text: 'Revisas el equipo antes de avisar que está listo.' },
  { title: 'Facturas y entregas', text: 'Imprimes la factura, registras el pago y cierras la orden.' },
];

export const faqs = [
  {
    q: '¿Necesito instalar algo?',
    a: 'No. Funciona desde el navegador en computador, tablet o celular.',
  },
  {
    q: '¿Sirve para computadores y consolas, o solo para celulares?',
    a: 'Sirve para cualquier equipo. Registras la marca y el modelo de lo que llegue al mostrador.',
  },
  {
    q: '¿Mis clientes necesitan crear una cuenta?',
    a: 'No. Escanean el QR del ticket y ven el estado de su equipo en una página pública.',
  },
  {
    q: '¿Puedo tener varios técnicos?',
    a: 'Sí. Cada técnico tiene su propio usuario y puedes asignarle órdenes. Básico incluye hasta 3 usuarios (contando al administrador) y Pro hasta 8.',
  },
  {
    q: '¿Puedo usar la marca de mi taller?',
    a: 'Sí. Desde la configuración subes tu logo y eliges el color de tu taller.',
  },
  {
    q: '¿Qué diferencia hay entre Básico y Pro?',
    a: 'Ambos incluyen órdenes, QR, clientes, inventario, anticipos, métodos de cobro y comprobantes. Pro suma hasta 8 técnicos, dashboard completo con ingresos y ganancia, alertas de stock, reposición con pedidos por WhatsApp y esquemáticos por modelo.',
  },
];

// Planes de respaldo: la landing lee el catálogo real de GET /api/billing/planes (ver plans.ts).
// Estos valores solo se usan si el API no responde al compilar; deben coincidir con los del API.
export const plans = [
  {
    id: 'basico',
    name: 'Básico',
    price: 49900,
    priceUsd: 15,
    tagline: 'Para el taller que arranca a ordenarse: reparaciones, clientes e inventario.',
    features: [
      'Hasta 3 técnicos (incluido el administrador)',
      'Reparaciones, clientes e inventario',
      'Anticipos, métodos de cobro y comprobantes de pago',
      'Dashboard esencial',
    ],
    highlighted: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 99900,
    priceUsd: 30,
    tagline: 'Para el taller con equipo: controla tu stock, tus proveedores y lo que ganas.',
    features: [
      'Hasta 8 técnicos (incluido el administrador)',
      'Todo lo del plan Básico',
      'Dashboard completo: ingresos, costos y ganancia',
      'Alertas de stock',
      'Reposición con pedido a proveedores por WhatsApp',
      'Esquemáticos y boardview por modelo',
    ],
    highlighted: true,
  },
] as const;
