// Textos del sitio. Para cambiar un plan o una pregunta, se toca acá.

const WHATSAPP = '59894331117';
export const wa = (texto?: string) =>
  `https://wa.me/${WHATSAPP}` + (texto ? `?text=${encodeURIComponent(texto)}` : '');

export const WA_CONSULTA = wa('¡Hola! Quiero consultar por una página web.');
export const WA_BOCETO = wa('¡Hola! Quiero pedir el boceto gratis de mi página web.');

export const INSTAGRAM = 'https://www.instagram.com/andamio.web/';

// Panel de clientes (repo AndamioPanel, en Cloudflare). Si se vacía, el botón
// "Iniciar sesión" de /soporte queda desactivado.
export const PANEL_URL = 'https://panel.andamioweb.com';

// En el mismo orden en que aparecen las secciones en la home.
export const NAV = [
  { href: '/#caso', label: 'Casos' },
  { href: '/#planes', label: 'Planes' },
  { href: '/#proceso', label: 'Cómo trabajamos' },
  { href: '/#faq', label: 'Preguntas' },
  { href: '/soporte', label: 'Área de clientes' },
];

// `dibujo` elige la ilustración animada de cada tarjeta (ver Beneficios.tsx).
export type Beneficio = { dibujo: 'diseno' | 'celular' | 'whatsapp' | 'soporte'; titulo: string; texto: string };

export const BENEFICIOS: Beneficio[] = [
  { dibujo: 'diseno', titulo: 'Con tu marca', texto: 'Tus colores, tu logo y tus fotos sobre una base probada, rápida y lista en días.' },
  { dibujo: 'celular', titulo: 'Primero el celular', texto: 'La mayoría de tus clientes te va a ver desde el teléfono.' },
  { dibujo: 'whatsapp', titulo: 'WhatsApp integrado', texto: 'Consultas y pedidos que llegan directo a tu WhatsApp.' },
  { dibujo: 'soporte', titulo: 'Cambios incluidos', texto: 'Pedís los cambios del mes desde tu área de clientes y seguís cada pedido.' },
];

// Planes con cuota mensual, sin pago inicial. Precios en pesos uruguayos.
// `destacado` lleva el borde de luz.
export type Plan = {
  nombre: string;
  icono: 'landing' | 'tienda';
  precio: number;
  bajada: string;
  items: string[];
  destacado?: boolean;
};

export const PLANES: Plan[] = [
  {
    nombre: 'Web Básica',
    icono: 'landing',
    precio: 990,
    bajada: 'Para presentar tu negocio en una sola página.',
    items: [
      'Una página con todas tus secciones',
      'Botón de WhatsApp y mapa de ubicación',
      'Dirección tunegocio.andamioweb.com, o tu dominio si ya tenés',
      '1 cambio por mes',
      'Hosting y soporte incluidos',
    ],
  },
  {
    nombre: 'Tienda online',
    icono: 'tienda',
    precio: 1490,
    bajada: 'Para vender y cobrar online las 24 horas.',
    destacado: true,
    items: [
      'Hasta 50 productos',
      'Cobro con tarjeta por Mercado Pago, directo a tu cuenta',
      'Stock que se descuenta solo con cada venta',
      'Panel para productos, stock y pedidos',
      'Cupones de descuento y zonas de envío',
      'Dominio .com propio incluido, a tu nombre',
      'IA que arma la ficha con tu foto y precio, y te manda un reporte mensual de ventas',
      '1 cambio por mes',
    ],
  },
];

// Las condiciones que hacen posible "sin inversión inicial". Van arriba de los planes.
export const CONDICIONES = [
  { titulo: 'Sin pago inicial', texto: 'El boceto y la construcción no se cobran. Empezás a pagar el mes en que publicamos tu web.' },
  { titulo: 'Mínimo 6 meses', texto: 'Después cancelás cuando quieras, avisando con 30 días.' },
  { titulo: 'El dominio es tuyo', texto: 'Se registra a tu nombre. Si un día te vas, te lo llevás.' },
  { titulo: 'Podés quedarte con la web', texto: 'Desde el mes 12 la comprás con un pago único y pasa a ser 100 % tuya.' },
];

