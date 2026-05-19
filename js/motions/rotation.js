// Motion data: Mișcare de rotație
const MOTION_ROTATION = {
  id: 'rotation',
  label: 'De rotație',
  color: '#f78166',
  icon: '↻',

  faces: [
    // ── 1. Definiție ──────────────────────────────────────────────
    {
      id: 'definition',
      icon: '📝',
      label: 'Definiție',
      render(el, color) {
        el.innerHTML = `
          <h2 class="face-title" style="color:${color}">Mișcare de rotație</h2>
          <p class="face-def">
            Mișcarea în care toate punctele unui corp rigid descriu
            <strong>arce de cerc</strong> în jurul aceleiași axe de rotație.
            Există o analogie completă cu mișcarea de translație.
          </p>
          <div class="qty-grid">
            <div class="qty-item">
              <span class="qty-symbol" style="color:${color}">θ</span>
              <span class="qty-desc">unghi / poziție unghiulară [rad]</span>
            </div>
            <div class="qty-item">
              <span class="qty-symbol" style="color:${color}">ω</span>
              <span class="qty-desc">viteză unghiulară [rad/s]</span>
            </div>
            <div class="qty-item">
              <span class="qty-symbol" style="color:${color}">α</span>
              <span class="qty-desc">accelerație unghiulară [rad/s²]</span>
            </div>
            <div class="qty-item">
              <span class="qty-symbol" style="color:${color}">I</span>
              <span class="qty-desc">momentul de inerție [kg·m²]</span>
            </div>
          </div>
          <div class="info-box" style="border-left-color:${color}">
            <span class="info-tag" style="background:${color}22;color:${color}">Analogie</span>
            m ↔ I,&nbsp;&nbsp; F ↔ M,&nbsp;&nbsp; v ↔ ω,&nbsp;&nbsp; x ↔ θ
          </div>
          <div class="trick-box">
            <span class="trick-tag">⚡ Capcană</span>
            <strong>Două roți identice — una masivă, una goală — care pornește mai greu?</strong><br>
            Cea masivă, dacă masa e distribuită mai departe de axă (I mai mare).
            Momentul de inerție depinde de <em>distribuția</em> masei, nu doar de aceasta.
          </div>`;
      }
    },

    // ── 2. Ecuații ────────────────────────────────────────────────
    {
      id: 'equations',
      icon: '🔢',
      label: 'Ecuații',
      render(el, color) {
        el.innerHTML = `
          <h2 class="face-title" style="color:${color}">Ecuații fundamentale</h2>
          <div class="eq-list">
            <div class="eq-card">
              <span class="eq-label">Unghiul</span>
              <span class="eq-formula">θ(t) = θ<sub>0</sub> + ω<sub>0</sub>t + ½αt²</span>
            </div>
            <div class="eq-card">
              <span class="eq-label">Viteza unghiulară</span>
              <span class="eq-formula">ω(t) = ω<sub>0</sub> + α·t</span>
            </div>
            <div class="eq-card">
              <span class="eq-label">Momentul forței</span>
              <span class="eq-formula">M = I · α</span>
            </div>
            <div class="eq-card">
              <span class="eq-label">Viteza punctului pe rim</span>
              <span class="eq-formula">v = ω · r</span>
            </div>
          </div>
          <div class="analogy-table">
            <div class="analogy-head"><span>Translație</span><span>↔</span><span>Rotație</span></div>
            <div class="analogy-row"><span>masă <em>m</em></span><span>↔</span><span>moment de inerție <em>I</em></span></div>
            <div class="analogy-row"><span>forță <em>F</em></span><span>↔</span><span>moment <em>M</em></span></div>
            <div class="analogy-row"><span>poziție <em>x</em></span><span>↔</span><span>unghi <em>θ</em></span></div>
            <div class="analogy-row"><span>viteză <em>v</em></span><span>↔</span><span>vit. unghiulară <em>ω</em></span></div>
            <div class="analogy-row"><span>accelerație <em>a</em></span><span>↔</span><span>accel. unghiulară <em>α</em></span></div>
            <div class="analogy-row"><span>F = m·a</span><span>↔</span><span>M = I·α</span></div>
          </div>`;
      }
    },

    // ── 3. Grafic ω(t) ────────────────────────────────────────────
    {
      id: 'graph-wt',
      icon: '📈',
      label: 'ω(t)',
      type: 'canvas',
      animate(ctx, w, h, t, color) {
        const { ox, oy, gw, gh } = drawAxes(ctx, w, h, 'ω (rad/s)', 't (s)');
        const T = 4, p = (t % T) / T;

        // Show uniformly accelerated rotation: ω increases linearly
        const wEnd = oy - gh * 0.85;

        // Ghost
        ctx.strokeStyle = color + '28';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(ox + gw, wEnd);
        ctx.stroke();

        // Animated
        const px = ox + gw * p, py = oy + (wEnd - oy) * p;
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(px, py);
        ctx.stroke();

        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(px, py, 6, 0, Math.PI * 2);
        ctx.fill();

        // Area = Δθ shading
        ctx.fillStyle = color + '18';
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(px, py);
        ctx.lineTo(px, oy);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = color + '88';
        ctx.font = '11px system-ui';
        ctx.textAlign = 'center';
        ctx.fillText('aria = Δθ', ox + (px - ox) / 2, oy + 14);

        ctx.fillStyle = color + 'cc';
        ctx.font = 'bold 12px system-ui';
        ctx.textAlign = 'right';
        ctx.fillText('ω(t) = ω₀ + α·t', ox + gw - 4, 20);
        ctx.textAlign = 'left';
      }
    },

    // ── 4. Exemplu — roată ────────────────────────────────────────
    {
      id: 'example',
      icon: '⚙️',
      label: 'Roată',
      type: 'canvas',
      animate(ctx, w, h, t, color) {
        const cx = w / 2, cy = h / 2 - 8;
        const R = Math.min(w, h) * 0.29;
        // Accelerate: omega increases with time (capped)
        const omega = Math.min(0.4 + t * 0.12, 3.5); // rad/s
        const theta = omega * t;

        drawWheel(ctx, cx, cy, R, theta, color);

        // ω arc indicator — upper-right quadrant, well clear of all labels
        const aR = R + 20;
        const arcStart = -1.1;   // ~upper-right (between 12 and 3 o'clock)
        const arcEnd   = -0.1;   // just before 3 o'clock
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, aR, arcStart, arcEnd);
        ctx.stroke();
        drawVector(
          ctx,
          cx + aR * Math.cos(arcEnd),
          cy + aR * Math.sin(arcEnd),
          Math.cos(arcEnd + Math.PI / 2) * 12,
          Math.sin(arcEnd + Math.PI / 2) * 12,
          color, ''
        );

        // ω label — top-left
        ctx.fillStyle = color;
        ctx.font = 'bold 14px system-ui';
        ctx.textAlign = 'left';
        ctx.fillText(`ω ≈ ${omega.toFixed(1)} rad/s`, 12, 22);

        // v at rim — bottom, centred, raised so it doesn't clip
        ctx.fillStyle = '#8b949e';
        ctx.font = '11px system-ui';
        ctx.textAlign = 'center';
        ctx.fillText(`v = ω·r ≈ ${(omega * R / 40).toFixed(1)} m/s (pe jantă)`, w / 2, h - 18);
        ctx.textAlign = 'left';
      }
    }
  ]
};
