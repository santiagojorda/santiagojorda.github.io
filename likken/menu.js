(() => {
  const toggle = document.querySelector(".menu-toggle");
  if (!toggle) return;

  const LINKS = [["Inicio", "index.html"], ["Blog", "blog.html"], ["Comunidad", "salidas.html"], ["Shop", "shop.html"], ["About us", "nosotros.html"], ["Log in", "#contacto"]];
  const current = location.pathname.split("/").pop() || "index.html";
  const items = LINKS.map(([label, href], index) =>
    `<li class="menu-appear" style="--step:${index + 2}"><a href="${href}" ${href === current ? 'aria-current="page"' : ""}>${label}</a></li>`
  ).join("");

  const menu = document.createElement("dialog");
  menu.className = "menu-drawer";
  menu.setAttribute("aria-label", "Menú");
  menu.innerHTML = `
    <div class="menu-head menu-appear" style="--step:1">
      <button type="button" class="menu-close" aria-label="Cerrar menú"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19" /></svg></button>
    </div>
    <ul>${items}</ul>
    <a class="menu-social menu-appear" style="--step:${LINKS.length + 2}" href="https://www.instagram.com/likken.climb" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
      <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.3" cy="6.7" r=".6" /></svg>
    </a>`;
  document.body.append(menu);

  toggle.addEventListener("click", () => {
    menu.showModal();
    toggle.setAttribute("aria-expanded", "true");
  });
  menu.addEventListener("close", () => toggle.setAttribute("aria-expanded", "false"));
  menu.addEventListener("click", (e) => {
    if (e.target === menu || e.target.closest("a, .menu-close")) menu.close();
  });
  matchMedia("(min-width: 990px)").addEventListener("change", (e) => e.matches && menu.close());
})();
