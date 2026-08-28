export function initTheme() {
  const button = document.querySelector("#theme-toggle");
  const root = document.documentElement;
  if (!button) return;
  const sync = () => {
    const dark = root.classList.contains("dark");
    button.setAttribute("aria-pressed", String(dark));
    button.setAttribute(
      "aria-label",
      dark ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối",
    );
    button.textContent = dark ? "☀ Sáng" : "☾ Tối";
  };
  sync();
  button.addEventListener("click", () => {
    const dark = !root.classList.contains("dark");
    root.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
    sync();
  });
}
