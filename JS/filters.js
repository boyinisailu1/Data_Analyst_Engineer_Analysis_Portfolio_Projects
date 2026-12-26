/* Project Category Filtering, Debounced Keyword Search & Sorting */
window.PortfolioApp = window.PortfolioApp || {};

window.PortfolioApp.filters = (function () {
  const { el, clearNode, debounce } = window.PortfolioApp.utils;
  const FILTER_TOOLS = ["All", "MySQL", "Power BI", "Python", "MS Excel"];
  const state = {
    tool: "All",
    query: "",
    sort: "default"
  };

  function getFilteredProjects() {
    const q = state.query.trim().toLowerCase();
    const list = window.PortfolioApp.DATA.projects.filter(function (proj) {
      const matchesTool =
        state.tool === "All" || proj.tools.indexOf(state.tool) !== -1;

      if (!matchesTool) return false;
      if (!q) return true;

      const haystack = [
        proj.title,
        proj.domain,
        proj.shortSummary,
        proj.tools.join(" "),
        proj.caseStudy.kpisTracked.join(" ")
      ]
        .join(" ")
        .toLowerCase();

      return haystack.indexOf(q) !== -1;
    });

    if (state.sort === "records-desc") {
      list.sort(function (a, b) {
        return b.recordsCount - a.recordsCount;
      });
    } else if (state.sort === "records-asc") {
      list.sort(function (a, b) {
        return a.recordsCount - b.recordsCount;
      });
    } else if (state.sort === "title-asc") {
      list.sort(function (a, b) {
        return a.title.localeCompare(b.title);
      });
    }

    return list;
  }

  function updateFilterButtons() {
    const wrap = document.getElementById("project-filters");
    if (!wrap) return;
    Array.prototype.forEach.call(
      wrap.querySelectorAll(".filter-pill"),
      function (btn) {
        const active = btn.dataset.tool === state.tool;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      }
    );
  }

  function renderProjectsGrid() {
    const grid = document.getElementById("projects-grid");
    const emptyEl = document.getElementById("projects-empty");
    const countEl = document.getElementById("project-results-count");
    if (!grid) return;

    const total = window.PortfolioApp.DATA.projects.length;
    const filtered = getFilteredProjects();
    clearNode(grid);

    if (countEl) {
      countEl.textContent =
        "Showing " +
        filtered.length +
        " of " +
        total +
        " project" +
        (total === 1 ? "" : "s");
    }

    if (filtered.length === 0) {
      if (emptyEl) emptyEl.hidden = false;
      return;
    }

    if (emptyEl) emptyEl.hidden = true;

    filtered.forEach(function (proj) {
      const card = el("article", { className: "card project-card" }, [
        el("div", { className: "project-top-row" }, [
          el("span", { className: "badge badge-accent", textContent: proj.recordsLabel }),
          el("span", { className: "project-year", textContent: proj.domain + " • " + proj.year })
        ]),
        el("h3", { className: "project-title", textContent: proj.title }),
        el("p", { className: "project-summary", textContent: proj.shortSummary }),
        proj.contextNote
          ? el("p", { className: "project-context-note", textContent: proj.contextNote })
          : null,
        el(
          "div",
          { className: "badge-list" },
          proj.tools.map(function (tool) {
            return el("span", { className: "badge", textContent: tool });
          })
        ),
        el("div", { className: "project-actions" }, [
          el("button", {
            className: "btn btn-sm btn-primary",
            type: "button",
            dataset: { openCaseStudy: proj.id },
            textContent: "View Case Study"
          }),
          el("a", {
            className: "btn btn-sm btn-outline",
            href: proj.githubUrl,
            target: "_blank",
            rel: "noopener noreferrer",
            textContent: "GitHub Repo"
          })
        ])
      ]);
      grid.appendChild(card);
    });
  }

  function applyToolFilter(toolName) {
    if (FILTER_TOOLS.indexOf(toolName) === -1) return;
    state.tool = toolName;
    state.query = "";
    const searchInput = document.getElementById("project-search");
    if (searchInput) searchInput.value = "";
    updateFilterButtons();
    renderProjectsGrid();

    const section = document.getElementById("projects");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  }

  function resetAll() {
    state.tool = "All";
    state.query = "";
    state.sort = "default";

    const searchInput = document.getElementById("project-search");
    const sortSelect = document.getElementById("project-sort");
    if (searchInput) searchInput.value = "";
    if (sortSelect) sortSelect.value = "default";

    updateFilterButtons();
    renderProjectsGrid();
  }

  function init() {
    const filterWrap = document.getElementById("project-filters");
    if (filterWrap) {
      clearNode(filterWrap);
      FILTER_TOOLS.forEach(function (tool) {
        filterWrap.appendChild(
          el("button", {
            className: "filter-pill" + (tool === "All" ? " is-active" : ""),
            type: "button",
            dataset: { tool: tool },
            "aria-pressed": String(tool === "All"),
            textContent: tool
          })
        );
      });

      filterWrap.addEventListener("click", function (event) {
        const btn = event.target.closest(".filter-pill");
        if (!btn) return;
        state.tool = btn.dataset.tool;
        updateFilterButtons();
        renderProjectsGrid();
      });
    }

    const searchInput = document.getElementById("project-search");
    if (searchInput) {
      searchInput.addEventListener(
        "input",
        debounce(function (event) {
          state.query = event.target.value;
          renderProjectsGrid();
        }, 150)
      );
    }

    const sortSelect = document.getElementById("project-sort");
    if (sortSelect) {
      sortSelect.addEventListener("change", function (event) {
        state.sort = event.target.value;
        renderProjectsGrid();
      });
    }

    const resetBtn = document.getElementById("reset-filters-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", resetAll);
    }

    // Event delegation for View Case Study buttons
    const grid = document.getElementById("projects-grid");
    if (grid) {
      grid.addEventListener("click", function (event) {
        const trigger = event.target.closest("[data-open-case-study]");
        if (!trigger) return;
        window.PortfolioApp.modal.open(trigger.dataset.openCaseStudy);
      });
    }

    renderProjectsGrid();
  }

  return { init: init, applyToolFilter: applyToolFilter, resetAll: resetAll };
})();