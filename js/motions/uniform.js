// Motion data: Rectilinie uniformă
const MOTION_UNIFORM = {
  id: 'uniform',
  label: 'Rectilinie\nuniformă',
  color: '#79c0ff',
  icon: '→',

  faces: [
    // ── 1. Definiție ──────────────────────────────────────────────
    {
      id: 'definition',
      icon: '📝',
      label: 'Definiție',
      render(el, color) {
        el.innerHTML = `
          <h2 class="face-title" style="color:${color}">Rectilinie uniformă</h2>
          <p class="face-def">
            Mișcarea pe o traiectorie dreaptă în care <strong>viteza este constantă</strong>
            (același modul, aceeași direcție, același sens).
            Corpul parcurge distanțe egale în intervale egale de timp.
          </p>
          <div class="qty-grid">
            <div class="qty-item">
              <span class="qty-symbol" style="color:${color}">x</span>
              <span class="qty-desc">poziție [m]</span>
            </div>
            <div class="qty-item">
              <span class="qty-symbol" style="color:${color}">v = ct.</span>
              <span class="qty-desc">viteză constantă [m/s]</span>
            </div>
            <div class="qty-item">
              <span class="qty-symbol" style="color:${color}">t</span>
              <span class="qty-desc">timp [s]</span>
            </div>
            <div class="qty-item">
              <span class="qty-symbol" style="color:${color}">a = 0</span>
              <span class="qty-desc">accelerație nulă [m/s²]</span>
            </div>
          </div>
          <div class="info-box" style="border-left-color:${color}">
            <span class="info-tag" style="background:${color}22;color:${color}">Particularitate</span>
            Vectorul viteză nu se modifică nici ca <em>mărime</em>, nici ca <em>direcție</em>.
            Accelerația este <strong>zero</strong>.
          </div>
          <div class="trick-box">
            <span class="trick-tag">⚡ Capcană</span>
            <strong>Viteza constantă ⇒ nicio forță?</strong><br>
            Nu — forțele pot exista, dar rezultanta lor este zero (se compensează).
            Ex: motorul mașinii = frecarea cu aerul + calea.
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
              <span class="eq-formula">x(t) = x<sub>0</sub> + v · t</span>
            </div>
            <div class="eq-card">
              <span class="eq-label">Viteza</span>
              <span class="eq-formula">v = const</span>
            </div>
            <div class="eq-card">
              <span class="eq-label">Accelerația</span>
              <span class="eq-formula">a = 0</span>
            </div>
            <div class="eq-card">
              <span class="eq-label">Distanța parcursă</span>
              <span class="eq-formula">Δx = v · Δt</span>
            </div>
          </div>
          <div class="info-box" style="border-left-color:${color}; margin-top:12px">
            <span class="info-tag" style="background:${color}22;color:${color}">Unități SI</span>
            v [m/s],&nbsp;&nbsp; x [m],&nbsp;&nbsp; t [s]
          </div>`;
      }
    },

    // ── 3. Grafic x(t) ───────────────────────────────────────────
    {
      id: 'graph-xt',
      icon: '📈',
      label: 'x(t)',
      type: 'canvas',
      animate(ctx, w, h, t, color) {
        const { ox, oy, gw, gh } = drawAxes(ctx, w, h, 'x (m)', 't (s)');
        const T = 4, p = (t % T) / T;

        // Ghost trajectory
        ctx.strokeStyle = color + '28';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(ox + gw, oy - gh * 0.82);
        ctx.stroke();

        // Animated line
        const px = ox + gw * p, py = oy - gh * 0.82 * p;
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(px, py);
        ctx.stroke();

        // Moving dot
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(px, py, 6, 0, Math.PI * 2);
        ctx.fill();

        // Formula label
        ctx.fillStyle = color + 'cc';
        ctx.font = 'bold 12px system-ui';
        ctx.textAlign = 'right';
        ctx.fillText('x(t) = x₀ + v·t', ox + gw - 4, 20);
        ctx.textAlign = 'left';
      }
    },

    // ── 4. Grafic v(t) ───────────────────────────────────────────
    {
      id: 'graph-vt',
      icon: '📊',
      label: 'v(t)',
      type: 'canvas',
      animate(ctx, w, h, t, color) {
        const { ox, oy, gw, gh } = drawAxes(ctx, w, h, 'v (m/s)', 't (s)');
        const T = 4, p = (t % T) / T;
        const vy = oy - gh * 0.55;

        // Ghost line
        ctx.strokeStyle = color + '28';
        ctx.lineWidth = 2;
        ctx.setLineDash([8, 6]);
        ctx.beginPath();
        ctx.moveTo(ox, vy);
        ctx.lineTo(ox + gw, vy);
        ctx.stroke();
        ctx.setLineDash([]);

        // Animated line
        const px = ox + gw * p;
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(ox, vy);
        ctx.lineTo(px, vy);
        ctx.stroke();

        // Moving dot
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(px, vy, 6, 0, Math.PI * 2);
        ctx.fill();

        // Label
        ctx.fillStyle = color + 'cc';
        ctx.font = 'bold 12px system-ui';
        ctx.textAlign = 'right';
        ctx.fillText('v = const', ox + gw - 4, vy - 10);
        ctx.textAlign = 'left';
      }
    },

    // ── 5. Exemplu ────────────────────────────────────────────────
    {
      id: 'example',
      icon: '🚗',
      label: 'Exemplu',
      type: 'canvas',
      animate(ctx, w, h, t, color) {
        const T = 3.5, p = (t % T) / T;

        // Road
        ctx.fillStyle = '#1a1f26';
        ctx.fillRect(0, h * 0.55, w, h * 0.45);

        // Dashed center line (scrolling)
        const dashLen = 38, gap = 28, period = dashLen + gap;
        const offset = (p * period * 4) % period;
        ctx.strokeStyle = '#ffa65788';
        ctx.lineWidth = 2.5;
        ctx.setLineDash([dashLen, gap]);
        ctx.lineDashOffset = -offset;
        ctx.beginPath();
        ctx.moveTo(0, h * 0.68);
        ctx.lineTo(w, h * 0.68);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.lineDashOffset = 0;

        // Car (loops across)
        const carX = 60 + p * (w - 120);
        drawCar(ctx, carX, h * 0.505, color);

        // Speed annotation
        ctx.fillStyle = color;
        ctx.font = 'bold 14px system-ui';
        ctx.textAlign = 'center';
        ctx.fillText('v = 30 m/s = const', w / 2, 26);

        ctx.fillStyle = '#8b949e';
        ctx.font = '11px system-ui';
        ctx.fillText('Autostradă · viteză constantă', w / 2, h - 10);
        ctx.textAlign = 'left';
      }
    }
  ]
};
