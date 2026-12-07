// Shared scripts for the redesigned pages (index.html, about.html)
(function () {
  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
    });
  }

  // "Our products" dropdown (click / tap)
  var dd = document.querySelector(".nav-dropdown");
  if (dd) {
    var ddBtn = dd.querySelector("button");
    ddBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = dd.classList.toggle("open");
      ddBtn.setAttribute("aria-expanded", open);
    });
    document.addEventListener("click", function () {
      dd.classList.remove("open");
      ddBtn.setAttribute("aria-expanded", false);
    });
  }

  // "View all products" (home page)
  var btn = document.getElementById("toggleProducts");
  if (btn) {
    var extra = document.querySelectorAll(".product-card.is-hidden");
    var expanded = false;
    btn.addEventListener("click", function () {
      expanded = !expanded;
      extra.forEach(function (c) {
        c.style.display = expanded ? "flex" : "";
      });
      btn.querySelector("span").textContent = expanded
        ? "Show fewer products"
        : "View all products";
    });
  }

  // Product detail: image thumbnails
  var mainImg = document.getElementById("detailImage");
  var thumbs = document.querySelectorAll(".detail-thumbs button");
  thumbs.forEach(function (t) {
    t.addEventListener("click", function () {
      mainImg.src = t.getAttribute("data-src");
      thumbs.forEach(function (o) {
        o.classList.toggle("is-active", o === t);
      });
    });
  });

  // Footer year
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
