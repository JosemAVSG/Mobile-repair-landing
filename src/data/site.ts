// Datos centralizados de la landing. Cambia acá nombre, links y contacto.
export const site = {
  name: 'Fixtri',
  brand: 'JG Labs',
  title: 'Fixtri | Software para servicio técnico',
  description:
    'Órdenes, seguimiento por QR, repuestos, técnicos y facturación para talleres de celulares, computadores y consolas.',
  appUrl: 'https://repair.jglabs.tech',
  loginUrl: 'https://repair.jglabs.tech/login',
  signupUrl: 'https://repair.jglabs.tech/registro',
  // URL absoluta del aviso de privacidad. La app (otro dominio) la usa para enlazar.
  privacyUrl: 'https://fixtri.jglabs.tech/privacidad',
  trialDays: 7,
  // Video de fondo del hero (opcional). Sin valor, el hero no carga ningún video.
  // Para activarlo: sube un clip corto (5-8 s, sin audio, ~1-2 MB) a public/video/ y define src.
  heroVideo: { src: '/video/hero.mp4', poster: '/video/hero.jpg' } as { src: string; webm?: string; poster?: string } | undefined,
  contactEmail: 'soporte.fixtri@gmail.com',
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
  {
    icon: 'ClipboardPlus', title: 'Crea la orden en segundos', text: 'Cliente, equipo, falla y costo de revisión en un solo flujo guiado.', plan: 'both',
    media: { kind: 'video', name: 'crear-orden', width: 720, height: 666, alt: 'Grabación de la pantalla de nueva reparación: se completan los detalles y el costo de revisión.' },
  },
  {
    icon: 'QrCode', title: 'Ticket con código QR', text: 'Imprime el ticket para el cliente y otro para el técnico, en papel de 58 u 80 mm.', plan: 'both',
    media: { kind: 'video', name: 'ticket-qr', width: 560, height: 888, alt: 'Grabación del ticket QR de equipo, con versión para el cliente y para el técnico.' },
  },
  {
    icon: 'BadgeCheck', title: 'Presupuesto aprobado por el cliente', text: 'El cliente abre su QR, ve el presupuesto y lo aprueba desde su celular.', plan: 'both',
    media: { kind: 'video', name: 'presupuesto', width: 600, height: 810, alt: 'Grabación de la página pública de seguimiento donde el cliente aprueba el presupuesto.' },
  },
  {
    icon: 'HandCoins', title: 'Anticipos', text: 'Recibe un abono al ingresar el equipo y queda descontado del total al cobrar.', plan: 'both',
    media: { kind: 'video', name: 'anticipo', width: 1100, height: 432, alt: 'Grabación del registro de un anticipo en el detalle de la orden.' },
  },
  {
    icon: 'Wallet', title: 'Métodos de cobro', text: 'Registra cómo te pagó el cliente en cada cobro y mantén tus cierres ordenados.', plan: 'both',
    media: { kind: 'image', fit: 'cover', name: 'metodos-cobro', width: 800, height: 878, alt: 'Sección Métodos de cobro de Configuración: cuenta de ahorros como método predeterminado, billetera digital y link de pago, cada uno con botones para editar, desactivar o eliminar. Datos de ejemplo.' },
  },
  { icon: 'FileCheck', title: 'Comprobantes de pago', text: 'Adjunta el comprobante a la orden y mantén el respaldo de cada cobro.', plan: 'both', media: { kind: 'illustration', id: 'receipt' } },
  {
    icon: 'BellRing', title: 'Alertas de stock y reposición', text: 'El dashboard te muestra los repuestos con stock bajo o agotado, para que repongas antes de quedarte sin ellos.', plan: 'pro',
    media: { kind: 'image', fit: 'contain', name: 'alertas-reposicion', width: 1000, height: 573, alt: 'Tarjeta Repuestos por reponer del dashboard con cuatro repuestos bajo su mínimo, en naranja los que quedan pocos y en rojo los agotados.' },
  },
  {
    icon: 'MessageCircle', title: 'Reposición por WhatsApp', text: 'Arma el pedido de repuestos y envíalo a tus proveedores por WhatsApp.', plan: 'pro',
    media: { kind: 'image', fit: 'cover', name: 'reposicion-whatsapp', width: 800, height: 691, alt: 'Ventana Reponer inventario: cuatro repuestos bajo su mínimo con la cantidad a pedir y el botón Enviar por WhatsApp al proveedor. Datos de ejemplo.' },
  },
  {
    icon: 'ChartLine', title: 'Dashboard completo', text: 'Ingresos por entrega, costo de repuestos, ganancia y margen del período, en un solo vistazo.', plan: 'pro',
    media: { kind: 'image', fit: 'contain', name: 'dashboard-completo', width: 1200, height: 461, alt: 'Dashboard con tres tarjetas grandes: ganancia con 60% de margen, ingresos por entrega y costo de repuestos, más cuatro contadores de reparaciones y clientes. Datos de ejemplo.' },
  },
  {
    icon: 'ChartPie', title: 'Gráficas de órdenes y movimientos', text: 'Mira cómo se reparten tus órdenes por estado y cómo entran y salen los repuestos de tu inventario.', plan: 'pro',
    media: { kind: 'image', fit: 'contain', name: 'graficas', width: 1200, height: 714, alt: 'Gráfica de dona con las órdenes por estado y gráfica de barras con las entradas y salidas recientes de stock. Datos de ejemplo.' },
  },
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
    a: 'Ambos incluyen órdenes, QR, clientes, inventario, anticipos, métodos de cobro manuales y comprobantes. Pro suma el cobro en línea con tu propia cuenta Wompi, hasta 8 técnicos, dashboard completo con ingresos y ganancia, alertas de stock y reposición con pedidos por WhatsApp.',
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
    priceAnnual: 499000,
    priceUsdAnnual: 150,
    tagline: 'Para el taller que arranca a ordenarse: reparaciones, clientes e inventario.',
    features: [
      'Hasta 3 técnicos (incluido el administrador)',
      'Reparaciones, clientes e inventario',
      'Anticipos, cobros manuales (efectivo, transferencia) y comprobantes de pago',
      'Dashboard esencial',
    ],
    highlighted: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 99900,
    priceUsd: 30,
    priceAnnual: 999000,
    priceUsdAnnual: 300,
    tagline: 'Para el taller que quiere saber cuánto gana, no solo cuánto factura.',
    features: [
      'Hasta 8 técnicos (incluido el administrador)',
      'Todo lo del plan Básico',
      'Sabe cuánto ganas por reparación: ingresos, costo de repuestos y margen',
      'Controla tu inventario de repuestos con alertas de stock bajo',
      'Pide al proveedor en un clic, por WhatsApp',
      'Cobra al aprobar el presupuesto, antes de entregar, con tu propia cuenta Wompi',
    ],
    highlighted: true,
  },
] as const;
