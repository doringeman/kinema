// ─── Card overlay + full-screen panel ────────────────────────────

let _currentMotion = null;
let _currentFaceId = null;

function initPanel() {
  document.getElementById('card-backdrop').addEventListener('click', hideCard);
  document.getElementById('btn-close-card').addEventListener('click', hideCard);
  document.getElementById('btn-fullscreen').addEventListener('click', () => {
    if (_currentMotion) {
      track('open_fullscreen', { motion: _currentMotion.id });
      showFullscreen(_currentMotion);
    }
  });
  document.getElementById('btn-fs-back').addEventListener('click', hideFullscreen);

  document.addEventListener('keydown', e => {
    const fsHidden   = document.getElementById('fs-view').classList.contains('hidden');
    const cardHidden = document.getElementById('card-overlay').classList.contains('hidden');

    if (e.key === 'Escape') {
      if (!fsHidden)   { hideFullscreen(); return; }
      if (!cardHidden) { hideCard();       return; }
    }

    // Arrow navigation inside the card
    if (!cardHidden && _currentMotion && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      e.preventDefault();
      const faces = _currentMotion.faces;
      const idx   = faces.findIndex(f => f.id === _currentFaceId);
      if (e.key === 'ArrowRight' && idx < faces.length - 1) {
        track('navigate_arrow', { direction: 'right', motion: _currentMotion.id });
        switchFace(_currentMotion, faces[idx + 1].id);
      }
      if (e.key === 'ArrowLeft' && idx > 0) {
        track('navigate_arrow', { direction: 'left', motion: _currentMotion.id });
        switchFace(_currentMotion, faces[idx - 1].id);
      }
    }
  });
}

// ── Card overlay ───────────────────────────────────────────────────

function showCard(motion, faceId) {
  _currentMotion = motion;

  const overlay  = document.getElementById('card-overlay');
  const title    = document.getElementById('card-title');
  const thumbsEl = document.getElementById('card-thumbs');
  const cardBody = document.getElementById('card-body');

  title.textContent = motion.label.replace('\n', ' ');
  title.style.color = motion.color;

  // Measure the tallest face so the card never shifts or scrolls
  cardBody.style.height = _measureMaxHeight(motion) + 'px';

  // Build thumb strip
  thumbsEl.innerHTML = '';
  motion.faces.forEach(face => {
    const btn = document.createElement('button');
    btn.className = 'thumb-btn';
    btn.dataset.faceId = face.id;
    btn.title = face.label;
    btn.innerHTML = `<span>${face.icon}</span><span class="tb-label">${face.label}</span>`;
    btn.style.setProperty('--active-color', motion.color);
    btn.addEventListener('click', () => switchFace(motion, face.id));
    thumbsEl.appendChild(btn);
  });

  // Arrow-key navigation hint
  const hint = document.createElement('span');
  hint.className = 'thumb-nav-hint';
  hint.textContent = '← →';
  thumbsEl.appendChild(hint);

  overlay.classList.remove('hidden');
  requestAnimationFrame(() => overlay.classList.add('visible'));

  _currentFaceId = null;
  _renderFace(motion, faceId);
}

function hideCard() {
  animEngine.stopAll();
  const overlay = document.getElementById('card-overlay');
  overlay.classList.remove('visible');
  overlay.addEventListener('transitionend', () => overlay.classList.add('hidden'), { once: true });
  _currentMotion = null;
  _currentFaceId = null;
}

function switchFace(motion, faceId) {
  if (faceId === _currentFaceId) return;
  _renderFace(motion, faceId);
}

function _renderFace(motion, faceId) {
  const face = motion.faces.find(f => f.id === faceId);
  if (!face) return;

  document.querySelectorAll('#card-thumbs .thumb-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.faceId === faceId);
  });

  animEngine.stopAll();
  const faceEl = document.getElementById('card-face');
  _populateFace(faceEl, motion, face);
  _currentFaceId = faceId;
}

function _populateFace(faceEl, motion, face) {
  faceEl.innerHTML = '';

  if (face.type === 'canvas') {
    const canvas = document.createElement('canvas');
    canvas.className = 'graph-canvas';
    canvas.width = 560;
    canvas.height = 220;
    faceEl.appendChild(canvas);
    requestAnimationFrame(() =>
      animEngine.start(canvas, (ctx, w, h, t) => face.animate(ctx, w, h, t, motion.color))
    );
  } else {
    face.render(faceEl, motion.color);
  }
}

