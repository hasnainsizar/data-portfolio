(() => {
  "use strict";

  const nav = document.querySelector(".nav");
  const links = nav ? Array.from(nav.querySelectorAll("a")) : [];
  const sections = links.map((l) => document.querySelector(l.getAttribute("href")));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Scrollspy: active is the last section whose top sits above a line 40% down
  // the viewport; the last item is forced active within 2px of page bottom.
  let ticking = false;

  function update() {
    ticking = false;
    if (!links.length) return;

    const line = window.innerHeight * 0.4;
    let active = 0;
    sections.forEach((section, i) => {
      if (section && section.getBoundingClientRect().top <= line) active = i;
    });

    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (atBottom) active = links.length - 1;

    links.forEach((link, i) => link.classList.toggle("is-active", i === active));
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();

  // Cursor spotlight: skip on touch devices and under reduced motion.
  if (!reduce && !matchMedia("(pointer: coarse)").matches) {
    const root = document.documentElement;
    window.addEventListener(
      "pointermove",
      (e) => {
        root.style.setProperty("--spot-x", e.clientX + "px");
        root.style.setProperty("--spot-y", e.clientY + "px");
      },
      { passive: true }
    );
  }
})();
