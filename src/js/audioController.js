// Browsers only allow sound after a tap, so first call playMusic from a click.
let music = null;

export function playMusic(fileName) {
  stopMusic();
  music = new Audio(`/assets/audio/${fileName}`);
  music.loop = true;
  return music.play().catch((error) => {
    console.warn('Audio could not play:', error);
  });
}

export function stopMusic() {
  music?.pause();
  music = null;
}
