/* Accessible Inline SVG Dataset Scale Chart (Log10 vs Linear) */
window.PortfolioApp = window.PortfolioApp || {};

window.PortfolioApp.charts = (function () {
  const { svgEl, clearNode } = window.PortfolioApp.utils;
  let currentScale = "log";

  function getCssVar(name, fallback) {
    const value = window
      .getComputedStyle(document.documentElement)
      .getPropertyValue(name)
      .trim();
    return value || fallback;
  }

  function renderChart(scaleMode) {
    const container = document.getElementById("dataset-chart-container");
    const caption = document.getElementById("chart-scale-caption");
    if (!container) return;

    currentScale = scaleMode === "linear" ? "linear" : "log";
    clearNode(container);

    const projects = window.PortfolioApp.DATA.projects
      .slice()
      .sort(function (a, b) {
        return b.recordsCount - a.recordsCount;
      });

    const maxLinear = Math.max.apply(
      null,
      projects.map(function (p) {
        return p.recordsCount;
      })
    );
    const maxLog = Math.log10(maxLinear);

    const width = 760;
    const rowHeight = 56;
    const topPad = 14;
    const bottomPad = 18;
    const labelWidth = 270;
    const valueColWidth = 110;
    const barMaxWidth = width - labelWidth - valueColWidth - 20;
    const height = topPad + bottomPad + projects.length * rowHeight;

    const textColor = getCssVar("--text", "#0f172a");
    const mutedColor = getCssVar("--text-muted", "#475569");
    const trackColor = getCssVar("--bg-alt", "#f1f5f9");
    const barColors = [
      getCssVar("--accent", "#0f766e"),
      getCssVar("--accent-secondary", "#1d4ed8"),
      getCssVar("--accent", "#0f766e")
    ];

    const svg = svgEl("svg", {
      class: "dataset-svg",
      viewBox: "0 0 " + width + " " + height,
      role: "img",
      "aria-label":
        "Horizontal bar chart comparing dataset sizes across the three portfolio projects (" +
        currentScale +
        " scale)"
    });

    projects.forEach(function (proj, index) {
      const y = topPad + index * rowHeight;
      const ratio =
        currentScale === "log"
          ? Math.log10(Math.max(proj.recordsCount, 10)) / maxLog
          : proj.recordsCount / maxLinear;
      const barWidth = Math.max(8, Math.round(ratio * barMaxWidth));

      const labelText = proj.title.length > 34
        ? proj.title.slice(0, 32) + "…"
        : proj.title;

      const label = svgEl("text", {
        x: 4,
        y: y + 25,
        fill: textColor,
        "font-size": 13,
        "font-weight": 600,
        "font-family": "var(--font-sans)"
      });
      label.textContent = labelText;
      svg.appendChild(label);

      const sub = svgEl("text", {
        x: 4,
        y: y + 41,
        fill: mutedColor,
        "font-size": 11,
        "font-family": "var(--font-mono)"
      });
      sub.textContent = proj.domain;
      svg.appendChild(sub);

      svg.appendChild(
        svgEl("rect", {
          x: labelWidth,
          y: y + 14,
          width: barMaxWidth,
          height: 22,
          rx: 5,
          fill: trackColor
        })
      );

      const bar = svgEl("rect", {
        x: labelWidth,
        y: y + 14,
        width: barWidth,
        height: 22,
        rx: 5,
        fill: barColors[index % barColors.length]
      });
      const titleEl = svgEl("title");
      titleEl.textContent = proj.title + ": " + proj.recordsLabel;
      bar.appendChild(titleEl);
      svg.appendChild(bar);

      const valText = svgEl("text", {
        x: labelWidth + barMaxWidth + 12,
        y: y + 30,
        fill: textColor,
        "font-size": 12.5,
        "font-weight": 700,
        "font-family": "var(--font-mono)"
      });
      valText.textContent = proj.recordsLabel.replace(" records", "");
      svg.appendChild(valText);
    });

    container.appendChild(svg);

    if (caption) {
      caption.textContent =
        currentScale === "log"
          ? "Logarithmic scale (log10) shown so smaller datasets remain visible alongside 102,676 rows."
          : "Linear scale showing exact proportional difference (102,676 vs 5,000+ vs 1,000+ records).";
    }
  }

  function init() {
    const group = document.getElementById("scale-toggle-group");
    if (group) {
      group.addEventListener("click", function (event) {
        const btn = event.target.closest(".segmented-btn");
        if (!btn) return;
        const mode = btn.dataset.scale;
        Array.prototype.forEach.call(
          group.querySelectorAll(".segmented-btn"),
          function (item) {
            const active = item === btn;
            item.classList.toggle("is-active", active);
            item.setAttribute("aria-pressed", String(active));
          }
        );
        renderChart(mode);
      });
    }
    renderChart("log");
  }

  function refresh() {
    renderChart(currentScale);
  }

  return { init: init, refresh: refresh };
})();