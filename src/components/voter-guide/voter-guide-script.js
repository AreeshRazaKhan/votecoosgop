import { animate, inView, stagger } from "https://cdn.jsdelivr.net/npm/motion@11.11.13/+esm";

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const variants = {
    "fade-up":  { from: { opacity: 0, y: 32 },        to: { opacity: 1, y: 0 } },
    "fade-in":  { from: { opacity: 0 },               to: { opacity: 1 } },
    "scale":    { from: { opacity: 0, scale: 0.94 }, to: { opacity: 1, scale: 1 } },
    "reveal":   { from: { opacity: 0, y: 24 },        to: { opacity: 1, y: 0 } },
  };

  const setFrom = (el, from) => {
    Object.entries(from).forEach(([k, val]) => {
      if (k === "y") el.style.transform = `translateY(${val}px)`;
      else if (k === "scale") el.style.transform = `scale(${val})`;
      else el.style[k] = val;
    });
  };

  if (prefersReduced) {
    document.querySelectorAll("[data-anim]").forEach(el => {
      el.style.opacity = 1;
      el.style.transform = "none";
    });
  } else {
    document.querySelectorAll("[data-anim]").forEach(el => {
      if (el.closest("[data-stagger]")) return;
      const v = variants[el.dataset.anim] ?? variants["fade-up"];
      setFrom(el, v.from);
      inView(el, () => {
        animate(el, v.to, { duration: 0.7, easing: [0.22, 1, 0.36, 1] });
      }, { margin: "-10% 0px -10% 0px" });
    });

    document.querySelectorAll("[data-stagger]").forEach(group => {
      const items = group.querySelectorAll("[data-anim]");
      if (!items.length) return;
      const v = variants[items[0].dataset.anim] ?? variants["fade-up"];
      items.forEach(el => setFrom(el, v.from));
      inView(group, () => {
        animate(items, v.to, {
          duration: 0.6,
          delay: stagger(0.04, { startDelay: 0.08 }),
          easing: [0.22, 1, 0.36, 1],
        });
      }, { margin: "-10% 0px -10% 0px" });
    });
  }

  // Expand / collapse all
  document.querySelectorAll('[data-toggle]').forEach(btn => {
    btn.addEventListener('click', () => {
      const list = btn.closest('.race-section').querySelectorAll('details.qa');
      const open = btn.dataset.toggle === 'open';
      list.forEach(d => { d.open = open; });
    });
  });

  // Active nav link based on scroll position
  const sections = ['letter','common-ground','candidates','compare'].map(id => ({
    id, el: document.getElementById(id), link: document.querySelector(`.nav-links a[href="#${id}"]`)
  })).filter(s => s.el && s.link);

  const setActive = (id) => {
    sections.forEach(s => s.link.classList.toggle('active', s.id === id));
  };

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-40% 0px -50% 0px' });
    sections.forEach(s => obs.observe(s.el));
  }

  // Mobile / tablet nav toggle
  const navEl = document.querySelector('.nav');
  const navToggle = document.querySelector('.nav-toggle');
  if (navEl && navToggle) {
    const closeMenu = () => {
      navEl.classList.remove('menu-open');
      navToggle.setAttribute('aria-expanded', 'false');
    };
    const openMenu = () => {
      navEl.classList.add('menu-open');
      navToggle.setAttribute('aria-expanded', 'true');
    };
    navToggle.addEventListener('click', () => {
      if (navEl.classList.contains('menu-open')) closeMenu();
      else openMenu();
    });
    navEl.querySelectorAll('.nav-links a').forEach(a => {
      a.addEventListener('click', closeMenu);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navEl.classList.contains('menu-open')) closeMenu();
    });
    const desktopMQ = window.matchMedia('(min-width: 1024px)');
    desktopMQ.addEventListener('change', (e) => { if (e.matches) closeMenu(); });
  }