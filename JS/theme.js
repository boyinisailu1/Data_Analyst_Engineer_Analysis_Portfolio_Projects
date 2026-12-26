/* Light / Dark Theme Toggle with Storage Sync */
window.PortfolioApp = window.PortfolioApp || {};

window.PortfolioApp.theme = (function () {
  const STORAGE_KEY = "sb-portfolio-theme";
  const { svgEl, clearNode, safeReadStorage, safeWriteStorage } =
    window.PortfolioApp.utils;

  function renderIcon(theme) {
    const iconWrap = document.getElementById("theme-toggle-icon");
    if (!iconWrap) return;
    clearNode(iconWrap);

    const svg = svgEl("svg", {
      width: 18,
      height: 18,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": 2,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true"
    });

    if (theme === "dark") {
      // Sun icon
      svg.appendChild(svgEl("circle", { cx: 12, cy: 12, r: 4 }));
      const rays = [
        [12, 2, 12, 4],
        [12, 20, 12, 22],
        [4.93, 4.93, 6.34, 6.34],
        [17.66, 17.66, 19.07, 19.07],
        [2, 12, 4, 12],
        [20, 12, 22, 12],
        [4.93, 19.07, 6.34, 17.66],
        [17.66, 6.34, 19.07, 4.93]
      ];
      rays.forEach(function (r) {
        svg.appendChild(svgEl("line", { x1: r[0], y1: r[1], x2: r[2], y2: r[3] }));
      });
    } else {
      // Moon icon
      svg.appendChild(
        svgEl("path", {
          d: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
        })
      );
    }

    iconWrap.appendChild(svg);
  }

  function applyTheme(theme) {
    const resolved = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", resolved);

    const toggleBtn = document.getElementById("theme-toggle");
    if (toggleBtn) {
      const next = resolved === "dark" ? "light" : "dark";
      toggleBtn.setAttribute("aria-pressed", String(resolved === "dark"));
      toggleBtn.setAttribute("aria-label", "Switch to " + next + " theme");
    }

    renderIcon(resolved);
    safeWriteStorage(STORAGE_KEY, resolved);
  }

  function init() {
    const initial = "light";

    applyTheme(initial);

    const toggleBtn = document.getElementById("theme-toggle");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        const current = document.documentElement.getAttribute("data-theme");
        applyTheme(current === "dark" ? "light" : "dark");
        if (window.PortfolioApp.charts) {
          window.PortfolioApp.charts.refresh();
        }
      });
    }
  }

  return { init: init, applyTheme: applyTheme };
})();