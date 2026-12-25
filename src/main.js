import './styles/main.css';
import './styles/animations.css';
import './styles/welcome.css';
import './styles/santa.css';
import './styles/letter.css';
import './styles/question.css';
import './styles/gifts.css';
import './styles/final.css';
import './styles/responsive.css';

import { createSceneManager } from './js/sceneManager.js';
import { createWelcomeScene } from './js/welcomeScene.js';
import { createSantaScene } from './js/santaScene.js';
import { createLetterScene } from './js/letterScene.js';
import { createQuestionScene } from './js/questionScene.js';
import { createGiftsScene } from './js/giftsScene.js';
import { createFinalScene } from './js/finalScene.js';
import { stopMusic } from './js/audioController.js';
import { startSnowfall } from './js/animations.js';

const girlName = import.meta.env.VITE_GIRL_NAME?.trim() || 'Beautiful';
document.querySelectorAll('[data-girl-name]').forEach((el) => {
  el.textContent = girlName;
});

const scenes = createSceneManager(document.querySelector('#app'));
const santa = createSantaScene(document.querySelector('[data-scene="santa-entrance"]'), {
  onFinished: () => scenes.show('letter'),
});
scenes.register('santa-entrance', santa);
scenes.register('letter', createLetterScene({ onContinue: () => scenes.show('question') }));
scenes.register('question', createQuestionScene({ onCorrect: () => scenes.show('gifts') }));
const gifts = createGiftsScene(document.querySelector('[data-scene="gifts"]'), {
  onFinished: () => scenes.show('final'),
});
scenes.register('gifts', gifts);
scenes.register(
  'final',
  createFinalScene(document.querySelector('[data-scene="final"]'), {
    // The only reset. Each scene's onExit has already cleared its timers, listeners and media.
    onRestart: () => {
      stopMusic();
      gifts.reset();
      scenes.show('welcome');
      window.scrollTo(0, 0);
    },
  }),
);
scenes.register(
  'welcome',
  createWelcomeScene({ onPress: santa.prime, onOpen: () => scenes.show('santa-entrance') }),
);
scenes.show('welcome');

startSnowfall(document.querySelector('#snow'));
