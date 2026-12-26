(() => {
  const PAGE_SIZE = 12;
  const STORAGE_KEY = "likken-mock-8-cart";
  const WHATSAPP_URL = "https://wa.me/?text=";
  const INK = "#121212", LILAC = "#715e7c", WHITE = "#ffffff";
  const METAL = "#b9bbbf", SHADE = "rgba(18,18,18,.12)";

  const rope = (d, main, accent) =>
    `<g fill="none" stroke-linecap="round"><path d="${d}" stroke="${INK}" stroke-width="25"/><path d="${d}" stroke="${main}" stroke-width="21"/><path d="${d}" stroke="${accent}" stroke-width="21" stroke-dasharray="4 13" stroke-linecap="butt"/><path d="${d}" stroke="${SHADE}" stroke-width="5" stroke-dasharray="10 7"/></g>`;
  const outline = `stroke="${INK}" stroke-width="3" stroke-linejoin="round"`;

  const SHAPES = {
    belt: (m, a) =>
      rope("M150 112C228 112 252 160 248 214C244 276 200 300 148 298C92 296 52 262 54 204C56 150 92 112 150 112", m, a) +
      rope("M118 298C112 326 100 340 84 352", m, a) + rope("M166 298C176 322 196 330 220 334", m, a) +
      `<rect x="112" y="92" width="76" height="42" rx="9" fill="${METAL}" ${outline}/><rect x="126" y="103" width="48" height="20" rx="4" fill="none" ${outline}/><path d="M150 103v20" stroke="${INK}" stroke-width="6"/>`,
    strap: (m, a) =>
      rope("M92 330C40 220 70 90 150 90S260 220 208 330", m, a) +
      [92, 208].map((x) => `<rect x="${x - 14}" y="318" width="28" height="30" rx="5" fill="${INK}"/><circle cx="${x}" cy="360" r="13" fill="none" stroke="${METAL}" stroke-width="5"/>`).join(""),
    loop: (m, a) =>
      rope("M150 110C225 110 245 170 225 250C205 320 95 320 75 250C55 170 75 110 150 110", m, a) +
      `<rect x="128" y="290" width="44" height="34" rx="8" fill="${a}" ${outline}/>`,
    keychain: (m, a) =>
      `<circle cx="150" cy="128" r="34" fill="none" stroke="${METAL}" stroke-width="11"/>` +
      rope("M150 170C110 220 108 290 150 292S190 220 150 170", m, a) + rope("M150 292v54", m, a),
    bag: (m, a) =>
      `<path d="M76 132h148l-12 160q-3 30-62 30t-62-30z" fill="${m}" ${outline}/><ellipse cx="150" cy="132" rx="74" ry="20" fill="${a}" ${outline}/><ellipse cx="150" cy="132" rx="54" ry="11" fill="${INK}"/><path d="M84 200q66 28 132 0" fill="none" stroke="${a}" stroke-width="14"/><path d="M96 118C90 60 210 60 204 118" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M132 244l18-26 18 26-18 12z" fill="${a}" ${outline}/>`,
    tee: (m, a) =>
      `<path d="M106 108l-66 34 24 58 30-12v128h112V188l30 12 24-58-66-34q-10 26-44 26t-44-26z" fill="${m}" ${outline}/><path d="M106 108q10 26 44 26t44-26" fill="none" stroke="${a}" stroke-width="7"/><path d="M112 238l28-44 16 22 12-14 22 36z" fill="${a}"/>`,
    print: (m, a) =>
      `<rect x="54" y="80" width="192" height="250" fill="${WHITE}" ${outline}/><rect x="70" y="96" width="160" height="190" fill="${m}"/><circle cx="190" cy="140" r="20" fill="${a}"/><path d="M70 286l52-96 30 46 24-28 54 78z" fill="${a}" ${outline}/><path d="M104 308h92" stroke="${INK}" stroke-width="4"/>`,
  };

  const art = (product, view = "main", label = "") => {
    const [main, accent] = product.colors;
    const zoom = view === "detail" ? ' transform="translate(150 200) rotate(-14) scale(1.55) translate(-150 -200)"' : "";
    const a11y = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"';
    return `<svg class="art" viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" ${a11y}><rect width="300" height="400" fill="${view === "detail" ? "#e9e9ec" : "#f4f4f4"}"/><ellipse cx="150" cy="362" rx="96" ry="9" fill="${SHADE}"/><g${zoom}>${SHAPES[product.kind](main, accent)}</g></svg>`;
  };

  const CATEGORIES = {
    apparel: { name: "Apparel", kind: "tee", banner: "boulder-spot", price: 26000, about: "Remera de algodón, corte amplio para moverse sin tirones.", items: ["Habitar la roca", "Comunidad", "Compañía de ruta", "Topografía", "Liquen"] },
    belts: { name: "Belts", kind: "belt", banner: "belay-trees", price: 18000, about: "Cinturón trenzado con cuerda de escalada en desuso, con hebilla metálica regulable.", items: ["Liquen", "Granito", "Lavanda", "Musgo", "Cumbre", "Atardecer", "Diedro", "Vivac", "Fisura", "Arista", "Regleta", "Desplome", "Placa", "Techo", "Travesía"] },
    "camera-straps": { name: "Camera straps", kind: "strap", banner: "belay-ropes", price: 24000, about: "Correa para cámara hecha con cuerda, con extremos reforzados.", items: ["Mirador", "Niebla", "Bosque", "Cresta", "Aurora"] },
    "chalk-bags": { name: "Chalk bags", kind: "bag", banner: "crashpad-forest", price: 22000, about: "Magnesera de lona resistente, interior de polar y cierre con cordón.", items: ["Bloque", "Colonia", "Espora", "Caliza", "Sombra", "Brote"] },
    keychains: { name: "Keychains", kind: "keychain", banner: "cave-boulder", price: 5000, about: "Llavero anudado con retazos de cuerda.", items: ["Nudo", "As de guía", "Ocho", "Pescador", "Prusik", "Mariposa"] },
    prints: { name: "Prints", kind: "print", banner: "lake-spires", price: 12000, about: "Lámina impresa en papel de alto gramaje, sin marco.", items: ["Agujas", "Valle", "Pared norte", "Refugio", "Senda"] },
    "waist-loops": { name: "Waist loops", kind: "loop", banner: "crag-group", price: 9000, about: "Lazo de cintura para colgar la magnesera.", items: ["Base", "Reunión", "Pegue", "Encadene"] },
  };

  const PALETTE = [[LILAC, INK], [INK, WHITE], [LILAC, WHITE], [INK, LILAC], [WHITE, LILAC], [WHITE, INK]];
  const SALE_EVERY = 5, SALE_FACTOR = 0.85;

  const PRODUCTS = Object.entries(CATEGORIES).flatMap(([slug, category]) =>
    category.items.map((name, index) => {
      const onSale = index % SALE_EVERY === 2;
      return {
        id: `${slug}-${index}`,
        category: slug,
        kind: category.kind,
        name,
        colors: PALETTE[index % PALETTE.length],
        price: onSale ? Math.round(category.price * SALE_FACTOR) : category.price,
        compareAt: onSale ? category.price : null,
        stock: 0,
      };
    })
  );

  const money = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 });
  const price = (p) => `<p class="price">${p.compareAt ? `<s>${money.format(p.compareAt)}</s> ` : ""}${money.format(p.price)}</p>`;
  const byId = (id) => PRODUCTS.find((p) => p.id === id);
  const link = (p) => `coleccion.html?c=${p.category}&p=${p.id}`;

  const readCart = () => {
    try {
      return Object.fromEntries(Object.entries(JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}).filter(([id, q]) => byId(id)?.stock > 0 && q > 0));
    } catch { return {}; }
  };
  let cart = readCart();

  const drawer = (side, title) => {
    const dialog = document.createElement("dialog");
    dialog.className = `drawer drawer-${side}`;
    dialog.setAttribute("aria-label", title);
    dialog.innerHTML = `<div class="drawer-inner"><div class="drawer-head"><h2>${title}</h2><button type="button" data-close aria-label="Cerrar">✕</button></div><div class="drawer-body"></div><div class="drawer-foot"></div></div>`;
    dialog.addEventListener("click", (e) => { if (e.target === dialog || e.target.closest("[data-close]")) dialog.close(); });
    document.body.append(dialog);
    return { dialog, body: dialog.querySelector(".drawer-body"), foot: dialog.querySelector(".drawer-foot") };
  };

  const cartDrawer = drawer("right", "Tu carrito");
  const cartButton = document.querySelector('.icons [aria-label="Cart"]');

  const setQuantity = (id, quantity) => {
    const allowed = Math.min(quantity, byId(id).stock);
    if (allowed > 0) cart[id] = allowed;
    else delete cart[id];
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); } catch {}
    renderCart();
  };

  const renderCart = () => {
    const lines = Object.entries(cart).map(([id, quantity]) => ({ product: byId(id), quantity }));
    const total = lines.reduce((sum, l) => sum + l.quantity * l.product.price, 0);
    const count = lines.reduce((sum, l) => sum + l.quantity, 0);
    cartButton.dataset.count = count || "";
    cartDrawer.body.innerHTML = lines.length
      ? lines.map(({ product: p, quantity }) => `<div class="line"><div class="thumb">${art(p)}</div><div><p>${p.name}</p>${price(p)}<div class="quantity"><button type="button" data-set="${p.id}" data-to="${quantity - 1}" aria-label="Restar uno">−</button><span>${quantity}</span><button type="button" data-set="${p.id}" data-to="${quantity + 1}" aria-label="Sumar uno" ${quantity >= p.stock ? "disabled" : ""}>+</button></div></div><button type="button" class="text-button" data-set="${p.id}" data-to="0">Quitar</button></div>`).join("")
      : "<p>Tu carrito está vacío.</p>";
    const order = `Hola LIKKEN, quiero hacer este pedido:\n${lines.map((l) => `• ${l.quantity} × ${CATEGORIES[l.product.category].name} ${l.product.name}`).join("\n")}\nTotal: ${money.format(total)}`;
    cartDrawer.foot.innerHTML = lines.length
      ? `<p class="total"><span>Subtotal</span><strong>${money.format(total)}</strong></p><a class="btn-solid wide" target="_blank" rel="noopener noreferrer" href="${WHATSAPP_URL}${encodeURIComponent(order)}">Finalizar pedido</a>`
      : "";
  };

  cartButton.addEventListener("click", (e) => { e.preventDefault(); cartDrawer.dialog.showModal(); });
  document.addEventListener("click", (e) => {
    const set = e.target.closest("[data-set]");
    if (set) setQuantity(set.dataset.set, Number(set.dataset.to));
    const add = e.target.closest("[data-add]");
    if (add) {
      setQuantity(add.dataset.add, (cart[add.dataset.add] || 0) + 1);
      cartDrawer.dialog.showModal();
    }
  });
  renderCart();

  const REVEAL_MARGIN = "0px 0px -150px 0px";
  const revealer = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        revealer.unobserve(entry.target);
      }), { rootMargin: REVEAL_MARGIN })
    : null;
  const reveal = (selector) => {
    if (!revealer) return;
    document.documentElement.classList.add("reveal-ready");
    requestAnimationFrame(() => requestAnimationFrame(() => document.querySelectorAll(selector).forEach((element) => revealer.observe(element))));
  };
  reveal(".catalog a.card");

  const root = document.querySelector("[data-collection]");
  if (!root) return;

  const card = (p) =>
    `<li class="product"><div class="media">${p.stock === 0 ? '<span class="tag">Agotado</span>' : p.compareAt ? '<span class="tag sale">Oferta</span>' : ""}<a href="${link(p)}" aria-label="${p.name}"><div class="zoom">${art(p)}</div></a>${p.stock ? `<button type="button" class="quick" data-add="${p.id}">+ Agregar</button>` : ""}</div><h2><a href="${link(p)}">${p.name}</a></h2>${price(p)}</li>`;

  const params = new URLSearchParams(location.search);
  const slug = CATEGORIES[params.get("c")] ? params.get("c") : Object.keys(CATEGORIES)[0];
  const category = CATEGORIES[slug];
  const items = PRODUCTS.filter((p) => p.category === slug);
  const product = items.find((p) => p.id === params.get("p"));
  const tabs = `<nav class="tabs" aria-label="Categorías"><a href="shop.html">Todas</a>${Object.entries(CATEGORIES).map(([key, c]) => `<a href="coleccion.html?c=${key}" ${key === slug ? 'aria-current="page"' : ""}>${c.name}</a>`).join("")}</nav>`;
  document.title = `${product ? product.name : category.name} — LIKKEN`;

  if (product) {
    const related = items.filter((p) => p !== product).slice(0, 4);
    root.innerHTML = `${tabs}<div class="detail"><div><div class="stage">${art(product, "main", product.name)}</div><div class="thumbs"><button type="button" data-view="main" aria-pressed="true" aria-label="Vista general">${art(product)}</button><button type="button" data-view="detail" aria-pressed="false" aria-label="Detalle">${art(product, "detail")}</button></div></div><div class="info"><h1>${product.name}</h1>${price(product)}<p>${category.about}</p><button type="button" class="btn-solid wide" data-add="${product.id}" ${product.stock ? "" : "disabled"}>${product.stock ? "Agregar al carrito" : "Agotado"}</button><p class="meta">Coordinamos envío y pago por WhatsApp.</p></div></div><h2 class="related">También en ${category.name}</h2><ul class="products">${related.map(card).join("")}</ul>`;
    root.querySelector(".thumbs").addEventListener("click", (e) => {
      const button = e.target.closest("[data-view]");
      if (!button) return;
      root.querySelector(".stage").innerHTML = art(product, button.dataset.view, product.name);
      root.querySelectorAll("[data-view]").forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    });
    return;
  }

  root.insertAdjacentHTML("beforebegin", `<section class="hero hero-page shop-hero"><picture><img src="media/${category.banner}-1600.webp" alt="" /></picture><h1><span class="crop"><span class="rise">${category.name}</span></span></h1></section>`);
  document.body.classList.add("with-hero");
  root.innerHTML = `${tabs}<div class="toolbar"><button type="button" class="filter">☰ Filtrar</button><p class="meta count" aria-live="polite"></p></div><ul class="products"></ul><nav class="pages" aria-label="Paginación"></nav>`;

  const filters = drawer("left", "Filtrar");
  filters.body.innerHTML = `<label><input type="checkbox" name="in" /> Disponible (${items.filter((p) => p.stock).length})</label><label><input type="checkbox" name="out" /> Agotado (${items.filter((p) => !p.stock).length})</label><label>Precio desde<input type="number" name="min" min="0" /></label><label>Precio hasta<input type="number" name="max" min="0" /></label>`;
  filters.foot.innerHTML = '<button type="button" class="btn-solid wide" data-close></button>';
  root.querySelector(".filter").addEventListener("click", () => filters.dialog.showModal());

  let page = 1;
  const render = () => {
    const field = (name) => filters.body.querySelector(`[name="${name}"]`);
    const inStock = field("in").checked, outOfStock = field("out").checked;
    const min = Number(field("min").value) || 0, max = Number(field("max").value) || Infinity;
    const found = items.filter((p) => (inStock === outOfStock || p.stock > 0 === inStock) && p.price >= min && p.price <= max);
    const total = Math.max(1, Math.ceil(found.length / PAGE_SIZE));
    page = Math.min(page, total);
    root.querySelector(".products").innerHTML = found.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map(card).join("") || "<li>No hay productos con esos filtros.</li>";
    root.querySelector(".count").textContent = `${found.length} ${found.length === 1 ? "producto" : "productos"}`;
    filters.foot.querySelector("button").textContent = `Ver ${found.length}`;
    root.querySelector(".pages").innerHTML = total > 1 ? Array.from({ length: total }, (_, i) => `<button type="button" data-page="${i + 1}" ${i + 1 === page ? 'aria-current="page"' : ""}>${i + 1}</button>`).join("") : "";
  };
  filters.body.addEventListener("input", () => { page = 1; render(); });
  root.querySelector(".pages").addEventListener("click", (e) => {
    if (!e.target.dataset.page) return;
    page = Number(e.target.dataset.page);
    render();
    root.scrollIntoView({ behavior: "smooth" });
  });
  render();
})();
