export function initFaq() {
  const root = document.getElementById("faq");
  if (!root) return;
  const triggers = [...root.querySelectorAll("[data-faq-trigger]")];
  const setOpen = (trigger, open) => {
    const panel = document.getElementById(
      trigger.getAttribute("aria-controls"),
    );
    trigger.setAttribute("aria-expanded", String(open));
    if (panel) panel.classList.toggle("hidden", !open);
  };
  root.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-faq-trigger]");
    if (!trigger) return;
    const willOpen = trigger.getAttribute("aria-expanded") !== "true";
    triggers.forEach((t) => setOpen(t, false));
    if (willOpen) setOpen(trigger, true);
  });
  root.addEventListener("keydown", (e) => {
    const trigger = e.target.closest("[data-faq-trigger]");
    if (!trigger) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      trigger.click();
    }
  });
}
