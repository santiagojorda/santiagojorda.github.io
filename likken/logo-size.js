(() => {
  const STORAGE_KEY = "likken-logo-arriba";
  const DEFAULT_SIZE = 122, MIN_SIZE = 100, MAX_SIZE = 420, STEP = 2;
  const root = document.documentElement;
  const saved = () => {
    try { return Number(localStorage.getItem(STORAGE_KEY)) || DEFAULT_SIZE; } catch { return DEFAULT_SIZE; }
  };
  const apply = (size) => root.style.setProperty("--logo-big", size + "px");
  apply(saved());

  const mount = (controls) => {
    const toggle = controls.querySelector("button[aria-pressed]");
    const label = document.createElement("label");
    label.style.cssText = "display:flex;align-items:center;gap:8px;padding:6px 12px;border-radius:999px;background:#000;color:#fff;font:14px 'Courier New',monospace";
    label.innerHTML = `Logo <input type="range" min="${MIN_SIZE}" max="${MAX_SIZE}" step="${STEP}" /> <output></output>`;
    const input = label.querySelector("input"), output = label.querySelector("output");
    const show = (size) => {
      input.value = size;
      output.textContent = size + " px";
      apply(size);
    };
    input.addEventListener("input", () => {
      show(Number(input.value));
      try { localStorage.setItem(STORAGE_KEY, input.value); } catch {}
    });
    const sync = () => (label.style.display = toggle.getAttribute("aria-pressed") === "true" ? "flex" : "none");
    new MutationObserver(sync).observe(toggle, { attributes: true, attributeFilter: ["aria-pressed"] });
    controls.append(label);
    show(saved());
    sync();
  };

  const watcher = new MutationObserver(() => {
    const controls = document.querySelector(".wme-controls");
    if (!controls?.querySelector("button[aria-pressed]")) return;
    watcher.disconnect();
    mount(controls);
  });
  watcher.observe(document.body, { childList: true, subtree: true });
})();
