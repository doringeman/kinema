// ─── Animation engine ──────────────────────────────────────────────
// Manages per-canvas requestAnimationFrame loops.
// Each canvas gets its own independent time origin.

class AnimationEngine {
  constructor() {
    this._loops = new Map(); // canvas → { rafId, startTime, fn }
  }

  // Start (or restart) an animation on a canvas element.
  // fn(ctx, width, height, tSeconds)
  start(canvas, fn) {
    this.stop(canvas);
    fitCanvas(canvas);

    const startTime = performance.now();

    const tick = (now) => {
      const entry = this._loops.get(canvas);
      if (!entry) return;
      fitCanvas(canvas);
      const t = (now - startTime) / 1000;
      clearCanvas(canvas.getContext('2d'), canvas.width, canvas.height);
      fn(canvas.getContext('2d'), canvas.width, canvas.height, t);
      entry.rafId = requestAnimationFrame(tick);
    };

    const entry = { rafId: requestAnimationFrame(tick), startTime, fn };
    this._loops.set(canvas, entry);
  }

  stop(canvas) {
    const entry = this._loops.get(canvas);
    if (entry) {
      cancelAnimationFrame(entry.rafId);
      this._loops.delete(canvas);
    }
  }

  stopAll() {
    for (const { rafId } of this._loops.values()) cancelAnimationFrame(rafId);
    this._loops.clear();
  }
}

// Singleton used by panel.js and the full-screen view
const animEngine = new AnimationEngine();
