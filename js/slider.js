export function initSlider() {
  const root = document.querySelector("[data-slider]");
  if (!root) return;
  const track = root.querySelector("[data-slider-track]");
  const slides = [...root.querySelectorAll("[data-slide]")];
  const prev = root.querySelector("[data-slider-prev]");
  const next = root.querySelector("[data-slider-next]");
  const dots = root.querySelector("[data-slider-dots]");
  if (!track || !slides.length || !prev || !next || !dots) return;
  let index = 0;
  let timer = null;
  const setActiveDot = () =>
    dots.querySelectorAll("button").forEach((b, i) => {
      b.setAttribute("aria-current", String(i === index));
      b.setAttribute("aria-label", `Xem cảm nhận ${i + 1}`);
    });
  const go = (nextIndex) => {
    index = (nextIndex + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    slides.forEach((slide, i) => slide.toggleAttribute("inert", i !== index));
    setActiveDot();
  };
  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "slider-dot";
    dot.setAttribute("aria-label", `Xem cảm nhận ${i + 1}`);
    dot.addEventListener("click", () => go(i));
    dots.append(dot);
  });
  prev.addEventListener("click", () => go(index - 1));
  next.addEventListener("click", () => go(index + 1));
  const start = () => {
    if (timer || document.hidden) return;
    timer = setInterval(() => go(index + 1), 5000);
  };
  const stop = () => {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  };
  root.addEventListener("mouseenter", stop);
  root.addEventListener("mouseleave", start);
  root.addEventListener("focusin", stop);
  root.addEventListener("focusout", (e) => {
    if (!root.contains(e.relatedTarget)) start();
  });
  document.addEventListener("visibilitychange", () =>
    document.hidden ? stop() : start(),
  );
  go(0);
  start();
}
