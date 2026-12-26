/* Safe Dynamic DOM Rendering From PortfolioApp.DATA */
window.PortfolioApp = window.PortfolioApp || {};

window.PortfolioApp.render = (function () {
  const { el, clearNode, copyToClipboard } = window.PortfolioApp.utils;

  function renderHeroAndAbout() {
    const p = window.PortfolioApp.DATA.profile;
    document.getElementById("hero-location").textContent = p.location;
    document.getElementById("hero-name").textContent = p.name;
    document.getElementById("hero-headline").textContent = p.headline;
    document.getElementById("hero-desc").textContent = p.heroDescription;
    document.getElementById("hero-github-link").href = p.github;
    document.getElementById("hero-linkedin-link").href = p.linkedin;
    ["hero-resume-link", "nav-resume-link"].forEach(function (id) {
      const resumeLink = document.getElementById(id);
      if (!resumeLink) return;
      if (p.resumePdf) {
        resumeLink.href = p.resumePdf;
        resumeLink.hidden = false;
      } else {
        resumeLink.hidden = true;
        resumeLink.removeAttribute("href");
      }
    });
    document.getElementById("about-text").textContent = p.summary;
    document.getElementById("footer-name").textContent = p.name;
    document.getElementById("footer-year").textContent = String(
      new Date().getFullYear()
    );

    const copyBtn = document.getElementById("hero-copy-email");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        copyToClipboard(p.email, "Email copied: " + p.email);
      });
    }
  }

  function renderMetrics() {
    const grid = document.getElementById("metrics-grid");
    if (!grid) return;
    clearNode(grid);

    window.PortfolioApp.DATA.impactMetrics.forEach(function (metric) {
      const formatted =
        metric.prefix +
        metric.targetValue.toLocaleString("en-US") +
        metric.suffix;

      grid.appendChild(
        el("div", { className: "metric-card" }, [
          el("div", {
            className: "metric-value",
            dataset: {
              target: String(metric.targetValue),
              prefix: metric.prefix,
              suffix: metric.suffix
            },
            textContent: formatted
          }),
          el("p", { className: "metric-label", textContent: metric.label })
        ])
      );
    });
  }

  function renderSkills() {
    const grid = document.getElementById("skills-grid");
    if (!grid) return;
    clearNode(grid);

    window.PortfolioApp.DATA.skills.forEach(function (group) {
      const chipNodes = group.items.map(function (item) {
        if (item.filterKey) {
          return el("button", {
            className: "skill-chip-btn",
            type: "button",
            dataset: { filterJump: item.filterKey },
            title: "Filter projects by " + item.filterKey,
            textContent: item.name
          });
        }
        return el("span", { className: "badge", textContent: item.name });
      });

      grid.appendChild(
        el("article", { className: "card skill-card reveal" }, [
          el("h3", { textContent: group.category }),
          el("div", { className: "badge-list" }, chipNodes)
        ])
      );
    });

    grid.addEventListener("click", function (event) {
      const btn = event.target.closest("[data-filter-jump]");
      if (!btn) return;
      window.PortfolioApp.filters.applyToolFilter(btn.dataset.filterJump);
    });
  }

  function renderExperience() {
    const container = document.getElementById("experience-list");
    if (!container) return;
    clearNode(container);

    window.PortfolioApp.DATA.experience.forEach(function (exp) {
      container.appendChild(
        el("article", { className: "card timeline-item reveal" }, [
          el("div", { className: "timeline-header" }, [
            el("div", null, [
              el("h3", { className: "timeline-role", textContent: exp.role }),
              el("a", {
                className: "timeline-company",
                href: exp.companyUrl,
                target: "_blank",
                rel: "noopener noreferrer",
                textContent: exp.company
              })
            ]),
            el("span", { className: "timeline-period", textContent: exp.period })
          ]),
          el(
            "ul",
            { className: "bullet-list" },
            exp.bullets.map(function (b) {
              return el("li", { textContent: b });
            })
          ),
          el(
            "div",
            { className: "badge-list" },
            exp.tools.map(function (t) {
              return el("span", { className: "badge badge-accent", textContent: t });
            })
          )
        ])
      );
    });
  }

  function renderCredentials() {
    const certGrid = document.getElementById("certifications-grid");
    if (certGrid) {
      clearNode(certGrid);
      window.PortfolioApp.DATA.certifications.forEach(function (cert) {
        certGrid.appendChild(
          el("article", { className: "card cert-card reveal" }, [
            el("div", null, [
              el("h4", { className: "cert-title", textContent: cert.title }),
              el("p", {
                className: "cert-meta",
                textContent: cert.issuer + " • " + cert.year
              })
            ]),
            cert.verifyUrl
              ? el("a", {
                  className: "btn btn-sm btn-outline",
                  href: cert.verifyUrl,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  textContent: "Verify Certificate"
                })
              : null
          ])
        );
      });
    }

    const eduList = document.getElementById("education-list");
    if (eduList) {
      clearNode(eduList);
      window.PortfolioApp.DATA.education.forEach(function (edu) {
        eduList.appendChild(
          el("article", { className: "card edu-card reveal" }, [
            el("div", null, [
              el("h4", { className: "edu-degree", textContent: edu.degree }),
              el("p", { className: "edu-school", textContent: edu.institution })
            ]),
            el("div", { className: "edu-right" }, [
              el("span", { className: "badge badge-blue", textContent: edu.scoreLabel }),
              el("span", { className: "edu-year", textContent: edu.year })
            ])
          ])
        );
      });
    }
  }

  function renderContact() {
    const p = window.PortfolioApp.DATA.profile;
    const list = document.getElementById("contact-links");
    if (!list) return;
    clearNode(list);

    const rows = [
      {
        label: "Email",
        value: p.email,
        actions: [
          el("button", {
            className: "btn btn-sm btn-outline",
            type: "button",
            onClick: function () {
              copyToClipboard(p.email, "Email copied: " + p.email);
            },
            textContent: "Copy"
          }),
          el("a", {
            className: "btn btn-sm btn-primary",
            href: "mailto:" + p.email,
            textContent: "Email"
          })
        ]
      },
      {
        label: "Location",
        value: p.location,
        actions: []
      },
      {
        label: "LinkedIn",
        value: "linkedin.com/in/boyinisailu",
        actions: [
          el("a", {
            className: "btn btn-sm btn-outline",
            href: p.linkedin,
            target: "_blank",
            rel: "noopener noreferrer",
            textContent: "Open"
          })
        ]
      },
      {
        label: "GitHub",
        value: "github.com/boyinisailu1",
        actions: [
          el("a", {
            className: "btn btn-sm btn-outline",
            href: p.github,
            target: "_blank",
            rel: "noopener noreferrer",
            textContent: "Open"
          })
        ]
      }
    ];

    if (p.showPhonePublicly) {
      rows.splice(1, 0, {
        label: "Phone",
        value: p.phone,
        actions: [
          el("button", {
            className: "btn btn-sm btn-outline",
            type: "button",
            onClick: function () {
              copyToClipboard(p.phone, "Phone copied: " + p.phone);
            },
            textContent: "Copy"
          }),
          el("a", {
            className: "btn btn-sm btn-outline",
            href: "tel:" + p.phone.replace(/\s+/g, ""),
            textContent: "Call"
          })
        ]
      });
    }

    rows.forEach(function (row) {
      list.appendChild(
        el("div", { className: "contact-row" }, [
          el("div", null, [
            el("span", { className: "contact-label", textContent: row.label }),
            el("span", { className: "contact-value", textContent: row.value })
          ]),
          row.actions.length > 0
            ? el("div", { className: "contact-row-actions" }, row.actions)
            : null
        ])
      );
    });
  }

  function init() {
    renderHeroAndAbout();
    renderMetrics();
    renderSkills();
    renderExperience();
    renderCredentials();
    renderContact();
  }

  return { init: init };
})();