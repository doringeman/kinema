// ─── Canvas drawing helpers ────────────────────────────────────────

function clearCanvas(ctx, w, h) {
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#161b22';
  ctx.fillRect(0, 0, w, h);
}

// Returns { ox, oy, gw, gh } — graph origin and dimensions
function drawAxes(ctx, w, h, yLabel, xLabel) {
  const ox = 52, oy = h - 38, gw = w - 68, gh = h - 56;

  ctx.strokeStyle = '#444d56';
  ctx.lineWidth = 1.5;
  ctx.fillStyle = '#8b949e';
  ctx.font = '11px system-ui';
  ctx.textAlign = 'center';

  // Axes
  ctx.beginPath();
  ctx.moveTo(ox, oy + 6); ctx.lineTo(ox, oy - gh);
  ctx.moveTo(ox - 6, oy); ctx.lineTo(ox + gw, oy);
  ctx.stroke();

  // Arrowheads
  _arrowH(ctx, ox + gw, oy);
  _arrowV(ctx, ox, oy - gh);

  // Labels
  ctx.fillStyle = '#8b949e';
  ctx.fillText(xLabel || 't (s)', ox + gw - 4, oy + 24);

  ctx.save();
  ctx.translate(12, oy - gh / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText(yLabel || 'y', 0, 0);
  ctx.restore();

  ctx.textAlign = 'left';
  return { ox, oy, gw, gh };
}

function _arrowH(ctx, x, y) {
  ctx.fillStyle = '#444d56';
  ctx.beginPath();
  ctx.moveTo(x + 7, y);
  ctx.lineTo(x - 3, y - 4);
  ctx.lineTo(x - 3, y + 4);
  ctx.closePath();
  ctx.fill();
}

function _arrowV(ctx, x, y) {
  ctx.fillStyle = '#444d56';
  ctx.beginPath();
  ctx.moveTo(x, y - 7);
  ctx.lineTo(x - 4, y + 3);
  ctx.lineTo(x + 4, y + 3);
  ctx.closePath();
  ctx.fill();
}

// Draw an arrow from (x,y) in direction (vx,vy) with a label
function drawVector(ctx, x, y, vx, vy, color, label) {
  const len = Math.hypot(vx, vy);
  if (len < 2) return;

  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 2.5;

  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + vx, y + vy);
  ctx.stroke();

  const angle = Math.atan2(vy, vx);
  ctx.translate(x + vx, y + vy);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-11, -4.5);
  ctx.lineTo(-11, 4.5);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  if (label) {
    ctx.fillStyle = color;
    ctx.font = 'bold 12px system-ui';
    ctx.fillText(label, x + vx + 7, y + vy + 4);
  }
}

// Simple car silhouette centred at (cx, cy)
function drawCar(ctx, cx, cy, color) {
  const bw = 58, bh = 22;

  ctx.fillStyle = color;
  // Body
  ctx.beginPath();
  ctx.roundRect(cx - bw / 2, cy - bh / 2, bw, bh, 5);
  ctx.fill();

  // Roof
  ctx.beginPath();
  ctx.roundRect(cx - bw * 0.27, cy - bh / 2 - 14, bw * 0.54, 15, [5, 5, 0, 0]);
  ctx.fill();

  // Windows
  ctx.fillStyle = 'rgba(13,17,23,0.7)';
  ctx.fillRect(cx - bw * 0.23, cy - bh / 2 - 11, bw * 0.46, 10);

  // Wheels
  const wr = 9;
  [cx - bw * 0.3, cx + bw * 0.3].forEach(wx => {
    ctx.fillStyle = '#21262d';
    ctx.beginPath();
    ctx.arc(wx, cy + bh / 2, wr, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#8b949e';
    ctx.beginPath();
    ctx.arc(wx, cy + bh / 2, 3.5, 0, Math.PI * 2);
    ctx.fill();
  });
}

// Simple apple silhouette
function drawApple(ctx, cx, cy, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  // Stem
  ctx.strokeStyle = '#56d364';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx, cy - r);
  ctx.quadraticCurveTo(cx + 6, cy - r - 10, cx + 4, cy - r - 16);
  ctx.stroke();
}

// Pendulum: pivot at (px, py), length L, angle θ (from vertical)
function drawPendulum(ctx, px, py, L, theta, color) {
  const bx = px + L * Math.sin(theta);
  const by = py + L * Math.cos(theta);

  // String
  ctx.strokeStyle = '#8b949e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(px, py);
  ctx.lineTo(bx, by);
  ctx.stroke();

  // Pivot
  ctx.fillStyle = '#30363d';
  ctx.beginPath();
  ctx.arc(px, py, 5, 0, Math.PI * 2);
  ctx.fill();

  // Bob
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(bx, by, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.15)';
  ctx.lineWidth = 2;
  ctx.stroke();
}

// Draws a rotating wheel centred at (cx, cy) with radius r, angle theta
function drawWheel(ctx, cx, cy, r, theta, color) {
  // Rim
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();

  // Hub
  ctx.fillStyle = '#30363d';
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.15, 0, Math.PI * 2);
  ctx.fill();

  // Spokes
  ctx.strokeStyle = color + '88';
  ctx.lineWidth = 2.5;
  for (let i = 0; i < 5; i++) {
    const a = theta + (i * Math.PI * 2) / 5;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a));
    ctx.stroke();
  }

  // Highlighted rim point
  const rx = cx + r * Math.cos(theta);
  const ry = cy + r * Math.sin(theta);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(rx, ry, 6, 0, Math.PI * 2);
  ctx.fill();
}

// Resize canvas backing store to match its CSS display size (avoids blur/scaling)
function fitCanvas(canvas) {
  const rect = canvas.getBoundingClientRect();
  const w = Math.round(rect.width);
  const h = Math.round(rect.height);
  if (w > 0 && h > 0 && (canvas.width !== w || canvas.height !== h)) {
    canvas.width = w;
    canvas.height = h;
  }
}
