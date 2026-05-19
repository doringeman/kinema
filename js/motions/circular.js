// Motion data: Mișcare circulară (uniformă)
const MOTION_CIRCULAR = {
  id: 'circular',
  label: 'Circulară',
  color: '#56d364',
  icon: '○',

  faces: [
    // ── 1. Definiție ──────────────────────────────────────────────
    {
      id: 'definition',
      icon: '📝',
      label: 'Definiție',
      render(el, color) {
        el.innerHTML = `
          <h2 class="face-title" style="color:${color}">Mișcare circulară uniformă</h2>
          <p class="face-def">
            Mișcarea pe o traiectorie circulară cu <strong>viteza scalară constantă</strong>.
            Vectorul viteză se rotește continuu — modulul rămâne constant, direcția nu.
          </p>
          <div class="qty-grid">
            <div class="qty-item">
              <span class="qty-symbol" style="color:${color}">r</span>
              <span class="qty-desc">raza traiectoriei [m]</span>
            </div>
            <div class="qty-item">
              <span class="qty-symbol" style="color:${color}">v</span>
              <span class="qty-desc">viteză tangențială [m/s]</span>
            </div>
            <div class="qty-item">
              <span class="qty-symbol" style="color:${color}">ω</span>
              <span class="qty-desc">viteză unghiulară [rad/s]</span>
            </div>
            <div class="qty-item">
              <span class="qty-symbol" style="color:${color}">T</span>
              <span class="qty-desc">perioadă [s]</span>
            </div>
            <div class="qty-item">
              <span class="qty-symbol" style="color:${color}">f</span>
              <span class="qty-desc">frecvență [Hz]</span>
            </div>
            <div class="qty-item">
              <span class="qty-symbol" style="color:${color}">a<sub>n</sub></span>
              <span class="qty-desc">accelerație centripetă [m/s²]</span>
            </div>
          </div>
          <div class="trick-box">
            <span class="trick-tag">⚡ Capcană</span>
            <strong>Viteza e constantă ⇒ accelerație zero?</strong><br>
            Nu! Direcția vitezei se schimbă mereu → există accelerație centripetă,
            chiar dacă modulul vitezei nu se modifică.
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
              <span class="eq-label">Viteza tangențială</span>
              <span class="eq-formula">v = ω · r = 2πr / T</span>
            </div>
            <div class="eq-card">
              <span class="eq-label">Viteza unghiulară</span>
              <span class="eq-formula">ω = 2π / T = 2πf</span>
            </div>
            <div class="eq-card">
              <span class="eq-label">Accelerația centripetă</span>
              <span class="eq-formula">a<sub>n</sub> = v² / r = ω²r</span>
            </div>
            <div class="eq-card">
              <span class="eq-label">Forța centripetă</span>
              <span class="eq-formula">F<sub>cp</sub> = m · a<sub>n</sub> = mv² / r</span>
            </div>
          </div>
          <div class="info-box" style="border-left-color:${color}; margin-top:12px">
            <span class="info-tag" style="background:${color}22;color:${color}">Relație</span>
            T · f = 1,&nbsp;&nbsp; ω = v / r,&nbsp;&nbsp; v = const
          </div>`;
      }
    },

    // ── 3. Diagramă vectorială ────────────────────────────────────
    {
      id: 'graph-vectors',
      icon: '🧭',
      label: 'Vectori',
      type: 'canvas',
      animate(ctx, w, h, t, color) {
        const cx = w / 2, cy = h / 2 + 8;
        const R = Math.min(w, h) * 0.33;
        const omega = 0.9; // rad/s
        const angle = omega * t;

        // Circle trajectory
        ctx.strokeStyle = color + '44';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Center dot
        ctx.fillStyle = '#8b949e';
        ctx.beginPath();
        ctx.arc(cx, cy, 4, 0, Math.PI * 2);
        ctx.fill();

        // Moving point
        const px = cx + R * Math.cos(angle);
        const py = cy + R * Math.sin(angle);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(px, py, 8, 0, Math.PI * 2);
        ctx.fill();

        // Velocity vector (tangent: perpendicular to radius)
        const vLen = 55;
        const vx = -Math.sin(angle) * vLen;
        const vy = Math.cos(angle) * vLen;
        drawVector(ctx, px, py, vx, vy, '#79c0ff', 'v');

        // Centripetal acceleration (toward center)
        const aLen = 48;
        const ax = (cx - px) / R * aLen;
        const ay = (cy - py) / R * aLen;
        drawVector(ctx, px, py, ax, ay, '#f78166', 'aₙ');

        // Radius line
        ctx.strokeStyle = '#8b949e55';
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(px, py);
        ctx.stroke();
        ctx.setLineDash([]);

        // r label
        ctx.fillStyle = '#8b949e';
        ctx.font = '11px system-ui';
        ctx.fillText('r', (cx + px) / 2 + 4, (cy + py) / 2 - 4);

        // Legend
        ctx.font = 'bold 11px system-ui';
        ctx.fillStyle = '#79c0ff';
        ctx.fillText('v — tangent la traiectorie', 8, 18);
        ctx.fillStyle = '#f78166';
        ctx.fillText('aₙ — spre centru', 8, 34);
      }
    },

    // ── 4. Exemplu — satelit ─────────────────────────────────────
    {
      id: 'example',
      icon: '🛸',
      label: 'Exemplu',
      type: 'canvas',
      animate(ctx, w, h, t, color) {
        const cx = w / 2, cy = h / 2 + 5;
        const orbitR = Math.min(w, h) * 0.36;
        const omega = 0.65;
        const angle = omega * t;

        // Orbit path
        ctx.strokeStyle = color + '30';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([6, 5]);
        ctx.beginPath();
        ctx.arc(cx, cy, orbitR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Earth
        const earthR = 26;
        ctx.fillStyle = '#1f6feb';
        ctx.beginPath();
        ctx.arc(cx, cy, earthR, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#56d36488';
        ctx.beginPath();
        ctx.arc(cx - 4, cy + 2, 14, 0.4, 2.8);
        ctx.fill();

        // Satellite
        const sx = cx + orbitR * Math.cos(angle);
        const sy = cy + orbitR * Math.sin(angle);
        ctx.fillStyle = color;
        ctx.fillRect(sx - 8, sy - 5, 16, 10);
        // Solar panels
        ctx.fillStyle = '#ffa657';
        ctx.fillRect(sx - 20, sy - 2, 10, 4);
        ctx.fillRect(sx + 10, sy - 2, 10, 4);

        // Velocity vector
        const vLen = 46;
        drawVector(ctx, sx, sy, -Math.sin(angle) * vLen, Math.cos(angle) * vLen, '#79c0ff', 'v');

        // Labels
        ctx.fillStyle = color;
        ctx.font = 'bold 13px system-ui';
        ctx.textAlign = 'center';
        ctx.fillText('|v| = const', w / 2, 22);
        ctx.fillStyle = '#8b949e';
        ctx.font = '11px system-ui';
        ctx.fillText('Satelit pe orbită circulară', w / 2, h - 10);
        ctx.textAlign = 'left';
      }
    }
  ]
};
