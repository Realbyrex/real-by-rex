/* Shared behavior: menu, email, and social links from js/config.js. */
(function () {
  function safeUrl(href) {
    try {
      var url = new URL(href, window.location.href);
      if (url.protocol === "https:" || url.protocol === "http:" || url.protocol === "mailto:") {
        return url.href;
      }
    } catch (err) {
      return "";
    }
    return "";
  }

  function applyConfig() {
    var site = window.SITE || {};
    var email = site.email || "realbyrex@gmail.com";
    document.querySelectorAll("[data-email-text]").forEach(function (link) {
      var next = safeUrl("mailto:" + email);
      if (next) link.setAttribute("href", next);
      link.textContent = email;
    });
    document.querySelectorAll("[data-email-href]").forEach(function (link) {
      var next = safeUrl("mailto:" + email);
      if (next) link.setAttribute("href", next);
    });
    var calendly = safeUrl(String(site.calendlyUrl || "").trim());
    if (calendly) {
      document.querySelectorAll("[data-calendly-link]").forEach(function (link) {
        link.setAttribute("href", calendly);
      });
    }
    var socials = Array.isArray(site.socials) ? site.socials : [];
    document.querySelectorAll("[data-social]").forEach(function (link) {
      var match = null;
      for (var i = 0; i < socials.length; i += 1) {
        if (socials[i].id === link.getAttribute("data-social")) match = socials[i];
      }
      if (!match) return;
      var href = safeUrl(match.href);
      if (href) link.setAttribute("href", href);
      var urlEl = link.querySelector(".connect-url");
      if (urlEl && href) urlEl.textContent = href.replace(/^https?:\/\//, "");
    });
  }

  function initNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;

    function links() {
      return Array.prototype.slice.call(nav.querySelectorAll("a"));
    }

    function closeMenu(restoreFocus) {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
      document.body.classList.remove("nav-open");
      if (restoreFocus) toggle.focus();
    }

    function openMenu() {
      nav.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Close menu");
      document.body.classList.add("nav-open");
      var first = links()[0];
      if (first) first.focus();
    }

    toggle.addEventListener("click", function () {
      if (toggle.getAttribute("aria-expanded") === "true") closeMenu(false);
      else openMenu();
    });

    document.addEventListener("keydown", function (event) {
      var open = toggle.getAttribute("aria-expanded") === "true";
      if (!open) return;
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
        return;
      }
      if (event.key !== "Tab") return;
      if (window.matchMedia("(min-width: 1101px)").matches) return;
      var items = [toggle].concat(links());
      var first = items[0];
      var last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    links().forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.matchMedia("(max-width: 1100px)").matches) closeMenu(false);
      });
    });

    window.addEventListener("resize", function () {
      if (window.matchMedia("(min-width: 1101px)").matches) closeMenu(false);
    });
  }

  function initYear() {
    var year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  applyConfig();
  initNav();
  initYear();
})();
