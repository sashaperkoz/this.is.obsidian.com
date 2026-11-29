/* Obsidian — tiny vanilla helpers. Components are HTML + bundle.css; this adds behaviour only where markup can't. */
(function () {
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.Obsidian = {
    version: 1,
    /* Fade sections up 16px once as they enter. Usage: Obsidian.reveal(document.querySelectorAll(".ob-section__inner")) */
    reveal: function (nodes) {
      if (reduce || !("IntersectionObserver" in window)) return;
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          e.target.style.opacity = "1"; e.target.style.transform = "none"; io.unobserve(e.target);
        });
      }, { threshold: 0.15 });
      Array.prototype.forEach.call(nodes, function (n) {
        n.style.opacity = "0"; n.style.transform = "translateY(16px)";
        n.style.transition = "opacity 900ms cubic-bezier(.2,.7,.1,1), transform 900ms cubic-bezier(.2,.7,.1,1)";
        io.observe(n);
      });
    },
    /* Mobile menu: Obsidian.menu(document.querySelector(".ob-nav")). Needs .ob-nav__menu and a [hidden] .ob-menu with id = button's aria-controls. */
    menu: function (nav) {
      var btn = nav.querySelector(".ob-nav__menu"), sheet = document.getElementById(btn.getAttribute("aria-controls"));
      if (!sheet) return;
      var close = sheet.querySelector(".ob-menu__close");
      function set(open) {
        sheet.hidden = !open; btn.setAttribute("aria-expanded", String(open));
        document.documentElement.style.overflow = open ? "hidden" : "";
        (open ? close : btn).focus();
      }
      btn.addEventListener("click", function () { set(true); });
      close.addEventListener("click", function () { set(false); });
      sheet.addEventListener("click", function (e) { if (e.target.closest("a")) set(false); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !sheet.hidden) set(false); });
    },
    /* Blur-to-sharp headlines: adds .is-in once in view. Usage: Obsidian.blurIn(document.querySelectorAll(".ob-blur-in")) */
    blurIn: function (nodes) {
      if (reduce || !("IntersectionObserver" in window)) { Array.prototype.forEach.call(nodes, function (n) { n.classList.add("is-in"); }); return; }
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
      }, { threshold: 0.4 });
      Array.prototype.forEach.call(nodes, function (n) { io.observe(n); });
    }
  };
})();
