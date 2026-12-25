import { loadVideo, playVideo, stopVideo } from './videoController.js';
import { startSnowfall, scatter } from './animations.js';

const VIDEO = 'santa-sleigh.mp4'; // same file as the entrance, muted and looped here
const STILL_AT = 3; // seconds: frame shown when motion is reduced (Santa is in view)

export function createFinalScene(scene, { onRestart }) {
  const video = scene.querySelector('video');
  const button = scene.querySelector('button');
  const snow = scene.querySelector('.final__snow');
  const magic = scene.querySelector('.final__magic');
  let listeners;

  return {
    onEnter() {
      listeners = new AbortController();
      const options = { signal: listeners.signal };
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      // Phones may refuse or pause playback, so try again on return or on any tap.
      const resume = () => {
        if (!reduced && !document.hidden && video.paused) playVideo(video);
      };

      window.scrollTo(0, 0);
      button.disabled = false;
      video.muted = true;
      video.loop = true;
      video.addEventListener('loadeddata', () => video.classList.add('is-ready'), options);
      if (reduced) {
        video.addEventListener('loadedmetadata', () => (video.currentTime = STILL_AT), options);
      }
      loadVideo(video, VIDEO); // if it fails, the CSS night sky remains
      resume();

      if (!reduced) {
        startSnowfall(snow, 24);
        const stars = scatter(document.createElement('div'), 22, 'twinkle');
        const hearts = scatter(document.createElement('div'), 9, 'heart');
        magic.replaceChildren(...stars.children, ...hearts.children);
      }

      document.addEventListener('visibilitychange', resume, options);
      scene.addEventListener('pointerdown', resume, options);
      button.addEventListener(
        'click',
        () => {
          if (button.disabled) return;
          button.disabled = true;
          onRestart();
        },
        options,
      );
      scene.querySelector('h2').focus({ preventScroll: true });
    },
    onExit() {
      listeners?.abort();
      video.classList.remove('is-ready');
      stopVideo(video);
      snow.replaceChildren();
      magic.replaceChildren();
    },
  };
}
