// =======================================================
// GUÍA RÁPIDA:
// - Cada producto ya tiene tus links REALES de Mercado Libre (meli.la/...).
// - Galería de hasta 3 fotos por producto: edita el arreglo `imagenes: [...]`.
//   La primera foto es la portada de la tarjeta; las demás salen en la vista rápida.
//   (Las fotos que aún no pongas en img/ se ocultan o muestran un placeholder limpio.)
// - Para ocultar un producto sin borrarlo: cambia enStock: true -> false
// - Categorías: 'Guitarras', 'Pedales', 'Audio y sonido',
//   'Cables y accesorios', 'Tecnología y PC'
// =======================================================

const productos = [
  {
    nombre: 'Squier Telecaster (Varias gamas y colores)',
    categoria: 'Guitarras',
    precio: 700550,
    imagenes: ['img/telecaster-1.jpg', 'img/telecaster-2.jpg', 'img/telecaster-3.jpg'],
    etiqueta: 'La uso en vivo',
    nota: 'He tocado en vivo con la Squier Telecaster y responde súper bien en afinación y comodidad. Aquí tienes varias gamas desde la Debut hasta la Affinity (el precio varía según serie y color).',
    enStock: false,
    destacado: true,
    envio: 'Envío local',
    opciones: [
      { texto: 'Debut Telecaster · Roja (5.0★)', precio: 700550, envio: 'Con cupón', url: 'https://meli.la/34aohrS' },
      { texto: 'Bullet Telecaster · Brown Sunburst (4.8★)', precio: 829000, envio: 'Con cupón', url: 'https://meli.la/28RLpmN' },
      { texto: 'Debut Collection · Negro satinado (4.8★)', precio: 864900, envio: 'Con cupón', url: 'https://meli.la/1kRWkRS' },
      { texto: 'Debut Telecaster · Dakota Red (4.9★)', precio: 864900, envio: 'Con cupón', url: 'https://meli.la/1Dw4L2M' },
      { texto: 'Debut Telecaster · 2-Color Sunburst', precio: 1064000, envio: 'Con cupón', url: 'https://meli.la/2nctcAb' },
      { texto: 'FMT SH · Crimson Red (4.0★)', precio: 1154000, envio: 'Con cupón', url: 'https://meli.la/2cfmx2K' },
      { texto: 'Sonic Telecaster · Black Arce (4.8★)', precio: 1159900, envio: 'Con cupón', url: 'https://meli.la/2kgHNTe' },
      { texto: 'Affinity · 3-Color Sunburst Arce (4.9★)', precio: 1443900, envio: 'Con cupón', url: 'https://meli.la/2r8MfS6' },
      { texto: 'Affinity · Blanca Olímpica (4.9★)', precio: 1486900, envio: 'Con cupón', url: 'https://meli.la/1rw5Aqs' },
      { texto: 'Affinity · Olympic White (2 años)', precio: 2190000, envio: 'Con cupón', url: 'https://meli.la/1qvyx2P' }
    ]
  },
  {
    nombre: 'Squier Stratocaster HT (3 gamas)',
    categoria: 'Guitarras',
    precio: 968990,
    imagenes: ['img/strat-1.jpg', 'img/strat-2.jpg', 'img/strat-3.jpg'],
    etiqueta: 'La uso en vivo · Hardtail',
    nota: 'Tres gamas distintas de Stratocaster con puente fijo (HT): Sonic (la más popular), Debut HSS (con humbucker en el puente) y Mini (escala más compacta).',
    enStock: true,
    destacado: true,
    envio: 'Local e internacional',
    opciones: [
      { texto: 'Sonic Stratocaster HT · Roja (4.9★)', precio: 968990, envio: 'Envío local · con cupón', url: 'https://meli.la/17U8ZCJ' },
      { texto: 'Debut Stratocaster HT HSS · Negra', precio: 860000, envio: 'Internacional · con cupón', url: 'https://meli.la/29LLxun' },
      { texto: 'Mini Stratocaster HT · Negra', precio: 988961, envio: 'Con cupón', url: 'https://meli.la/1DxEafh' }
    ]
  },
  {
    nombre: 'Pedal Booster Mosky BP Booster Mini',
    categoria: 'Pedales',
    precio: 88868,
    imagenes: ['img/booster-1.jpg', 'img/booster-2.jpg', 'img/booster-3.jpg'],
    etiqueta: 'Lo uso en vivo · True Bypass',
    nota: 'Compacto, analógico y true bypass. Lo uso en vivo para levantar solos o darle más cuerpo al sonido limpio sin ocupar casi espacio.',
    enStock: false,
    destacado: true,
    envio: 'Envío gratis internacional',
    opciones: [
      { texto: 'BP Booster Mini · 41% OFF (4.6★)', precio: 88868, envio: 'Internacional', url: 'https://meli.la/2W7wVaD' },
      { texto: 'Mini BP Booster Clean · 37% OFF', precio: 110347, envio: 'Internacional · con cupón', url: 'https://meli.la/2kdM5dZ' },
      { texto: 'BP Booster True Bypass Black', precio: 121649, envio: 'Internacional · con cupón', url: 'https://meli.la/2ztZckS' },
      { texto: 'BP Booster True Bypass Black (Alt)', precio: 130858, envio: 'Internacional · con cupón', url: 'https://meli.la/1xqY5Um' },
      { texto: 'BP Booster M1-241203', precio: 155218, envio: 'Internacional · con cupón', url: 'https://meli.la/2YwpX7j' },
      { texto: 'BP Booster M1-211205', precio: 155218, envio: 'Internacional · con cupón', url: 'https://meli.la/2RhvCss' },
      { texto: 'BP Booster · Color Black 2', precio: 245609, envio: 'Internacional · con cupón', url: 'https://meli.la/2tJRGyP' }
    ]
  },
  {
    nombre: 'Pedal Wah-Wah para Guitarra (Joyo / Xh)',
    categoria: 'Pedales',
    precio: 207112,
    imagenes: ['img/wah-1.jpg', 'img/wah-2.jpg', 'img/wah-3.jpg'],
    etiqueta: 'Wah y volumen',
    nota: 'Pedal compacto con efecto Wah-Wah y control firme bajo el pie. Opciones más económicas disponibles en Mercado Libre.',
    enStock: false,
    destacado: true,
    envio: 'Envío internacional',
    opciones: [
      { texto: 'Joyo Wah Rojo (4.4★ · 14 opiniones)', precio: 207112, envio: 'Internacional · con cupón', url: 'https://meli.la/2jr3fDq' },
      { texto: 'Xh Wah-Wah 2 en 1', precio: 248504, envio: 'Con cupón', url: 'https://meli.la/2vx2EzP' }
      // Cuando tengas el link del Joyo Multimode Wah-II local ($322.663), quita //:
      // ,{ texto: 'Joyo Multimode Wah-II Local (4.7★)', precio: 322663, envio: 'Envío local · con cupón', url: 'https://meli.la/TU-LINK' }
    ]
  },
  {
    nombre: 'Monitor AOC 27" Full HD IPS 120Hz 1ms',
    categoria: 'Tecnología y PC',
    precio: 355000,
    imagenes: ['img/monitor-1.jpg', 'img/monitor-2.jpg', 'img/monitor-3.jpg'],
    etiqueta: 'Lo uso en mi PC · Más vendido',
    nota: 'Es el que uso todos los días en mi PC. Buena fluidez y espacio cómodo de 27 pulgadas para trabajar con dos ventanas abiertas.',
    enStock: false,
    destacado: true,
    envio: 'Envío local',
    opciones: [
      { texto: 'Más vendido · 4.9★ (389 opiniones)', precio: 355000, envio: 'Con cupón', url: 'https://meli.la/1ke8mAp' },
      { texto: 'Montaje VESA · 54% OFF', precio: 379999, envio: 'Con cupón', url: 'https://meli.la/2c6Rizw' }
    ]
  },
  {
    nombre: 'Micrófono Dinámico Maono PD100X / PD100XS (USB y XLR)',
    categoria: 'Audio y sonido',
    precio: 213702,
    imagenes: ['img/maono-1.jpg', 'img/maono-2.jpg', 'img/maono-3.jpg'],
    etiqueta: 'Con el que grabo',
    nota: 'Es el micrófono dinámico que uso en casa para grabar videos. Capta la voz de frente reduciendo el eco y el ruido del cuarto. Disponible con base pequeña o brazo articulado.',
    enStock: false,
    destacado: true,
    envio: 'Envío gratis internacional',
    opciones: [
      { texto: 'PD100X · Con base pequeña', precio: 213702, envio: 'Internacional USA · con cupón', url: 'https://meli.la/1zkJo2m' },
      { texto: 'PD100XS · Con brazo articulado (5.0★)', precio: 258297, envio: 'Internacional · con cupón', url: 'https://meli.la/1SxLeHz' }
    ]
  },
  // Listos para activar cambiando enStock: false -> true cuando agregues su link meli.la:
  {
    nombre: 'Pedalera M-Vave Tank-G (Verde)',
    categoria: 'Pedales',
    precio: 212502,
    imagenes: ['img/tank-g.jpg'],
    etiqueta: 'La uso en vivo',
    nota: 'Metálica, con salida de audífonos, XLR y USB-C para grabar directo.',
    enStock: false,
    destacado: true,
    envio: 'Envío internacional',
    opciones: [
      { texto: 'Verde · Envío internacional', precio: 212502, envio: 'Internacional', url: '#' }
    ]
  },
  {
    nombre: 'Audífonos KZ EDX Pro (Negro sin micrófono)',
    categoria: 'Audio y sonido',
    precio: 31912,
    imagenes: ['img/kz-edx-pro.jpg'],
    etiqueta: 'Más vendido',
    nota: 'Ideales como monitoreo in-ear económico en vivo o para escuchar música.',
    enStock: false,
    destacado: false,
    envio: 'Envío local',
    opciones: [
      { texto: 'Negro sin micrófono', precio: 31912, envio: 'Envío local', url: '#' }
    ]
  }
];
