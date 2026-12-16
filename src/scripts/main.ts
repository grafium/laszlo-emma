import { Spring, prefersReducedMotion } from './spring';
import { initMenu } from './menu';
import { initCarousels } from './carousel';

// iOS Safari only shows :active press states when a touch listener exists.
document.addEventListener('touchstart', () => {}, { passive: true });

/* Translucent header: show its edge only once content scrolls underneath. */
function initHeader() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  const sentinel = document.querySelector('[data-scroll-sentinel]');
  if (!header || !sentinel) return;
  new IntersectionObserver(([entry]) => {
    header.dataset.scrolled = String(!entry.isIntersecting);
  }).observe(sentinel);
}

/* Reveal blocks as they enter. */
function initReveal() {
  document.documentElement.classList.add('reveal-ready');
  const els = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.08 },
  );
  els.forEach((el) => io.observe(el));
}

/* Numbers count up on a critically damped spring when they come into view. */
function initCounters() {
  const els = document.querySelectorAll<HTMLElement>('[data-count]');
  if (!els.length || prefersReducedMotion() || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        io.unobserve(entry.target);
        const el = entry.target as HTMLElement;
        const to = parseFloat(el.dataset.count ?? '0');
        const decimals = parseInt(el.dataset.decimals ?? '0', 10);
        const spring = new Spring(0, (v) => (el.textContent = Math.max(0, v).toFixed(decimals)), {
          response: 1.2,
          precision: 10 ** -decimals / 2,
        });
        spring.to(to);
      }
    },
    { threshold: 0.6 },
  );
  els.forEach((el) => {
    el.textContent = (0).toFixed(parseInt(el.dataset.decimals ?? '0', 10));
    io.observe(el);
  });
}

initHeader();
initReveal();
initCounters();
initMenu();
initCarousels();
