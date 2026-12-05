const video = document.querySelector(".content-video");
const videoContainer = document.querySelector(".content-row--video");
const videoStatus = document.querySelector(".content-video__status");

function clearVideoFocus() {
  videoContainer.classList.remove("is-playing");
  document.body.classList.remove("is-video-playing");
}

video.addEventListener("play", () => {
  videoStatus.hidden = true;
  videoContainer.classList.add("is-playing");
  document.body.classList.add("is-video-playing");
});

video.addEventListener("pause", clearVideoFocus);
video.addEventListener("ended", clearVideoFocus);
video.addEventListener("error", () => {
  clearVideoFocus();
  videoStatus.hidden = false;
});
