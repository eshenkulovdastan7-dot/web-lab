export function initTheme() {
  const themeButton = document.querySelector(".theme-toggle");

  function applyTheme(dark) {
    document.body.classList.toggle("dark", dark);
    themeButton.textContent = dark ? "☀" : "☾";
    themeButton.setAttribute(
      "aria-label",
      dark ? "Включить светлую тему" : "Включить тёмную тему"
    );
    themeButton.setAttribute("aria-pressed", String(dark));
  }

  applyTheme(localStorage.getItem("theme") === "dark");

  themeButton.addEventListener("click", () => {
    const dark = !document.body.classList.contains("dark");
    applyTheme(dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  });
}
