// ─── App entry point ──────────────────────────────────────────────

const MOTIONS = [
  MOTION_UNIFORM,
  MOTION_ACCELERATED,
  MOTION_CIRCULAR,
  MOTION_OSCILLATORY,
  MOTION_ROTATION,
];

// Global analytics helper — safe if gtag hasn't loaded yet
function track(eventName, params = {}) {
  if (typeof gtag === 'function') gtag('event', eventName, params);
}

document.addEventListener('DOMContentLoaded', () => {
  initPanel();
  initMap(MOTIONS, (motion, faceId) => {
    track('open_face', { motion: motion.id, face: faceId });
    showCard(motion, faceId);
  });
});
