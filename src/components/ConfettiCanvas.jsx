import confetti from 'canvas-confetti';

/**
 * Triggers a festive birthday confetti explosion
 */
export function triggerBirthdayConfetti() {
  // Center cannon explosion
  confetti({
    particleCount: 80,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#FF9AA2', '#FFB7B2', '#FFDAC1', '#E2F0CB', '#B5EAD7', '#C7CEEA', '#9B66E8', '#FFD166'],
    disableForReducedMotion: true,
  });

  // Left and Right celebratory bursts
  setTimeout(() => {
    confetti({
      particleCount: 50,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.7 },
      colors: ['#FF85A1', '#F72585', '#7209B7', '#4CC9F0', '#FFD166'],
      disableForReducedMotion: true,
    });
    confetti({
      particleCount: 50,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.7 },
      colors: ['#FF85A1', '#F72585', '#7209B7', '#4CC9F0', '#FFD166'],
      disableForReducedMotion: true,
    });
  }, 200);
}

/**
 * Gentle sparkling stars effect
 */
export function triggerSparkles() {
  confetti({
    particleCount: 40,
    spread: 100,
    startVelocity: 25,
    origin: { y: 0.4 },
    shapes: ['star'],
    colors: ['#FFEAA7', '#FFD166', '#FF9AA2', '#C7CEEA'],
    scalar: 1.2,
    disableForReducedMotion: true,
  });
}
