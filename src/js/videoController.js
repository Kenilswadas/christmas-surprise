// Videos live in public/assets/videos and are served from /assets/videos/.
export function loadVideo(video, fileName) {
  video.pause();
  video.src = `/assets/videos/${fileName}`;
  video.load();
}

/** Resolves to true if playback started, false if the browser refused or the file failed. */
export function playVideo(video) {
  return video.play().then(
    () => true,
    (error) => {
      console.warn('Video could not play:', error);
      return false;
    },
  );
}

export function stopVideo(video) {
  video.pause();
  video.removeAttribute('src');
  video.load();
}