// Lo que trae cualquier plan, sin costo extra.
export const INCLUIDO = [
  'Hosting rápido y seguro (HTTPS)',
  'Soporte desde tu área de clientes',
  'Diseño pensado primero para el celular',
  'Boceto gratis antes de empezar',
];

// Agregado con IA: la tercera tarjeta de Planes. Vive en el panel de la tienda
// (lo usa el dueño, no sus clientes), así que se suma solo a la Tienda online.
// El piloto es el panel de Lupa Ecoart. `proximamente` muestra la etiqueta mientras no esté listo.
export const ASISTENTE_IA = {
  nombre: 'Asistente con IA',
  precio: 390,
  bajada: 'Un asistente en tu panel que te ayuda a manejar tu tienda.',
  sumadoA: 'Sumado a la cuota de la Tienda online',
  proximamente: false,
  items: [
    'Pedís cambios escribiendo, como "subí 10 % los cuadernos"',
    'Nada se aplica sin que lo confirmes',
    'Te arma el mensaje de WhatsApp para cada pedido',
    'Te escribe las descripciones de tus productos',
    'Te resume cómo viene la tienda',
  ],
};

export const OTROS_AGREGADOS = [
  'Más productos: $490 por mes cada 50',
  'Cambios extra',
  'Reservas de turnos',
  'Sistemas a medida',
  'Correos con tu dominio',
  'Diseño de logo',
];

// Trabajos de la sección Casos. Para sacar uno, se borra su bloque entero.
// Las capturas están en public/casos. Cada vista tiene dos: `src` para la
// ventana de escritorio (todas las de un caso con la misma proporción,
// `proporcion`) y `movil` para el celular (390x797: lo que queda de una
// pantalla de 390x844 debajo de la barra de estado). `barraMovil` es el color
// de arriba de esa captura, que continúa en la barra de estado dibujada.
export type Caso = {
  nombre: string;
  tipo: string;
  rubro: string; // a qué se dedica el negocio; todos los casos se presentan igual
  texto: string;
  puntos: string[];
  enlace?: { href: string; texto: string };
  barra: string; // lo que dice la barra del navegador dibujado
  fondo: string;
  proporcion: string;
  capturas: { nombre: string; src: string; alt: string; movil: string; barraMovil: string }[];
  nota: string;
};

export const CASOS: Caso[] = [
  {
    nombre: 'Lupa Ecoart',
    tipo: 'Tienda online',
    rubro: 'Papelería',
    texto: 'Tienda online de papelería, corte láser y productos reciclables. Construimos el catálogo, el carrito y un panel propio para que la dueña maneje todo desde el celular.',
    puntos: [
      'Catálogo con buscador, categorías y filtro de precio.',
      'Stock sincronizado: nadie compra algo que no hay.',
      'Checkout con transferencia, WhatsApp, cupones y envío.',
      'Panel para cargar productos, fotos, stock y pedidos.',
    ],
    enlace: { href: 'https://lupaecoart.site', texto: 'Visitar lupaecoart.site' },
    barra: 'lupaecoart.site',
    fondo: '#E6EBB1',
    proporcion: '1280 / 672',
    capturas: [
      { nombre: 'La tienda', src: '/casos/lupa-tienda.webp', alt: 'Portada de la tienda de Lupa Ecoart con sus productos destacados', movil: '/casos/lupa-tienda-cel.webp', barraMovil: '#FFFFFF' },
      { nombre: 'Un producto', src: '/casos/lupa-producto.webp', alt: 'Ficha de un producto en la tienda de Lupa Ecoart, con medidas y botón de compra', movil: '/casos/lupa-producto-cel.webp', barraMovil: '#FFFFFF' },
      { nombre: 'El panel', src: '/casos/lupa-panel.webp', alt: 'Panel de Lupa Ecoart para manejar productos y stock', movil: '/casos/lupa-panel-cel.webp', barraMovil: '#8F9B2F' },
    ],
    nota: 'Capturas de la demo, con productos de ejemplo.',
  },
  {
    nombre: 'Pc Fix',
    tipo: 'Web + sistema a medida',
    rubro: 'Servicio técnico',
    texto: 'Servicio técnico de PC y notebooks en Montevideo. Construimos la web y un sistema para llevar las reparaciones: el taller carga cada orden y cada cliente sigue su equipo desde el celular.',
    puntos: [
      'Web con servicios, agenda y pedido de cotización.',
      'Panel interno con las órdenes de reparación y su estado.',
      'Seguimiento online: el cliente consulta su equipo con un código.',
      'Constancias con firma en pantalla, listas en PDF.',
    ],
    barra: 'Pc Fix',
    fondo: '#DCE7FF',
    proporcion: '1280 / 800',
    capturas: [
      { nombre: 'La web', src: '/casos/pcfix-inicio.webp', alt: 'Portada del sitio de Pc Fix, servicio técnico de computadoras', movil: '/casos/pcfix-web-cel.webp', barraMovil: '#FFFFFF' },
      { nombre: 'El panel', src: '/casos/pcfix-panel.webp', alt: 'Panel de Pc Fix con las órdenes de reparación y su estado', movil: '/casos/pcfix-panel-cel.webp', barraMovil: '#FFFFFF' },
      { nombre: 'El seguimiento', src: '/casos/pcfix-seguimiento.webp', alt: 'Seguimiento de una reparación en Pc Fix, con el historial paso a paso', movil: '/casos/pcfix-seguimiento-cel.webp', barraMovil: '#FFFFFF' },
    ],
    nota: 'Capturas con datos de ejemplo.',
  },
];

