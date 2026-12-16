/**
 * A tiny, interruptible, velocity-aware spring — parameterised the way Apple
 * does it: damping ratio (1 = no overshoot) and response (seconds).
 * Re-targeting keeps the current value and velocity, so motion never jumps.
 */
export interface SpringConfig {
  dampingRatio?: number;
  response?: number;
  /** Settle threshold in value units. */
  precision?: number;
}

export class Spring {
  value: number;
  velocity = 0;
  target: number;
  dampingRatio: number;
  response: number;
  precision: number;
  private raf = 0;
  private last = 0;

  constructor(
    initial: number,
    private onUpdate: (value: number) => void,
    config: SpringConfig = {},
  ) {
    this.value = initial;
    this.target = initial;
    this.dampingRatio = config.dampingRatio ?? 1;
    this.response = config.response ?? 0.4;
    this.precision = config.precision ?? 0.1;
  }

  get isAnimating() {
    return this.raf !== 0;
  }

  /** Direct manipulation: follow the finger 1:1, no animation. */
  set(value: number) {
    this.stop();
    this.value = value;
    this.target = value;
    this.velocity = 0;
    this.onUpdate(value);
  }

  /** Animate to a target from wherever we are now, optionally inheriting a velocity (units/s). */
  to(target: number, opts: SpringConfig & { velocity?: number } = {}) {
    this.target = target;
    if (opts.velocity !== undefined) this.velocity = opts.velocity;
    if (opts.dampingRatio !== undefined) this.dampingRatio = opts.dampingRatio;
    if (opts.response !== undefined) this.response = opts.response;
    if (!this.raf) {
      this.last = performance.now();
      this.raf = requestAnimationFrame(this.tick);
    }
  }

  stop() {
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  private tick = (now: number) => {
    const dt = Math.min((now - this.last) / 1000, 1 / 20);
    this.last = now;

    const omega = (2 * Math.PI) / Math.max(this.response, 0.01);
    const stiffness = omega * omega;
    const damping = 2 * this.dampingRatio * omega;

    // Fixed sub-steps keep the integration stable on slow frames.
    const steps = Math.max(1, Math.ceil(dt / (1 / 240)));
    const h = dt / steps;
    for (let i = 0; i < steps; i++) {
      const accel = -stiffness * (this.value - this.target) - damping * this.velocity;
      this.velocity += accel * h;
      this.value += this.velocity * h;
    }

    const settled =
      Math.abs(this.value - this.target) < this.precision && Math.abs(this.velocity) < this.precision * 10;

    if (settled) {
      this.value = this.target;
      this.velocity = 0;
      this.onUpdate(this.value);
      this.raf = 0;
      return;
    }

    this.onUpdate(this.value);
    this.raf = requestAnimationFrame(this.tick);
  };
}

/** Where a flick will come to rest (Apple's projection, decelerationRate ≈ 0.998). */
export function project(velocity: number, decelerationRate = 0.998) {
  return ((velocity / 1000) * decelerationRate) / (1 - decelerationRate);
}

/** Progressive resistance past a boundary. */
export function rubberband(overshoot: number, dimension: number, constant = 0.55) {
  return (overshoot * dimension * constant) / (dimension + constant * Math.abs(overshoot));
}

/** Rolling pointer history → release velocity in px/s. */
export class VelocityTracker {
  private samples: { t: number; x: number; y: number }[] = [];

  reset() {
    this.samples = [];
  }

  add(x: number, y: number, t = performance.now()) {
    this.samples.push({ t, x, y });
    const cutoff = t - 100;
    while (this.samples.length > 2 && this.samples[0].t < cutoff) this.samples.shift();
  }

  velocity() {
    const s = this.samples;
    if (s.length < 2) return { x: 0, y: 0 };
    const a = s[0];
    const b = s[s.length - 1];
    const dt = (b.t - a.t) / 1000;
    if (dt <= 0) return { x: 0, y: 0 };
    // Finger lifted after a pause → no momentum.
    if (performance.now() - b.t > 80) return { x: 0, y: 0 };
    return { x: (b.x - a.x) / dt, y: (b.y - a.y) / dt };
  }
}

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