// Render each text face off-screen, measure its height, return the max.
// Canvas faces always render at a fixed 260px (220 canvas + 40 padding).
function _measureMaxHeight(motion) {
  const CANVAS_FACE_H = 260; // 220px canvas + 20px top + 20px bottom padding

  // Probe: same width as card face content area
  const cardW = Math.min(600, window.innerWidth * 0.94);
  const contentW = cardW - 2 - 44; // border (2) + horizontal padding (44)

  const probe = document.createElement('div');
  probe.style.cssText = [
    'position:fixed',
    'top:-9999px',
    'left:-9999px',
    `width:${contentW}px`,
    'padding:20px 22px',
    'box-sizing:border-box',
    'visibility:hidden',
    'pointer-events:none',
    'font-family:var(--font)',
    'color:var(--text)',
    'background:var(--card)',
    'font-size:16px',
  ].join(';');
  document.body.appendChild(probe);

  let maxH = CANVAS_FACE_H;
  motion.faces.forEach(face => {
    if (face.type === 'canvas') return; // already accounted for above
    probe.innerHTML = '';
    face.render(probe, motion.color);
    maxH = Math.max(maxH, probe.scrollHeight);
  });

  document.body.removeChild(probe);

  // At least CANVAS_FACE_H, never taller than 65 vh
  return Math.min(Math.max(maxH, CANVAS_FACE_H), window.innerHeight * 0.65);
}

// ── Full-screen view ───────────────────────────────────────────────

// Row 1 always: definition + equations + example (conceptual trio)
// Row 2:        remaining faces = graphs (1 or 2, depending on motion type)
const FS_ROW1_IDS = new Set(['definition', 'equations', 'example']);

function showFullscreen(motion) {
  animEngine.stopAll();
  hideCard();

  const view    = document.getElementById('fs-view');
  const grid    = document.getElementById('fs-grid');
  const fsTitle = document.getElementById('fs-title');

  fsTitle.textContent = motion.label.replace('\n', ' ');
  fsTitle.style.color = motion.color;

  grid.innerHTML = '';

  const row1Faces = motion.faces.filter(f =>  FS_ROW1_IDS.has(f.id));
  const row2Faces = motion.faces.filter(f => !FS_ROW1_IDS.has(f.id));

  // ── Row 1: definition · equations · example ──────────────────
  const row1 = document.createElement('div');
  row1.className = 'fs-row';
  grid.appendChild(row1);
  row1Faces.forEach(face => row1.appendChild(_fsSectionEl(face, motion)));

  // ── Row 2: graphs (1 or 2 columns) ───────────────────────────
  if (row2Faces.length > 0) {
    const row2 = document.createElement('div');
    row2.className = 'fs-row fs-row-graphs';
    row2.style.gridTemplateColumns = `repeat(${row2Faces.length}, 1fr)`;
    grid.appendChild(row2);
    row2Faces.forEach(face => row2.appendChild(_fsSectionEl(face, motion)));
  }

  view.classList.remove('hidden');
  document.getElementById('map-view').classList.add('hidden');
}

function _fsSectionEl(face, motion) {
  const section = document.createElement('div');
  section.className = 'fs-section';

  const sTitle = document.createElement('div');
  sTitle.className = 'fs-section-title';
  sTitle.textContent = face.label;
  section.appendChild(sTitle);

  if (face.type === 'canvas') {
    const canvas = document.createElement('canvas');
    canvas.className = 'graph-canvas';
    canvas.width = 400;
    canvas.height = 160;
    section.appendChild(canvas);
    requestAnimationFrame(() =>
      animEngine.start(canvas, (ctx, w, h, t) => face.animate(ctx, w, h, t, motion.color))
    );
  } else {
    const content = document.createElement('div');
    face.render(content, motion.color);
    section.appendChild(content);
  }

  return section;
}

function hideFullscreen() {
  animEngine.stopAll();
  document.getElementById('fs-view').classList.add('hidden');
  document.getElementById('map-view').classList.remove('hidden');
}
