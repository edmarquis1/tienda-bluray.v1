(function () {
  const SUPABASE_URL = 'https://dqzxxwnkkoiefkwxtnnt.supabase.co';
  const SUPABASE_ANON_KEY = 'sb_publishable_A5xg0HFbDVuHAzooqQXaoQ_qGntxdnL';
  const FALLBACK_IMG = 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjyTpcQIOT3nI-XukwftqcUteN3Ia2RlHkDgd6bZ9oLy6JQv_PlqsswCSmXpzbqFZVIvJqWl-9BdzKH-E2BBSW-jye4hgUR8K-0LwtOc4nlP4mkDjoBJlotl5Q8Q-PmcPKQ_vm8VL1STROD/s1600/no-image-found.jpg';
  const BANNER_DESC = 'https://i.imgur.com/ptnl3oa.png';

  const root = document.getElementById('catalogo-supabase');
  if (!root) return;

  // Inyectar estilos aislados (modo oscuro Lexel)
  const style = document.createElement('style');
  style.textContent = `
    #catalogo-supabase { font-family: 'Open Sans', Arial, sans-serif; color: #e5e5e5; margin: 15px 0 40px; }
    .ab-toolbar { background: #171717; border: 1px solid #2c2c2c; border-radius: 8px; padding: 14px; margin-bottom: 20px; display: flex; flex-direction: column; gap: 12px; }
    .ab-search { width: 100%; box-sizing: border-box; padding: 10px 14px; border-radius: 6px; border: 1px solid #333; background: #0d0d0d; color: #fff; font-size: 14px; outline: none; }
    .ab-search:focus { border-color: #d35400; }
    .ab-filters-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; }
    .ab-cats { display: flex; flex-wrap: wrap; gap: 8px; }
    .ab-cat-btn { background: #262626; color: #ccc; border: 1px solid #333; padding: 6px 12px; border-radius: 5px; cursor: pointer; font-size: 12px; font-weight: bold; text-transform: uppercase; transition: 0.2s; }
    .ab-cat-btn:hover, .ab-cat-btn.active { background: #d35400; color: #fff; border-color: #d35400; }
    .ab-count { font-size: 12px; color: #999; }
    .ab-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
    @media (max-width: 960px) { .ab-grid { grid-template-columns: repeat(3, 1fr); } }
    @media (max-width: 640px) { .ab-grid { grid-template-columns: repeat(2, 1fr); gap: 10px; } }
    .ab-card { background: #141414; border: 1px solid #262626; border-radius: 8px; overflow: hidden; display: flex; flex-direction: column; transition: transform 0.2s, border-color 0.2s; }
    .ab-card:hover { transform: translateY(-3px); border-color: #d35400; }
    .ab-thumb-wrap { position: relative; aspect-ratio: 3 / 4; background: #0a0a0a; cursor: pointer; overflow: hidden; }
    .ab-thumb-wrap img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .ab-badge-code { position: absolute; top: 8px; left: 8px; background: rgba(0,0,0,0.78); color: #fff; font-size: 11px; font-weight: bold; padding: 3px 6px; border-radius: 4px; }
    .ab-badge-stock { position: absolute; top: 8px; right: 8px; font-size: 10px; font-weight: bold; padding: 3px 6px; border-radius: 4px; text-transform: uppercase; }
    .ab-stock-ok { background: #1e8449; color: #fff; }
    .ab-stock-low { background: #b7791f; color: #fff; }
    .ab-stock-out { background: #922b21; color: #fff; }
    .ab-body { padding: 10px; display: flex; flex-direction: column; flex-grow: 1; gap: 6px; }
    .ab-title { font-size: 13px; font-weight: bold; color: #fff; line-height: 1.3; cursor: pointer; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; min-height: 34px; }
    .ab-title:hover { color: #ff9560; }
    .ab-meta { font-size: 11px; color: #999; }
    .ab-price { font-size: 16px; font-weight: bold; color: #25D366; margin-top: auto; }
    .ab-btn-cart { display: block; width: 100%; box-sizing: border-box; background: #d35400; color: #fff; text-align: center; padding: 9px 8px; border-radius: 4px; font-size: 12px; font-weight: bold; text-transform: uppercase; cursor: pointer; margin-top: 6px; transition: 0.2s; }
    .ab-btn-cart:hover { background: #e67e22; }
    .ab-btn-disabled { background: #333; color: #777; cursor: not-allowed; pointer-events: none; }
    .ab-empty { text-align: center; padding: 40px 15px; color: #888; font-size: 14px; }

    /* Modal ficha estilo molde_producto.html */
    .ab-modal-bg { position: fixed; inset: 0; background: rgba(0,0,0,0.88); z-index: 10000; display: none; align-items: center; justify-content: center; padding: 15px; }
    .ab-modal-box { background: #141414; border: 1px solid #333; border-radius: 10px; width: 100%; max-width: 760px; max-height: 90vh; overflow-y: auto; padding: 24px; position: relative; color: #e5e5e5; }
    .ab-modal-close { position: sticky; top: 0; float: right; background: #d35400; color: #fff; border: none; width: 32px; height: 32px; border-radius: 50%; font-weight: bold; cursor: pointer; font-size: 15px; z-index: 2; }
    .ab-modal-title { font-size: 22px; font-weight: bold; color: #fff; text-align: center; text-transform: uppercase; margin: 0 0 16px; padding-right: 36px; }
    .ab-modal-center { text-align: center; margin-bottom: 16px; }
    .ab-modal-center img { max-width: 100%; height: auto; border-radius: 6px; }
    .ab-modal-text { font-size: 15px; line-height: 1.6; text-align: center; color: #ccc; margin: 12px 0 18px; white-space: pre-line; }
    .ab-modal-specs { font-size: 14px; line-height: 1.7; text-align: left; background: #1c1c1c; padding: 14px 18px; border-radius: 6px; border: 1px solid #2a2a2a; margin-bottom: 16px; }
    .ab-modal-specs b { color: #fff; }
    .ab-modal-gallery { display: flex; flex-direction: column; gap: 12px; align-items: center; margin-top: 16px; }
    .ab-modal-gallery img { max-width: 100%; height: auto; border-radius: 6px; }
    .ab-modal-gallery-title { font-size: 16px; font-weight: bold; text-transform: uppercase; letter-spacing: 2px; color: #fff; border-bottom: 2px solid #d35400; padding-bottom: 6px; margin-bottom: 10px; }
  `;
  document.head.appendChild(style);

  let productos = [];
  let categoriaActiva = 'Todos';
  let textoBusqueda = '';

  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  root.innerHTML = `
    <div class="ab-toolbar">
      <input type="text" id="ab-search-input" class="ab-search" placeholder="🔍 Buscar por nombre o código (ej. BD-001)..." />
      <div class="ab-filters-row">
        <div class="ab-cats" id="ab-cats">
          <button type="button" class="ab-cat-btn active" data-cat="Todos">Todos</button>
          <button type="button" class="ab-cat-btn" data-cat="Original">Original</button>
          <button type="button" class="ab-cat-btn" data-cat="Custom">Custom</button>
          <button type="button" class="ab-cat-btn" data-cat="Colecciones">Colecciones</button>
          <button type="button" class="ab-cat-btn" data-cat="Películas">Películas</button>
        </div>
        <span class="ab-count" id="ab-count">Cargando catálogo...</span>
      </div>
    </div>
    <div id="ab-grid" class="ab-grid"></div>
    <div id="ab-modal-bg" class="ab-modal-bg">
      <div id="ab-modal-box" class="ab-modal-box item-post"></div>
    </div>
  `;

  const gridEl = document.getElementById('ab-grid');
  const countEl = document.getElementById('ab-count');
  const searchEl = document.getElementById('ab-search-input');
  const modalBg = document.getElementById('ab-modal-bg');
  const modalBox = document.getElementById('ab-modal-box');

  function getStockInfo(qty) {
    const n = Number(qty || 0);
    if (n <= 0) return { label: 'Agotado', cls: 'ab-stock-out', agotado: true };
    if (n <= 3) return { label: 'Últimas', cls: 'ab-stock-low', agotado: false };
    return { label: 'Disponible', cls: 'ab-stock-ok', agotado: false };
  }

  function renderGrid() {
    const q = textoBusqueda.trim().toLowerCase();
    const filtrados = productos.filter((p) => {
      const matchCat = categoriaActiva === 'Todos' || (p.categoria || '').toLowerCase() === categoriaActiva.toLowerCase();
      const matchText = !q || (p.nombre || '').toLowerCase().includes(q) || (p.codigo || '').toLowerCase().includes(q);
      return matchCat && matchText;
    });

    countEl.textContent = `${filtrados.length} título${filtrados.length === 1 ? '' : 's'}`;

    if (!filtrados.length) {
      gridEl.innerHTML = '<div class="ab-empty" style="grid-column:1/-1;">No se encontraron títulos con ese filtro.</div>';
      return;
    }

    gridEl.innerHTML = filtrados.map((p) => {
      const st = getStockInfo(p.cantidad_disponible);
      const precio = Number(p.precio_venta || 0).toFixed(2);
      const img = p.imagen_url || FALLBACK_IMG;
      const discos = p.discos_bd ? ` · ${p.discos_bd} BD` : '';

      return `
        <div class="item-post ab-card">
          <div class="ab-thumb-wrap" data-open-id="${esc(p.id)}">
            <img src="${esc(img)}" alt="${esc(p.nombre)}" loading="lazy" onerror="this.src='${FALLBACK_IMG}'" />
            ${p.codigo ? `<span class="ab-badge-code">${esc(p.codigo)}</span>` : ''}
            <span class="ab-badge-stock ${st.cls}">${st.label}</span>
          </div>
          <div class="ab-body">
            <div class="ab-title" data-open-id="${esc(p.id)}">${esc(p.nombre)}</div>
            <div class="ab-meta">${esc(p.categoria || 'Blu-ray')}${esc(discos)}</div>
            <div class="ab-price precio-producto">Bs ${precio}</div>
            ${st.agotado
              ? `<span class="ab-btn-cart ab-btn-disabled">Agotado</span>`
              : `<span class="ab-btn-cart" data-titulo="${esc(p.nombre)}" onclick="agregarItemConPrecio(event, this)">🛒 Añadir al Carrito</span>`
            }
          </div>
        </div>
      `;
    }).join('');
  }

  function openModal(id) {
    const p = productos.find((item) => String(item.id) === String(id));
    if (!p) return;

    const st = getStockInfo(p.cantidad_disponible);
    const precio = Number(p.precio_venta || 0).toFixed(2);
    const img = p.imagen_url || FALLBACK_IMG;
    const capturas = (p.capturas_urls || '')
      .split(/\r?\n/)
      .map((u) => u.trim())
      .filter((u) => u.startsWith('http'));

    const specs = [
      ['TÍTULO EN ESPAÑOL', p.nombre],
      ['TÍTULO ORIGINAL', p.titulo_original],
      ['CÓDIGO', p.codigo],
      ['CATEGORÍA', p.categoria],
      ['ESTUDIO', p.estudio],
      ['FECHA', p.fecha_estreno || (p.anio_estreno ? `${p.temporada_estreno ? p.temporada_estreno + ' ' : ''}${p.anio_estreno}` : '')],
      ['GÉNEROS', p.generos],
      ['VIDEO', p.video],
      ['AUDIO', p.audio],
      ['SUBTÍTULOS', p.subtitulos],
      ['CONTENIDO', p.contenido_episodios],
      ['CONTENIDO FÍSICO', [p.discos_bd ? `${p.discos_bd} Discos Blu-ray` : '', p.contenido_adicional].filter(Boolean).join(' · ')],
      ['CREADOR', p.creador]
    ].filter(([, val]) => val && String(val).trim() !== '');

    modalBox.innerHTML = `
      <button type="button" class="ab-modal-close" id="ab-modal-close">X</button>
      <h2 class="ab-modal-title">${esc(p.nombre)}</h2>

      <div class="ab-modal-center">
        <img src="${esc(img)}" alt="${esc(p.nombre)}" onerror="this.src='${FALLBACK_IMG}'" />
      </div>

      ${p.sinopsis ? `<p class="ab-modal-text">${esc(p.sinopsis)}</p>` : ''}

      ${p.imagen_producto_url ? `
        <div class="ab-modal-center">
          <img src="${esc(p.imagen_producto_url)}" alt="Contenido de ${esc(p.nombre)}" />
          ${p.nota_edicion ? `<p class="ab-modal-text">${esc(p.nota_edicion)}</p>` : ''}
        </div>
      ` : (p.nota_edicion ? `<p class="ab-modal-text">${esc(p.nota_edicion)}</p>` : '')}

      <div class="ab-modal-center">
        <img src="${BANNER_DESC}" alt="Descripción" />
      </div>

      <div class="ab-modal-specs">
        ${specs.map(([k, v]) => `<b>${k}:</b> ${esc(v)}<br/>`).join('')}
        <b>DISPONIBILIDAD:</b> ${st.label}
      </div>

      <p class="precio-producto" style="text-align:center; font-size:22px; font-weight:bold; color:#25D366; margin:14px 0;">
        Bs ${precio}
      </p>

      <div style="text-align:center; margin-bottom:20px;">
        ${st.agotado
          ? `<span class="ab-btn-cart ab-btn-disabled" style="max-width:260px; margin:0 auto;">Agotado</span>`
          : `<span class="ab-btn-cart" style="max-width:260px; margin:0 auto; padding:12px 18px; font-size:14px;" data-titulo="${esc(p.nombre)}" onclick="agregarItemConPrecio(event, this)">🛒 Añadir al Carrito</span>`
        }
      </div>

      ${capturas.length ? `
        <div class="ab-modal-gallery">
          <div class="ab-modal-gallery-title">Galería</div>
          ${capturas.map((u, i) => `<img src="${esc(u)}" alt="Captura ${i + 1}" loading="lazy" />`).join('')}
        </div>
      ` : ''}
    `;

    modalBg.style.display = 'flex';
    document.getElementById('ab-modal-close').onclick = () => { modalBg.style.display = 'none'; };
  }

  // Eventos
  searchEl.addEventListener('input', (e) => {
    textoBusqueda = e.target.value;
    renderGrid();
  });

  document.getElementById('ab-cats').addEventListener('click', (e) => {
    const btn = e.target.closest('.ab-cat-btn');
    if (!btn) return;
    document.querySelectorAll('.ab-cat-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    categoriaActiva = btn.getAttribute('data-cat');
    renderGrid();
  });

  gridEl.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-id]');
    if (trigger) openModal(trigger.getAttribute('data-open-id'));
  });

  modalBg.addEventListener('click', (e) => {
    if (e.target === modalBg) modalBg.style.display = 'none';
  });

  // Cargar datos desde Supabase REST API
  fetch(`${SUPABASE_URL}/rest/v1/productos?select=*&order=nombre.asc`, {
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`
    }
  })
    .then((r) => {
      if (!r.ok) throw new Error('Error consultando Supabase');
      return r.json();
    })
    .then((data) => {
      productos = Array.isArray(data) ? data : [];
      renderGrid();
    })
    .catch(() => {
      countEl.textContent = 'Error al cargar';
      gridEl.innerHTML = '<div class="ab-empty" style="grid-column:1/-1;">No se pudo cargar el catálogo en este momento.</div>';
    });
})();
