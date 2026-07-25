// js/video-toggle.js
AFRAME.registerComponent('video-toggle', {
  schema: { target: { type: 'selector' } },
  init: function () {
    const videoEl = this.data.target;
    this.el.addEventListener('click', () => {
      if (videoEl.paused) {
        videoEl.muted = false;
        videoEl.play();
      } else if (videoEl.muted) {
        videoEl.muted = false;
      } else {
        videoEl.pause();
      }
    });
  }
});