const catalogoEl = document.getElementById('catalogo');
const destacadosEl = document.getElementById('destacados');
const filtrosBtns = document.querySelectorAll('.filtros button');
const ordenSelect = document.getElementById('orden');
const buscadorInput = document.getElementById('buscador');

let categoriaActual = 'todo';

function slugify(texto) {
  return (texto || '')
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function formatoCOP(valor) {
  return '$' + Number(valor || 0).toLocaleString('es-CO');
}

function obtenerImagenes(p) {
  if (Array.isArray(p.imagenes) && p.imagenes.length > 0) {
    return p.imagenes.filter(Boolean).slice(0, 3);
  }
  if (p.imagen && !p.imagen.includes('example.com')) {
    return [p.imagen];
  }
  return [];
}

function obtenerOpciones(p) {
  if (Array.isArray(p.opciones) && p.opciones.length > 0) {
    return p.opciones;
  }
  return [{ texto: p.envio || 'Opción principal', precio: p.precio, envio: p.envio || '', url: p.url || '#' }];
}

function precioMinimo(p) {
  const ops = obtenerOpciones(p);
  const precios = ops.map(o => Number(o.precio || p.precio || 0)).filter(n => n > 0);
  return precios.length ? Math.min(...precios) : Number(p.precio || 0);
}

const PLACEHOLDER_IMG = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="100%" height="100%" fill="#1e2430"/><text x="50%" y="50%" fill="#9ca3af" font-family="Arial" font-size="20" text-anchor="middle" dy=".3em">Agrega tu foto</text></svg>`
)}`;

function crearTarjeta(p, indexGlobal) {
  const ops = obtenerOpciones(p);
  const imgs = obtenerImagenes(p);
  const tieneVarias = ops.length > 1;
  const minPrecio = precioMinimo(p);
  const srcImg = imgs.length ? imgs[0] : PLACEHOLDER_IMG;

  let accionHtml = '';
  if (tieneVarias) {
    accionHtml = `
      <button type="button" class="btn-comprar btn-opciones" data-index="${indexGlobal}">
        Ver ${ops.length} opciones en Mercado Libre
      </button>
    `;
  } else {
    const href = ops[0].url && ops[0].url !== '#' ? ops[0].url : '#';
    const targetAttr = href !== '#' ? 'target="_blank" rel="noopener noreferrer sponsored"' : '';
    accionHtml = `
      <a class="btn-comprar" href="${href}" ${targetAttr}>Comprarlo en Mercado Libre</a>
    `;
  }

  return `
    <article class="tarjeta">
      <div class="tarjeta-img-wrap" data-index="${indexGlobal}">
        <span class="badge">${p.etiqueta || 'Recomendado'}</span>
        ${tieneVarias ? `<span class="badge-count">${ops.length} opciones</span>` : ''}
        <img src="${srcImg}" alt="${p.nombre}" loading="lazy" onerror="this.src='${PLACEHOLDER_IMG}'">
      </div>
      <div class="tarjeta-body">
        <p class="categoria">${p.categoria}</p>
        <h3 class="titulo" data-index="${indexGlobal}">${p.nombre}</h3>
        <p class="precio">${tieneVarias ? 'Desde ' : ''}${formatoCOP(minPrecio)}</p>
        <p class="aviso-precio">Precio referencial, confírmalo en Mercado Libre antes de pagar.</p>
        <p class="envio">${p.envio || 'Consulta envío en la tienda'}</p>
        ${accionHtml}
        <p class="aviso-redirect">Serás redirigido a Mercado Libre.</p>
      </div>
    </article>
  `;
}

function renderizarDestacados() {
  const items = productos
    .map((p, idx) => ({ p, idx }))
    .filter(({ p }) => p.enStock && p.destacado);

  destacadosEl.innerHTML = items.length
    ? items.map(({ p, idx }) => crearTarjeta(p, idx)).join('')
    : '<p class="vacio">No hay destacados disponibles.</p>';
}

function renderizarCatalogo() {
  const q = slugify(buscadorInput ? buscadorInput.value : '');
  const ordenVal = ordenSelect ? ordenSelect.value : 'destacados';

  let items = productos
    .map((p, idx) => ({ p, idx }))
    .filter(({ p }) => {
      if (!p.enStock) return false;
      const coincideCat = categoriaActual === 'todo' || slugify(p.categoria) === categoriaActual;
      const opcionesTxt = obtenerOpciones(p).map(o => o.texto).join(' ');
      const textoBuscable = slugify(`${p.nombre} ${p.categoria} ${p.etiqueta} ${p.nota} ${opcionesTxt}`);
      const coincideBusq = !q || textoBuscable.includes(q);
      return coincideCat && coincideBusq;
    });

  if (ordenVal === 'menor-precio') {
    items.sort((a, b) => precioMinimo(a.p) - precioMinimo(b.p));
  } else if (ordenVal === 'mayor-precio') {
    items.sort((a, b) => precioMinimo(b.p) - precioMinimo(a.p));
  } else {
    items.sort((a, b) => (b.p.destacado === true) - (a.p.destacado === true));
  }

  catalogoEl.innerHTML = items.length
    ? items.map(({ p, idx }) => crearTarjeta(p, idx)).join('')
    : '<p class="vacio">No se encontraron productos con ese filtro.</p>';
}

filtrosBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filtrosBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    categoriaActual = btn.getAttribute('data-categoria');
    renderizarCatalogo();
  });
});

