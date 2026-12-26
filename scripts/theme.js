/**
 * Theme & Accessibility Font-Size Controller
 */
const THEME_KEY = "vajra-theme";
const FONT_KEY = "vajra-font-size";

export function applySavedPreferences() {
  const savedTheme = localStorage.getItem(THEME_KEY) || "light";
  const savedFont = localStorage.getItem(FONT_KEY) || "md";
  document.documentElement.setAttribute("data-theme", savedTheme);
  document.documentElement.setAttribute("data-font-size", savedFont);
}

export function bindPreferenceControls() {
  const themeBtn = document.getElementById("theme-toggle");
  const fontBtns = document.querySelectorAll("[data-font-btn]");

  const syncThemeLabel = () => {
    if (!themeBtn) return;
    const current = document.documentElement.getAttribute("data-theme") || "light";
    themeBtn.textContent = current === "dark" ? "LIGHT" : "DARK";
  };

  const syncFontPressed = () => {
    const current = document.documentElement.getAttribute("data-font-size") || "md";
    fontBtns.forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.fontBtn === current ? "true" : "false");
    });
  };

  syncThemeLabel();
  syncFontPressed();

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem(THEME_KEY, next);
      syncThemeLabel();
    });
  }

  fontBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const size = btn.dataset.fontBtn || "md";
      document.documentElement.setAttribute("data-font-size", size);
      localStorage.setItem(FONT_KEY, size);
      syncFontPressed();
    });
  });
}
