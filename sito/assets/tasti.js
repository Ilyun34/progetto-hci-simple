/* Effetti dei tasti e del menu (home e pagine delle consegne). Stile in sito/assets/tasti.css. */
(() => {
  const ridotto = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- Onda sui tasti ----------
  const TASTI = ".btn:not(.spento), .barra button, .scelte button, .tondo, .schede a, .percorso a.tappa";
  function prepara(n) {
    if (n.classList.contains("onda")) return;
    n.classList.add("onda");
    const goccia = () => {
      let g = n.querySelector(":scope > .goccia");
      if (!g) { g = document.createElement("span"); g.className = "goccia"; g.setAttribute("aria-hidden", "true"); n.prepend(g); }
      return g; // il tasto «Proteggi» riscrive il suo testo: la goccia si rimette quando serve
    };
    const punto = (e) => {
      const g = goccia(), r = n.getBoundingClientRect();
      const senza = !e || e.clientX == null || isNaN(e.clientX);
      const x = senza ? r.width / 2 : e.clientX - r.left, y = senza ? r.height / 2 : e.clientY - r.top;
      g.style.setProperty("--x", x + "px"); g.style.setProperty("--y", y + "px");
      g.style.setProperty("--d", 2 * Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y)) + "px");
      return g;
    };
    const entra = (e) => { const g = punto(e); g.style.transition = "none"; n.classList.remove("su"); g.offsetWidth; g.style.transition = ""; n.classList.add("su"); };
    const esce = (e) => { punto(e); n.classList.remove("su"); };
    n.addEventListener("pointerenter", (e) => { if (e.pointerType !== "touch") entra(e); });
    n.addEventListener("pointerleave", (e) => { if (e.pointerType !== "touch") esce(e); });
    n.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "touch") { entra(e); setTimeout(() => esce(), 550); }
      if (!ridotto) { n.classList.remove("eco"); n.offsetWidth; n.classList.add("eco"); }
    });
    n.addEventListener("animationend", (e) => { if (e.animationName === "eco-tasto") n.classList.remove("eco"); });
    n.addEventListener("focus", () => { if (n.matches(":focus-visible")) entra(); });
    n.addEventListener("blur", () => esce());
  }
  document.querySelectorAll(TASTI).forEach(prepara);

  // ---------- Pannelli: bordo che si accende vicino al puntatore ----------
  document.querySelectorAll(".passo, .bisogno, .numero, .lista li, .task, .in-breve .punto").forEach((p) => {
    p.classList.add("pannello-luce");
    p.insertAdjacentHTML("beforeend", '<span class="luce-f" aria-hidden="true"></span><span class="luce-b" aria-hidden="true"></span>');
    p.addEventListener("pointermove", (e) => {
      const r = p.getBoundingClientRect();
      p.style.setProperty("--lx", e.clientX - r.left + "px"); p.style.setProperty("--ly", e.clientY - r.top + "px");
    });
  });

  // ---------- Mascotte nel menu ----------
  const nav = document.querySelector(".top .nav");
  if (!nav) return;
  const voci = [...nav.querySelectorAll("a")];
  if (!voci.length) return;
  nav.classList.add("con-mascotte");
  const guida = document.createElement("span"); guida.className = "binario"; guida.innerHTML = "<i></i>";
  const mini = document.createElement("span"); mini.className = "mascottina via"; mini.innerHTML = "<i></i><i></i>";
  guida.setAttribute("aria-hidden", "true"); mini.setAttribute("aria-hidden", "true");
  nav.append(guida, mini);
  const occhi = mini.querySelectorAll("i");

  const centro = (a) => a.offsetLeft + a.offsetWidth / 2;
  function misuraGuida() {
    const l = centro(voci[0]) - 12, r = centro(voci[voci.length - 1]) + 12;
    guida.style.left = l + "px"; guida.style.width = r - l + "px";
  }
  let x = null, attesa;
  function vai(a, { guarda = true } = {}) {
    const nx = centro(a) - 12;
    const l = parseFloat(guida.style.left) || 0, w = parseFloat(guida.style.width) || 1;
    guida.style.setProperty("--p", Math.max(0, Math.min(1, (nx + 12 - l) / w)));
    if (x === null || mini.classList.contains("via")) {
      mini.style.transition = "none"; mini.style.translate = nx + "px 0"; mini.offsetWidth; mini.style.transition = "";
      mini.classList.remove("via"); x = nx; return;
    }
    const d = Math.sign(nx - x); x = nx; mini.style.translate = nx + "px 0";
    if (!guarda || !d) return;
    nav.classList.add("vede");
    occhi.forEach((o) => (o.style.translate = d * 1.5 + "px 0"));
    clearTimeout(attesa);
    attesa = setTimeout(() => {
      occhi.forEach((o) => (o.style.translate = ""));
      nav.classList.remove("vede");
      mini.classList.add("batte"); setTimeout(() => mini.classList.remove("batte"), 240);
    }, 520);
  }

  // Sezione in cui si è (solo dove le sezioni sono nella pagina, cioè nella home)
  const sezioni = voci.map((a) => { const h = a.getAttribute("href") || ""; const i = h.indexOf("#"); return i === 0 ? document.getElementById(h.slice(1)) : null; });
  let qui = null;
  function aggiorna() {
    let nuova = null;
    const linea = innerHeight * 0.4;
    sezioni.forEach((s, i) => { if (s && s.getBoundingClientRect().top <= linea && s.getBoundingClientRect().bottom > linea) nuova = voci[i]; });
    if (nuova === qui) return;
    qui = nuova;
    voci.forEach((a) => a.classList.toggle("qui", a === qui));
    if (!nav.matches(":hover")) qui ? vai(qui) : mini.classList.add("via");
  }

  voci.forEach((a) => {
    a.addEventListener("pointerenter", () => vai(a));
    a.addEventListener("focus", () => vai(a));
    a.addEventListener("click", () => { if (!ridotto) { mini.classList.remove("salta"); mini.offsetWidth; mini.classList.add("salta"); } });
  });
  mini.addEventListener("animationend", (e) => { if (e.animationName === "salta-m") mini.classList.remove("salta"); });
  nav.addEventListener("pointerleave", () => { if (qui) vai(qui); else mini.classList.add("via"); });

  const prepara2 = () => { misuraGuida(); if (qui) vai(qui, { guarda: false }); };
  if (document.fonts) document.fonts.ready.then(prepara2);
  addEventListener("resize", prepara2);
  if (sezioni.some(Boolean)) { addEventListener("scroll", aggiorna, { passive: true }); aggiorna(); }
  prepara2();
})();
