/* Shilpa Kankaria — portfolio interactions */
(() => {
  // Reveal on scroll
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -5% 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // Nav: shadow when scrolled, hide on scroll-down
  const nav = document.querySelector(".nav");
  let lastY = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle("is-scrolled", y > 24);
    nav.classList.toggle("is-hidden", y > 360 && y > lastY && !nav.classList.contains("menu-open"));
    lastY = y;

    const bar = document.querySelector(".progress");
    if (bar) {
      const h = document.documentElement;
      const p = h.scrollTop / (h.scrollHeight - h.clientHeight);
      bar.style.width = `${p * 100}%`;
    }
    const top = document.querySelector(".to-top");
    if (top) top.classList.toggle("show", y > 900);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu
  const toggle = document.querySelector(".nav-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("menu-open");
      toggle.setAttribute("aria-expanded", open);
      document.body.style.overflow = open ? "hidden" : "";
    });
    nav.querySelectorAll(".nav-links a").forEach((a) =>
      a.addEventListener("click", () => {
        nav.classList.remove("menu-open");
        toggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      })
    );
  }

  // Duplicate marquee tracks so the loop is seamless
  document.querySelectorAll(".marquee-track, .art-strip").forEach((track) => {
    track.innerHTML += track.innerHTML;
  });

  // Year
  const yr = document.getElementById("year");
  if (yr) yr.textContent = new Date().getFullYear();
})();
