(() => {
  const style = document.createElement("style");
  style.textContent = `
    .promo { width: min(397px, calc(100% - 32px)); padding: 0; border: 0; border-radius: 12px; overflow: hidden; color: #fff; text-align: center; box-shadow: 0 20px 60px #0006; }
    .promo::backdrop { background: rgb(0 0 0 / .6); }
    .promo-body { position: relative; isolation: isolate; padding: 36px 32px; }
    .promo-body img { position: absolute; inset: 0; z-index: -2; width: 100%; height: 100%; object-fit: cover; filter: grayscale(1); }
    .promo-body::before { content: ""; position: absolute; inset: 0; z-index: -1; background: #0007; }
    .promo h2 { margin: 0; font-size: 22px; font-weight: 700; line-height: 1.3; }
    .promo p { margin: 8px 0 24px; font-size: 15px; line-height: 1.35; }
    .promo input, .promo .send { width: 100%; border: 0; border-radius: 4px; font: inherit; font-size: 14px; }
    .promo input { height: 46px; margin-bottom: 12px; padding: 0 15px; background: #fff; color: #000; }
    .promo .send { height: 45px; background: #222; color: #fff; cursor: pointer; }
    .promo small { display: block; margin-top: 14px; font-size: 10px; font-weight: 700; line-height: 1.4; }
    .promo small a { text-decoration: underline; }
    .promo .close { position: absolute; top: 30px; right: 30px; display: grid; place-items: center; width: 28px; height: 28px; padding: 0; border: 0; border-radius: 50%; background: #fff; color: #000; font-size: 16px; cursor: pointer; }
    .promo h2 { padding-inline: 24px; }
    @media (prefers-reduced-motion: no-preference) {
      .promo[open] { animation: promo-in .5s cubic-bezier(.165,.84,.44,1) both; }
    }
    @keyframes promo-in { from { opacity: 0; translate: 0 40px; } }
    .promo-tab { position: fixed; z-index: 20; left: 25px; bottom: 25px; display: flex; align-items: center; height: 66px; border-radius: 10px; background: #050505; color: #fff; box-shadow: 0 6px 24px #0004; }
    .promo-tab[hidden] { display: none; }
    .promo-tab button { height: 100%; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; }
    .promo-tab .open { padding: 0 6px 0 20px; font-size: 18px; font-weight: 700; }
    .promo-tab .dismiss { padding: 0 14px 0 8px; color: #999; font-size: 14px; }
    .promo-tab .dismiss:hover { color: #fff; }
    .wme-controls { bottom: 105px !important; }
    @media (prefers-reduced-motion: no-preference) {
      .promo-tab { animation: tab-in .6s cubic-bezier(.165,.84,.44,1) .4s both; transition: translate .25s ease; }
      .promo-tab:hover { translate: 0 -4px; }
    }
    @keyframes tab-in { from { opacity: 0; translate: 0 120%; } }
  `;

  const dialog = document.createElement("dialog");
  dialog.className = "promo";
  dialog.setAttribute("aria-labelledby", "promo-title");
  dialog.innerHTML = `
    <div class="promo-body">
      <img src="media/boulder-view-800.webp" alt="" />
      <button type="button" class="close" aria-label="Cerrar">✕</button>
      <h2 id="promo-title">10% off en todo tu pedido</h2>
      <p>Sumate y enterate de la próxima tanda de LIKKEN.</p>
      <form>
        <input name="name" placeholder="Nombre" aria-label="Nombre" autocomplete="given-name" required />
        <input name="email" type="email" placeholder="Correo" aria-label="Correo electrónico" autocomplete="email" required />
        <button type="submit" class="send">Enviar</button>
      </form>
      <small>Al anotarte aceptás recibir correos de LIKKEN. Leé la <a href="privacidad.html">política de privacidad</a> y los <a href="terminos.html">términos del servicio</a>.</small>
    </div>`;

  const HIDDEN_KEY = "likken-mock-8-boton-oculto";
  const tab = document.createElement("div");
  tab.className = "promo-tab";
  tab.hidden = true;
  tab.innerHTML = '<button type="button" class="open">10% off</button><button type="button" class="dismiss" aria-label="Ocultar el descuento">✕</button>';
  const showTab = () => {
    try { if (sessionStorage.getItem(HIDDEN_KEY)) return; } catch {}
    tab.hidden = false;
  };
  tab.querySelector(".open").addEventListener("click", () => { tab.hidden = true; dialog.showModal(); });
  tab.querySelector(".dismiss").addEventListener("click", () => {
    tab.hidden = true;
    try { sessionStorage.setItem(HIDDEN_KEY, "1"); } catch {}
  });
  dialog.addEventListener("close", showTab);

  dialog.querySelector(".close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  dialog.querySelector("form").addEventListener("submit", (e) => {
    e.preventDefault();
    e.target.outerHTML = '<p role="status">¡Gracias! Esto es una maqueta: tus datos todavía no se guardan.</p>';
  });

  document.head.append(style);
  document.body.append(dialog, tab);
  showTab();
})();
