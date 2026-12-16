import { Spring, VelocityTracker, prefersReducedMotion, project, rubberband } from './spring';

/**
 * Testimonial carousel you can throw.
 * 1:1 drag with grab offset, rubber-banded ends, momentum projection to pick the
 * resting card, velocity handed to the spring, and catchable mid-flight.
 */
export function initCarousels() {
  document.querySelectorAll<HTMLElement>('[data-carousel]').forEach(setup);
}

function setup(root: HTMLElement) {
  const viewport = root.querySelector<HTMLElement>('[data-carousel-viewport]')!;
  const track = root.querySelector<HTMLElement>('[data-carousel-track]')!;
  const slides = Array.from(track.children) as HTMLElement[];
  const prev = root.querySelector<HTMLButtonElement>('[data-carousel-prev]');
  const next = root.querySelector<HTMLButtonElement>('[data-carousel-next]');
  const bar = root.querySelector<HTMLElement>('[data-carousel-bar]');

  let snaps: number[] = [0];
  let min = 0;

  const measure = () => {
    const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    min = Math.min(0, -(track.scrollWidth - viewport.clientWidth));
    const raw = slides.map((s) => Math.max(min, -(s.offsetLeft - pad)));
    snaps = Array.from(new Set(raw.map((v) => Math.round(v))));
  };

  const nearestIndex = (x: number) => {
    let best = 0;
    for (let i = 1; i < snaps.length; i++) if (Math.abs(snaps[i] - x) < Math.abs(snaps[best] - x)) best = i;
    return best;
  };

  const render = (x: number) => {
    track.style.transform = `translate3d(${x}px, 0, 0)`;
    const p = min === 0 ? 1 : Math.min(Math.max(x / min, 0), 1);
    if (bar) bar.style.transform = `scaleX(${0.12 + p * 0.88})`;
  };

  const updateButtons = (target: number) => {
    const i = nearestIndex(target);
    if (prev) prev.disabled = i <= 0;
    if (next) next.disabled = i >= snaps.length - 1;
  };

  const spring = new Spring(0, render, { precision: 0.3 });

  const settleTo = (target: number, velocity = 0) => {
    updateButtons(target);
    if (prefersReducedMotion()) {
      spring.to(target, { velocity: 0, dampingRatio: 1, response: 0.2 });
      return;
    }
    spring.to(target, { velocity, dampingRatio: Math.abs(velocity) > 300 ? 0.85 : 1, response: 0.45 });
  };

  let moved = false;
  let stopHint = () => {};
  const markMoved = () => {
    if (moved) return;
    moved = true;
    stopHint();
  };

  const go = (dir: -1 | 1) => {
    markMoved();
    const i = nearestIndex(spring.target);
    const j = Math.min(Math.max(i + dir, 0), snaps.length - 1);
    settleTo(snaps[j]);
  };

  prev?.addEventListener('click', () => go(-1));
  next?.addEventListener('click', () => go(1));
  viewport.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(-1);
    }
  });

  const clampWithBand = (x: number) => {
    const w = viewport.clientWidth;
    if (x > 0) return rubberband(x, w);
    if (x < min) return min + rubberband(x - min, w);
    return x;
  };

  // ---- Drag ----
  const tracker = new VelocityTracker();
  let drag: { id: number; x: number; y: number; from: number; active: boolean; caught: boolean } | null = null;

  viewport.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const caught = spring.isAnimating;
    spring.stop();
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, from: spring.value, active: false, caught };
    tracker.reset();
    tracker.add(e.clientX, e.clientY);
  });

  viewport.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    if (!drag.active) {
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
        // It's a vertical scroll — let it go, and finish any motion we interrupted.
        if (drag.caught) settleTo(snaps[nearestIndex(spring.value)]);
        drag = null;
        return;
      }
      if (Math.abs(dx) < 10) return;
      drag.active = true;
      drag.x = e.clientX;
      markMoved();
      try {
        viewport.setPointerCapture(e.pointerId);
      } catch {
        /* pointer already gone */
      }
      root.classList.add('is-dragging');
      window.getSelection()?.removeAllRanges();
    }
    tracker.add(e.clientX, e.clientY);
    spring.set(clampWithBand(drag.from + (e.clientX - drag.x)));
  });

  const end = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    const { active } = drag;
    drag = null;
    root.classList.remove('is-dragging');
    if (!active) {
      settleTo(snaps[nearestIndex(spring.value)]);
      return;
    }
    const v = tracker.velocity().x;
    const projected = spring.value + project(v);
    settleTo(snaps[nearestIndex(projected)], v);
  };
  viewport.addEventListener('pointerup', end);
  viewport.addEventListener('pointercancel', end);

  // Trackpad horizontal swipes
  let wheelTimer = 0;
  viewport.addEventListener(
    'wheel',
    (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      markMoved();
      spring.set(clampWithBand(spring.value - e.deltaX));
      window.clearTimeout(wheelTimer);
      wheelTimer = window.setTimeout(() => settleTo(snaps[nearestIndex(spring.value)]), 90);
    },
    { passive: false },
  );

  // The observer also fires once right after the first layout, which does the initial
  // measuring then, instead of forcing an extra layout while the page is still loading.
  const onResize = () => {
    const i = nearestIndex(spring.target);
    measure();
    spring.set(snaps[Math.min(i, snaps.length - 1)]);
    updateButtons(spring.value);
  };
  new ResizeObserver(onResize).observe(viewport);

  // Where the row is swiped (touch screens, phone-width views), hint that it moves: while it is on
  // screen, every few seconds it slides a little toward the next card and springs back, until the
  // person moves it themselves. Off screen it waits. Any touch takes over at once.
  const swiped = matchMedia('(hover: none), (max-width: 39.99rem)').matches;
  if (swiped && !prefersReducedMotion() && 'IntersectionObserver' in window) {
    const peek = () => Math.max(min, -56);
    let timer = 0;
    const nudge = () => {
      if (moved) return;
      if (!drag && !spring.isAnimating && Math.abs(spring.value) < 1 && snaps.length > 1) {
        const to = peek();
        spring.to(to, { dampingRatio: 1, response: 0.35 });
        window.setTimeout(() => {
          if (!drag && spring.target === to) settleTo(0);
        }, 420);
      }
      timer = window.setTimeout(nudge, 3200);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        window.clearTimeout(timer);
        if (entry.isIntersecting && !moved) timer = window.setTimeout(nudge, 350);
      },
      { threshold: 0.6 },
    );
    io.observe(viewport);
    stopHint = () => {
      window.clearTimeout(timer);
      io.disconnect();
    };
  }
}
