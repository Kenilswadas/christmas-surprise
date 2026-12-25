import { loadVideo, playVideo, stopVideo } from './videoController.js';

const SLEIGH = 'santa-sleigh.mp4';
const PEEKING = 'santa-peeking.mp4';
const GREETING_AT = 4.75; // seconds into the peeking video, where its loud laugh/greeting begins
const SLOW_LOAD_MS = 12000;
const LEAVE_MS = 1300; // keep in step with the "santa-leave" animation in santa.css

/**
 * One <video> plays both clips in turn, so they can never overlap, the second file is only
 * downloaded when needed, and the unlock from the visitor's tap carries over to it.
 */
export function createSantaScene(scene, { onFinished } = {}) {
  const stage = scene.querySelector('.stage');
  const video = scene.querySelector('video');
  const greeting = scene.querySelector('.greeting');
  const panel = scene.querySelector('.stage__panel');
  const message = scene.querySelector('.stage__message');
  const button = panel.querySelector('button');
  let listeners;
  let timer;
  let frame;
  let act; // 'sleigh' or 'peeking'
  let leaveTimer;
  let finished = false;

  // Fade Santa away, then hand over to the next scene (only once per visit).
  function finish() {
    if (finished) return;
    finished = true;
    clearTimeout(timer);
    panel.hidden = true;
    stage.classList.add('is-leaving');
    leaveTimer = setTimeout(() => onFinished?.(), LEAVE_MS);
  }

  function showPanel(text, label, action) {
    message.textContent = text;
    button.textContent = label;
    button.onclick = () => {
      panel.hidden = true;
      action();
    };
    panel.hidden = false;
  }

  const offerTap = () => showPanel('', 'Tap to continue ✨', start);

  async function start() {
    clearTimeout(timer);
    timer = setTimeout(offerTap, SLOW_LOAD_MS);
    const signal = listeners.signal;
    const started = await playVideo(video);
    // A file error has its own fallback, so only offer a tap when the browser blocked playback.
    if (!started && !signal.aborted && !video.error) offerTap();
  }

  function fail() {
    clearTimeout(timer);
    stage.classList.add('is-missing');
    if (act === 'sleigh') {
      showPanel('Santa’s sleigh got lost in the snow.', 'Continue', () => play('peeking'));
    } else {
      greeting.hidden = false;
      showPanel('', 'Open Santa’s letter 💌', finish);
    }
  }

  function play(next) {
    act = next;
    stage.dataset.act = next;
    stage.classList.remove('is-missing', 'is-playing');
    panel.hidden = true;
    loadVideo(video, next === 'sleigh' ? SLEIGH : PEEKING);
    start();
  }

  function watchGreeting() {
    if (video.currentTime >= GREETING_AT) greeting.hidden = false;
    else frame = requestAnimationFrame(watchGreeting);
  }

  return {
    // Call directly from a click: starting and pausing unlocks sound on phones.
    prime() {
      loadVideo(video, SLEIGH);
      video.play().catch(() => {});
      video.pause();
    },
    onEnter() {
      listeners = new AbortController();
      const options = { signal: listeners.signal };

      video.addEventListener(
        'playing',
        () => {
          clearTimeout(timer);
          panel.hidden = true;
          stage.classList.add('is-playing');
          cancelAnimationFrame(frame);
          if (act === 'peeking') watchGreeting();
        },
        options,
      );
      video.addEventListener('ended', () => (act === 'sleigh' ? play('peeking') : finish()), options);
      video.addEventListener('error', fail, options);
      // Phones pause video when the app is switched away.
      document.addEventListener(
        'visibilitychange',
        () => {
          if (!document.hidden && video.paused && !video.ended && !video.error) offerTap();
        },
        options,
      );

      greeting.hidden = true;
      finished = false;
      act = 'sleigh';
      stage.dataset.act = act;
      stage.classList.remove('is-missing', 'is-playing', 'is-leaving');
      panel.hidden = true;
      if (!video.getAttribute('src')) loadVideo(video, SLEIGH);
      if (video.error) fail();
      else start();
    },
    onExit() {
      listeners?.abort();
      clearTimeout(timer);
      clearTimeout(leaveTimer);
      cancelAnimationFrame(frame);
      button.onclick = null;
      stopVideo(video);
    },
  };
}
