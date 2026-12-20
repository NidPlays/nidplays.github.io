(() => {
  const root = document.documentElement;
  const device = matchMedia("(prefers-color-scheme: dark)");
  let preference;
  try {
    preference = localStorage.getItem("nidishTheme");
  } catch {}
  function apply() {
    const dark = preference ? preference === "dark" : device.matches;
    root.dataset.theme = dark ? "dark" : "light";
    const button = document.querySelector("#theme");
    if (!button) return;
    button.textContent = dark ? "☀" : "☾";
    button.title = dark ? "Switch to light mode" : "Switch to dark mode";
    button.setAttribute("aria-label", button.title);
    document.querySelector("iframe.giscus-frame")?.contentWindow.postMessage(
      {
        giscus: { setConfig: { theme: root.dataset.theme } },
      },
      "https://giscus.app",
    );
  }
  apply();
  addEventListener("DOMContentLoaded", () => {
    apply();
    document.querySelector("#theme")?.addEventListener("click", () => {
      preference = root.dataset.theme === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("nidishTheme", preference);
      } catch {}
      apply();
    });
  });
  device.addEventListener("change", apply);
  addEventListener("storage", (e) => {
    if (e.key === "nidishTheme") {
      preference = e.newValue;
      apply();
    }
  });
})();
