// === Datos de ejemplo: muchas variedades ===
const products = [
    // Palmeras sintéticas
    {
        id: "palmera-01",
        title: "Palmera Caribeña 180cm (Sintética)",
        category: "Palmeras",
        type: "exterior",
        priceARS: 45000,
        stock: 10,
        images: ["https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=1200&q=80"],
        description: "Palmera sintética de fibra UV resistente, ideal para terrazas y eventos. Altura aproximada 180cm.",
        features: ["UV resistant", "Fácil limpieza", "Armazón metálico"],
        tags: ["palmera", "exterior"]
    },
    {
        id: "palmera-02",
        title: "Palmera Mini 80cm",
        category: "Palmeras",
        type: "interior",
        priceARS: 12000,
        stock: 25,
        images: ["https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=800&q=60"],
        description: "Palmera decorativa para interior, base pesada para estabilidad.",
        features: ["Base pesada", "Ideal interior"],
        tags: ["palmera", "interior"]
    },
    // Cercos sintéticos
    {
        id: "cerco-01",
        title: "Cerca Verde Artificial 1x3m",
        category: "Cercos",
        type: "exterior",
        priceARS: 18000,
        stock: 40,
        images: ["https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200&q=80"],
        description: "Panel de cerca sintética para privacidad. Fácil montaje.",
        features: ["Montaje rápido", "Resistente al clima"],
        tags: ["cerco", "privacidad"]
    },
    // Suculentas
    {
        id: "suculenta-01",
        title: "Pack Suculentas 6 unidades",
        category: "Suculentas",
        type: "interior",
        priceARS: 5500,
        stock: 120,
        images: ["https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=1200&q=80"],
        description: "Set de 6 suculentas sintéticas en macetas pequeñas. Ideal para escritorio.",
        features: ["Bajo mantenimiento", "Realismo alto"],
        tags: ["suculenta", "pack"]
    },
    // Flores
    {
        id: "flores-01",
        title: "Ramo de Flores Artificiales - Primavera",
        category: "Flores",
        type: "decorativo",
        priceARS: 7800,
        stock: 60,
        images: ["https://images.unsplash.com/photo-1504198458649-3128b932f49b?w=1200&q=80"],
        description: "Ramo multicolor para decoración de interiores y eventos.",
        features: ["Antialergénicas", "Fácil montaje"],
        tags: ["flores", "ramo"]
    },
    // Añadimos muchas más variedades (ejemplo reducido aquí — agregá más si querés)
    {
        id: "bambu-01",
        title: "Bambú Zen 150cm",
        category: "Bambú",
        type: "exterior",
        priceARS: 26000,
        stock: 12,
        images: ["https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?w=1200&q=80"],
        description: "Bambú sintético para crear rincones zen en jardines o balcones.",
        features: ["Resistente UV", "Ligero"],
        tags: ["bambu", "jardín"]
    },
    {
        id: "helecho-01",
        title: "Helecho Colgante 60cm",
        category: "Colgantes",
        type: "decorativo",
        priceARS: 6800,
        stock: 35,
        images: ["https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?w=800&q=60"],
        description: "Helecho colgante para interiores y balcones.",
        features: ["Ligero", "Estético"],
        tags: ["helecho", "colgante"]
    },
    // ... podés seguir agregando más productos
];

// === Estado simple ===
let state = {
    products,
    filtered: products,
    cart: JSON.parse(localStorage.getItem('cart') || '[]'),
    currentZone: ''
};

// === Helpers ===
const $ = sel => document.querySelector(sel);
const $$ = sel => document.querySelectorAll(sel);

// Inicializar UI
function init() {
    populateCategoryFilter();
    renderProductList(state.filtered);
    updateCartCount();
    attachListeners();
}
init();

// RENDER LIST
function renderProductList(list) {
    const container = $('#product-list');
    container.innerHTML = '';
    list.forEach(p => {
        const div = document.createElement('div');
        div.className = 'card';
        div.innerHTML = `
      <img src="${p.images[0]}" alt="${p.title}" />
      <h4>${p.title}</h4>
      <p>${p.category} • ${p.type}</p>
      <div class="price">ARS ${numberFormat(p.priceARS)}</div>
      <div style="display:flex;gap:8px;margin-top:8px">
        <button class="btn" data-action="view" data-id="${p.id}">Ver producto</button>
        <button class="btn" data-action="add" data-id="${p.id}">Agregar al carrito</button>
      </div>
    `;
        container.appendChild(div);
    });
}

// FORMATO número
function numberFormat(n) { return new Intl.NumberFormat('es-AR').format(n); }

