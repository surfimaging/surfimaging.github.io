// Preserve links to the event sections moved off the company homepage.
const followLegacySection = () => {
  if (["#whx-dubai-2026", "#rsna2025"].includes(location.hash)) {
    location.replace("events.html" + location.hash);
  } else if (["#product-features", "#ai-workflow-showcases"].includes(location.hash)) {
    location.replace("#surflite");
  }
};
followLegacySection();
window.addEventListener('hashchange', followLegacySection);

// Keep the still image visible until the replacement recording is available.
document.querySelectorAll('[data-demo]').forEach(figure => {
  const video = figure.querySelector('video');
  const poster = figure.querySelector('img');
  const pending = figure.querySelector('[data-pending]');
  const link = figure.querySelector('[data-video-link]');
  const showVideo = () => {
    poster.hidden = true;
    pending.hidden = true;
    video.hidden = false;
    link.hidden = false;
  };
  video.addEventListener('loadedmetadata', showVideo);
  video.addEventListener('error', () => {
    video.hidden = true;
    poster.hidden = false;
    pending.hidden = false;
    link.hidden = true;
  });
  if (video.readyState >= 1) showVideo();
});
