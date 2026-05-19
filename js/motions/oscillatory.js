// Motion data: Mișcare oscilatorie (MAS)
const MOTION_OSCILLATORY = {
  id: 'oscillatory',
  label: 'Oscilatorie',
  color: '#d2a8ff',
  icon: '∿',

  faces: [
    // ── 1. Definiție ──────────────────────────────────────────────
    {
      id: 'definition',
      icon: '📝',
      label: 'Definiție',
      render(el, color) {
        el.innerHTML = `
          <h2 class="face-title" style="color:${color}">Mișcare oscilatorie (MAS)</h2>
          <p class="face-def">
            Mișcarea periodică în care corpul oscilează în jurul unei
            <strong>poziții de echilibru</strong>, sub acțiunea unei forțe
            restauratoare proporționale cu elongația (F = −kx).
          </p>
          <div class="qty-grid">
            <div class="qty-item">
              <span class="qty-symbol" style="color:${color}">A</span>
              <span class="qty-desc">amplitudine [m]</span>
            </div>
            <div class="qty-item">
              <span class="qty-symbol" style="color:${color}">T</span>
              <span class="qty-desc">perioadă [s]</span>
            </div>
            <div class="qty-item">
              <span class="qty-symbol" style="color:${color}">f = 1/T</span>
              <span class="qty-desc">frecvență [Hz]</span>
            </div>
            <div class="qty-item">
              <span class="qty-symbol" style="color:${color}">ω = 2πf</span>
              <span class="qty-desc">pulsație [rad/s]</span>
            </div>
          </div>
          <div class="info-box" style="border-left-color:${color}">
            <span class="info-tag" style="background:${color}22;color:${color}">Conservare</span>
            Energia totală E = E<sub>c</sub> + E<sub>p</sub> = const.
            La capete: toată energia e potențială. La echilibru: toată e cinetică.
          </div>
          <div class="trick-box">
            <span class="trick-tag">⚡ Capcană</span>
            <strong>Viteza pendulului e maximă la capete?</strong><br>
            Nu — viteza e maximă la <em>poziția de echilibru</em> și zero la capete!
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
              <span class="eq-label">Elongația</span>
              <span class="eq-formula">x(t) = A · sin(ωt + φ)</span>
            </div>
            <div class="eq-card">
              <span class="eq-label">Viteza</span>
              <span class="eq-formula">v(t) = Aω · cos(ωt + φ)</span>
            </div>
            <div class="eq-card">
              <span class="eq-label">Accelerația</span>
              <span class="eq-formula">a(t) = −Aω² · sin(ωt + φ) = −ω²x</span>
            </div>
            <div class="eq-card">
              <span class="eq-label">Perioadă pendul</span>
              <span class="eq-formula">T = 2π√(L / g)</span>
            </div>
          </div>
          <div class="info-box" style="border-left-color:${color}; margin-top:12px">
            <span class="info-tag" style="background:${color}22;color:${color}">Relație</span>
            v<sub>max</sub> = Aω,&nbsp;&nbsp; a<sub>max</sub> = Aω²,&nbsp;&nbsp; la echilibru: x = 0
          </div>`;
      }
    },

    // ── 3. Grafic x(t) — sinusoidă ───────────────────────────────
    {
      id: 'graph-xt',
      icon: '📈',
      label: 'x(t)',
      type: 'canvas',
      animate(ctx, w, h, t, color) {
        const { ox, oy, gw, gh } = drawAxes(ctx, w, h, 'x (m)', 't (s)');
        const T = 5; // display period
        const omega = (2 * Math.PI) / T;
        const A = gh * 0.4;
        const midY = oy - gh / 2;
        const progress = Math.min(t / (T * 1.5), 1); // draw up to 1.5 periods

        // Draw ghost sinusoid
        ctx.strokeStyle = color + '28';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i <= 120; i++) {
          const s = i / 120;
          const px = ox + gw * s;
          const py = midY - A * Math.sin(omega * s * T);
          i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
        }
        ctx.stroke();

        // Draw animated portion
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        const steps = Math.floor(120 * progress);
        for (let i = 0; i <= steps; i++) {
          const s = i / 120;
          const px = ox + gw * s;
          const py = midY - A * Math.sin(omega * s * T);
          i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
        }
        ctx.stroke();

        // Moving dot at current time
        const tNorm = (t % T) / T;
        const dpx = ox + gw * tNorm;
        const dpy = midY - A * Math.sin(2 * Math.PI * tNorm);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(dpx, dpy, 6, 0, Math.PI * 2);
        ctx.fill();

        // Equilibrium line
        ctx.strokeStyle = '#8b949e44';
        ctx.lineWidth = 1;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(ox, midY);
        ctx.lineTo(ox + gw, midY);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = color + 'cc';
        ctx.font = 'bold 12px system-ui';
        ctx.textAlign = 'right';
        ctx.fillText('x(t) = A · sin(ωt)', ox + gw - 4, 20);
        ctx.textAlign = 'left';
      }
    },

    // ── 4. Grafic v(t) — cosinusoidă ─────────────────────────────
    {
      id: 'graph-vt',
      icon: '📊',
      label: 'v(t)',
      type: 'canvas',
      animate(ctx, w, h, t, color) {
        const { ox, oy, gw, gh } = drawAxes(ctx, w, h, 'v (m/s)', 't (s)');
        const T = 5;
        const A = gh * 0.4;
        const midY = oy - gh / 2;
        const progress = Math.min(t / (T * 1.5), 1);

        // Ghost cosine
        ctx.strokeStyle = color + '28';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i <= 120; i++) {
          const s = i / 120;
          const px = ox + gw * s;
          const py = midY - A * Math.cos(2 * Math.PI * s);
          i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
        }
        ctx.stroke();

        // Animated cosine
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        const steps = Math.floor(120 * progress);
        for (let i = 0; i <= steps; i++) {
          const s = i / 120;
          const px = ox + gw * s;
          const py = midY - A * Math.cos(2 * Math.PI * s);
          i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
        }
        ctx.stroke();

        // Moving dot
        const tNorm = (t % T) / T;
        const dpx = ox + gw * tNorm;
        const dpy = midY - A * Math.cos(2 * Math.PI * tNorm);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(dpx, dpy, 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#8b949e44';
        ctx.lineWidth = 1;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(ox, midY);
        ctx.lineTo(ox + gw, midY);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = color + 'cc';
        ctx.font = 'bold 12px system-ui';
        ctx.textAlign = 'right';
        ctx.fillText('v(t) = Aω · cos(ωt)', ox + gw - 4, 20);
        ctx.textAlign = 'left';
      }
    },

    // ── 5. Exemplu — pendul ───────────────────────────────────────
    {
      id: 'example',
      icon: '🕰️',
      label: 'Pendul',
      type: 'canvas',
      animate(ctx, w, h, t, color) {
        const pivotX = w / 2, pivotY = 28;
        const L = h * 0.55;
        const T = 2.4;
        const thetaMax = 0.45; // radians (~26°)
        const theta = thetaMax * Math.sin((2 * Math.PI / T) * t);

        // Bob position
        const bobX = pivotX + L * Math.sin(theta);
        const bobY = pivotY + L * Math.cos(theta);

        // Equilibrium line
        ctx.strokeStyle = '#8b949e33';
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(pivotX, pivotY);
        ctx.lineTo(pivotX, pivotY + L + 20);
        ctx.stroke();
        ctx.setLineDash([]);

        // Arc trail
        ctx.strokeStyle = color + '22';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(pivotX, pivotY, L, Math.PI / 2 - thetaMax - 0.04, Math.PI / 2 + thetaMax + 0.04);
        ctx.stroke();

        // Pendulum
        drawPendulum(ctx, pivotX, pivotY, L, theta, color);

        // Velocity arrow at bob
        const omega = (2 * Math.PI / T) * thetaMax * Math.cos((2 * Math.PI / T) * t);
        const vx = omega * L * Math.cos(theta) * 0.5;
        const vy = -omega * L * Math.sin(theta) * 0.5;
        if (Math.abs(omega) > 0.05) {
          drawVector(ctx, bobX, bobY, vx, vy, '#79c0ff', 'v');
        }

        // Energy bar
        const eBarX = 18, eBarW = 14;
        const ecFrac = Math.cos((2 * Math.PI / T) * t) ** 2;
        const epFrac = 1 - ecFrac;

        ctx.fillStyle = '#21262d';
        ctx.fillRect(eBarX, h * 0.3, eBarW, h * 0.55);

        ctx.fillStyle = '#79c0ff';
        ctx.fillRect(eBarX, h * 0.3 + h * 0.55 * (1 - ecFrac), eBarW, h * 0.55 * ecFrac);

        ctx.fillStyle = '#f78166';
        ctx.fillRect(eBarX, h * 0.3, eBarW, h * 0.55 * epFrac);

        ctx.fillStyle = '#8b949e';
        ctx.font = '9px system-ui';
        ctx.textAlign = 'center';
        ctx.fillText('Ep', eBarX + eBarW / 2, h * 0.3 + h * 0.55 * epFrac / 2 + 3);
        ctx.fillText('Ec', eBarX + eBarW / 2, h * 0.3 + h * 0.55 * (1 - ecFrac / 2) + 3);

        // Label
        ctx.fillStyle = color;
        ctx.font = 'bold 13px system-ui';
        ctx.fillText('Pendul simplu', w / 2 + 10, 18);
        ctx.fillStyle = '#8b949e';
        ctx.font = '11px system-ui';
        ctx.fillText('T = 2π√(L/g)', w / 2 + 10, h - 10);
        ctx.textAlign = 'left';
      }
    }
  ]
};
