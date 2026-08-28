export function initNav() {
  const header = document.querySelector("[data-site-header]");
  const toggle = document.querySelector("[data-nav-toggle]");
  const menu = document.querySelector("#main-nav-menu");
  if (!header || !toggle || !menu) return;
  const setOpen = (open) => {
    menu.classList.toggle("hidden", !open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
    document.body.classList.toggle("overflow-hidden", open);
  };
  toggle.addEventListener("click", () =>
    setOpen(toggle.getAttribute("aria-expanded") !== "true"),
  );
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener("click", (e) => {
    if (
      toggle.getAttribute("aria-expanded") === "true" &&
      !header.contains(e.target)
    )
      setOpen(false);
  });
  const media = window.matchMedia("(min-width:1024px)");
  const closeDesktop = (e) => {
    if (e.matches) setOpen(false);
  };
  media.addEventListener?.("change", closeDesktop);
}
export function initHeaderOnScroll() {
  const header = document.querySelector("[data-site-header]");
  const sentinel = document.querySelector("#nav-sentinel");
  if (!header || !sentinel) return;
  const observer = new IntersectionObserver(([entry]) =>
    header.classList.toggle("shadow-sm", !entry.isIntersecting),
  );
  observer.observe(sentinel);
}
export function initToTop() {
  const button = document.querySelector("#to-top");
  if (!button) return;
  const sentinel = document.querySelector("#nav-sentinel");
  if (sentinel) {
    new IntersectionObserver(([entry]) =>
      button.classList.toggle("hidden", entry.isIntersecting),
    ).observe(sentinel);
  } else {
    button.classList.add("hidden");
  }
  button.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" }),
  );
}
