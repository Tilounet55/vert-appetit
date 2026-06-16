/* ============================================================
   VERT APPÉTIT — Interactions
   ============================================================ */
(function () {
  "use strict";

  const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Intro d'ouverture ---------- */
  const intro = document.getElementById("intro");
  if (intro) {
    const lancer = () => document.body.classList.add("intro-done");
    if (reduit) {
      // Pas d'animation : on masque tout de suite
      intro.style.display = "none";
      document.body.classList.add("intro-done");
    } else {
      // Laisse jouer la cascade du nom + le trait, puis soulève l'écran
      window.setTimeout(lancer, 2200);
    }
  }

  /* ---------- En-tête compact au scroll ---------- */
  const header = document.querySelector(".site-header");
  const onScroll = () => {
    if (!header) return;
    if (window.scrollY > 40) header.classList.add("compact");
    else header.classList.remove("compact");
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Menu mobile ---------- */
  const burger = document.querySelector(".burger");
  const nav = document.querySelector(".nav");
  if (burger && nav) {
    burger.addEventListener("click", () => nav.classList.toggle("ouvert"));
    nav.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => nav.classList.remove("ouvert"))
    );
  }

  /* ---------- Révélations au scroll ---------- */
  const cibles = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduit) {
    const io = new IntersectionObserver(
      (entrees) => {
        entrees.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("vu");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    cibles.forEach((c) => io.observe(c));
  } else {
    cibles.forEach((c) => c.classList.add("vu"));
  }

  /* ---------- Parallaxe des feuilles (souris + scroll) ---------- */
  const feuilles = Array.from(document.querySelectorAll(".feuille"));
  if (feuilles.length && !reduit) {
    let sx = 0, sy = 0; // position souris normalisée

    window.addEventListener("mousemove", (e) => {
      sx = e.clientX / window.innerWidth - 0.5;
      sy = e.clientY / window.innerHeight - 0.5;
    });

    let raf;
    const boucle = () => {
      const scroll = window.scrollY;
      feuilles.forEach((f, i) => {
        const prof = (i + 1) * 9;          // profondeur différente par feuille
        const tx = sx * prof;
        const ty = sy * prof + scroll * (0.04 + i * 0.015);
        f.style.transform = `translate(${tx}px, ${-ty}px)`;
      });
      raf = window.requestAnimationFrame(boucle);
    };
    boucle();
    window.addEventListener("beforeunload", () => window.cancelAnimationFrame(raf));
  }

  /* ---------- Cascade du titre héro (révèle les lignes) ---------- */
  const lignes = document.querySelectorAll(".hero h1 .ligne > span");
  if (lignes.length && !reduit) {
    lignes.forEach((sp, i) => {
      sp.style.transform = "translateY(110%)";
      sp.style.transition = "transform 1s cubic-bezier(0.22,1,0.36,1)";
      const t = (intro ? 2500 : 200) + i * 130;
      window.setTimeout(() => { sp.style.transform = "translateY(0)"; }, t);
    });
  }

  /* ---------- Newsletter (démo, pas de back-end) ---------- */
  const form = document.querySelector(".news form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const inp = form.querySelector("input");
      const btn = form.querySelector("button");
      if (inp && inp.value) {
        btn.textContent = "Merci !";
        inp.value = "";
        inp.placeholder = "Inscription bien reçue ✓";
        window.setTimeout(() => { btn.textContent = "S'inscrire"; }, 2500);
      }
    });
  }
})();
