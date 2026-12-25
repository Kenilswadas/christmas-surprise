import { scatter } from './animations.js';

const LEAVE_MS = 700; // keep in step with the "scene-leave" animation in letter.css
const SPARKLES = 26;

/**
 * The envelope and letter animate with CSS only (see letter.css). Hiding the section resets
 * them, so they replay cleanly on every visit.
 */
export function createLetterScene({ onContinue }) {
  let listeners;
  let timer;

  return {
    onEnter(scene) {
      const button = scene.querySelector('.paper__button');
      scene.classList.remove('is-leaving');
      button.disabled = false;
      scatter(scene.querySelector('.letter__sparkles'), SPARKLES);

      listeners = new AbortController();
      button.addEventListener(
        'click',
        () => {
          if (button.disabled) return;
          button.disabled = true;
          scene.classList.add('is-leaving');
          timer = setTimeout(onContinue, LEAVE_MS);
        },
        { signal: listeners.signal },
      );
    },
    onExit(scene) {
      listeners?.abort();
      clearTimeout(timer);
      scene.querySelector('.letter__sparkles').replaceChildren();
    },
  };
}
