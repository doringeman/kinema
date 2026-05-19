// Motion data: Rectilinie uniform accelerată
const MOTION_ACCELERATED = {
  id: 'accelerated',
  label: 'Rectilinie\nacelerată',
  color: '#ffa657',
  icon: '↗',

  faces: [
    // ── 1. Definiție ──────────────────────────────────────────────
    {
      id: 'definition',
      icon: '📝',
      label: 'Definiție',
      render(el, color) {
        el.innerHTML = `
          <h2 class="face-title" style="color:${color}">Rectilinie uniform accelerată</h2>
          <p class="face-def">
            Mișcarea rectilinie în care <strong>accelerația este constantă și nenulă</strong>.
            Viteza crește (sau scade) uniform în timp.
          </p>
          <div class="qty-grid">
            <div class="qty-item">
              <span class="qty-symbol" style="color:${color}">x</span>
              <span class="qty-desc">poziție [m]</span>
            </div>
            <div class="qty-item">
              <span class="qty-symbol" style="color:${color}">v<sub>0</sub></span>
              <span class="qty-desc">viteză inițială [m/s]</span>
            </div>
            <div class="qty-item">
              <span class="qty-symbol" style="color:${color}">a = ct.</span>
              <span class="qty-desc">accelerație constantă [m/s²]</span>
            </div>
            <div class="qty-item">
              <span class="qty-symbol" style="color:${color}">t</span>
              <span class="qty-desc">timp [s]</span>
            </div>
          </div>
          <div class="info-box" style="border-left-color:${color}">
            <span class="info-tag" style="background:${color}22;color:${color}">Galilei</span>
            Spațiile parcurse în intervale egale de timp sunt în raport
            <strong>1 : 3 : 5 : 7…</strong> (numerele impare).
          </div>
          <div class="trick-box">
            <span class="trick-tag">⚡ Capcană</span>
            <strong>Corpul aruncat vertical în sus are a = 0 în vârf?</strong><br>
            Nu! Accelerația este mereu g ≈ 9,8 m/s² în jos,
            chiar și când v = 0 momentan.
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
              <span class="eq-label">Legea de mișcare</span>
              <span class="eq-formula">x(t) = x<sub>0</sub> + v<sub>0</sub>t + ½at²</span>
            </div>
            <div class="eq-card">
              <span class="eq-label">Viteza</span>
              <span class="eq-formula">v(t) = v<sub>0</sub> + a·t</span>
            </div>
            <div class="eq-card">
              <span class="eq-label">Legea vitezelor</span>
              <span class="eq-formula">v² = v<sub>0</sub>² + 2a·Δx</span>
            </div>
            <div class="eq-card">
              <span class="eq-label">Accelerația</span>
              <span class="eq-formula">a = const ≠ 0</span>
            </div>
          </div>
          <div class="info-box" style="border-left-color:${color}; margin-top:12px">
            <span class="info-tag" style="background:${color}22;color:${color}">Caz special</span>
            Cădere liberă: a = g = 9,8 m/s², v<sub>0</sub> = 0, x<sub>0</sub> = 0
          </div>`;
      }
    },

    // ── 3. Grafic x(t) — parabolă ────────────────────────────────
    {
      id: 'graph-xt',
      icon: '📈',
      label: 'x(t)',
      type: 'canvas',
      animate(ctx, w, h, t, color) {
        const { ox, oy, gw, gh } = drawAxes(ctx, w, h, 'x (m)', 't (s)');
        const T = 4, p = (t % T) / T;

        // Draw ghost parabola
        ctx.strokeStyle = color + '28';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i <= 60; i++) {
          const s = i / 60;
          const px = ox + gw * s;
          const py = oy - gh * s * s * 0.9;
          i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
        }
        ctx.stroke();

        // Animated portion
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let i = 0; i <= 60; i++) {
          const s = (i / 60) * p;
          const px = ox + gw * s;
          const py = oy - gh * s * s * 0.9;
          i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
        }
        ctx.stroke();

        // Moving dot
        const dpx = ox + gw * p, dpy = oy - gh * p * p * 0.9;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(dpx, dpy, 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = color + 'cc';
        ctx.font = 'bold 12px system-ui';
        ctx.textAlign = 'right';
        ctx.fillText('x(t) = x₀ + v₀t + ½at²', ox + gw - 4, 20);
        ctx.textAlign = 'left';
      }
    },

    // ── 4. Grafic v(t) — linie ────────────────────────────────────
    {
      id: 'graph-vt',
      icon: '📊',
      label: 'v(t)',
      type: 'canvas',
      animate(ctx, w, h, t, color) {
        const { ox, oy, gw, gh } = drawAxes(ctx, w, h, 'v (m/s)', 't (s)');
        const T = 4, p = (t % T) / T;
        const v0y = oy - gh * 0.1; // small initial velocity
        const vEndY = oy - gh * 0.88;

        // Ghost line
        ctx.strokeStyle = color + '28';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(ox, v0y);
        ctx.lineTo(ox + gw, vEndY);
        ctx.stroke();

        // Animated line
        const px = ox + gw * p;
        const py = v0y + (vEndY - v0y) * p;
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(ox, v0y);
        ctx.lineTo(px, py);
        ctx.stroke();

        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(px, py, 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = color + 'cc';
        ctx.font = 'bold 12px system-ui';
        ctx.textAlign = 'right';
        ctx.fillText('v(t) = v₀ + a·t', ox + gw - 4, 20);
        ctx.textAlign = 'left';
      }
    },

    // ── 5. Exemplu — măr care cade ────────────────────────────────
    {
      id: 'example',
      icon: '🍎',
      label: 'Exemplu',
      type: 'canvas',
      animate(ctx, w, h, t, color) {
        const T = 2.2, p = (t % T) / T;
        // Accelerated fall: y ∝ p²
        const startY = h * 0.16, endY = h * 0.84;
        const appleY = startY + (endY - startY) * p * p;
        const appleX = w / 2;
        const r = 14;

        // Trail dots (show acceleration — gaps increase)
        const steps = 6;
        for (let i = 0; i < steps; i++) {
          const tp = (i / steps) * p;
          const ty = startY + (endY - startY) * tp * tp;
          if (ty < appleY - r) {
            const alpha = i / steps;
            ctx.fillStyle = color + Math.round(alpha * 80).toString(16).padStart(2, '0');
            ctx.beginPath();
            ctx.arc(appleX, ty, 4 + 3 * alpha, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Apple
        drawApple(ctx, appleX, appleY, r, color);

        // Acceleration arrow (g, constant)
        if (appleY < endY - 40) {
          drawVector(ctx, appleX + 28, appleY, 0, 32, '#ffa657', 'g');
        }

        // Velocity arrow — grows as speed increases (shows v increasing)
        const vLen = p * h * 0.28;
        if (vLen > 6) {
          const ax = appleX - r - 14;  // left side of apple
          const maxLen = Math.min(vLen, h - appleY - 14);
          // Shaft
          ctx.strokeStyle = '#79c0ff';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(ax, appleY);
          ctx.lineTo(ax, appleY + maxLen);
          ctx.stroke();
          // Arrowhead
          ctx.fillStyle = '#79c0ff';
          ctx.beginPath();
          ctx.moveTo(ax, appleY + maxLen + 8);
          ctx.lineTo(ax - 5, appleY + maxLen);
          ctx.lineTo(ax + 5, appleY + maxLen);
          ctx.closePath();
          ctx.fill();
          // v label + speed value
          ctx.fillStyle = '#79c0ff';
          ctx.font = 'bold 11px system-ui';
          ctx.textAlign = 'right';
          ctx.fillText('v', ax - 4, appleY + 4);
          if (maxLen > 28) {
            ctx.font = '10px system-ui';
            ctx.fillText(`${(p * 9.8 * T).toFixed(1)} m/s`, ax - 4, appleY + maxLen / 2 + 4);
          }
        }

        // Labels
        ctx.fillStyle = color;
        ctx.font = 'bold 14px system-ui';
        ctx.textAlign = 'left';
        ctx.fillText('g = 9,8 m/s²', 14, 22);

        ctx.fillStyle = '#8b949e';
        ctx.font = '11px system-ui';
        ctx.textAlign = 'center';
        ctx.fillText('Cădere liberă · intervalele cresc', w / 2, h - 12);
        ctx.textAlign = 'left';
      }
    }
  ]
};