// Capítulos del video de la sección Demo (segundo en que empieza cada parte).
export const DEMO_CAPITULOS = [
  { titulo: 'Tu tienda', segundo: 12.7 },
  { titulo: 'Compras', segundo: 56 },
  { titulo: 'Pedidos', segundo: 90.5 },
  { titulo: 'Soporte', segundo: 110.4 },
  { titulo: 'En el celular', segundo: 181 },
];

export const PROCESO = [
  { titulo: 'Charlamos', texto: 'Por WhatsApp, videollamada o en persona. Nos contás qué hacés y qué querés mostrar o vender.' },
  { titulo: 'Boceto gratis', texto: 'En 24 a 48 horas te mostramos la primera vista de tu página. Sin costo y sin compromiso.' },
  { titulo: 'Elegís tu plan', texto: 'Con el boceto a la vista, elegís el plan que te sirve. Todavía no pagás nada.' },
  { titulo: 'Construcción', texto: 'Armamos la web, cargamos tu contenido y la ajustamos con tus comentarios.' },
  { titulo: 'Publicamos', texto: 'Tu web sale online y recién ahí empezás a pagar la cuota. Los cambios los pedís desde tu panel.' },
];

export const FAQ = [
  {
    p: '¿Tengo que pagar algo para empezar?',
    r: 'No. El boceto y la construcción no se cobran. Empezás a pagar la cuota el mes en que publicamos tu web.',
  },
  {
    p: '¿Qué incluye la cuota mensual?',
    r: 'El hosting, la seguridad, el soporte desde tu área de clientes y los cambios de tu plan cada mes. En la Tienda online también el dominio .com.',
  },
  {
    p: '¿Puedo cancelar cuando quiera?',
    r: 'El mínimo es de 6 meses. Después cancelás cuando quieras, avisando con 30 días de anticipación.',
  },
  {
    p: '¿De quién es el dominio? ¿Y la web?',
    r: 'El dominio siempre se registra a tu nombre. La web es parte del servicio mientras pagás la cuota, y desde el mes 12 podés comprarla con un pago único para que sea 100 % tuya.',
  },
  {
    p: '¿Cómo se paga?',
    r: 'Por mes, con débito automático de Mercado Pago o por transferencia bancaria.',
  },
  {
    p: '¿Las ventas de mi tienda pagan comisión?',
    r: 'A nosotros no. Los cobros entran directo a tu cuenta de Mercado Pago y solo pagás lo que cobra Mercado Pago.',
  },
  {
    p: '¿La IA puede cambiar cosas de mi tienda sola?',
    r: 'No. Te propone el cambio y solo se aplica cuando tocás Confirmar. Tus clientes no hablan con la IA: es una herramienta para vos, dentro de tu panel.',
  },
  {
    p: '¿Trabajan con negocios de todo Uruguay?',
    r: 'Sí. Todo el proceso se puede hacer a distancia, por WhatsApp y videollamada.',
  },
];
