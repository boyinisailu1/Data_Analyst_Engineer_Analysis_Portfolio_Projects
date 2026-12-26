/* Safe DOM Helpers, Debounce, Clipboard & Toast */
window.PortfolioApp = window.PortfolioApp || {};

window.PortfolioApp.utils = (function () {
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        const val = attrs[key];
        if (val === undefined || val === null || val === false) return;
        if (key === "className") {
          node.className = val;
        } else if (key === "textContent") {
          node.textContent = val;
        } else if (key === "dataset" && typeof val === "object") {
          Object.keys(val).forEach(function (dKey) {
            node.dataset[dKey] = val[dKey];
          });
        } else if (key.startsWith("on") && typeof val === "function") {
          node.addEventListener(key.slice(2).toLowerCase(), val);
        } else if (val === true) {
          node.setAttribute(key, "");
        } else {
          node.setAttribute(key, String(val));
        }
      });
    }

    if (children !== undefined && children !== null) {
      const list = Array.isArray(children) ? children : [children];
      list.forEach(function (child) {
        if (child === undefined || child === null || child === false) return;
        node.appendChild(
          typeof child === "string" || typeof child === "number"
            ? document.createTextNode(String(child))
            : child
        );
      });
    }
    return node;
  }

  function svgEl(tag, attrs) {
    const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        if (attrs[key] !== undefined && attrs[key] !== null) {
          node.setAttribute(key, String(attrs[key]));
        }
      });
    }
    return node;
  }

  function clearNode(node) {
    while (node && node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function debounce(fn, delayMs) {
    let timerId = null;
    return function debounced() {
      const args = arguments;
      const ctx = this;
      window.clearTimeout(timerId);
      timerId = window.setTimeout(function () {
        fn.apply(ctx, args);
      }, delayMs);
    };
  }

  function showToast(message) {
    const region = document.getElementById("toast-region");
    if (!region) return;
    const toast = el("div", { className: "toast", textContent: message });
    region.appendChild(toast);
    window.setTimeout(function () {
      if (toast.parentNode === region) {
        region.removeChild(toast);
      }
    }, 2600);
  }

  function copyToClipboard(text, successMsg) {
    const label = successMsg || "Copied to clipboard";

    function fallbackCopy() {
      const helper = el("textarea", {
        className: "sr-only",
        "aria-hidden": "true"
      });
      helper.value = text;
      document.body.appendChild(helper);
      helper.select();
      let copied = false;
      try {
        copied = document.execCommand("copy");
      } catch (err) {
        copied = false;
      }
      document.body.removeChild(helper);
      showToast(copied ? label : "Copy manually: " + text);
    }

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(text)
        .then(function () {
          showToast(label);
        })
        .catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  }

  function safeReadStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (err) {
      return null;
    }
  }

  function safeWriteStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (err) {
      /* Storage unavailable (e.g. private browsing restrictions) */
    }
  }

  function prefersReducedMotion() {
    return (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  return {
    el: el,
    svgEl: svgEl,
    clearNode: clearNode,
    debounce: debounce,
    showToast: showToast,
    copyToClipboard: copyToClipboard,
    safeReadStorage: safeReadStorage,
    safeWriteStorage: safeWriteStorage,
    prefersReducedMotion: prefersReducedMotion
  };
})();