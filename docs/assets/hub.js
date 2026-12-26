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

  const flyer = document.querySelector(".flyer");
  const spots = [{ x: 17, y: 72 }, { x: 50, y: 52 }, { x: 83, y: 66 }];
  let cloud = 0;
  flyer.addEventListener("click", () => {
    const from = spots[cloud];
    cloud = (cloud + 1) % spots.length;
    const to = spots[cloud];
    flyer.style.left = `${to.x}%`;
    flyer.style.top = `${to.y}%`;
    if (calm.matches) return;
    flyer.classList.remove("flap");
    void flyer.offsetWidth;
    flyer.classList.add("flap");
    flyer.animate([
      { left: `${from.x}%`, top: `${from.y}%`, easing: "ease-out" },
      { left: `${(from.x + to.x) / 2}%`, top: `${Math.min(from.y, to.y) - 14}%`, easing: "ease-in" },
      { left: `${to.x}%`, top: `${to.y}%` },
    ], { duration: 800 });
  });

  const toppings = {
    tomato: '<circle r="13" fill="#E5482D"/><circle r="9.5" fill="#F47A5B"/><g fill="#FFE9B0"><ellipse cy="-5" rx="1.6" ry="2.6"/><ellipse cx="-4.6" cy="3" rx="1.6" ry="2.6"/><ellipse cx="4.6" cy="3" rx="1.6" ry="2.6"/></g>',
    olive: '<circle r="9.5" fill="#3E4A2B"/><circle r="4" fill="#FFE08A"/>',
    basil: '<path d="M0-13C10-7 10 6 0 13-10 6-10-7 0-13z" fill="#4E9E45"/><path d="M0-9V10" stroke="#2F6E2B" stroke-width="1.6" stroke-linecap="round"/>',
    mushroom: '<path d="M-13 1C-13-15 13-15 13 1z" fill="#C79A6B"/><path d="M-4.5 1h9l1.2 10h-11.4z" fill="#F6E8D3"/>',
  };
  const pizza = document.querySelector(".toppings");
  let served = 0;
  document.querySelectorAll(".top-btn").forEach((choice) => {
    const shape = toppings[choice.dataset.topping];
    choice.firstElementChild.innerHTML = shape;
    choice.addEventListener("click", () => {
      const angle = served * 2.4;
      const radius = 58 * Math.sqrt(((served % 16) + 0.5) / 16);
      served += 1;
      const spotOnPizza = document.createElementNS("http://www.w3.org/2000/svg", "g");
      spotOnPizza.setAttribute("transform", `translate(${100 + radius * Math.cos(angle)} ${100 + radius * Math.sin(angle)}) rotate(${(served * 47) % 360})`);
      spotOnPizza.innerHTML = `<g class="topping">${shape}</g>`;
      pizza.append(spotOnPizza);
      if (pizza.children.length > 16) pizza.firstElementChild.remove();
    });
  });
})();
