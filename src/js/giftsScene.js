import { loadVideo, playVideo, stopVideo } from './videoController.js';
import { createGiftSelection } from './giftController.js';
import { scatter } from './animations.js';
import { giftSvg } from './giftArt.js';

const VIDEO = 'christmas-gift-opening.mp4';
const MESSAGES = [
  'Keep smiling. Your smile makes everything brighter. ❤️',
  'May your dreams find their way to you, one by one. ✨',
  'You deserve all the happiness this little world can offer. 🩷',
  'Never forget how special and wonderful you are. 🎀',
];
// Keeps the choice after a page reload. Set to false while testing if you want a fresh pick.
const REMEMBER_CHOICE = true;
const STORAGE_KEY = 'christmas-surprise:gift';
// Keep these in step with the transitions and animations in gifts.css.
const FADE_MS = 600; // the other three boxes disappear
const OPEN_MS = 1500; // the chosen box reaches the centre
const VIDEO_MS = 2500; // the chosen box has wiggled and glowed
const SLOW_LOAD_MS = 12000;
const READ_MS = 8000; // time to read the gift message before the finale
const LEAVE_MS = 1400; // keep in step with ".gifts.is-leaving" in final.css

function readChoice() {
  if (!REMEMBER_CHOICE) return null;
  try {
    const id = Number(localStorage.getItem(STORAGE_KEY));
    return Number.isInteger(id) && id >= 1 && id <= MESSAGES.length ? id : null;
  } catch {
    return null; // storage blocked: the choice still holds until the page is closed
  }
}

function saveChoice(id) {
  if (!REMEMBER_CHOICE) return;
  try {
    localStorage.setItem(STORAGE_KEY, String(id));
  } catch {
    /* storage blocked or full */
  }
}

