export function initWeaponTabs() {
  const root = document.querySelector("#weapon-tabs");
  if (!root) return;
  const tabs = [...root.querySelectorAll("[data-weapon-tab]")];
  const panels = [...root.querySelectorAll("[data-weapon-panel]")];
  if (!tabs.length || !panels.length) return;
  const activate = (i) => {
    tabs.forEach((tab, n) => {
      const active = n === i;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      if (panels[n]) panels[n].hidden = !active;
    });
  };
  root.addEventListener("click", (e) => {
    const tab = e.target.closest("[data-weapon-tab]");
    if (tab) activate(Number(tab.dataset.weaponTab));
  });
  root.addEventListener("keydown", (e) => {
    const i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const n =
        (i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
      activate(n);
      tabs[n].focus();
    }
  });
  activate(0);
}
