// Zhizheng Wang · Portfolio interactions
(function () {
  const root = document.documentElement;
  root.classList.add("js");

  // ---- Theme toggle ----
  const themeBtn = document.getElementById("theme-toggle");
  themeBtn.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    localStorage.setItem("theme", next);
  });

  // ---- Mobile menu ----
  const menuBtn = document.getElementById("menu-toggle");
  const links = document.getElementById("nav-links");
  const setMenu = (open) => {
    links.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  menuBtn.addEventListener("click", () =>
    setMenu(menuBtn.getAttribute("aria-expanded") !== "true")
  );
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => setMenu(false))
  );
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });

  // ---- Nav border on scroll ----
  const nav = document.getElementById("nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---- Highlight the current section in the nav ----
  const navLinks = [...links.querySelectorAll("a")];
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((a) =>
          a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id)
        );
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => spy.observe(s));

  // ---- Reveal on scroll ----
  const revealer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealer.observe(el));

  // ---- Typing headline ----
  const typer = document.querySelector(".typer");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (typer && !reduceMotion) {
    const words = JSON.parse(typer.dataset.words);
    let w = 0, i = words[0].length, deleting = true;
    const tick = () => {
      const word = words[w];
      i += deleting ? -1 : 1;
      typer.textContent = word.slice(0, i);
      let delay = deleting ? 35 : 70;
      if (!deleting && i === word.length) { deleting = true; delay = 1800; }
      else if (deleting && i === 0) { deleting = false; w = (w + 1) % words.length; delay = 300; }
      setTimeout(tick, delay);
    };
    setTimeout(tick, 2200);
  }

  // ---- Go board: soft on the home screen, a quiet watermark behind content ----
  const goban = document.querySelector(".goban");
  if (goban) {
    // wide screens: show the board's rows 2–16 with its side edges; tall screens: fill the screen
    const svg = goban.querySelector("svg");
    const fit = () => svg.setAttribute("preserveAspectRatio",
      window.innerWidth / window.innerHeight >= 1.2 ? "xMidYMid meet" : "xMidYMid slice");
    window.addEventListener("resize", fit);
    fit();
    const fadeBoard = () => {
      const t = Math.min(window.scrollY / (window.innerHeight * 0.7), 1);
      goban.style.setProperty("--goban-o", (0.34 - t * 0.2).toFixed(3));
    };
    window.addEventListener("scroll", fadeBoard, { passive: true });
    fadeBoard();
  }

  // ---- Footer year ----
  document.getElementById("year").textContent = new Date().getFullYear();
})();
