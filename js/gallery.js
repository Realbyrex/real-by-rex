/* Portfolio filters, home featured row, and the photograph lightbox.
   Photographs come from js/gallery-data.js. */
(function () {
  var LABELS = {
    moments: "Moments"
  };
  var FILTERS = ["all", "moments"];

  function items() {
    var source = Array.isArray(window.GALLERY) ? window.GALLERY : [];
    return source.filter(function (item) {
      return item && LABELS[item.category] && typeof item.src === "string" && item.src.indexOf("javascript:") !== 0;
    }).map(function (item) {
      return {
        src: item.src,
        webp: typeof item.webp === "string" ? item.webp : "",
        alt: String(item.alt || "Photograph"),
        category: item.category,
        width: Number(item.width) || 1000,
        height: Number(item.height) || 1250,
        featured: Boolean(item.featured),
        home: Number(item.home) || 0,
        placeholder: Boolean(item.placeholder),
        caption: item.caption ? String(item.caption) : LABELS[item.category]
      };
    });
  }

  function photographs() {
    return items().filter(function (item) { return !item.placeholder; });
  }

  function makePicture(item, lazy) {
    var img = document.createElement("img");
    img.src = item.src;
    img.alt = item.alt;
    img.width = item.width;
    img.height = item.height;
    img.decoding = "async";
    if (lazy) img.loading = "lazy";
    if (!item.webp) return img;
    var picture = document.createElement("picture");
    var source = document.createElement("source");
    source.type = "image/webp";
    source.srcset = item.webp;
    picture.appendChild(source);
    picture.appendChild(img);
    return picture;
  }

  function renderFeatured() {
    var root = document.getElementById("feature-grid");
    if (!root) return;
    var chosen = photographs().filter(function (item) { return item.featured; });
    chosen.sort(function (a, b) { return a.home - b.home; });
    root.replaceChildren();
    chosen.forEach(function (item) {
      var card = document.createElement("li");
      card.className = "feature-card";
      var link = document.createElement("a");
      link.href = "portfolio.html";
      link.appendChild(makePicture(item, true));
      card.appendChild(link);
      root.appendChild(card);
    });
  }

  function initGallery() {
    var grid = document.getElementById("gallery-grid");
    var dialog = document.getElementById("lightbox");
    if (!grid || !dialog) return;

    var all = photographs();
    var visible = all.slice();
    var index = 0;
    var lastOpener = null;
    var status = document.getElementById("gallery-status");
    var img = document.getElementById("lightbox-img");
    var caption = document.getElementById("lightbox-caption");
    var count = document.getElementById("lightbox-count");

    function setFilter(id, updateHash) {
      var buttons = document.querySelectorAll(".filter");
      buttons.forEach(function (button) {
        var on = button.getAttribute("data-filter") === id;
        button.setAttribute("aria-pressed", on ? "true" : "false");
      });
      visible = id === "all" ? all.slice() : all.filter(function (item) { return item.category === id; });
      render();
      if (status) {
        var label = id === "all" ? "all photographs" : LABELS[id];
        status.textContent = "Showing " + visible.length + " " + label + ".";
      }
      if (updateHash) {
        var next = id === "all" ? "portfolio.html" : "#" + id;
        if (history.replaceState) history.replaceState(null, "", next);
      }
    }

    function render() {
      grid.replaceChildren();
      visible.forEach(function (item, itemIndex) {
        var figure = document.createElement("figure");
        figure.className = "gallery-item";
        var button = document.createElement("button");
        button.type = "button";
        button.className = "gallery-open";
        button.appendChild(makePicture(item, true));
        button.addEventListener("click", function () { openAt(itemIndex, button); });
        figure.appendChild(button);
        grid.appendChild(figure);
      });
    }

    function show(nextIndex) {
      if (!visible.length) return;
      index = (nextIndex + visible.length) % visible.length;
      var item = visible[index];
      img.src = item.webp || item.src;
      img.alt = item.alt;
      img.width = item.width;
      img.height = item.height;
      caption.textContent = item.alt;
      count.textContent = (index + 1) + " of " + visible.length;
    }

    function openAt(itemIndex, opener) {
      lastOpener = opener;
      show(itemIndex);
      if (typeof dialog.showModal === "function" && !dialog.open) dialog.showModal();
      var closeBtn = dialog.querySelector(".lightbox-close");
      if (closeBtn) closeBtn.focus();
    }

    document.querySelectorAll(".filter").forEach(function (button) {
      button.addEventListener("click", function () {
        if (dialog.open) dialog.close();
        setFilter(button.getAttribute("data-filter"), true);
      });
    });

    dialog.querySelector(".lightbox-close").addEventListener("click", function () { dialog.close(); });
    dialog.querySelector(".lightbox-prev").addEventListener("click", function () { show(index - 1); });
    dialog.querySelector(".lightbox-next").addEventListener("click", function () { show(index + 1); });

    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });

    dialog.addEventListener("close", function () {
      if (lastOpener) lastOpener.focus();
    });

    document.addEventListener("keydown", function (event) {
      if (!dialog.open) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        show(index + 1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        show(index - 1);
      }
    });

    var startX = 0;
    dialog.addEventListener("touchstart", function (event) {
      startX = event.changedTouches[0].clientX;
    }, { passive: true });
    dialog.addEventListener("touchend", function (event) {
      var delta = event.changedTouches[0].clientX - startX;
      if (Math.abs(delta) < 48) return;
      if (delta < 0) show(index + 1);
      else show(index - 1);
    }, { passive: true });

    var counts = {};
    all.forEach(function (item) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    document.querySelectorAll(".filter").forEach(function (button) {
      var id = button.getAttribute("data-filter");
      if (id !== "all" && !counts[id]) button.hidden = true;
    });
    var filterBar = document.querySelector(".filters");
    if (filterBar && Object.keys(counts).length < 2) filterBar.hidden = true;

    var hash = (window.location.hash || "").replace("#", "");
    setFilter(counts[hash] ? hash : "all", false);
  }

  renderFeatured();
  initGallery();
})();
