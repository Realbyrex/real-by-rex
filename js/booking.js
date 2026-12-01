/* Booking calendar.
   Reads SITE.calendlyUrl from js/config.js.
   An empty value keeps the placeholder already in the HTML.
   A https://calendly.com/... link mounts Calendly's free inline widget.
*/
(function () {
  function normalize(value) {
    var raw = String(value || "").trim();
    if (!raw) return { ok: false, reason: "empty" };
    var url;
    try { url = new URL(raw); } catch (err) { return { ok: false, reason: "invalid" }; }
    var host = url.hostname.toLowerCase().replace(/^www\./, "");
    if (url.protocol !== "https:" || host !== "calendly.com" || url.pathname === "/" || url.pathname === "") {
      return { ok: false, reason: "invalid" };
    }
    return { ok: true, href: url.href };
  }

  function placeholder(reason) {
    var panel = document.createElement("div");
    panel.className = "scheduler-placeholder";
    panel.setAttribute("data-scheduler-state", reason === "invalid" ? "invalid" : "placeholder");
    panel.setAttribute("role", "status");
    var tag = document.createElement("p");
    tag.className = "placeholder-tag";
    tag.textContent = "Placeholder";
    var title = document.createElement("h3");
    var copy = document.createElement("p");
    if (reason === "invalid") {
      title.textContent = "Check the calendar link";
      copy.textContent = "The address in js/config.js is not a Calendly link, so no calendar is shown. Use a full https://calendly.com/… URL, or leave it empty until you have one.";
    } else {
      title.textContent = "Scheduling calendar coming soon";
      copy.textContent = "The consultation calendar will appear in this panel after a Calendly link is added. Until then, write by email.";
    }
    var email = (window.SITE && window.SITE.email) || "realbyrex@gmail.com";
    var line = document.createElement("p");
    var link = document.createElement("a");
    link.href = "mailto:" + email;
    link.textContent = email;
    link.setAttribute("data-email-text", "true");
    line.appendChild(link);
    panel.appendChild(tag);
    panel.appendChild(title);
    panel.appendChild(copy);
    panel.appendChild(line);
    return panel;
  }

  function mountScheduler(root, calendlyUrl) {
    if (!root) return { ok: false, reason: "missing" };
    var result = normalize(calendlyUrl);
    if (!result.ok && result.reason === "empty" && root.querySelector("[data-scheduler-state='placeholder']")) {
      return result;
    }
    root.replaceChildren();
    if (!result.ok) {
      root.appendChild(placeholder(result.reason));
      return result;
    }
    var widget = document.createElement("div");
    widget.className = "calendly-inline-widget";
    widget.setAttribute("data-url", result.href);
    widget.style.minWidth = "320px";
    widget.style.height = "720px";
    root.appendChild(widget);
    if (!document.querySelector("script[data-calendly-widget]")) {
      var script = document.createElement("script");
      script.src = "https://assets.calendly.com/assets/external/widget.js";
      script.async = true;
      script.defer = true;
      script.setAttribute("data-calendly-widget", "true");
      document.body.appendChild(script);
    } else if (window.Calendly && typeof window.Calendly.initInlineWidget === "function") {
      window.Calendly.initInlineWidget({ url: result.href, parentElement: widget });
    }
    return result;
  }

  window.RealByRex = Object.assign(window.RealByRex || {}, {
    mountScheduler: mountScheduler,
    normalizeCalendly: normalize
  });

  var root = document.querySelector("[data-scheduler]");
  if (root) mountScheduler(root, window.SITE && window.SITE.calendlyUrl);
})();
