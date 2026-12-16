import * as params from '@params';

/**
 * Theme toggle: cycles auto (follows OS) -> opposite of OS -> same as OS -> auto.
 *
 * Expects <button id="theme-toggle"> in the header. The storage key comes from @params
 * (huggingsite.browserLocalStorageKey); head/js.html sets the initial state inline.
 */
function initThemeToggle() {
const toggleTheme = () => {
   const storageKey = params.browserLocalStorageKey
   const html = document.documentElement;
   const preferred = window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
   const opposite = preferred === "dark" ? "light" : "dark";
   const isAuto = html.dataset.themeAuto === "true";
   const current = html.dataset.theme;
   let nextScheme;
   let nextAuto;

   if (isAuto) {
      // state 1 → 2
      nextScheme = opposite;
      nextAuto = false;
   } else if (current === opposite) {
      // state 2 → 3
      nextScheme = preferred;
      nextAuto = false;
   } else {
      // state 3 → 1
      nextScheme = preferred;
      nextAuto = true;
   }

   if (nextAuto) {
      window.localStorage?.removeItem(storageKey);
   } else {
      window.localStorage?.setItem(storageKey, nextScheme);
   }

   html.dataset.theme = nextScheme;
   html.dataset.themeAuto = String(nextAuto);
};
document.getElementById("theme-toggle")?.addEventListener("click", (e) => {
   e.preventDefault();
   toggleTheme();
}, false);

// react to browser based changes
window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
   const html = document.documentElement;
   if (html.dataset.themeAuto !== "true") return;
   const preferred = e.matches ? "dark" : "light";
   html.dataset.theme = preferred;
   html.style.colorScheme = preferred;
});
}

initThemeToggle();