if (ordenSelect) ordenSelect.addEventListener('change', renderizarCatalogo);
if (buscadorInput) {
  buscadorInput.addEventListener('input', renderizarCatalogo);
  const form = buscadorInput.closest('form');
  if (form) form.addEventListener('submit', e => e.preventDefault());
}

function crearModal() {
  const div = document.createElement('div');
  div.id = 'modal-producto';
  div.className = 'modal hidden';
  div.innerHTML = `
    <div class="modal-backdrop"></div>
    <div class="modal-content">
      <button class="modal-cerrar" aria-label="Cerrar">&times;</button>
      <div id="modal-body"></div>
    </div>
  `;
  document.body.appendChild(div);
  div.querySelector('.modal-backdrop').addEventListener('click', () => div.classList.add('hidden'));
  div.querySelector('.modal-cerrar').addEventListener('click', () => div.classList.add('hidden'));
  return div;
}

const modal = crearModal();
document.addEventListener('click', e => {
  const thumb = e.target.closest('.galeria-thumb');
  if (thumb) {
    const principal = modal.querySelector('#modal-img-principal');
    if (principal) principal.src = thumb.src;
    modal.querySelectorAll('.galeria-thumb').forEach(t => t.classList.remove('activa'));
    thumb.classList.add('activa');
    return;
  }

  const trigger = e.target.closest('[data-index]');
  if (!trigger) return;
  const p = productos[Number(trigger.getAttribute('data-index'))];
  if (!p) return;

  const imgs = obtenerImagenes(p);
  const portada = imgs.length ? imgs[0] : PLACEHOLDER_IMG;
  const galeriaHtml = imgs.length > 1
    ? `<div class="galeria-wrap">
        <div class="galeria-principal">
          <img id="modal-img-principal" src="${portada}" alt="${p.nombre}" onerror="this.src='${PLACEHOLDER_IMG}'">
        </div>
        <div class="galeria-thumbs">
          ${imgs.map((src, i) => `<img class="galeria-thumb ${i === 0 ? 'activa' : ''}" src="${src}" alt="Foto ${i + 1}" onerror="this.src='${PLACEHOLDER_IMG}'">`).join('')}
        </div>
      </div>`
    : `<div class="galeria-principal"><img id="modal-img-principal" src="${portada}" alt="${p.nombre}" onerror="this.src='${PLACEHOLDER_IMG}'"></div>`;

  const ops = obtenerOpciones(p);
  const listaOpcionesHtml = ops
    .map(o => {
      const href = o.url && o.url !== '#' ? o.url : '#';
      const targetAttr = href !== '#' ? 'target="_blank" rel="noopener noreferrer sponsored"' : '';
      return `
        <div class="opcion-item">
          <div class="opcion-info">
            <strong>${o.texto || 'Opción disponible'}</strong>
            <span>${o.envio || ''}</span>
          </div>
          <div class="opcion-accion">
            <span class="opcion-precio">${formatoCOP(o.precio || p.precio)}</span>
            <a class="btn-comprar btn-sm" href="${href}" ${targetAttr}>Ver en ML</a>
          </div>
        </div>
      `;
    })
    .join('');

  const body = modal.querySelector('#modal-body');
  body.innerHTML = `
    ${galeriaHtml}
    <span class="badge badge-inline">${p.etiqueta || 'Recomendado'}</span>
    <h3>${p.nombre}</h3>
    <p class="categoria">${p.categoria}</p>
    <p class="nota-modal">${p.nota || ''}</p>
    <p class="titulo-opciones">${ops.length > 1 ? `Elige una opción (${ops.length} disponibles):` : 'Enlace disponible:'}</p>
    <div class="opciones-lista">${listaOpcionesHtml}</div>
    <p class="aviso-precio aviso-modal">Precios referenciales, confírmalos en Mercado Libre antes de pagar.</p>
    <p class="aviso-redirect">Al hacer clic serás redirigido a Mercado Libre Colombia.</p>
  `;
  modal.classList.remove('hidden');
});

if (typeof productos !== 'undefined' && Array.isArray(productos)) {
  renderizarDestacados();
  renderizarCatalogo();
}
