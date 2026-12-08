/*
  Mascotte che accompagna (Maskd · gruppo SIMPLE).
  Nelle pagine delle consegne la mascotte resta sempre in basso a destra, come in home quando si scorre:
  sbatte le palpebre, ogni tanto fa un saltino e con un clic riporta all'inizio della pagina.
*/
(() => {
  const ridotto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const c = document.createElement("button");
  c.type = "button";
  c.className = "compagno";
  c.setAttribute("aria-label", "Torna all'inizio della pagina");
  c.innerHTML = '<span class="corpo"><span class="occhio"></span><span class="occhio"></span></span>';
  document.body.append(c);
  const corpo = c.querySelector(".corpo");
  c.addEventListener("click", () => scrollTo({ top: 0, behavior: ridotto ? "auto" : "smooth" }));
  // sopra il footer scuro diventa bianca con gli occhi blu, come il logo del footer
  const piede = document.querySelector("footer");
  const tono = () => {
    if (!piede) return;
    const r = c.getBoundingClientRect();
    c.classList.toggle("chiaro", piede.getBoundingClientRect().top < r.top + r.height / 2);
  };
  addEventListener("scroll", tono, { passive: true });
  addEventListener("resize", tono);
  tono();
  if (ridotto) return;
  setInterval(() => { corpo.classList.add("batte"); setTimeout(() => corpo.classList.remove("batte"), 200); }, 4200);
  setInterval(() => {
    if (c.matches(":hover")) return;
    corpo.classList.remove("salta"); void corpo.offsetWidth; corpo.classList.add("salta");
  }, 7000);
})();
