/* Application Bootstrap: Nav Drawer, Scroll Spy, Counters, Reveals & Form */
window.PortfolioApp = window.PortfolioApp || {};

(function () {
  const { prefersReducedMotion } = window.PortfolioApp.utils;

  function initMobileNav() {
    const toggle = document.getElementById("nav-toggle");
    const nav = document.getElementById("primary-nav");
    if (!toggle || !nav) return;

    function closeNav() {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", function () {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        closeNav();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        closeNav();
        toggle.focus();
      }
    });
  }

  function initHeaderShadow() {
    const header = document.getElementById("site-header");
    if (!header) return;
    function update() {
      header.classList.toggle("is-scrolled", window.scrollY > 16);
    }
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  function initScrollSpy() {
    const links = Array.prototype.slice.call(
      document.querySelectorAll(".nav-link")
    );
    const sections = links
      .map(function (link) {
        return document.querySelector(link.getAttribute("href"));
      })
      .filter(Boolean);

    if (!("IntersectionObserver" in window) || sections.length === 0) return;

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const id = "#" + entry.target.id;
          links.forEach(function (link) {
            link.classList.toggle(
              "is-active",
              link.getAttribute("href") === id
            );
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach(function (sec) {
      observer.observe(sec);
    });
  }

  function initCounters() {
    const values = Array.prototype.slice.call(
      document.querySelectorAll(".metric-value")
    );
    if (values.length === 0 || prefersReducedMotion()) return;
    if (!("IntersectionObserver" in window)) return;

    let animated = false;

    function animateNode(node) {
      const target = Number(node.dataset.target || 0);
      const prefix = node.dataset.prefix || "";
      const suffix = node.dataset.suffix || "";
      const duration = 900;
      const start = performance.now();

      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(target * eased);
        node.textContent = prefix + current.toLocaleString("en-US") + suffix;
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      }
      window.requestAnimationFrame(step);
    }

    const section = document.getElementById("metrics");
    if (!section) return;

    const observer = new IntersectionObserver(
      function (entries) {
        if (animated) return;
        if (entries.some(function (e) { return e.isIntersecting; })) {
          animated = true;
          values.forEach(animateNode);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(section);
  }

  function initRevealAnimations() {
    const nodes = Array.prototype.slice.call(
      document.querySelectorAll(".reveal")
    );
    if (nodes.length === 0) return;

    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      nodes.forEach(function (n) {
        n.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    nodes.forEach(function (n) {
      observer.observe(n);
    });
  }

  function initContactForm() {
    const form = document.getElementById("contact-form");
    const status = document.getElementById("contact-form-status");
    if (!form || !status) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const name = document.getElementById("contact-name").value.trim();
      const email = document.getElementById("contact-email").value.trim();
      const message = document.getElementById("contact-message").value.trim();

      if (!name || !email || !message) {
        status.className = "form-status is-error";
        status.textContent = "Please fill in your name, email, and message.";
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        status.className = "form-status is-error";
        status.textContent = "Please enter a valid email address.";
        return;
      }

      const recipient = window.PortfolioApp.DATA.profile.email;
      const subject = encodeURIComponent("Portfolio Inquiry from " + name);
      const body = encodeURIComponent(
        message + "\n\n---\nFrom: " + name + " (" + email + ")"
      );

      status.className = "form-status is-success";
      status.textContent = "Opening your email client with the draft message...";
      window.location.href = "mailto:" + recipient + "?subject=" + subject + "&body=" + body;
    });
  }

  function bootstrap() {
    window.PortfolioApp.theme.init();
    window.PortfolioApp.render.init();
    window.PortfolioApp.modal.init();
    window.PortfolioApp.filters.init();
    window.PortfolioApp.charts.init();

    initMobileNav();
    initHeaderShadow();
    initScrollSpy();
    initCounters();
    initRevealAnimations();
    initContactForm();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap);
  } else {
    bootstrap();
  }
})();