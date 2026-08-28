export function initPricing() {
  const root = document.querySelector("[data-pricing]");
  if (!root) return;
  const toggle = root.querySelector("[data-pricing-toggle]");
  const prices = [...root.querySelectorAll("[data-price]")];
  if (!toggle || !prices.length) return;
  const formatter = new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  });
  const update = () => {
    const yearly = toggle.getAttribute("aria-checked") === "true";
    prices.forEach((el) => {
      el.textContent = formatter.format(
        Number(el.dataset[yearly ? "yearly" : "monthly"]),
      );
    });
    toggle.textContent = yearly ? "Theo năm" : "Theo tháng";
    toggle.setAttribute(
      "aria-label",
      yearly ? "Chuyển sang giá theo tháng" : "Chuyển sang giá theo năm",
    );
  };
  toggle.addEventListener("click", () => {
    toggle.setAttribute(
      "aria-checked",
      String(toggle.getAttribute("aria-checked") !== "true"),
    );
    update();
  });
  update();
}
