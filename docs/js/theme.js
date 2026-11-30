(() => {
  const STORAGE_KEY = "kagayaki-docs-theme";

  const apply = (mode) => {
    document.documentElement.classList.toggle("dark", mode === "dark");
    document.documentElement.classList.toggle("light", mode === "light");
    const hint = document.getElementById("theme-hint");
    if (hint) {
      hint.textContent =
        mode === "dark"
          ? "（現在: ダークテーマ — 右上の 🌙/☀️ で切替）"
          : "（現在: ライトテーマ — 右上の 🌙/☀️ で切替）";
    }
  };

  const stored = localStorage.getItem(STORAGE_KEY);
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  apply(stored === "dark" || stored === "light" ? stored : systemDark ? "dark" : "light");

  window.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll(".theme-toggle");
    buttons.forEach((button) => {
      button.textContent = "🌙";
      button.setAttribute("aria-label", "テーマ切替");
      button.addEventListener("click", () => {
        const dark = document.documentElement.classList.contains("dark");
        const next = dark ? "light" : "dark";
        localStorage.setItem(STORAGE_KEY, next);
        apply(next);
      });
    });
  });
})();
