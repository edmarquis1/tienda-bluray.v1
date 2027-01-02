(function () {
  const SUPABASE_URL = 'https://dqzxxwnkkoiefkwxtnnt.supabase.co';
  const SUPABASE_ANON_KEY = 'sb_publishable_A5xg0HFbDVuHAzooqQXaoQ_qGntxdnL';
  const FALLBACK_IMG = "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='530' viewBox='0 0 400 530'%3E%3Crect fill='%23141414' width='400' height='530'/%3E%3Ctext fill='%23555' font-family='Arial,sans-serif' font-size='22' font-weight='bold' x='50%25' y='50%25' text-anchor='middle' dy='.3em'%3ESIN PORTADA%3C/text%3E%3C/svg%3E";
  const BANNER_DESC = 'https://i.imgur.com/ptnl3oa.png';
  const BANNER_GALERIA = 'https://blogger.googleusercontent.com/img/a/AVvXsEhWpBoHB4xT_7BQBWq2UOUVd0N3P9Kj9OnYaPcoCBAlguQQsGSFqeQH1qAXiXuWHGzPWdPclOUZF8jJr27xhswQlOoNyMPJikMXx4bJppK8yLSUGwP5Pc_oeus7xAID215QUkyd4ElWZUx20TDtg19tU2HBZwYWaNStyjkQXKFfvDBHwdxHSqi4TKX1AmU=s16000';

  const root = document.getElementById('catalogo-supabase');
  if (!root) return;

  const style = document.createElement('style');
  style.textContent = `
    #catalogo-supabase { font-family: 'Open Sans', Arial, sans-serif; color: #ddd; margin: 10px 0 40px; }

    /* Barra de filtros */
    .ab-toolbar { background: #111; border: 1px solid #262626; border-radius: 6px; padding: 14px; margin-bottom: 28px; display: flex; flex-direction: column; gap: 12px; }
    .ab-filters-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; }
    .ab-cats { display: flex; flex-wrap: wrap; gap: 8px; }
    .ab-cat-btn { background: #1f1f1f; color: #ccc; border: 1px solid #333; padding: 6px 12px; border-radius: 4px; cursor: pointer; font-size: 12px; font-weight: bold; text-transform: uppercase; transition: 0.2s; }
    .ab-cat-btn:hover, .ab-cat-btn.active { background: #d35400; color: #fff; border-color: #d35400; }
    .ab-count { font-size: 12px; color: #999; }

    /* Cuadrícula de 2 columnas grandes (igual a tu portada) */
    .ab-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 32px 28px; }
    @media (max-width: 640px) { .ab-grid { grid-template-columns: 1fr; gap: 30px; } }

    .ab-card { background: #000; display: flex; flex-direction: column; text-align: center; }
    .ab-thumb-wrap { position: relative; width: 100%; background: #0a0a0a; cursor: pointer; overflow: hidden; margin-bottom: 12px; }
    .ab-thumb-wrap img { width: 100%; height: auto; display: block; transition: transform 0.25s; }
    .ab-thumb-wrap:hover img { transform: scale(1.02); }
    .ab-badge-stock { position: absolute; top: 10px; right: 10px; font-size: 11px; font-weight: bold; padding: 4px 8px; border-radius: 3px; text-transform: uppercase; }
    .ab-stock-ok { background: #1e8449; color: #fff; }
    .ab-stock-low { background: #b7791f; color: #fff; }
    .ab-stock-out { background: #922b21; color: #fff; }

    .ab-title { font-family: 'Maven Pro', 'Open Sans', sans-serif; font-size: 18px; font-weight: bold; color: #fff; text-transform: uppercase; letter-spacing: 0.08em; line-height: 1.3; cursor: pointer; margin-bottom: 6px; }
    .ab-title:hover { color: #e04f62; }
    .ab-price { font-family: 'Lora', serif; font-style: italic; font-size: 22px; font-weight: bold; color: #ff9560; margin-bottom: 10px; }

    .ab-btn-cart { display: inline-block; background-color: #d35400; color: #fff; padding: 10px 15px; border-radius: 3px; cursor: pointer; font-size: 14px; font-weight: bold; width: 100%; text-transform: uppercase; text-align: center; box-sizing: border-box; transition: 0.2s; margin-top: auto; }
    .ab-btn-cart:hover { background-color: #e67e22; }
    .ab-btn-disabled { background-color: #2b2b2b; color: #777; cursor: not-allowed; pointer-events: none; }
    .ab-empty { text-align: center; padding: 40px 15px; color: #888; font-size: 14px; }

    /* Vista de producto integrada en la página (estilo molde_producto.html) */
    .ab-detail { background: #000; color: #ddd; padding: 5px 0 30px; }
    .ab-detail-top { display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 22px; flex-wrap: wrap; }
    .ab-back-btn { background: #1c1c1c; color: #fff; border: 1px solid #333; padding: 8px 16px; border-radius: 4px; cursor: pointer; font-size: 13px; font-weight: bold; text-transform: uppercase; }
    .ab-back-btn:hover { background: #d35400; border-color: #d35400; }
    .ab-share-btn { background: transparent; color: #ff9560; border: 1px solid #444; padding: 7px 14px; border-radius: 4px; cursor: pointer; font-size: 12px; font-weight: bold; }
    .ab-share-btn:hover { border-color: #ff9560; }

    .ab-detail-title { font-family: 'Maven Pro', 'Open Sans', sans-serif; font-size: 26px; font-weight: bold; color: #fff; text-align: center; text-transform: uppercase; letter-spacing: 0.1em; line-height: 1.3; margin: 0 0 20px; padding-bottom: 14px; border-bottom: 2px solid #222; }
    .ab-detail-center { text-align: center; margin: 18px 0; }
    .ab-detail-center img { max-width: 100%; height: auto; display: inline-block; }
    .ab-detail-text { font-size: 17px; line-height: 1.7; text-align: center; color: #ccc; margin: 16px 0 22px; white-space: pre-line; }
    .ab-detail-specs { font-size: 15px; line-height: 1.8; text-align: left; color: #ccc; margin: 16px 0 24px; padding: 0 6px; }
    .ab-detail-specs b { color: #fff; }
    .ab-detail-price { text-align: center; font-size: 24px; font-weight: bold; color: #ff9560; margin: 20px 0 10px; }
    .ab-detail-cart-wrap { text-align: center; margin: 16px 0 32px; }
    .ab-detail-cart-btn { display: inline-block; background-color: #d35400; color: #fff; padding: 12px 26px; border-radius: 5px; cursor: pointer; font-size: 15px; font-weight: bold; text-transform: uppercase; }
    .ab-detail-cart-btn:hover { background-color: #e67e22; }
    .ab-gallery-title { font-size: 18px; font-weight: bold; text-transform: uppercase; letter-spacing: 2px; color: #fff; border-bottom: 2px solid #d35400; display: inline-block; padding-bottom: 6px; margin: 24px 0 16px; }
    .ab-gallery-list { display: flex; flex-direction: column; gap: 16px; align-items: center; }
    .ab-gallery-list img { max-width: 100%; height: auto; }
  `;
  document.head.appendChild(style);

  let productos = [];
  let categoriaActiva = 'Todos';
  let textoBusqueda = '';

  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  root.innerHTML = `
    <div id="ab-list-view">
      <div class="ab-toolbar">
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
    </div>
    <div id="ab-detail-view" class="ab-detail item-post" style="display:none;"></div>
  `;

  const listView = document.getElementById('ab-list-view');
  const detailView = document.getElementById('ab-detail-view');
  const gridEl = document.getElementById('ab-grid');
  const countEl = document.getElementById('ab-count');

  function getStockInfo(qty) {
    const n = Number(qty || 0);
    if (n <= 0) return { label: 'Agotado', cls: 'ab-stock-out', agotado: true };
    if (n <= 3) return { label: 'Últimas', cls: 'ab-stock-low', agotado: false };
    return { label: 'Disponible', cls: 'ab-stock-ok', agotado: false };
  }

  function normalizeCat(val) {
    return String(val || '').trim().toLowerCase().replace(/[-_]+/g, ' ');
  }

  function renderGrid() {
    const q = textoBusqueda.trim().toLowerCase();
    const catNorm = normalizeCat(categoriaActiva);
    const filtrados = productos.filter((p) => {
      const matchCat = catNorm === 'todos' || normalizeCat(p.categoria) === catNorm;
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
      const img = p.portada_blog_url || FALLBACK_IMG;

      return `
        <div class="item-post ab-card">
          <div class="ab-thumb-wrap" data-open-id="${esc(p.id)}">
            <img src="${esc(img)}" alt="${esc(p.nombre)}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'" />
            <span class="ab-badge-stock ${st.cls}">${st.label}</span>
          </div>
          <div class="ab-title" data-open-id="${esc(p.id)}">${esc(p.nombre)}</div>
          <div class="ab-price precio-producto">Bs ${precio}</div>
          ${st.agotado
          ? `<span class="ab-btn-cart ab-btn-disabled">Agotado</span>`
          : `<span class="ab-btn-cart" data-titulo="${esc(p.nombre)}" onclick="agregarItemConPrecio(event, this)">🛒 Añadir al Carrito</span>`
        }
        </div>
      `;
    }).join('');
  }

  function showDetail(p, pushUrl = true) {
    if (!p) return;

    const st = getStockInfo(p.cantidad_disponible);
    const precio = Number(p.precio_venta || 0).toFixed(2);
    const img = p.portada_blog_url || FALLBACK_IMG;
    const capturas = (p.capturas_urls || '')
      .split(/\r?\n/)
      .map((u) => u.trim())
      .filter((u) => u.startsWith('http'));

    const specs = [
      ['TÍTULO EN ESPAÑOL', p.nombre],
      ['TÍTULO ORIGINAL', p.titulo_original],
      ['ESTUDIO', p.estudio],
      ['FECHA', p.fecha_estreno],
      ['GÉNEROS', p.generos],
      ['VIDEO', p.video],
      ['AUDIO', p.audio],
      ['SUBTÍTULOS', p.subtitulos],
      ['CONTENIDO', p.contenido_episodios],
      ['CONTENIDO FÍSICO', [p.discos_bd ? `${p.discos_bd} Discos Blu-ray` : '', p.contenido_adicional].filter(Boolean).join(' · ')],
      ['CREADOR', p.creador]
    ].filter(([, val]) => val && String(val).trim() !== '');

    detailView.innerHTML = `
      <div class="ab-detail-top">
        <button type="button" class="ab-back-btn" id="ab-back-btn">← Volver al catálogo</button>
        <button type="button" class="ab-share-btn" id="ab-share-btn">🔗 Copiar enlace</button>
      </div>

      <h1 class="ab-detail-title">${esc(p.nombre)}</h1>

      <div class="ab-detail-center">
        <img src="${esc(img)}" alt="${esc(p.nombre)}" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'" />
      </div>

      ${p.sinopsis ? `<p class="ab-detail-text">${esc(p.sinopsis)}</p>` : ''}

      ${p.imagen_producto_url ? `
        <div class="ab-detail-center">
          <img src="${esc(p.imagen_producto_url)}" alt="Contenido de ${esc(p.nombre)}" />
          ${p.nota_edicion ? `<p class="ab-detail-text">${esc(p.nota_edicion)}</p>` : ''}
        </div>
      ` : (p.nota_edicion ? `<p class="ab-detail-text">${esc(p.nota_edicion)}</p>` : '')}

      <div class="ab-detail-center">
        <img src="${BANNER_DESC}" alt="Descripción" />
      </div>

      <div class="ab-detail-specs">
        ${specs.map(([k, v]) => `<b>${k}:</b> ${esc(v)}<br/>`).join('')}
      </div>

      <p class="ab-detail-price precio-producto">Bs ${precio}</p>

      <div class="ab-detail-cart-wrap">
        ${st.agotado
        ? `<span class="ab-detail-cart-btn ab-btn-disabled">Agotado</span>`
        : `<span class="ab-detail-cart-btn" data-titulo="${esc(p.nombre)}" onclick="agregarItemConPrecio(event, this)">🛒 Añadir al Carrito</span>`
      }
      </div>

      ${capturas.length ? `
        <div class="ab-detail-center">
          ${BANNER_GALERIA
          ? `<img src="${BANNER_GALERIA}" alt="Galería" style="max-width:100%; height:auto; margin-bottom:14px;" />`
          : `<div class="ab-gallery-title">Galería</div>`
        }
          <div class="ab-gallery-list">
            ${capturas.map((u, i) => `<img src="${esc(u)}" alt="Captura ${i + 1}" loading="lazy" />`).join('')}
          </div>
        </div>
      ` : ''}
    `;

    listView.style.display = 'none';
    detailView.style.display = 'block';
    root.scrollIntoView({ behavior: 'smooth', block: 'start' });

    if (pushUrl) {
      const url = new URL(window.location.href);
      url.searchParams.set('codigo', p.codigo || p.id);
      window.history.pushState({ codigo: p.codigo || p.id }, '', url);
    }

    document.getElementById('ab-back-btn').onclick = () => showList(true);
    document.getElementById('ab-share-btn').onclick = (e) => {
      navigator.clipboard?.writeText(window.location.href).then(() => {
        e.target.textContent = '✅ Enlace copiado';
        setTimeout(() => { e.target.textContent = '🔗 Copiar enlace'; }, 2000);
      });
    };
  }

  function showList(pushUrl = true) {
    detailView.style.display = 'none';
    listView.style.display = 'block';
    if (pushUrl) {
      const url = new URL(window.location.href);
      url.searchParams.delete('codigo');
      window.history.pushState({}, '', url);
    }
  }

  function checkUrlParam() {
    const param = new URLSearchParams(window.location.search).get('codigo');
    if (!param) {
      showList(false);
      return;
    }
    const found = productos.find(
      (p) => String(p.codigo || '').toLowerCase() === param.toLowerCase() || String(p.id) === param
    );
    if (found) showDetail(found, false);
    else showList(false);
  }

  // Eventos
  const topSearchForm = document.querySelector('#top-search form');
  const topSearchInput = document.querySelector('#top-search input[name="q"]');
  if (topSearchInput) {
    topSearchInput.addEventListener('input', (e) => {
      textoBusqueda = e.target.value;
      if (detailView.style.display === 'block') showList(true);
      renderGrid();
    });
  }
  if (topSearchForm) {
    topSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (topSearchInput) textoBusqueda = topSearchInput.value;
      if (detailView.style.display === 'block') showList(true);
      renderGrid();
      root.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  const navMenu = document.getElementById('HTML11');
  if (navMenu) {
    navMenu.addEventListener('click', (e) => {
      const link = e.target.closest('a[data-filtro]');
      if (!link) return;
      e.preventDefault();
      categoriaActiva = link.getAttribute('data-filtro') || 'Todos';
      const catNorm = normalizeCat(categoriaActiva);
      document.querySelectorAll('.ab-cat-btn').forEach((b) => {
        b.classList.toggle('active', normalizeCat(b.getAttribute('data-cat')) === catNorm);
      });
      if (detailView.style.display === 'block') showList(true);
      renderGrid();
      root.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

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
    if (!trigger) return;
    const p = productos.find((item) => String(item.id) === String(trigger.getAttribute('data-open-id')));
    if (p) showDetail(p, true);
  });

  window.addEventListener('popstate', checkUrlParam);

  // Cargar datos desde Supabase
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
      checkUrlParam();
    })
    .catch(() => {
      countEl.textContent = 'Error al cargar';
      gridEl.innerHTML = '<div class="ab-empty" style="grid-column:1/-1;">No se pudo cargar el catálogo en este momento.</div>';
    });
})();
