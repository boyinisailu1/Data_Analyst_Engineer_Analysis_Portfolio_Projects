/* Accessible Case Study Modal with Tabs, Focus Trap & Escape Handling */
window.PortfolioApp = window.PortfolioApp || {};

window.PortfolioApp.modal = (function () {
  const { el, clearNode } = window.PortfolioApp.utils;
  let lastFocused = null;
  let modalEl = null;
  let tabButtons = [];
  let panels = [];

  function getFocusableElements() {
    if (!modalEl) return [];
    const selectors =
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';
    return Array.prototype.filter.call(
      modalEl.querySelectorAll(selectors),
      function (node) {
        return node.offsetParent !== null;
      }
    );
  }

  function activateTab(tabIndex) {
    tabButtons.forEach(function (btn, idx) {
      const active = idx === tabIndex;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
      btn.setAttribute("tabindex", active ? "0" : "-1");
      if (panels[idx]) {
        panels[idx].hidden = !active;
      }
    });
  }

  function populatePanels(project) {
    const cs = project.caseStudy;

    // Panel 1: Overview
    const overviewPanel = document.getElementById("modal-panel-overview");
    clearNode(overviewPanel);
    overviewPanel.appendChild(
      el("h3", { className: "modal-section-heading", textContent: "Problem Statement" })
    );
    overviewPanel.appendChild(el("p", { textContent: cs.problem }));

    overviewPanel.appendChild(
      el("h3", { className: "modal-section-heading", textContent: "Data Scope" })
    );
    overviewPanel.appendChild(el("p", { textContent: cs.dataScope }));

    overviewPanel.appendChild(
      el("h3", { className: "modal-section-heading", textContent: "Tools Used" })
    );
    overviewPanel.appendChild(
      el(
        "div",
        { className: "badge-list" },
        project.tools.map(function (t) {
          return el("span", { className: "badge badge-accent", textContent: t });
        })
      )
    );

    overviewPanel.appendChild(
      el("h3", { className: "modal-section-heading", textContent: "Key Findings" })
    );
    if (cs.findings && cs.findings.length > 0) {
      overviewPanel.appendChild(
        el(
          "ul",
          { className: "bullet-list" },
          cs.findings.map(function (f) {
            return el("li", { textContent: f });
          })
        )
      );
    } else {
      overviewPanel.appendChild(
        el("div", {
          className: "asset-placeholder",
          textContent:
            "Verified numerical findings will be added here from the repository outputs (see caseStudy.findings in js/data.js)."
        })
      );
    }

    // Panel 2: Methodology & KPIs
    const methodPanel = document.getElementById("modal-panel-methodology");
    clearNode(methodPanel);
    methodPanel.appendChild(
      el("h3", { className: "modal-section-heading", textContent: "ETL & Analysis Workflow" })
    );
    methodPanel.appendChild(
      el(
        "ul",
        { className: "bullet-list" },
        cs.etlAndMethodology.map(function (step) {
          return el("li", { textContent: step });
        })
      )
    );

    methodPanel.appendChild(
      el("h3", { className: "modal-section-heading", textContent: "KPIs Tracked" })
    );
    methodPanel.appendChild(
      el(
        "div",
        { className: "badge-list" },
        cs.kpisTracked.map(function (kpi) {
          return el("span", { className: "badge badge-blue", textContent: kpi });
        })
      )
    );

    // Panel 3: Visuals / Code
    const assetsPanel = document.getElementById("modal-panel-assets");
    clearNode(assetsPanel);
    const hasImages = cs.images && cs.images.length > 0;
    const hasSnippets = cs.codeSnippets && cs.codeSnippets.length > 0;

    if (!hasImages && !hasSnippets) {
      assetsPanel.appendChild(
        el("div", { className: "asset-placeholder" }, [
          el("p", {
            textContent:
              "Dashboard screenshots and code snippets have not yet been attached to this portfolio card."
          }),
          el("p", {
            textContent:
              "To add them later, place anonymized images inside assets/images/projects/ and populate caseStudy.images or caseStudy.codeSnippets in js/data.js. Meanwhile, inspect the live code and files on GitHub below."
          })
        ])
      );
    } else {
      if (hasImages) {
        assetsPanel.appendChild(
          el("h3", { className: "modal-section-heading", textContent: "Visual Outputs" })
        );
        cs.images.forEach(function (imgObj) {
          assetsPanel.appendChild(
            el("figure", { className: "asset-figure" }, [
              el("img", {
                src: imgObj.src,
                alt: imgObj.alt || project.title,
                loading: "lazy",
                decoding: "async"
              }),
              imgObj.caption
                ? el("figcaption", { textContent: imgObj.caption })
                : null
            ])
          );
        });
      }

      if (hasSnippets) {
        assetsPanel.appendChild(
          el("h3", { className: "modal-section-heading", textContent: "Code Snippets" })
        );
        cs.codeSnippets.forEach(function (snippet) {
          assetsPanel.appendChild(
            el("div", { className: "code-block-wrap" }, [
              el("p", { className: "code-block-label", textContent: snippet.label }),
              el("pre", { className: "code-block" }, [
                el("code", { textContent: snippet.code })
              ])
            ])
          );
        });
      }
    }
  }

  function open(projectId) {
    if (!modalEl) return;
    const project = window.PortfolioApp.DATA.projects.find(function (p) {
      return p.id === projectId;
    });
    if (!project) return;

    lastFocused = document.activeElement;

    document.getElementById("modal-domain").textContent = project.domain;
    document.getElementById("modal-title").textContent = project.title;
    document.getElementById("modal-meta").textContent =
      project.year + "  •  " + project.recordsLabel;
    document.getElementById("modal-github-link").href = project.githubUrl;

    populatePanels(project);
    activateTab(0);

    modalEl.hidden = false;
    document.body.classList.add("modal-open");

    const closeBtn = document.getElementById("modal-close-btn");
    if (closeBtn) closeBtn.focus();
  }

  function close() {
    if (!modalEl || modalEl.hidden) return;
    modalEl.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  function handleKeyDown(event) {
    if (!modalEl || modalEl.hidden) return;

    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }

    if (event.key === "Tab") {
      const focusable = getFocusableElements();
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  function init() {
    modalEl = document.getElementById("case-study-modal");
    if (!modalEl) return;

    tabButtons = Array.prototype.slice.call(
      modalEl.querySelectorAll(".modal-tab")
    );
    panels = [
      document.getElementById("modal-panel-overview"),
      document.getElementById("modal-panel-methodology"),
      document.getElementById("modal-panel-assets")
    ];

    document.getElementById("modal-backdrop").addEventListener("click", close);
    document.getElementById("modal-close-btn").addEventListener("click", close);
    document.getElementById("modal-footer-close").addEventListener("click", close);

    const tablist = document.getElementById("modal-tablist");
    tablist.addEventListener("click", function (event) {
      const btn = event.target.closest(".modal-tab");
      if (!btn) return;
      activateTab(tabButtons.indexOf(btn));
    });

    tablist.addEventListener("keydown", function (event) {
      const currentIdx = tabButtons.indexOf(document.activeElement);
      if (currentIdx === -1) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        const next = (currentIdx + 1) % tabButtons.length;
        activateTab(next);
        tabButtons[next].focus();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        const prev = (currentIdx - 1 + tabButtons.length) % tabButtons.length;
        activateTab(prev);
        tabButtons[prev].focus();
      }
    });

    document.addEventListener("keydown", handleKeyDown);
  }

  return { init: init, open: open, close: close };
})();