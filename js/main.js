// ─── App entry point ──────────────────────────────────────────────

const MOTIONS = [
  MOTION_UNIFORM,
  MOTION_ACCELERATED,
  MOTION_CIRCULAR,
  MOTION_OSCILLATORY,
  MOTION_ROTATION,
];

document.addEventListener('DOMContentLoaded', () => {
  initPanel();
  initMap(MOTIONS, (motion, faceId) => showCard(motion, faceId));
});
