(() => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)");

  const flower = document.querySelector(".flower");
  document.querySelectorAll(".sw").forEach((swatch, _, all) => {
    swatch.addEventListener("click", () => {
      all.forEach((other) => {
        other.classList.toggle("is-on", other === swatch);
        other.setAttribute("aria-pressed", String(other === swatch));
      });
      flower.style.setProperty("--paint", swatch.style.getPropertyValue("--c"));
    });
  });

  let audio;
  const tone = (frequency) => {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    const t = audio.currentTime;
    osc.type = "sine";
    osc.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.16, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
    osc.connect(gain).connect(audio.destination);
    osc.start(t);
    osc.stop(t + 1);
  };
  document.querySelectorAll(".key").forEach((key) => {
    key.addEventListener("click", () => {
      tone(Number(key.dataset.f));
      key.classList.add("down");
      setTimeout(() => key.classList.remove("down"), 250);
      if (calm.matches) return;
      const note = document.createElement("span");
      note.className = "note";
      note.setAttribute("aria-hidden", "true");
      note.textContent = Math.random() < 0.5 ? "♪" : "♫";
      key.append(note);
      setTimeout(() => note.remove(), 1000);
    });
  });

  const trail = document.querySelector("[data-trail]");
  const toy = trail.querySelector(".toy");
  const spot = (t) => ({ x: 4 + t * 92, y: 50 - Math.sin(t * Math.PI * 2) * 30 });
  const beads = Array.from({ length: 12 }, (_, i) => {
    const bead = document.createElement("span");
    bead.className = "bead";
    bead.setAttribute("aria-hidden", "true");
    const { x, y } = spot(i / 11);
    bead.style.left = `${x}%`;
    bead.style.top = `${y}%`;
    trail.prepend(bead);
    return bead;
  });
  const place = (t) => {
    const { x, y } = spot(t);
    toy.style.left = `${x}%`;
    toy.style.top = `${y}%`;
    toy.setAttribute("aria-valuenow", String(Math.round(t * 100)));
    beads.forEach((bead, i) => bead.classList.toggle("on", i / 11 <= t + 0.01));
  };
  let progress = 0;
  let dragging = false;
  const fromPointer = (event) => {
    const box = trail.getBoundingClientRect();
    progress = Math.max(0, Math.min(1, ((event.clientX - box.left) / box.width - 0.04) / 0.92));
    place(progress);
  };
  trail.addEventListener("pointerdown", (event) => {
    dragging = true;
    trail.setPointerCapture(event.pointerId);
    fromPointer(event);
  });
  trail.addEventListener("pointermove", (event) => dragging && fromPointer(event));
  trail.addEventListener("pointerup", () => { dragging = false; });
  trail.addEventListener("pointercancel", () => { dragging = false; });
  toy.addEventListener("keydown", (event) => {
    const step = { ArrowRight: 0.1, ArrowUp: 0.1, ArrowLeft: -0.1, ArrowDown: -0.1 }[event.key];
    if (step === undefined) return;
    event.preventDefault();
    progress = Math.max(0, Math.min(1, progress + step));
    place(progress);
  });
  place(0);
})();
