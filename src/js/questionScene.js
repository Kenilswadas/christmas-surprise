import { scatter } from './animations.js';

const CORRECT = 'parents';
const REVEAL_MS = 3500; // the question is read alone before the answers appear
const WRONG_MS = 1200; // how long the red feedback stays
const CELEBRATE_MS = 4000; // time to enjoy the celebration before leaving
const LEAVE_MS = 900; // keep in step with the "question-leave" animation in question.css
const HEARTS = 22;
const SPARKS = 36;

export function createQuestionScene({ onCorrect } = {}) {
  let listeners;
  let timers = [];

  const later = (action, ms) => timers.push(setTimeout(action, ms));

  return {
    onEnter(scene) {
      const answers = scene.querySelector('.answers');
      const buttons = [...answers.querySelectorAll('.answer')];
      const oops = scene.querySelector('.question__oops');
      const right = scene.querySelector('.question__right');
      const love = scene.querySelector('.question__love');
      const celebration = scene.querySelector('.question__celebration');
      let busy = false; // true while feedback shows, and for good once answered correctly

      function celebrate(chosen) {
        buttons.forEach((button) => {
          button.disabled = true;
          button.classList.add(button === chosen ? 'is-correct' : 'is-faded');
        });
        scene.classList.add('is-celebrating');
        right.hidden = false;
        later(() => (love.hidden = false), 900);
        later(() => scene.classList.add('is-leaving'), CELEBRATE_MS);
        later(() => onCorrect?.(), CELEBRATE_MS + LEAVE_MS);

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const box = chosen.getBoundingClientRect();
        const burst = scatter(document.createElement('div'), SPARKS, 'spark');
        burst.className = 'burst';
        burst.style.left = `${box.left + box.width / 2}px`;
        burst.style.top = `${box.top + box.height / 2}px`;
        [...burst.children].forEach((spark, i) => {
          const angle = (i / SPARKS) * Math.PI * 2;
          const distance = 70 + Math.random() * 130;
          spark.style.setProperty('--dx', `${Math.cos(angle) * distance}px`);
          spark.style.setProperty('--dy', `${Math.sin(angle) * distance}px`);
        });
        const hearts = scatter(document.createElement('div'), HEARTS, 'heart');
        celebration.replaceChildren(burst, ...hearts.children);
      }

      function choose(event) {
        const chosen = event.target.closest('.answer');
        if (!chosen || busy) return;
        busy = true;

        if (chosen.dataset.answer === CORRECT) {
          oops.hidden = true;
          celebrate(chosen);
          return;
        }

        chosen.classList.add('is-wrong');
        oops.hidden = false;
        later(() => {
          chosen.classList.remove('is-wrong');
          oops.hidden = true;
          busy = false;
        }, WRONG_MS);
      }

      // Reset, so the scene is fresh on every visit.
      scene.classList.remove('is-celebrating', 'is-leaving');
      answers.classList.remove('is-revealed');
      buttons.forEach((button) => {
        button.disabled = false;
        button.classList.remove('is-wrong', 'is-correct', 'is-faded');
      });
      oops.hidden = right.hidden = love.hidden = true;
      celebration.replaceChildren();

      listeners = new AbortController();
      answers.addEventListener('click', choose, { signal: listeners.signal });
      later(() => answers.classList.add('is-revealed'), REVEAL_MS);
      scene.querySelector('h2').focus({ preventScroll: true });
    },
    onExit(scene) {
      listeners?.abort();
      timers.forEach(clearTimeout);
      timers = [];
      scene.querySelector('.question__celebration').replaceChildren();
    },
  };
}
