/**
 * Full-screen menu for widths where the links don't fit in the header (below 64rem).
 * The look and motion live in CSS (SiteNav.astro): the menu grows as a circle from the
 * menu button and the links rise in one by one. CSS transitions reverse from wherever
 * they are, so tapping the button mid-animation turns it around smoothly.
 */
export function initMenu() {
  const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const menu = document.querySelector<HTMLElement>('[data-menu]');
  if (!toggle || !menu) return;

  const html = document.documentElement;
  const background = () => Array.from(document.querySelectorAll<HTMLElement>('.skip-link, main, body > footer, .call-fab'));
  let open = false;

  // The circle grows from the centre of the button, wherever the layout puts it.
  const placeOrigin = () => {
    const r = toggle.getBoundingClientRect();
    menu.style.setProperty('--menu-x', `${r.left + r.width / 2}px`);
    menu.style.setProperty('--menu-y', `${r.top + r.height / 2}px`);
  };

  const setOpen = (next: boolean) => {
    if (next === open) return;
    open = next;
    if (open) placeOrigin();
    html.classList.toggle('menu-open', open);
    html.classList.toggle('is-locked', open);
    menu.inert = !open;
    background().forEach((el) => (el.inert = open));
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Menü bezárása' : 'Menü megnyitása');
  };

  toggle.addEventListener('click', () => setOpen(!open));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && open) {
      setOpen(false);
      toggle.focus({ preventScroll: true });
    }
  });

  // Widened to where the header shows its own links: the menu has nowhere to be.
  matchMedia('(min-width: 64rem)').addEventListener('change', (e) => {
    if (e.matches) setOpen(false);
  });

  // Coming back with the browser's Back button must not show a menu left open.
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) setOpen(false);
  });
}
