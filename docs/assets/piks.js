(() => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;

  const revealOnScroll = () => {
    const items = document.querySelectorAll("[data-reveal]");
    if (calm || !("IntersectionObserver" in window)) return;
    root.classList.add("motion");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    items.forEach((item, index) => {
      item.style.transitionDelay = `${(index % 3) * 90}ms`;
      observer.observe(item);
    });
  };

  const loopReels = () => {
    document.querySelectorAll(".reel").forEach((reel) => {
      const track = reel.querySelector(".reel-track");
      const toggle = reel.parentElement.querySelector(".reel-toggle");
      if (calm || !track) return;
      [...track.children].forEach((item) => {
        const copy = item.cloneNode(true);
        copy.setAttribute("aria-hidden", "true");
        copy.querySelectorAll("img").forEach((img) => img.setAttribute("alt", ""));
        track.append(copy);
      });
      reel.classList.add("is-playing");
      if (!toggle) return;
      toggle.hidden = false;
      const [glyph, label] = toggle.querySelectorAll("span");
      toggle.addEventListener("click", () => {
        const playing = reel.classList.toggle("is-playing");
        reel.classList.toggle("is-paused", !playing);
        label.textContent = playing ? "Pause the pictures" : "Play the pictures";
        glyph.textContent = playing ? "❚❚" : "▶";
      });
    });
  };

  const tiltFans = () => {
    if (calm || !matchMedia("(hover: hover)").matches) return;
    document.querySelectorAll("[data-tilt]").forEach((stage) => {
      stage.style.transition = "transform 300ms ease";
      stage.addEventListener("pointermove", (event) => {
        const box = stage.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width - 0.5;
        const y = (event.clientY - box.top) / box.height - 0.5;
        stage.style.transform = `perspective(1200px) rotateY(${x * 8}deg) rotateX(${y * -6}deg)`;
      });
      stage.addEventListener("pointerleave", () => {
        stage.style.transform = "";
      });
    });
  };

  revealOnScroll();
  loopReels();
  tiltFans();
})();
