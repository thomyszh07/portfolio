(() => {
  "use strict";

  /* ---------- Tema (oscuro/claro) ---------- */
  const root = document.documentElement;
  const toggle = document.getElementById("themeToggle");
  const THEME_KEY = "portfolio-theme";

  const setTheme = (t) => {
    root.setAttribute("data-theme", t);
    toggle.textContent = t === "light" ? "☀" : "☾";
  };
  setTheme(
    localStorage.getItem(THEME_KEY) ||
    (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark")
  );
  toggle.onclick = () => {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    setTheme(next);
    localStorage.setItem(THEME_KEY, next);
  };

  /* ---------- Menú móvil ---------- */
  const burger = document.getElementById("navBurger");
  const links = document.getElementById("navLinks");
  burger.onclick = () => links.classList.toggle("open");
  links.querySelectorAll("a").forEach((a) => {
    a.onclick = () => links.classList.remove("open");
  });

  /* ---------- Efecto de escritura (consola) ---------- */
  const typedRole = document.getElementById("typedRole");
  const roles = ["desarrollador_web", "creador_de_juegos_2d", "diseñador_de_interfaces"];

  if (typedRole && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let r = 0, c = 0, deleting = false;
    (function tick() {
      const word = roles[r];
      typedRole.textContent = word.slice(0, c);
      if (!deleting && c === word.length) { deleting = true; setTimeout(tick, 1200); return; }
      if (deleting && c === 0) { deleting = false; r = (r + 1) % roles.length; }
      c += deleting ? -1 : 1;
      setTimeout(tick, deleting ? 30 : 60);
    })();
  } else if (typedRole) {
    typedRole.textContent = roles[0];
  }

  /* ---------- Revelado al hacer scroll ---------- */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); observer.unobserve(e.target); }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll(".card, .fact, .section > h2, .console").forEach((el) => {
    el.classList.add("reveal");
    observer.observe(el);
  });

   /* ---------- Copiar correo ---------- */
  const copyBtn = document.getElementById("copyEmail");
  const copyHint = document.getElementById("copyHint");

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.top = "0";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    ta.setSelectionRange(0, text.length);
    let ok = false;
    try { ok = document.execCommand("copy"); } catch { ok = false; }
    ta.remove();
    return ok;
  }

  if (copyBtn) {
    copyBtn.onclick = async () => {
      const email = copyBtn.dataset.email;
      let ok = false;

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(email);
          ok = true;
        } catch { ok = false; }
      }
      if (!ok) ok = fallbackCopy(email);

      copyHint.textContent = ok ? "¡Copiado!" : "No se pudo copiar";
      copyHint.classList.toggle("copied", ok);
      setTimeout(() => {
        copyHint.textContent = "Copiar";
        copyHint.classList.remove("copied");
      }, 1800);
    };
  }
  /* ---------- Año del footer ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();