import { load, save } from "./storage.js";

const THEME_KEY = "theme";

export function initTheme() {
  const theme = load(THEME_KEY, "light");
  applyTheme(theme);
}

export function toggleTheme() {
  const current = load(THEME_KEY, "light");
  const next = current === "light" ? "dark" : "light";
  save(THEME_KEY, next);
  applyTheme(next);
  toast(`Theme: ${next}`);
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
}

export function toast(message) {
  let el = document.getElementById("toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "toast";
    document.body.appendChild(el);
  }

  el.textContent = message;
  el.classList.add("show");

  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    el.classList.remove("show");
  }, 1500);
}
