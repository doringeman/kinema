// ─── Hub & Spoke SVG map ──────────────────────────────────────────

const MAP = {
  cx: 450, cy: 300,   // SVG centre
  spokeR: 205,         // radius of pentagon
  nodeR: 62,           // node circle radius
};

function initMap(motions, onFaceSelect) {
  const svg = document.getElementById('concept-map');
  const thumbContainer = document.getElementById('thumb-container');

  // ── Spokes (drawn first so they sit behind nodes) ──────────────
  motions.forEach((_, i) => {
    const { x, y } = nodePos(i);
    svg.appendChild(svgEl('line', {
      x1: MAP.cx, y1: MAP.cy, x2: x, y2: y,
      class: 'spoke'
    }));
  });

  // ── Centre node ────────────────────────────────────────────────
  const centerG = svgEl('g');
  centerG.appendChild(svgEl('circle', {
    cx: MAP.cx, cy: MAP.cy, r: 52, class: 'center-bg'
  }));
  ['TIPURI DE', 'MIȘCARE'].forEach((line, i) =>
    centerG.appendChild(Object.assign(
      svgEl('text', { x: MAP.cx, y: MAP.cy - 7 + i * 16, class: 'center-label' }),
      { textContent: line }
    ))
  );
  svg.appendChild(centerG);

  // ── Persistent thumbnail strip ─────────────────────────────────
  const strip = document.createElement('div');
  strip.className = 'thumb-strip';
  thumbContainer.appendChild(strip);

  let hideTimer = null;
  const clearHide = () => clearTimeout(hideTimer);
  const scheduleHide = () => {
    hideTimer = setTimeout(() => strip.classList.remove('visible'), 180);
  };

  strip.addEventListener('mouseenter', clearHide);
  strip.addEventListener('mouseleave', scheduleHide);

  // ── Motion nodes ───────────────────────────────────────────────
  motions.forEach((motion, i) => {
    const { x, y } = nodePos(i);
    const g = svgEl('g', { class: 'node-group' });
    g.style.setProperty('--node-color', motion.color);

    // Node circle
    g.appendChild(svgEl('circle', {
      cx: x, cy: y, r: MAP.nodeR,
      class: 'node-bg',
      stroke: motion.color
    }));

    // Icon
    g.appendChild(Object.assign(
      svgEl('text', { x, y: y - 16, class: 'node-icon', fill: motion.color }),
      { textContent: motion.icon }
    ));

    // Label (may be 2 lines)
    motion.label.split('\n').forEach((line, li) =>
      g.appendChild(Object.assign(
        svgEl('text', { x, y: y + 6 + li * 14, class: 'node-label' }),
        { textContent: line }
      ))
    );

    svg.appendChild(g);

    // Click on node itself → open first face (definition)
    g.addEventListener('click', () => {
      strip.classList.remove('visible');
      onFaceSelect(motion, motion.faces[0].id);
    });

    // Hover → show thumbnail strip
    g.addEventListener('mouseenter', () => {
      clearHide();
      updateStrip(strip, motion, x, y, onFaceSelect, clearHide, scheduleHide);
    });
    g.addEventListener('mouseleave', scheduleHide);
  });
}

// ── Helpers ────────────────────────────────────────────────────────

function nodePos(i) {
  const angle = (-90 + i * 72) * (Math.PI / 180);
  return {
    x: MAP.cx + MAP.spokeR * Math.cos(angle),
    y: MAP.cy + MAP.spokeR * Math.sin(angle),
  };
}

function svgEl(tag, attrs = {}) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
}

// Convert SVG viewport coords → screen pixel coords.
// Accounts for preserveAspectRatio="xMidYMid meet" letterboxing.
function toScreen(svgX, svgY) {
  const svg = document.getElementById('concept-map');
  const rect = svg.getBoundingClientRect();
  const vb = svg.viewBox.baseVal;
  const scale = Math.min(rect.width / vb.width, rect.height / vb.height);
  const ox = rect.left + (rect.width - vb.width * scale) / 2;
  const oy = rect.top + (rect.height - vb.height * scale) / 2;
  return { sx: ox + svgX * scale, sy: oy + svgY * scale, scale };
}

function updateStrip(strip, motion, svgX, svgY, onFaceSelect, clearHide, scheduleHide) {
  const { sx, sy, scale } = toScreen(svgX, svgY);
  const scaledR = MAP.nodeR * scale;

  strip.style.left = sx + 'px';
  strip.style.top = (sy + scaledR + 12) + 'px';

  strip.innerHTML = '';
  motion.faces.forEach(face => {
    const btn = document.createElement('button');
    btn.className = 'thumb-btn';
    btn.title = face.label;
    btn.innerHTML = `<span>${face.icon}</span><span class="tb-label">${face.label}</span>`;
    btn.style.setProperty('--active-color', motion.color);
    btn.addEventListener('click', e => {
      e.stopPropagation();
      clearHide();
      strip.classList.remove('visible');
      onFaceSelect(motion, face.id);
    });
    strip.appendChild(btn);
  });

  strip.classList.add('visible');
}
