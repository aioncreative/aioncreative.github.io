(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Nav state */
  var nav = document.getElementById("nav");
  function onNavScroll() {
    if (window.scrollY > 40) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
  }
  window.addEventListener("scroll", onNavScroll, { passive: true });
  onNavScroll();

  /* Reveal on scroll */
  var revealEls = document.querySelectorAll(".reveal");
  revealEls.forEach(function (el) {
    el.style.setProperty("--rd", (el.getAttribute("data-d") || "0") + "s");
  });

  var revealIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        revealIO.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18, rootMargin: "0px 0px -8% 0px" });
  revealEls.forEach(function (el) { revealIO.observe(el); });

  /* Piece captions + parallax */
  var pieces = Array.prototype.slice.call(document.querySelectorAll("[data-plx]"));
  var pieceIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        pieceIO.unobserve(entry.target);
      }
    });
  }, { threshold: 0.25 });
  pieces.forEach(function (p) { pieceIO.observe(p.closest(".piece") || p); });

  var drift = document.querySelector("[data-drift]");
  var heroCore = document.getElementById("heroCore");
  var hero = document.getElementById("hero");

  if (!reduceMotion) {
    var ticking = false;
    var vh = window.innerHeight;
    window.addEventListener("resize", function () { vh = window.innerHeight; }, { passive: true });

    function frame() {
      ticking = false;
      var sy = window.scrollY;

      /* Hero: content drifts up slower than scroll and fades */
      if (sy < vh * 1.2) {
        var p = Math.min(sy / vh, 1);
        heroCore.style.transform = "translate3d(0," + (sy * 0.32) + "px,0)";
        heroCore.style.opacity = String(1 - p * 0.9);
      }

      /* Image parallax: inner img shifts against scroll direction */
      for (var i = 0; i < pieces.length; i++) {
        var host = pieces[i].closest(".piece") || pieces[i];
        var r = host.getBoundingClientRect();
        if (r.bottom < -80 || r.top > vh + 80) continue;
        var img = pieces[i].querySelector(".frame img");
        if (!img) continue;
        /* progress: -1 (below) .. 1 (above) */
        var prog = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2);
        var shift = prog * r.height * 0.065;
        img.style.transform = "translate3d(0," + shift.toFixed(1) + "px,0)";
      }

      /* Giant interlude type drifts horizontally */
      if (drift) {
        var gr = drift.parentElement.getBoundingClientRect();
        if (gr.bottom > 0 && gr.top < vh) {
          var gp = (gr.top + gr.height / 2 - vh / 2) / vh;
          drift.style.transform = "translate3d(" + (gp * 9).toFixed(2) + "vw,0,0)";
        }
      }
    }

    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(frame); }
    }, { passive: true });
    frame();

    /* debug capture hook: ?y=NNN scrolls instantly, ?probe=1 writes height into title */
    var q = new URLSearchParams(location.search);
    if (q.has("probe")) document.title = "H" + String(document.documentElement.scrollHeight);
    if (q.has("flat")) {
      var st = document.createElement("style");
      st.textContent = ".hero{min-height:844px}.piece.bleed{height:844px}.piece.pair figure{height:620px}.interlude .giant{font-size:180px}";
      document.head.appendChild(st);
    }
    if (q.has("allin")) {
      document.querySelectorAll(".reveal, .piece").forEach(function (el) { el.classList.add("in"); });
      document.querySelectorAll("img[loading=lazy]").forEach(function (im) { im.loading = "eager"; });
    }
    if (q.has("dbg")) {
      setTimeout(function () {
        var inCount = document.querySelectorAll(".reveal.in").length;
        var img = document.querySelector(".piece .frame img");
        document.title = ["Y" + window.scrollY, "IN" + inCount, "IMG" + (img ? img.naturalWidth : "none")].join(" ");
      }, 500);
    }
    if (q.has("y")) {
      var yy = parseInt(q.get("y"), 10) || 0;
      document.documentElement.style.scrollBehavior = "auto";
      setTimeout(function () { window.scrollTo(0, yy); frame(); }, 60);
      setTimeout(function () { window.scrollTo(0, yy); frame(); }, 300);
    }
  }
})();
