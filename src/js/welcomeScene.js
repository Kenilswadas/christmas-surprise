const LEAVE_MS = 1100; // keep in step with the "leave" animation in welcome.css
const PARTICLES = 18;

export function createWelcomeScene({ onPress, onOpen }) {
  let listeners;
  let timer;

  return {
    onEnter(scene) {
      const button = scene.querySelector('#start-button');
      const particles = scene.querySelector('.particles');
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      scene.classList.remove('is-leaving');
      button.disabled = false;

      particles.replaceChildren(
        ...Array.from({ length: PARTICLES }, () => {
          const dot = document.createElement('span');
          dot.style.left = `${Math.random() * 100}%`;
          dot.style.top = `${Math.random() * 100}%`;
          dot.style.animationDelay = `${-Math.random() * 6}s`;
          dot.style.animationDuration = `${4 + Math.random() * 4}s`;
          return dot;
        }),
      );

      listeners = new AbortController();
      button.addEventListener(
        'click',
        () => {
          if (button.disabled) return;
          button.disabled = true;
          onPress?.(); // runs inside the tap, so phones allow video sound
          scene.classList.add('is-leaving');
          timer = setTimeout(onOpen, reduced ? 0 : LEAVE_MS);
        },
        { signal: listeners.signal },
      );
    },
    onExit(scene) {
      listeners?.abort();
      clearTimeout(timer);
      scene.querySelector('.particles').replaceChildren();
    },
  };
}