// POPULATE CATEGORIES
function populateCategoryFilter() {
    const catSet = new Set(products.map(p => p.category));
    const sel = $('#filter-category');
    catSet.forEach(c => {
        const o = document.createElement('option'); o.value = c; o.textContent = c;
        sel.appendChild(o);
    });
}

// LISTENERS
function attachListeners() {
    // Delegación: ver producto / agregar
    $('#product-list').addEventListener('click', e => {
        const btn = e.target.closest('button');
        if (!btn) return;
        const action = btn.getAttribute('data-action');
        const id = btn.getAttribute('data-id');
        if (action === 'view') showProductDetail(id);
        if (action === 'add') addToCart(id);
    });

    $('#search').addEventListener('input', (e) => {
        const q = e.target.value.toLowerCase().trim();
        state.filtered = products.filter(p =>
            p.title.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            (p.description || '').toLowerCase().includes(q) ||
            (p.tags || []).join(' ').toLowerCase().includes(q)
        );
        renderProductList(state.filtered);
    });

    $('#apply-filters').addEventListener('click', () => {
        applyFilters();
    });

    $('#reset-filters').addEventListener('click', () => {
        $('#filter-category').value = ''; $('#filter-type').value = ''; $('#price-min').value = ''; $('#price-max').value = '';
        state.filtered = products; renderProductList(state.filtered);
    });

    $('#btn-cart').addEventListener('click', () => openCart());
    $('#close-cart').addEventListener('click', () => closeCart());
    $('#checkout-btn').addEventListener('click', () => simulateCheckout());

    $('#cart-modal').addEventListener('click', e => {
        const t = e.target;
        if (t.dataset.action === 'remove') {
            removeFromCart(t.dataset.id);
        }
    });

    $('#btn-geo').addEventListener('click', () => detectGeo());
    $('#zone-select').addEventListener('change', (e) => {
        state.currentZone = e.target.value;
        computeShippingPreview();
    });
}

// FILTROS
function applyFilters() {
    let list = products.slice();
    const c = $('#filter-category').value;
    const t = $('#filter-type').value;
    const min = parseFloat($('#price-min').value || 0);
    const max = parseFloat($('#price-max').value || Infinity);

    if (c) list = list.filter(p => p.category === c);
    if (t) list = list.filter(p => p.type === t);
    list = list.filter(p => p.priceARS >= min && p.priceARS <= max);
    state.filtered = list;
    renderProductList(list);
}

// PRODUCT DETAIL (hashless routing simple)
function showProductDetail(id) {
    const p = products.find(x => x.id === id);
    if (!p) return alert('Producto no encontrado');
    const detail = $('#product-detail');
    detail.innerHTML = `
    <button id="back-to-list" class="btn">← Volver</button>
    <h2>${p.title}</h2>
    <img src="${p.images[0]}" alt="${p.title}" />
    <div class="meta">
      <div><strong>Categoria:</strong> ${p.category}</div>
      <div><strong>Tipo:</strong> ${p.type}</div>
      <div><strong>Precio:</strong> ARS ${numberFormat(p.priceARS)}</div>
      <div><strong>Stock:</strong> ${p.stock}</div>
    </div>
    <p style="margin-top:12px">${p.description}</p>
    <p><strong>Características:</strong> ${p.features.join(', ')}</p>
    <div style="margin-top:12px">
      <button id="add-cart-detail" class="btn">Agregar al carrito</button>
      <button id="see-related" class="btn">Ver productos relacionados</button>
    </div>
    <div id="related-products" style="margin-top:14px"></div>
  `;
    detail.classList.remove('hidden');
    $('#product-list').classList.add('hidden');

    $('#back-to-list').addEventListener('click', () => {
        detail.classList.add('hidden');
        $('#product-list').classList.remove('hidden');
    });

    $('#add-cart-detail').addEventListener('click', () => addToCart(p.id));

    $('#see-related').addEventListener('click', () => {
        showRelatedProducts(p);
    });
}

// RELATED PRODUCTS (muestra 3 productos de la misma categoría)
function showRelatedProducts(p) {
    const related = products.filter(x => x.category === p.category && x.id !== p.id).slice(0, 4);
    const container = $('#related-products');
    container.innerHTML = '<h4>Productos relacionados</h4>';
    related.forEach(r => {
        const el = document.createElement('div');
        el.style.display = 'flex'; el.style.gap = '8px'; el.style.marginBottom = '8px';
        el.innerHTML = `<img src="${r.images[0]}" style="width:60px;height:40px;object-fit:cover;border-radius:4px" />
      <div>
        <div style="font-weight:600">${r.title}</div>
        <div style="color:#777">ARS ${numberFormat(r.priceARS)}</div>
        <div style="margin-top:6px"><button class="btn" data-action="view" data-id="${r.id}">Ver</button></div>
      </div>`;
        container.appendChild(el);
    });
    // delegación para botones "Ver" en related
    container.querySelectorAll('button[data-action="view"]').forEach(b => {
        b.addEventListener('click', () => showProductDetail(b.dataset.id));
    });
}