export function createGiftsScene(scene, { onFinished } = {}) {
  const intro = scene.querySelector('.gifts__intro');
  const grid = scene.querySelector('.gifts__grid');
  const stage = scene.querySelector('.gifts__stage');
  const video = stage.querySelector('video');
  const panel = stage.querySelector('.stage__panel');
  const button = panel.querySelector('button');
  const result = scene.querySelector('.gifts__result');
  const message = scene.querySelector('.gifts__message');
  const magic = scene.querySelector('.gifts__magic');
  const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  grid.innerHTML = MESSAGES.map(
    (_, i) =>
      `<button type="button" class="gift" data-gift="${i + 1}" aria-label="Gift ${i + 1}">${giftSvg(i)}</button>`,
  ).join('');
  const gifts = [...grid.children];

  // Created once, not per visit, so a choice can never be undone.
  const selection = createGiftSelection();
  let listeners;
  let timers = [];
  let slowTimer;
  let waitingForVideo = false;
  let tapOffered = false;

  const later = (action, ms) => timers.push(setTimeout(action, ms));

  // If the app is in the background, wait so the message is not missed.
  function leave() {
    if (document.hidden) {
      document.addEventListener('visibilitychange', () => later(leave, READ_MS), {
        once: true,
        signal: listeners.signal,
      });
      return;
    }
    scene.classList.add('is-leaving');
    later(() => onFinished?.(), LEAVE_MS);
  }

  function showMessage(id) {
    later(leave, READ_MS);
    waitingForVideo = false;
    clearTimeout(slowTimer);
    panel.hidden = true;
    message.textContent = MESSAGES[id - 1];
    result.hidden = false;
    scene.classList.add('is-revealed');
    if (reducedMotion()) return;
    const hearts = scatter(document.createElement('div'), 14, 'heart');
    const sparkles = scatter(document.createElement('div'), 18, 'twinkle');
    magic.replaceChildren(...hearts.children, ...sparkles.children);
  }

  // No video (file problem, or a remembered choice): show the message under the chosen box.
  function showStill(id) {
    stopVideo(video);
    stage.hidden = true;
    intro.hidden = true;
    grid.hidden = false;
    gifts.forEach((gift, i) => {
      gift.disabled = true;
      gift.classList.remove('is-moving', 'is-opening');
      gift.classList.toggle('is-chosen', i === id - 1);
      gift.hidden = i !== id - 1;
    });
    scene.classList.add('is-still');
    showMessage(id);
  }

  // Playback refused or very slow: offer one tap, then give up and show the message.
  function offerTap() {
    clearTimeout(slowTimer);
    if (tapOffered) return showStill(selection.selected);
    tapOffered = true;
    panel.hidden = false;
  }

  function watchForStall() {
    clearTimeout(slowTimer);
    slowTimer = setTimeout(offerTap, SLOW_LOAD_MS);
  }

  async function startVideo() {
    panel.hidden = true;
    watchForStall();
    const { signal } = listeners;
    const started = await playVideo(video);
    if (!started && !signal.aborted && waitingForVideo && !video.error) offerTap();
  }

  function moveToCentre(gift) {
    const box = gift.getBoundingClientRect();
    const area = grid.getBoundingClientRect();
    gift.style.setProperty('--tx', `${area.left + area.width / 2 - (box.left + box.width / 2)}px`);
    gift.style.setProperty('--ty', `${area.top + area.height / 2 - (box.top + box.height / 2)}px`);
    gift.classList.add('is-moving');
  }

  function choose(event) {
    const gift = event.target.closest('.gift');
    if (!gift) return;
    const id = Number(gift.dataset.gift);
    if (!selection.select(id)) return;
    saveChoice(id);

    gifts.forEach((other) => (other.disabled = true));
    gift.classList.add('is-chosen');
    scene.classList.add('is-chosen');

    // Starting and pausing inside the tap lets phones play the video with sound later.
    video.play().catch(() => {});
    video.pause();

    const quick = reducedMotion();
    later(() => moveToCentre(gift), quick ? 0 : FADE_MS);
    later(() => gift.classList.add('is-opening'), quick ? 0 : OPEN_MS);
    later(() => {
      grid.hidden = intro.hidden = true;
      stage.hidden = false;
      waitingForVideo = true;
      if (video.error) showStill(id);
      else startVideo();
    }, quick ? 800 : VIDEO_MS);
  }

  return {
    // Full restart: forget the choice and restore all four boxes.
    reset() {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        /* storage blocked: nothing was saved */
      }
      selection.reset();
      tapOffered = false;
      gifts.forEach((gift) => {
        gift.disabled = gift.hidden = false;
        gift.classList.remove('is-chosen', 'is-moving', 'is-opening');
        gift.removeAttribute('style');
      });
      scene.classList.remove('is-chosen', 'is-still', 'is-leaving');
      stage.classList.remove('is-playing');
      stage.hidden = panel.hidden = result.hidden = true;
      grid.hidden = intro.hidden = false;
      message.textContent = '';
    },
    onEnter() {
      listeners = new AbortController();
      const options = { signal: listeners.signal };
      window.scrollTo(0, 0);

      const remembered = selection.selected ?? readChoice();
      if (remembered) {
        selection.select(remembered);
        showStill(remembered);
        return;
      }

      grid.addEventListener('click', choose, options);
      button.addEventListener('click', startVideo, options);
      video.addEventListener(
        'playing',
        () => {
          if (!waitingForVideo) return; // ignore the silent unlock during the tap
          clearTimeout(slowTimer);
          panel.hidden = true;
          stage.classList.add('is-playing');
        },
        options,
      );
      video.addEventListener('waiting', () => waitingForVideo && watchForStall(), options);
      video.addEventListener('ended', () => showMessage(selection.selected), options);
      // Before a gift is picked, a failed file is remembered in video.error and handled later.
      video.addEventListener('error', () => waitingForVideo && showStill(selection.selected), options);
      document.addEventListener(
        'visibilitychange',
        () => {
          if (!document.hidden && waitingForVideo && video.paused && !video.ended) {
            tapOffered = false;
            offerTap();
          }
        },
        options,
      );

      loadVideo(video, VIDEO); // download while the visitor is choosing
      scene.querySelector('h2').focus({ preventScroll: true });
    },
    onExit() {
      listeners?.abort();
      timers.forEach(clearTimeout);
      timers = [];
      clearTimeout(slowTimer);
      waitingForVideo = false;
      stopVideo(video);
      magic.replaceChildren();
    },
  };
}
