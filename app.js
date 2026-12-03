/* AION Creative — v6 */
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ?flat=1 — debug render mode: no smooth scroll, reveals shown instantly */
  var flatMode = /[?&]flat=1/.test(location.search);
  if (flatMode) document.documentElement.classList.add("flat");

  /* ?from=N — debug hook: hide the first N top-level body sections for headless renders */
  (function () {
    var m = location.search.match(/[?&]from=(\d+)/);
    if (!m) return;
    var n = parseInt(m[1], 10);
    var tops = Array.prototype.filter.call(document.body.children, function (el) {
      return !/^(SCRIPT|STYLE|NAV)$/.test(el.tagName) && el.id !== "mobileMenu" && !el.classList.contains("topbar");
    });
    tops.slice(0, n).forEach(function (el) { el.style.display = "none"; });
    window.scrollTo(0, 0);
  })();

  /* ---------- reveals ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  revealEls.forEach(function (el) {
    var d = parseFloat(el.getAttribute("data-d") || "0");
    el.style.setProperty("--rd", d + "s");
  });
  if (reduced || flatMode || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---------- nav: burger + spy ---------- */
  var burger = document.getElementById("burger");
  var mobileMenu = document.getElementById("mobileMenu");
  burger.addEventListener("click", function () {
    var open = mobileMenu.classList.toggle("open");
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
  });
  mobileMenu.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      mobileMenu.classList.remove("open");
      burger.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });

  var spyLinks = document.querySelectorAll("[data-spy]");
  var spyMap = {};
  spyLinks.forEach(function (a) { spyMap[a.getAttribute("data-spy")] = a; });
  var spyTargets = Object.keys(spyMap)
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);
  if ("IntersectionObserver" in window && spyTargets.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          spyLinks.forEach(function (a) { a.classList.remove("active"); });
          var link = spyMap[e.target.id];
          if (link) link.classList.add("active");
        }
      });
    }, { rootMargin: "-30% 0px -55% 0px" });
    spyTargets.forEach(function (t) { spy.observe(t); });
  }

  /* ---------- subtle parallax on figures ---------- */
  var plx = document.querySelectorAll("[data-plx]");
  if (!reduced && !flatMode && plx.length) {
    var ticking = false;
    var update = function () {
      ticking = false;
      var vh = window.innerHeight;
      plx.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom < -80 || r.top > vh + 80) return;
        var p = (r.top + r.height / 2 - vh / 2) / vh;
        el.style.setProperty("--py", (p * -22).toFixed(1) + "px");
      });
    };
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* ---------- world: full-bleed scene crossfade ---------- */
  var slidesWrap = document.getElementById("worldSlides");
  if (slidesWrap) {
    var slides = Array.prototype.slice.call(slidesWrap.querySelectorAll(".wslide"));
    var dotsWrap = document.getElementById("worldDots");
    var brandEl = document.getElementById("worldBrand");
    var lineEl = document.getElementById("worldLine");
    var cur = 0, timer = null;

    var dots = slides.map(function (_, i) {
      var d = document.createElement("button");
      d.className = "world-dot" + (i === 0 ? " active" : "");
      d.type = "button";
      d.setAttribute("aria-label", "Scene " + (i + 1));
      d.addEventListener("click", function () { go(i); restart(); });
      dotsWrap.appendChild(d);
      return d;
    });

    var decode = function (s) {
      var t = document.createElement("textarea");
      t.innerHTML = s;
      return t.value;
    };

    var go = function (i) {
      slides[cur].classList.remove("active");
      dots[cur].classList.remove("active");
      cur = i % slides.length;
      slides[cur].classList.add("active");
      dots[cur].classList.add("active");
      brandEl.textContent = decode(slides[cur].getAttribute("data-cap-brand"));
      lineEl.textContent = decode(slides[cur].getAttribute("data-cap-line"));
    };
    var next = function () { go((cur + 1) % slides.length); };
    var restart = function () {
      if (timer) clearInterval(timer);
      if (!reduced) timer = setInterval(next, 4500);
    };
    restart();

    /* pause when off-screen */
    if ("IntersectionObserver" in window) {
      var wio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) restart();
          else if (timer) { clearInterval(timer); timer = null; }
        });
      }, { threshold: 0.2 });
      wio.observe(slidesWrap);
    }
  }

  /* ---------- before / after slider ---------- */
  var ba = document.getElementById("ba");
  if (ba) {
    var pos = 50;
    var setPos = function (p) {
      pos = Math.max(2, Math.min(98, p));
      ba.style.setProperty("--pos", pos + "%");
      ba.setAttribute("aria-valuenow", Math.round(pos));
    };

    var dragging = false;
    var fromEvent = function (e) {
      var r = ba.getBoundingClientRect();
      var x = (e.touches && e.touches.length ? e.touches[0].clientX : e.clientX) - r.left;
      setPos((x / r.width) * 100);
    };
    ba.addEventListener("pointerdown", function (e) {
      dragging = true;
      ba.setPointerCapture(e.pointerId);
      fromEvent(e);
      e.preventDefault();
    });
    ba.addEventListener("pointermove", function (e) { if (dragging) fromEvent(e); });
    ["pointerup", "pointercancel"].forEach(function (ev) {
      ba.addEventListener(ev, function () { dragging = false; });
    });
    ba.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { setPos(pos - 4); e.preventDefault(); }
      if (e.key === "ArrowRight") { setPos(pos + 4); e.preventDefault(); }
      if (e.key === "Home") { setPos(2); e.preventDefault(); }
      if (e.key === "End") { setPos(98); e.preventDefault(); }
    });

    /* intro sweep once visible */
    if (!reduced && !flatMode && "IntersectionObserver" in window) {
      var swept = false;
      var sweepIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting || swept) return;
          swept = true;
          sweepIO.disconnect();
          var start = null;
          var from = 50, to = 62, back = 44, settle = 50;
          var dur = 1400;
          var ease = function (t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; };
          var step = function (ts) {
            if (!start) start = ts;
            var t = Math.min(1, (ts - start) / dur);
            var v;
            if (t < 0.4) v = from + (to - from) * ease(t / 0.4);
            else if (t < 0.75) v = to + (back - to) * ease((t - 0.4) / 0.35);
            else v = back + (settle - back) * ease((t - 0.75) / 0.25);
            setPos(v);
            if (t < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        });
      }, { threshold: 0.35 });
      sweepIO.observe(ba);
    }

    /* pair pills */
    var baBefore = document.getElementById("baBefore");
    var baAfter = document.getElementById("baAfter");
    var baLine = document.getElementById("baLine");
    document.querySelectorAll(".ba-pill").forEach(function (pill) {
      pill.addEventListener("click", function () {
        document.querySelectorAll(".ba-pill").forEach(function (p) { p.classList.remove("active"); });
        pill.classList.add("active");
        baBefore.src = pill.getAttribute("data-b");
        baBefore.alt = pill.getAttribute("data-ab");
        baAfter.src = pill.getAttribute("data-a");
        baAfter.alt = pill.getAttribute("data-aa");
        baLine.textContent = pill.getAttribute("data-l");
        setPos(50);
      });
    });
  }

  /* ---------- contact form (Web3Forms, mailto fallback) ---------- */
  var cf = document.getElementById("cf");
  if (cf) {
    var cfn = document.getElementById("cf-n"),
        cfe = document.getElementById("cf-e"),
        cft = document.getElementById("cf-t"),
        cfm = document.getElementById("cf-m");
    cf.addEventListener("submit", async function (ev) {
      ev.preventDefault();
      var em = cfe.value.trim(),
          er = document.getElementById("cf-err"),
          bt = ev.target.querySelector("button[type=submit]");
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) {
        er.textContent = "Please enter a valid email so we can reply.";
        cfe.focus();
        return;
      }
      er.textContent = "";
      if (document.getElementById("cf-h").value) return;
      var body = "Name: " + cfn.value + "\nEmail: " + em + "\nWhat I sell: " + cft.value + "\n\n" + cfm.value,
          lab = bt.textContent;
      var mail = function () {
        location.href = "mailto:hello.aioncreative@gmail.com?subject=" + encodeURIComponent("New request from the site") + "&body=" + encodeURIComponent(body);
      };
      bt.disabled = true;
      bt.textContent = "Sending...";
      ev.target.setAttribute("aria-busy", "true");
      var ok = false;
      try {
        var ac = new AbortController(),
            t = setTimeout(function () { ac.abort(); }, 12000);
        var r = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: "6242c006-7099-4b01-9bb8-267396b0e922",
            subject: "New request from the site",
            from_name: "AION website",
            name: cfn.value,
            email: em,
            what_they_sell: cft.value,
            message: cfm.value,
            botcheck: false
          }),
          signal: ac.signal,
          credentials: "omit",
          referrerPolicy: "strict-origin-when-cross-origin"
        });
        clearTimeout(t);
        var d = await r.json();
        ok = r.ok && (d.success === true || d.success === "true");
      } catch (e) { ok = false; }
      bt.disabled = false;
      bt.textContent = lab;
      ev.target.removeAttribute("aria-busy");
      if (ok) {
        ev.target.reset();
        AionThanks.show({ kind: "sent" });
      } else {
        AionThanks.show({ kind: "failed" });
        setTimeout(mail, 1800);
      }
    });
  }
})();