// CART
function addToCart(id) {
    const p = products.find(x => x.id === id);
    if (!p) return;
    const cart = state.cart;
    const item = cart.find(i => i.id === id);
    if (item) item.qty++;
    else cart.push({ id: p.id, title: p.title, priceARS: p.priceARS, qty: 1 });
    state.cart = cart;
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert('Producto agregado al carrito');
}

function updateCartCount() {
    const n = state.cart.reduce((s, i) => s + i.qty, 0);
    $('#cart-count').textContent = n;
}

function openCart() {
    $('#cart-modal').classList.remove('hidden');
    renderCartItems();
}

function closeCart() {
    $('#cart-modal').classList.add('hidden');
}

function renderCartItems() {
    const el = $('#cart-items'); el.innerHTML = '';
    if (state.cart.length === 0) el.innerHTML = '<p>Carrito vacío</p>';
    state.cart.forEach(ci => {
        const row = document.createElement('div');
        row.style.display = 'flex'; row.style.justifyContent = 'space-between'; row.style.marginBottom = '8px';
        row.innerHTML = `<div><strong>${ci.title}</strong> <div style="font-size:13px;color:#777">x${ci.qty}</div></div>
      <div>
        <div>ARS ${numberFormat(ci.priceARS * ci.qty)}</div>
        <div style="margin-top:6px"><button data-action="remove" data-id="${ci.id}" class="btn">Quitar</button></div>
      </div>`;
        el.appendChild(row);
    });
    const subtotal = state.cart.reduce((s, i) => s + i.priceARS * i.qty, 0);
    const shipping = computeShipping(subtotal);
    $('#cart-totals').innerHTML = `<div style="margin-top:10px"><strong>Subtotal:</strong> ARS ${numberFormat(subtotal)}</div>
    <div><strong>Envío estimado:</strong> ARS ${numberFormat(shipping)}</div>
    <div style="margin-top:6px"><strong>Total:</strong> ARS ${numberFormat(subtotal + shipping)}</div>`;
}

function removeFromCart(id) {
    state.cart = state.cart.filter(i => i.id !== id);
    localStorage.setItem('cart', JSON.stringify(state.cart));
    renderCartItems();
    updateCartCount();
}

function simulateCheckout() {
    // Aquí se llamaría al backend para crear preferencia de pago con MercadoPago
    alert('Simulación de checkout: En la próxima etapa integramos MercadoPago real.');
}

// SHIPPING (simple lógica demo)
function computeShipping(subtotal) {
    // si zona seleccionada por usuario, usamos esa; sino 0
    const zone = state.currentZone;
    // regla demo:
    if (zone === 'capital') return 1500;     // ARS
    if (zone === 'oeste') return 1200;
    if (zone === 'latam') return 15000;     // envío internacional estimado
    // si no hay zona, calculamos por subtotal
    return subtotal > 50000 ? 0 : 2000;
}

function computeShippingPreview() {
    // actualiza preview si el carrito está abierto
    if (!$('#cart-modal').classList.contains('hidden')) renderCartItems();
    const geoRes = $('#geo-result');
    if (state.currentZone) geoRes.textContent = `Zona seleccionada: ${state.currentZone}`;
    else geoRes.textContent = '';
}

// GEOLOCALIZACIÓN (demo)
function detectGeo() {
    if (!navigator.geolocation) { $('#geo-result').textContent = 'Geolocalización no disponible'; return; }
    $('#geo-result').textContent = 'Detectando...';
    navigator.geolocation.getCurrentPosition(pos => {
        const lat = pos.coords.latitude, lon = pos.coords.longitude;
        // demo: determinar si está en "capital" o "oeste" por bounding box aproximado (ejemplo)
        // BsAs aproximado:
        const inCapital = (lat > -34.65 && lat < -34.50 && lon > -58.50 && lon < -58.35);
        const inOeste = (lat > -34.75 && lat < -34.55 && lon > -58.70 && lon < -58.45);
        let zone = '';
        if (inCapital) zone = 'capital';
        else if (inOeste) zone = 'oeste';
        else zone = 'latam';
        state.currentZone = zone;
        $('#zone-select').value = zone;
        $('#geo-result').textContent = `Ubicación detectada: lat ${lat.toFixed(4)}, lon ${lon.toFixed(4)} — Zona sugerida: ${zone}`;
        computeShippingPreview();
    }, err => {
        $('#geo-result').textContent = 'No se pudo detectar la ubicación: ' + err.message;
    }, { timeout: 10000 });
}

// UPDATE CART on load
updateCartCount();