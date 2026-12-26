(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

  const icons = {
    pause: '<path d="M8 5v14M16 5v14"/>',
    play: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>',
    muted: '<path d="M4 9.5v5h4l5 4v-13l-5 4zM17 9.5l4 5m0-5-4 5"/>',
    sound: '<path d="M4 9.5v5h4l5 4v-13l-5 4zM16.5 9a4.5 4.5 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>',
  };
  const clips = [...document.querySelectorAll("[data-play]")];
  const stopped = new Set();

  const button = (video, draw) => {
    const el = document.createElement("button");
    el.type = "button";
    const update = () => {
      const [icon, label] = draw();
      el.innerHTML = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[icon]}</svg>`;
      el.setAttribute("aria-label", label);
    };
    ["play", "pause", "volumechange"].forEach((name) => video.addEventListener(name, update));
    update();
    return el;
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting && !stopped.has(target)) target.play().catch(() => {});
      else target.pause();
    });
  }, { threshold: 0.4 });

  clips.forEach((video) => {
    video.controls = false;
    const toggle = button(video, () => (video.paused ? ["play", "Play the video"] : ["pause", "Pause the video"]));
    toggle.addEventListener("click", () => {
      if (video.paused) {
        stopped.delete(video);
        video.play().catch(() => {});
      } else {
        stopped.add(video);
        video.pause();
      }
    });
    const sound = button(video, () => (video.muted ? ["muted", "Turn the sound on"] : ["sound", "Turn the sound off"]));
    sound.addEventListener("click", () => {
      const on = video.muted;
      clips.forEach((other) => { other.muted = true; });
      video.muted = !on;
    });
    const bar = document.createElement("div");
    bar.className = "clip-buttons";
    bar.append(toggle, sound);
    video.parentElement.append(bar);
    observer.observe(video);
  });
})();
