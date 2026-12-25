export function startSnowfall(container, count = 40) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const random = (min, max) => min + Math.random() * (max - min);
  const flakes = Array.from({ length: count }, (_, i) => {
    const flake = document.createElement('span');
    flake.className = i % 4 === 0 ? 'flake flake--gold' : 'flake';
    const duration = random(9, 18);
    flake.style.setProperty('--x', `${random(0, 100)}%`);
    flake.style.setProperty('--size', `${random(4, 9)}px`);
    flake.style.setProperty('--duration', `${duration}s`);
    flake.style.setProperty('--delay', `${-random(0, duration)}s`);
    flake.style.setProperty('--alpha', random(0.55, 1));
    flake.style.setProperty('--drift', `${random(-40, 40)}px`);
    return flake;
  });
  container.replaceChildren(...flakes);
}

/** Fills a container with randomly placed decorative <span>s. CSS does the movement. */
export function scatter(container, count, className = '') {
  container.replaceChildren(
    ...Array.from({ length: count }, () => {
      const dot = document.createElement('span');
      dot.className = className;
      dot.style.left = `${Math.random() * 100}%`;
      dot.style.top = `${Math.random() * 100}%`;
      dot.style.animationDelay = `${Math.random() * 4}s`;
      dot.style.animationDuration = `${3 + Math.random() * 3}s`;
      return dot;
    }),
  );
  return container;
}
