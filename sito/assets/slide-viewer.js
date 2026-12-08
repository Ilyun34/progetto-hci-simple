/*
  Visualizzatore delle slide delle consegne (Maskd · gruppo SIMPLE).

  Disegna il PDF della consegna dentro la pagina con pdf.js: una slide alla volta, con le frecce,
  la tastiera (← →), lo scorrimento col dito, le miniature e l'indice per capitoli. I link
  presenti nel PDF (per esempio al prototipo Figma) restano cliccabili. L'indirizzo ricorda la slide
  aperta (#slide-5), così si può mandare il link a una slide precisa.

  pdf.js (build «legacy» 4.10.38, licenza Apache 2.0) è in sito/assets/pdfjs.
*/
import * as pdfjs from "./pdfjs/pdf.min.mjs";

pdfjs.GlobalWorkerOptions.workerSrc = new URL("./pdfjs/pdf.worker.min.mjs", import.meta.url).href;

const root = document.querySelector("[data-slide]");
if (root) avvia(root);

async function avvia(root) {
  const url = root.dataset.slide;
  const titoli = JSON.parse(root.dataset.titoli || "{}");
  const schermo = root.querySelector(".schermo");
  const tela = schermo.querySelector("canvas");
  const carica = schermo.querySelector(".carica");
  const linkBox = schermo.querySelector(".link");
  const contatore = root.querySelector(".contatore");
  const titolo = root.querySelector(".titolo-slide");
  const prec = root.querySelector("[data-azione=prec]");
  const succ = root.querySelector("[data-azione=succ]");
  const intero = root.querySelector("[data-azione=intero]");
  const pellicola = root.querySelector(".pellicola");
  const voci = [...root.querySelectorAll(".indice [data-pagina]")];
  const indice = root.querySelector(".indice");
  const palco = root.querySelector(".palco");
  const stretto = matchMedia("(max-width: 960px)");
  // sul telefono l'indice parte chiuso; sul computer è alto quanto le slide e scorre da solo
  if (indice && stretto.matches) indice.open = false;
  const misuraIndice = () => { if (indice) indice.style.maxHeight = stretto.matches ? "" : `${palco.offsetHeight}px`; };

  let pdf;
  try {
    pdf = await pdfjs.getDocument({ url, isEvalSupported: false }).promise;
  } catch (e) {
    console.error(e);
    carica.innerHTML = `Non riesco a mostrare le slide qui. <a href="${url}" target="_blank" rel="noopener">Apri il PDF</a>`;
    return;
  }
  const totale = pdf.numPages;
  let attuale = Math.min(totale, Math.max(1, parseInt((location.hash.match(/^#slide-(\d+)$/) || [])[1] || "1", 10)));
  let turno = 0;
  const pagine = new Map();
  const pagina = (n) => {
    if (!pagine.has(n)) pagine.set(n, pdf.getPage(n));
    return pagine.get(n);
  };

  // Le slide hanno tutte lo stesso formato: lo prendo dalla prima
  const p1 = await pagina(1);
  const v1 = p1.getViewport({ scale: 1 });
  schermo.style.aspectRatio = `${v1.width} / ${v1.height}`;
  pellicola.style.setProperty("--ar", `${v1.width} / ${v1.height}`);

  async function disegna(n) {
    const mio = ++turno;
    const p = await pagina(n);
    const larghezza = schermo.clientWidth || 960;
    const altezza = schermo.clientHeight || 540;
    const base = p.getViewport({ scale: 1 });
    const scala = Math.min(larghezza / base.width, altezza / base.height);
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    const vp = p.getViewport({ scale: scala * dpr });
    const fuori = document.createElement("canvas");
    fuori.width = Math.round(vp.width);
    fuori.height = Math.round(vp.height);
    await p.render({ canvasContext: fuori.getContext("2d"), viewport: vp }).promise;
    if (mio !== turno) return;
    tela.width = fuori.width;
    tela.height = fuori.height;
    tela.getContext("2d").drawImage(fuori, 0, 0);
    carica.hidden = true;
    // link del PDF sopra la slide
    linkBox.replaceChildren();
    const ann = await p.getAnnotations({ intent: "display" });
    const vpCss = p.getViewport({ scale: scala });
    const offX = (larghezza - vpCss.width) / 2, offY = (altezza - vpCss.height) / 2;
    for (const a of ann) {
      if (a.subtype !== "Link" || !a.url) continue;
      const [x1, y1, x2, y2] = vpCss.convertToViewportRectangle(a.rect);
      const el = document.createElement("a");
      el.className = "link-pdf";
      el.href = a.url;
      el.target = "_blank";
      el.rel = "noopener";
      el.title = a.url;
      el.setAttribute("aria-label", `Link nella slide: ${a.url}`);
      Object.assign(el.style, {
        left: `${offX + Math.min(x1, x2)}px`, top: `${offY + Math.min(y1, y2)}px`,
        width: `${Math.abs(x2 - x1)}px`, height: `${Math.abs(y2 - y1)}px`,
      });
      linkBox.append(el);
    }
  }

  function vai(n, { scorri = true } = {}) {
    n = Math.min(totale, Math.max(1, n));
    attuale = n;
    contatore.innerHTML = `${n} <small>/ ${totale}</small>`;
    titolo.textContent = titoli[n] || "";
    prec.disabled = n === 1;
    succ.disabled = n === totale;
    history.replaceState(null, "", `#slide-${n}`);
    for (const b of pellicola.children) b.toggleAttribute("aria-current", +b.dataset.pagina === n);
    // nell'indice resta evidenziata la voce più vicina prima di questa slide
    let voce = null;
    for (const v of voci) if (+v.dataset.pagina <= n) voce = v;
    voci.forEach((v) => v.toggleAttribute("aria-current", v === voce));
    if (scorri) {
      const t = pellicola.children[n - 1];
      if (t) pellicola.scrollTo({ left: t.offsetLeft - pellicola.clientWidth / 2 + t.clientWidth / 2, behavior: "smooth" });
    }
    disegna(n);
    if (n < totale) pagina(n + 1);
  }

  // miniature, disegnate solo quando entrano nella striscia
  const osserva = new IntersectionObserver((voci) => {
    for (const e of voci) {
      if (!e.isIntersecting) continue;
      osserva.unobserve(e.target);
      const n = +e.target.dataset.pagina;
      pagina(n).then((p) => {
        const c = e.target.querySelector("canvas");
        const base = p.getViewport({ scale: 1 });
        const vp = p.getViewport({ scale: (264 / base.width) });
        c.width = vp.width;
        c.height = vp.height;
        p.render({ canvasContext: c.getContext("2d"), viewport: vp });
      });
    }
  }, { root: pellicola, rootMargin: "0px 400px" });
  for (let n = 1; n <= totale; n++) {
    const b = document.createElement("button");
    b.type = "button";
    b.dataset.pagina = n;
    b.setAttribute("aria-label", `Slide ${n}${titoli[n] ? ": " + titoli[n] : ""}`);
    b.innerHTML = `<canvas></canvas><span>${n}</span>`;
    b.addEventListener("click", () => vai(n, { scorri: false }));
    pellicola.append(b);
    osserva.observe(b);
  }

  prec.addEventListener("click", () => vai(attuale - 1));
  succ.addEventListener("click", () => vai(attuale + 1));
  schermo.querySelector(".zona.prec").addEventListener("click", () => vai(attuale - 1));
  schermo.querySelector(".zona.succ").addEventListener("click", () => vai(attuale + 1));
  voci.forEach((v) => v.addEventListener("click", () => {
    vai(+v.dataset.pagina);
    if (stretto.matches) schermo.scrollIntoView({ behavior: "smooth", block: "center" });
  }));

  // tastiera: funziona quando le slide sono sullo schermo e non si sta scrivendo
  let visibile = false;
  new IntersectionObserver(([e]) => (visibile = e.intersectionRatio > 0.4), { threshold: [0, 0.4, 1] }).observe(schermo);
  addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || /input|textarea|select/i.test(e.target.tagName)) return;
    if (!visibile && !document.fullscreenElement) return;
    if (e.key === "ArrowRight" || e.key === "PageDown") { vai(attuale + 1); e.preventDefault(); }
    else if (e.key === "ArrowLeft" || e.key === "PageUp") { vai(attuale - 1); e.preventDefault(); }
    else if (e.key === "Home") { vai(1); e.preventDefault(); }
    else if (e.key === "End") { vai(totale); e.preventDefault(); }
  });

  // scorrimento col dito
  let x0 = null, y0 = null;
  schermo.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") { x0 = e.clientX; y0 = e.clientY; } });
  schermo.addEventListener("pointerup", (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0, dy = e.clientY - y0;
    x0 = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) vai(attuale + (dx < 0 ? 1 : -1));
  });

  // schermo intero
  if (!schermo.requestFullscreen) intero.hidden = true;
  intero.addEventListener("click", () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else schermo.requestFullscreen().catch(() => {});
  });

  // ridisegno quando cambia la dimensione (rotazione del telefono, schermo intero…)
  let attesa;
  new ResizeObserver(() => { clearTimeout(attesa); attesa = setTimeout(() => disegna(attuale), 120); }).observe(schermo);
  new ResizeObserver(misuraIndice).observe(palco);

  vai(attuale);
}
