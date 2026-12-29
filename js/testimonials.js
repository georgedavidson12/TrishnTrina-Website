// Testimonials page: the play button and logo cover on each video.
// css/testimonials.css uses the "started" and "playing" classes to hide them.

document.querySelectorAll('.video-wrapper').forEach(wrapper => {
  const video = wrapper.querySelector('video');
  const playButton = wrapper.querySelector('.play-button');

  playButton.addEventListener('click', () => video.play());

  video.addEventListener('play', () => {
    video.controls = true;
    wrapper.classList.add('started', 'playing');
  });

  // Paused part way through: bring back the play button, but not the cover
  video.addEventListener('pause', () => {
    wrapper.classList.remove('playing');
  });

  // Finished: go back to how it looked at the start
  video.addEventListener('ended', () => {
    video.controls = false;
    video.currentTime = 0;
    wrapper.classList.remove('started', 'playing');
  });
});
