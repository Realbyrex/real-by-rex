/* Lets one FAQ answer stay open at a time. Details still work if this file does not run. */
(function () {
  var items = Array.prototype.slice.call(document.querySelectorAll(".accordion-item"));
  items.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (!item.open) return;
      items.forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });
})();
