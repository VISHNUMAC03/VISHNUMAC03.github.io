(function () {
  "use strict";

  var D = window.PORTFOLIO;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var root = document.documentElement;
  var mq = function (q) { return window.matchMedia ? window.matchMedia(q).matches : false; };
  var reduceMotion = mq("(prefers-reduced-motion: reduce)");
  var finePointer = mq("(hover: hover) and (pointer: fine)");
  var fancy = finePointer && !reduceMotion; // custom cursor, magnetic, tilt, previews
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  var toastTimer;
  function toast(msg) {
    var t = $("#toast");
    t.textContent = msg;
    t.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("is-on"); }, 2200);
  }
  function store(key, val) {
    try { if (val === undefined) return localStorage.getItem(key); localStorage.setItem(key, val); } catch (e) { return null; }
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve) {
      var ta = el("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      ta.remove(); resolve();
    });
  }
  function copyEmail() { copyText(D.email).then(function () { toast("Email copied: " + D.email); }); }
  function onVisible(target, cb, opts) {
    if (!("IntersectionObserver" in window)) { cb(target); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { cb(e.target); io.unobserve(e.target); } });
    }, opts || { threshold: 0.25 });
    io.observe(target);
  }
  function chips(list) { return '<ul class="chips">' + list.map(function (t) { return '<li class="chip">' + esc(t) + "</li>"; }).join("") + "</ul>"; }
  function flow(list) { return '<div class="flow">' + list.map(function (f) { return "<span>" + esc(f) + "</span>"; }).join("<b>→</b>") + "</div>"; }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }

  /* ---------------- smooth scroll (Lenis, optional) ---------------- */
  var lenis = null;
  if (window.Lenis && !reduceMotion) {
    try {
      lenis = new window.Lenis({ lerp: 0.11, smoothWheel: true });
      (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(performance.now());
    } catch (e) { lenis = null; }
  }
  function scrollToId(id) {
    var t = id === "top" ? 0 : document.getElementById(id);
    if (t === null) return;
    if (lenis) lenis.scrollTo(t, { duration: 1.4 });
    else if (t === 0) window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    else t.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || a.classList.contains("skip-link")) return;
    var id = a.getAttribute("href").slice(1);
    if (!id || (id !== "top" && !document.getElementById(id))) return;
    e.preventDefault();
    closeMenu();
    scrollToId(id);
    if (history.replaceState) history.replaceState(null, "", id === "top" ? location.pathname : "#" + id);
  });

  /* ---------------- dialogs: pause smooth scroll and the custom cursor ---------------- */
  function openDialog(d) {
    if (d.showModal) d.showModal(); else d.setAttribute("open", "");
    if (lenis) lenis.stop();
    root.classList.remove("has-cursor");
  }
  $$("dialog").forEach(function (d) {
    d.addEventListener("close", function () {
      if (lenis) lenis.start();
      if (fancy) root.classList.add("has-cursor");
    });
  });

  /* ---------------- theme (invert) ---------------- */
  function setTheme(t) {
    root.setAttribute("data-theme", t);
    store("theme", t);
    $('meta[name="theme-color"]').setAttribute("content", t === "light" ? "#ffffff" : "#000000");
    document.dispatchEvent(new Event("themechange"));
  }
  function toggleTheme() { setTheme(root.getAttribute("data-theme") === "light" ? "dark" : "light"); }
  $("#theme-btn").addEventListener("click", toggleTheme);

  /* ---------------- nav ---------------- */
  var nav = $("#nav"), bar = $("#progress-bar"), burger = $("#burger"), links = $("#nav-links");
  var lastY = window.scrollY;
  function onScroll() {
    var y = window.scrollY, max = root.scrollHeight - window.innerHeight;
    nav.classList.toggle("is-scrolled", y > 10);
    bar.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";
    if (!links.classList.contains("is-open")) nav.classList.toggle("is-hidden", y > lastY && y > window.innerHeight * 0.8);
    lastY = y;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  function closeMenu() {
    if (!links.classList.contains("is-open")) return;
    links.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); burger.setAttribute("aria-label", "Open menu");
    if (lenis) lenis.start();
  }
  burger.addEventListener("click", function () {
    var open = links.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (lenis) { if (open) lenis.stop(); else lenis.start(); }
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });
  if ("IntersectionObserver" in window) {
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          $$("#nav-links a").forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id); });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach(function (s) { navIO.observe(s); });
  }
  // rolling hover labels
  $$(".roll > span").forEach(function (s) { s.setAttribute("data-text", s.textContent); });

  /* ---------------- clock (local time in Trier) ---------------- */
  (function clock() {
    var out = $("#clock");
    var fmt;
    try { fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Berlin" }); } catch (e) { return; }
    function tick() { out.textContent = fmt.format(new Date()); }
    tick(); setInterval(tick, 15000);
  })();

  /* ---------------- typed roles ---------------- */
  (function typed() {
    var out = $("#typed");
    if (reduceMotion) { out.textContent = D.roles[0]; return; }
    var i = 0, j = 0, deleting = false;
    function tick() {
      var word = D.roles[i];
      j += deleting ? -1 : 1;
      out.textContent = word.slice(0, j);
      var delay = deleting ? 38 : 75;
      if (!deleting && j === word.length) { deleting = true; delay = 1700; }
      else if (deleting && j === 0) { deleting = false; i = (i + 1) % D.roles.length; delay = 300; }
      setTimeout(tick, delay);
    }
    out.textContent = "";
    setTimeout(tick, 1200);
  })();

  /* ---------------- shared pointer state ---------------- */
  var ptr = { x: -9999, y: -9999, has: false };
  window.addEventListener("pointermove", function (e) {
    if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
    ptr.x = e.clientX; ptr.y = e.clientY; ptr.has = true;
  }, { passive: true });

  /* ---------------- hero: kinetic name (variable font weight follows the cursor) ---------------- */
  var hero = $(".hero");
  (function kinetic() {
    var ci = 0, chars = [];
    $$("[data-kinetic]").forEach(function (line) {
      var text = line.textContent;
      line.textContent = "";
      line.setAttribute("aria-hidden", "true");
      text.split("").forEach(function (ch) {
        var s = el("span", "char", esc(ch));
        s.style.setProperty("--ci", ci++);
        line.appendChild(s);
        chars.push({ el: s, x: 0, y: 0, w: 800, t: 800 });
      });
    });
    function intro() { hero.classList.add("is-in"); }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { setTimeout(intro, 60); });
    setTimeout(intro, 900); // never wait forever on fonts

    if (!fancy || !chars.length) return;
    var BASE = 800, MIN = 180, R = 220, visible = true, raf = null;
    function measure() {
      var fs = parseFloat(getComputedStyle($("#hero-name")).fontSize) || 160;
      R = Math.max(150, fs * 1.25);
      chars.forEach(function (c) { var r = c.el.getBoundingClientRect(); c.x = r.left + r.width / 2; c.y = r.top + r.height / 2 + window.scrollY; });
    }
    function frame() {
      raf = null;
      var any = false, py = ptr.y + window.scrollY;
      chars.forEach(function (c) {
        var d = ptr.has ? Math.hypot(c.x - ptr.x, c.y - py) : 1e9;
        var k = d < R ? Math.pow(1 - d / R, 1.6) : 0;
        c.t = BASE - (BASE - MIN) * k;
        var nw = lerp(c.w, c.t, 0.16);
        if (Math.abs(nw - c.w) > 0.4) { c.w = nw; c.el.style.setProperty("--w", nw.toFixed(1)); any = true; }
      });
      if (any && visible) raf = requestAnimationFrame(frame);
    }
    function kick() { if (!raf && visible) raf = requestAnimationFrame(frame); }
    setTimeout(measure, 1700);
    window.addEventListener("resize", function () { setTimeout(measure, 100); });
    window.addEventListener("pointermove", kick, { passive: true });
    window.addEventListener("scroll", kick, { passive: true });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; kick(); }).observe(hero);
  })();

  /* ---------------- hero: cursor-reactive dot grid with a spotlight ---------------- */
  (function heroGrid() {
    var c = $("#hero-canvas"), ctx = c.getContext("2d");
    var W = 0, H = 0, dots = [], fg = "#fff", visible = true, raf = null, t0 = performance.now();
    var m = { x: -9999, y: -9999 };   // smoothed pointer (canvas coords)
    function readColors() { fg = getComputedStyle(root).getPropertyValue("--fg").trim() || "#fff"; }
    function layout() {
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      W = c.clientWidth; H = c.clientHeight;
      c.width = W * dpr; c.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var gap = W < 700 ? 22 : 30;
      dots = [];
      for (var y = gap / 2; y < H; y += gap) for (var x = gap / 2; x < W; x += gap) dots.push(x, y);
    }
    function draw(now) {
      ctx.clearRect(0, 0, W, H);
      var r = c.getBoundingClientRect();
      var tx, ty;
      if (ptr.has && fancy) { tx = ptr.x - r.left; ty = ptr.y - r.top; }
      else { // a slow wandering "phantom cursor" for touch screens and before the mouse moves
        var s = (now - t0) / 1000;
        tx = W * (0.5 + 0.32 * Math.sin(s * 0.35)); ty = H * (0.45 + 0.25 * Math.sin(s * 0.53 + 1.2));
      }
      if (m.x < -999) { m.x = tx; m.y = ty; }
      m.x = lerp(m.x, tx, 0.12); m.y = lerp(m.y, ty, 0.12);

      // spotlight
      var R = Math.max(220, Math.min(W, H) * 0.35);
      var g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, R * 1.6);
      ctx.globalAlpha = 1;
      g.addColorStop(0, fg); g.addColorStop(1, "transparent");
      ctx.globalAlpha = 0.07; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

      ctx.fillStyle = fg;
      for (var i = 0; i < dots.length; i += 2) {
        var x = dots[i], y = dots[i + 1], dx = x - m.x, dy = y - m.y, d = Math.sqrt(dx * dx + dy * dy);
        var k = d < R ? 1 - d / R : 0, k2 = k * k;
        var push = k2 * 28;
        var px = d > 0 ? x + (dx / d) * push : x, py = d > 0 ? y + (dy / d) * push : y;
        var size = 1.1 + k2 * 2.2;
        ctx.globalAlpha = 0.13 + k * 0.7;
        ctx.fillRect(px - size / 2, py - size / 2, size, size);
      }
      ctx.globalAlpha = 1;
    }
    function loop(now) { draw(now); raf = visible && !document.hidden ? requestAnimationFrame(loop) : null; }
    function restart() {
      if (raf) cancelAnimationFrame(raf);
      raf = null;
      if (reduceMotion) draw(performance.now()); else if (visible && !document.hidden) raf = requestAnimationFrame(loop);
    }
    readColors(); layout();
    window.addEventListener("resize", function () { layout(); restart(); });
    document.addEventListener("themechange", function () { readColors(); restart(); });
    document.addEventListener("visibilitychange", restart);
    if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; restart(); }).observe(c);
    restart();
  })();

  /* ---------------- marquee (speeds up and flips with scroll) ---------------- */
  (function marquee() {
    var items = ["Python", "SQL", "Apache Spark", "AWS S3", "AWS Glue", "Athena", "Azure Data Factory", "Docker",
      "GitHub Actions", "pandas", "Star schema", "Data quality", "REST APIs", "Airflow", "Kafka", "Databricks", "dbt", "ClickHouse", "Grafana"];
    var track = $("#marquee");
    track.innerHTML = items.concat(items).map(function (s) { return "<span>" + esc(s) + "</span>"; }).join("");
    if (reduceMotion) return;
    var x = 0, dir = 1, boost = 0, lastY = window.scrollY, half = 0, visible = true;
    function measure() { half = track.scrollWidth / 2; }
    measure(); window.addEventListener("resize", measure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    window.addEventListener("scroll", function () {
      var dy = window.scrollY - lastY; lastY = window.scrollY;
      if (dy !== 0) dir = dy > 0 ? 1 : -1;
      boost = Math.min(18, boost + Math.abs(dy) * 0.08);
    }, { passive: true });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(track);
    (function loop() {
      if (visible && half) {
        x -= (0.6 + boost) * dir;
        if (x <= -half) x += half;
        if (x > 0) x -= half;
        track.style.transform = "translate3d(" + x.toFixed(2) + "px,0,0)";
      }
      boost *= 0.92;
      requestAnimationFrame(loop);
    })();
  })();

  /* ---------------- latest project spotlight ---------------- */
  var modal = $("#project-modal");
  function openProject(id) {
    var p = D.projects.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    $("#modal-body").innerHTML =
      '<button class="icon-btn modal__close" type="button" aria-label="Close" data-close>✕</button>' +
      '<span class="badge">' + esc(p.status) + '</span> <span class="badge">' + esc(p.year) + "</span>" +
      '<h3 id="modal-title">' + esc(p.title) + '</h3><p class="muted">' + esc(p.summary) + "</p>" +
      "<h4>Data flow</h4>" + flow(p.flow) +
      '<h4>The problem</h4><p class="muted">' + esc(p.problem) + "</p>" +
      "<h4>What I built</h4><ul>" + p.built.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul>" +
      '<h4>Outcome</h4><p class="muted">' + esc(p.outcome) + "</p>" +
      "<h4>Stack</h4>" + chips(p.stack) +
      (p.links.length ? '<div class="links">' + p.links.map(function (l, i) {
        return '<a class="btn btn--small' + (i === 0 ? " btn--solid" : "") + '" href="' + esc(l.url) + '" target="_blank" rel="noopener"><span class="btn__label">' + esc(l.label) + " ↗</span></a>";
      }).join("") + "</div>" : "");
    openDialog(modal);
  }
  modal.addEventListener("click", function (e) {
    if (e.target === modal || e.target.closest("[data-close]")) modal.close();
  });

  (function spotlight() {
    var box = $("#spotlight"), s = D.spotlight;
    var p = s && D.projects.filter(function (x) { return x.id === s.project; })[0];
    if (!box) return;
    if (!p) { box.closest("section").hidden = true; return; }
    var code = p.links.filter(function (l) { return /github\.com/.test(l.url); })[0];
    // "640 GB → 15 GB scanned per day" → big "640 GB → 15 GB" + small "scanned per day"
    var hm = s.headline.match(/^(.*?→\s*\S+(?:\s+[A-Z]{1,3}\b)?)\s+(.+)$/);
    var big = hm ? hm[1] : s.headline, small = hm ? hm[2] : "";
    var bigHtml = esc(big).replace("→", '<em class="arrow">→</em>');
    box.innerHTML =
      '<div class="spotlight__label reveal"><p class="eyebrow"><span class="eyebrow__num">00</span>Latest project</p><span class="mono">' + esc(s.date) + "</span></div>" +
      '<h2 id="latest-title" data-split>' + bigHtml + (small ? '<span class="spotlight__sub">' + esc(small) + "</span>" : "") + "</h2>" +
      '<div class="spotlight__grid">' +
        '<div class="spotlight__copy reveal">' +
          '<p class="spotlight__title">' + esc(p.title) + "</p>" +
          '<p class="spotlight__pitch">' + esc(s.pitch) + "</p>" +
          flow(p.flow) + chips(p.stack) +
          '<div class="spotlight__cta"><button type="button" class="btn btn--solid" data-open="' + esc(p.id) + '" data-magnetic><span class="btn__label">Read the case study</span></button>' +
          (code ? '<a class="btn" href="' + esc(code.url) + '" target="_blank" rel="noopener" data-magnetic><span class="btn__label">Code on GitHub ↗</span></a>' : "") + "</div>" +
        "</div>" +
        '<div class="spotlight__side reveal" style="--d:.1s">' +
          '<div class="spotlight__metrics">' + s.metrics.map(function (m) {
            return '<div class="metric" data-tilt><strong>' + esc(m.value) + "</strong><span>" + esc(m.label) + "</span></div>";
          }).join("") + "</div>" +
          '<p class="spotlight__insight"><em>The twist:</em> ' + esc(s.insight) + "</p>" +
        "</div>" +
      "</div>";
    box.addEventListener("click", function (e) { var b = e.target.closest("[data-open]"); if (b) openProject(b.dataset.open); });
  })();

  /* ---------------- about + stats ---------------- */
  (function about() {
    var st = $("#about-summary");
    st.innerHTML = D.summary.split(/\s+/).map(function (w) { return '<span class="sw">' + esc(w) + "</span>"; }).join(" ");
    var words = $$(".sw", st);
    if (!reduceMotion) {
      var ticking = false;
      var update = function () {
        ticking = false;
        var r = st.getBoundingClientRect(), vh = window.innerHeight;
        var p = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.3), 0, 1);
        var lit = p * (words.length + 4);
        words.forEach(function (w, i) { w.style.setProperty("--o", clamp(lit - i, 0.16, 1).toFixed(2)); });
      };
      window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
      update();
    }
    $("#looking-for").innerHTML = D.lookingFor.map(function (r) { return '<li class="chip">' + esc(r) + "</li>"; }).join("");
    $("#stats").innerHTML = D.stats.map(function (s) {
      return '<div class="stat"><p class="stat__num" data-to="' + s.value + '" data-suffix="' + esc(s.suffix) + '">' + (reduceMotion ? s.value : 0) + esc(s.suffix) +
        '</p><p class="stat__label">' + esc(s.label) + "</p></div>";
    }).join("");
    if (reduceMotion) return;
    onVisible($("#stats"), function () {
      $$(".stat__num").forEach(function (n) {
        var to = +n.dataset.to, suf = n.dataset.suffix, t0 = performance.now(), dur = 1600;
        (function step(now) {
          var k = Math.min(1, (now - t0) / dur), v = Math.round(to * (1 - Math.pow(1 - k, 4)));
          n.textContent = v + suf;
          if (k < 1) requestAnimationFrame(step);
        })(t0);
      });
    });
  })();

  /* ---------------- pipeline explorer ---------------- */
  (function pipeline() {
    var pipe = $(".pipe"), stagesEl = $("#pipe-stages"), panel = $("#pipe-panel"), cur = 0, timer = null, userTook = false;
    stagesEl.innerHTML = D.pipeline.map(function (s, i) {
      return '<button class="stage" role="tab" type="button" id="stage-' + s.id + '" aria-selected="false" aria-controls="pipe-panel" tabindex="-1" data-i="' + i + '">' +
        '<span class="stage__num">' + pad2(i + 1) + '</span><span class="stage__icon" aria-hidden="true">' + s.icon + "\uFE0E</span>" +
        '<span class="stage__label">' + esc(s.label) + "</span></button>";
    }).join("");
    function show(i) {
      cur = i;
      var s = D.pipeline[i];
      $$(".stage", stagesEl).forEach(function (b, k) { b.setAttribute("aria-selected", String(k === i)); b.tabIndex = k === i ? 0 : -1; });
      panel.setAttribute("aria-labelledby", "stage-" + s.id);
      panel.innerHTML = '<div class="fade-in"><p class="eyebrow"><span class="eyebrow__num">' + pad2(i + 1) + "</span>Stage " + (i + 1) + " of " + D.pipeline.length + "</p><h3>" + esc(s.label) + "</h3><p>" + esc(s.text) + "</p></div>" +
        '<div class="fade-in"><p class="tools-title">Tools I use</p>' + chips(s.tools) +
        '<p class="tools-title" style="margin-top:28px">From my work</p><p class="example">' + esc(s.example) + "</p></div>";
    }
    function stop() { userTook = true; clearInterval(timer); pipe.classList.remove("is-auto"); }
    stagesEl.addEventListener("click", function (e) {
      var b = e.target.closest(".stage"); if (!b) return;
      stop(); show(+b.dataset.i);
    });
    stagesEl.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      stop();
      var n = (cur + (e.key === "ArrowRight" ? 1 : -1) + D.pipeline.length) % D.pipeline.length;
      show(n); $("#stage-" + D.pipeline[n].id).focus();
      e.preventDefault();
    });
    show(0);
    if (!reduceMotion) {
      onVisible(stagesEl, function () {
        if (userTook) return;
        pipe.classList.add("is-auto");
        timer = setInterval(function () { show((cur + 1) % D.pipeline.length); }, 4200);
      }, { threshold: 0.6 });
    }
  })();

  /* ---------------- timeline ---------------- */
  (function timeline() {
    var tl = $("#timeline");
    function render(tab) {
      if (tab === "work") {
        tl.innerHTML = D.experience.map(function (x, i) {
          return '<li class="tl" style="animation-delay:' + i * 90 + 'ms"><p class="tl__date">' + esc(x.start) + " – " + esc(x.end) + "</p>" +
            '<div><h3 class="tl__role">' + esc(x.role) + '</h3><p class="tl__org">' + esc(x.company) + "<br>" + esc(x.location) + "</p></div>" +
            '<div><ul class="bullets">' + x.bullets.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul>" + chips(x.tags) + "</div></li>";
        }).join("");
      } else {
        tl.innerHTML = D.education.map(function (x, i) {
          return '<li class="tl" style="animation-delay:' + i * 90 + 'ms"><p class="tl__date">' + esc(x.start) + " – " + esc(x.end) + "</p>" +
            '<div><h3 class="tl__role">' + esc(x.degree) + '</h3><p class="tl__org">' + esc(x.school) + "<br>" + esc(x.location) + "</p></div>" +
            '<div><p class="muted">' + esc(x.detail) + "</p></div></li>";
        }).join("");
      }
    }
    var tabs = $$(".tab");
    function select(b) {
      tabs.forEach(function (o) { o.classList.toggle("is-active", o === b); o.setAttribute("aria-selected", String(o === b)); o.tabIndex = o === b ? 0 : -1; });
      render(b.dataset.tab);
    }
    tabs.forEach(function (b, i) {
      b.tabIndex = i === 0 ? 0 : -1;
      b.addEventListener("click", function () { select(b); });
      b.addEventListener("keydown", function (e) {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        var n = tabs[(i + 1) % tabs.length]; select(n); n.focus(); e.preventDefault();
      });
    });
    render("work");
  })();

  /* ---------------- projects ---------------- */
  (function projects() {
    var grid = $("#projects-grid"), filters = $("#project-filters"), cat = "all";
    function render() {
      filters.innerHTML = Object.keys(D.projectFilters).map(function (k) {
        var n = D.projects.filter(function (p) { return k === "all" || p.cats.indexOf(k) !== -1; }).length;
        return '<button type="button" class="filter' + (cat === k ? " is-active" : "") + '" data-cat="' + k + '" aria-pressed="' + (cat === k) + '">' + esc(D.projectFilters[k]) + '<span class="count">' + pad2(n) + "</span></button>";
      }).join("");
      var list = D.projects.filter(function (p) { return cat === "all" || p.cats.indexOf(cat) !== -1; });
      grid.innerHTML = list.map(function (p, i) {
        var latest = D.spotlight && D.spotlight.project === p.id;
        var tag = latest ? '<span class="badge badge--solid">● Latest</span>' : p.featured ? '<span class="badge">Featured</span>' : "";
        return '<li class="proj" style="animation-delay:' + i * 70 + 'ms">' +
          '<button type="button" class="proj__btn" data-id="' + p.id + '" data-cursor="Open" aria-haspopup="dialog" aria-label="Open case study: ' + esc(p.title) + '">' +
            '<span class="proj__idx">' + pad2(i + 1) + "</span>" +
            '<span class="proj__body"><span class="proj__title">' + esc(p.title) + '</span><span class="proj__sum">' + esc(p.summary) + "</span></span>" +
            '<span class="proj__tags">' + tag + '<span class="badge">' + esc(p.year) + "</span></span>" +
            '<span class="proj__arrow" aria-hidden="true">→</span>' +
          "</button></li>";
      }).join("");
    }
    filters.addEventListener("click", function (e) { var b = e.target.closest(".filter"); if (!b) return; cat = b.dataset.cat; render(); });
    grid.addEventListener("click", function (e) { var b = e.target.closest(".proj__btn"); if (b) openProject(b.dataset.id); });
    render();

    // floating preview that follows the cursor over a project row
    if (!fancy) return;
    var pv = $("#proj-preview"), inner = $("#proj-preview-inner"), cur = null;
    var pos = { x: 0, y: 0, vx: 0 }, raf = null;
    function follow() {
      var tx = ptr.x + 28, ty = ptr.y + 28;
      if (tx + 360 > window.innerWidth) tx = ptr.x - 368;
      if (ty + 220 > window.innerHeight) ty = ptr.y - 228;
      var nx = lerp(pos.x, tx, 0.14);
      pos.vx = nx - pos.x; pos.x = nx; pos.y = lerp(pos.y, ty, 0.14);
      pv.style.transform = "translate3d(" + pos.x.toFixed(1) + "px," + pos.y.toFixed(1) + "px,0)";
      inner.style.setProperty("--rot", clamp(pos.vx * 0.35, -9, 9).toFixed(2) + "deg");
      raf = cur ? requestAnimationFrame(follow) : null;
    }
    grid.addEventListener("pointerover", function (e) {
      var b = e.target.closest(".proj__btn");
      if (!b || b === cur) return;
      var p = D.projects.filter(function (x) { return x.id === b.dataset.id; })[0];
      if (!cur) { pos.x = ptr.x + 28; pos.y = ptr.y + 28; }
      cur = b;
      var out = p.outcome.length > 170 ? p.outcome.slice(0, 167).replace(/\s+\S*$/, "") + "…" : p.outcome;
      inner.innerHTML = '<p class="tools-title">Data flow</p>' + flow(p.flow) + "<p>" + esc(out) + "</p>";
      pv.classList.add("is-on");
      if (!raf) raf = requestAnimationFrame(follow);
    });
    grid.addEventListener("pointerleave", function () { cur = null; pv.classList.remove("is-on"); });
    window.addEventListener("scroll", function () { if (cur && !cur.matches(":hover")) { cur = null; pv.classList.remove("is-on"); } }, { passive: true });
  })();

  /* ---------------- SQL playground ---------------- */
  (function playground() {
    var levelKey = { production: "work", projects: "projects", learning: "learning" };
    var TABLES = {
      skills: D.skills.map(function (s) { return { name: s.name, category: D.skillCategories[s.cat], level: levelKey[s.level], note: s.note }; }),
      projects: D.projects.map(function (p) { return { title: p.title, year: p.year, status: p.status, stack: p.stack.join(", ") }; }),
      experience: D.experience.map(function (x) { return { company: x.company, role: x.role, location: x.location, start: x.start, end: x.end }; }),
      education: D.education.map(function (x) { return { degree: x.degree, school: x.school, location: x.location, start: x.start, end: x.end }; }),
      awards: D.awards.map(function (a) { return { title: a.title, place: a.place, date: a.date }; }),
      languages: D.languages.map(function (l) { return { name: l.name, level: l.level }; })
    };
    var EXAMPLES = [
      "SELECT name, level FROM skills WHERE category = 'Cloud'",
      "SELECT level, COUNT(*) FROM skills GROUP BY level ORDER BY count DESC",
      "SELECT title, year, status FROM projects ORDER BY year DESC",
      "SELECT company, role, start, end FROM experience",
      "SELECT name, category FROM skills WHERE name LIKE '%spark%'",
      "hire"
    ];
    var out = $("#console-out"), input = $("#console-input"), hist = [], hi = 0;
    $("#sql-examples").innerHTML = EXAMPLES.map(function (q) { return '<button type="button" class="ex">' + esc(q) + "</button>"; }).join("");
    $("#sql-examples").addEventListener("click", function (e) {
      var b = e.target.closest(".ex"); if (!b) return;
      input.value = b.textContent; run(b.textContent);
    });

    function print(html, cls) { var p = el("div", "line " + (cls || ""), html); out.appendChild(p); out.scrollTop = out.scrollHeight; }
    function table(rows, cols) {
      if (!rows.length) { print("(0 rows)", "dim"); return; }
      var h = '<div class="table-wrap"><table><thead><tr>' + cols.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "</tr></thead><tbody>" +
        rows.map(function (r) { return "<tr>" + cols.map(function (c) { return "<td>" + esc(r[c]) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
      print(h);
      print("(" + rows.length + " row" + (rows.length === 1 ? "" : "s") + ")", "dim");
    }
    function cmp(a, b) {
      var na = parseFloat(a), nb = parseFloat(b);
      if (!isNaN(na) && !isNaN(nb) && String(na) === String(a).trim() && String(nb) === String(b).trim()) return na - nb;
      return String(a).toLowerCase().localeCompare(String(b).toLowerCase());
    }
    function sql(q) {
      var m = q.trim().replace(/;\s*$/, "").match(/^select\s+(distinct\s+)?(.+?)\s+from\s+([a-z_]+)(?:\s+where\s+(.+?))?(?:\s+group\s+by\s+([a-z_]+))?(?:\s+order\s+by\s+([a-z_]+)(?:\s+(asc|desc))?)?(?:\s+limit\s+(\d+))?$/i);
      if (!m) throw new Error("Couldn't parse that. Supported: SELECT [DISTINCT] cols FROM table [WHERE ...] [GROUP BY col] [ORDER BY col [DESC]] [LIMIT n]");
      var tname = m[3].toLowerCase(), rows = TABLES[tname];
      if (!rows) throw new Error("Unknown table '" + m[3] + "'. Tables: " + Object.keys(TABLES).join(", "));
      var allCols = Object.keys(rows[0]);
      function checkCol(c) { if (allCols.indexOf(c) === -1) throw new Error("Unknown column '" + c + "' in " + tname + ". Columns: " + allCols.join(", ")); }
      if (m[4]) {
        m[4].split(/\s+and\s+/i).forEach(function (cond) {
          var c = cond.trim().match(/^([a-z_]+)\s*(=|!=|<>|>=|<=|>|<|\blike\b|\bilike\b)\s*(?:'([^']*)'|"([^"]*)"|(\S+))$/i);
          if (!c) throw new Error("Couldn't read condition: " + cond);
          var col = c[1].toLowerCase(), op = c[2].toLowerCase(), val = c[3] != null ? c[3] : c[4] != null ? c[4] : c[5];
          checkCol(col);
          rows = rows.filter(function (r) {
            var v = r[col];
            if (op === "like" || op === "ilike") {
              var re = new RegExp("^" + val.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/%/g, ".*").replace(/_/g, ".") + "$", "i");
              return re.test(String(v));
            }
            var d = cmp(v, val);
            return op === "=" ? d === 0 : op === "!=" || op === "<>" ? d !== 0 : op === ">" ? d > 0 : op === "<" ? d < 0 : op === ">=" ? d >= 0 : d <= 0;
          });
        });
      }
      var items = m[2].split(",").map(function (s) { return s.trim(); });
      var isCount = function (s) { return /^count\(\s*\*\s*\)$/i.test(s); };
      var cols, result;
      if (m[5]) {
        var g = m[5].toLowerCase(); checkCol(g);
        var groups = {};
        rows.forEach(function (r) { (groups[r[g]] = groups[r[g]] || []).push(r); });
        cols = items.map(function (s) { if (isCount(s)) return "count"; var c = s.toLowerCase(); if (c !== g) throw new Error("With GROUP BY you can select '" + g + "' and COUNT(*)"); return c; });
        result = Object.keys(groups).map(function (k) { var o = {}; o[g] = k; o.count = groups[k].length; return o; });
      } else if (items.length === 1 && isCount(items[0])) {
        cols = ["count"]; result = [{ count: rows.length }];
      } else {
        cols = items[0] === "*" ? allCols : items.map(function (s) { var c = s.toLowerCase(); checkCol(c); return c; });
        result = rows.map(function (r) { var o = {}; cols.forEach(function (c) { o[c] = r[c]; }); return o; });
        if (m[1]) {
          var seen = {};
          result = result.filter(function (r) { var k = JSON.stringify(r); if (seen[k]) return false; seen[k] = 1; return true; });
        }
      }
      if (m[6]) {
        var oc = m[6].toLowerCase();
        if (cols.indexOf(oc) === -1 && allCols.indexOf(oc) === -1) throw new Error("Unknown ORDER BY column '" + oc + "'");
        var dir = (m[7] || "asc").toLowerCase() === "desc" ? -1 : 1;
        result.sort(function (a, b) { return cmp(a[oc], b[oc]) * dir; });
      }
      if (m[8]) result = result.slice(0, +m[8]);
      return { rows: result, cols: cols };
    }
    var COMMANDS = {
      help: function () {
        print("Commands: <span class=\"ok\">help</span>, <span class=\"ok\">tables</span>, <span class=\"ok\">describe &lt;table&gt;</span>, <span class=\"ok\">whoami</span>, <span class=\"ok\">hire</span>, <span class=\"ok\">contact</span>, <span class=\"ok\">resume</span>, <span class=\"ok\">theme</span>, <span class=\"ok\">clear</span>");
        print("Or write SQL: SELECT [DISTINCT] cols FROM table [WHERE col = 'x' AND col LIKE '%y%'] [GROUP BY col] [ORDER BY col DESC] [LIMIT n]", "dim");
      },
      tables: function () { table(Object.keys(TABLES).map(function (t) { return { table: t, rows: TABLES[t].length, columns: Object.keys(TABLES[t][0]).join(", ") }; }), ["table", "rows", "columns"]); },
      whoami: function () { print(esc(D.name) + " · " + esc(D.title) + " · " + esc(D.location)); print(esc(D.summary), "dim"); },
      hire: function () {
        print('<span class="ok">✓ Great choice.</span> ' + esc(D.availability) + ".");
        print("Email " + esc(D.email) + " (copied to your clipboard) or use the contact form below.", "dim");
        copyEmail();
      },
      contact: function () { print("Email: " + esc(D.email)); print("GitHub: " + esc(D.links.github)); if (D.links.linkedin) print("LinkedIn: " + esc(D.links.linkedin)); },
      resume: function () { print("Opening a print-ready résumé…", "dim"); setTimeout(printResume, 300); },
      theme: function () { toggleTheme(); print("Colours inverted.", "dim"); },
      clear: function () { out.innerHTML = ""; }
    };
    function run(q) {
      q = q.trim(); if (!q) return;
      hist.push(q); hi = hist.length;
      print("sql&gt; " + esc(q), "cmd");
      var word = q.toLowerCase().replace(/;$/, "");
      try {
        if (COMMANDS[word]) return COMMANDS[word]();
        var dm = word.match(/^(?:describe|desc|\\d)\s+([a-z_]+)$/);
        if (dm) {
          var t = TABLES[dm[1]];
          if (!t) throw new Error("Unknown table '" + dm[1] + "'");
          return table(Object.keys(t[0]).map(function (c) { return { column: c, example: t[0][c] }; }), ["column", "example"]);
        }
        var r = sql(q);
        table(r.rows, r.cols);
      } catch (err) {
        print(esc(err.message), "err");
      }
    }
    $("#console-form").addEventListener("submit", function (e) { e.preventDefault(); run(input.value); input.value = ""; });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowUp" && hi > 0) { hi--; input.value = hist[hi]; e.preventDefault(); }
      if (e.key === "ArrowDown") { if (hi < hist.length - 1) { hi++; input.value = hist[hi]; } else { hi = hist.length; input.value = ""; } e.preventDefault(); }
    });
    print("Welcome to <span class=\"ok\">resume.db</span>, a tiny SQL engine running in your browser.");
    print("Tables: " + Object.keys(TABLES).join(", ") + ". Click an example above or type <span class=\"ok\">help</span>.", "dim");
  })();

  /* ---------------- beyond ---------------- */
  $("#lead-title").textContent = D.leadership.title;
  $("#lead-dates").textContent = D.leadership.dates;
  $("#lead-text").textContent = D.leadership.text;
  $("#awards").innerHTML = D.awards.map(function (a) {
    var place = (a.title.match(/^(\d+(?:st|nd|rd|th))/) || [])[1] || "★";
    var title = a.title.replace(/^\d+(?:st|nd|rd|th)\s+prize,\s*/i, "");
    return '<li class="award"><span class="award__place" aria-hidden="true">' + esc(place) + '</span><span>' +
      '<strong>' + esc(title) + '</strong><br><span class="muted">' + esc(place) + ' prize</span></span><small>' + esc(a.place) + " · " + esc(a.date) + "</small></li>";
  }).join("");
  $("#langs").innerHTML = D.languages.map(function (l) {
    return '<li><div class="lang__top"><span>' + esc(l.name) + "</span><span>" + esc(l.level) + '</span></div><div class="bar" role="img" aria-label="' + esc(l.name + ": " + l.level) + '"><i data-w="' + l.pct + '"></i></div></li>';
  }).join("");
  onVisible($("#langs"), function () { $$("#langs .bar i").forEach(function (b) { b.style.width = b.dataset.w + "%"; }); });

  /* ---------------- contact ---------------- */
  $("#email-text").textContent = D.email;
  $("#orb").setAttribute("href", "mailto:" + D.email);
  $("#copy-email").addEventListener("click", copyEmail);
  var gh = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0C17.3 4.9 18.3 5.2 18.3 5.2c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5Z"/></svg>';
  var li = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4V9.75Z"/></svg>';
  $("#socials").innerHTML = '<a class="social" href="' + esc(D.links.github) + '" target="_blank" rel="noopener" data-magnetic>' + gh + "GitHub ↗</a>" +
    (D.links.linkedin ? '<a class="social" href="' + esc(D.links.linkedin) + '" target="_blank" rel="noopener" data-magnetic>' + li + "LinkedIn ↗</a>" : "");
  $("#contact-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = new FormData(e.target);
    var subject = "Full-time data role" + (f.get("company") ? " at " + f.get("company") : "");
    var body = f.get("message") + "\n\n— " + f.get("name") + (f.get("company") ? ", " + f.get("company") : "");
    window.location.href = "mailto:" + D.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    toast("Opening your email app…");
  });

  /* ---------------- print résumé ---------------- */
  function buildResume() {
    var r = $("#print-resume");
    var byCat = {};
    D.skills.forEach(function (s) { if (s.level !== "learning") (byCat[s.cat] = byCat[s.cat] || []).push(s.name); });
    var learning = D.skills.filter(function (s) { return s.level === "learning"; }).map(function (s) { return s.name; });
    r.innerHTML =
      "<h1>" + esc(D.name) + '</h1><p class="pr-sub">' + esc(D.title) + " · " + esc(D.availability) + '</p><p class="pr-contact">' +
      esc(D.email) + " · " + esc(D.location) + " · " + esc(D.links.github.replace("https://", "")) + (D.links.linkedin ? " · " + esc(D.links.linkedin.replace("https://", "")) : "") + "</p>" +
      "<p>" + esc(D.summary) + "</p>" +
      "<h2>Experience</h2>" + D.experience.map(function (x) {
        return "<h3>" + esc(x.role) + " · " + esc(x.company) + '</h3><p class="pr-meta">' + esc(x.location) + " · " + esc(x.start) + " – " + esc(x.end) + "</p><ul>" + x.bullets.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul>";
      }).join("") +
      "<h2>Projects</h2>" + D.projects.map(function (p) {
        return "<h3>" + esc(p.title) + " (" + esc(p.year) + (p.status === "In progress" ? ", in progress" : "") + ")</h3><p>" + esc(p.summary) + '</p><p class="pr-meta">' + esc(p.stack.join(", ")) + "</p>";
      }).join("") +
      "<h2>Skills</h2><ul>" + Object.keys(byCat).map(function (c) { return "<li><strong>" + esc(D.skillCategories[c]) + ":</strong> " + esc(byCat[c].join(", ")) + "</li>"; }).join("") +
      "<li><strong>Currently learning:</strong> " + esc(learning.join(", ")) + "</li></ul>" +
      "<h2>Education</h2>" + D.education.map(function (x) { return "<h3>" + esc(x.degree) + '</h3><p class="pr-meta">' + esc(x.school) + ", " + esc(x.location) + " · " + esc(x.start) + " – " + esc(x.end) + "</p>"; }).join("") +
      "<h2>Languages &amp; Activities</h2><p>" + D.languages.map(function (l) { return esc(l.name) + " (" + esc(l.level) + ")"; }).join(" · ") + "</p><p>" + esc(D.leadership.title) + " (" + esc(D.leadership.dates) + "). " +
      D.awards.map(function (a) { return esc(a.title) + " (" + esc(a.date) + ")"; }).join("; ") + ".</p>";
  }
  function printResume() { buildResume(); window.print(); }
  $$('[data-action="print"]').forEach(function (b) { b.addEventListener("click", printResume); });
  window.addEventListener("beforeprint", buildResume);

  /* ---------------- command palette ---------------- */
  (function palette() {
    var dlg = $("#palette"), inp = $("#palette-input"), list = $("#palette-list"), sel = 0, shown = [];
    function go(id) { return function () { scrollToId(id); }; }
    var actions = [
      { label: "Go to Latest project", hint: "section", run: go("latest") },
      { label: "Go to About", hint: "section", run: go("about") },
      { label: "Go to Pipeline", hint: "section", run: go("pipeline") },
      { label: "Go to Experience", hint: "section", run: go("experience") },
      { label: "Go to Projects", hint: "section", run: go("projects") },
      { label: "Open SQL playground", hint: "section", run: function () { go("playground")(); setTimeout(function () { $("#console-input").focus({ preventScroll: true }); }, 1400); } },
      { label: "Go to Contact", hint: "section", run: go("contact") },
      { label: "Copy email address", hint: "action", run: copyEmail },
      { label: "Invert colours", hint: "action", run: toggleTheme },
      { label: "Download résumé as PDF", hint: "action", run: printResume },
      { label: "Open GitHub profile", hint: "link", run: function () { window.open(D.links.github, "_blank", "noopener"); } },
      { label: "Open LinkedIn profile", hint: "link", run: function () { if (D.links.linkedin) window.open(D.links.linkedin, "_blank", "noopener"); } }
    ].concat(D.projects.map(function (p) { return { label: "Project: " + p.title, hint: "case study", run: function () { openProject(p.id); } }; }));
    function render() {
      var q = inp.value.trim().toLowerCase();
      shown = actions.filter(function (a) { return !q || a.label.toLowerCase().indexOf(q) !== -1; });
      sel = Math.min(sel, Math.max(0, shown.length - 1));
      list.innerHTML = shown.map(function (a, i) {
        return '<li role="option" data-i="' + i + '" aria-selected="' + (i === sel) + '" class="' + (i === sel ? "is-sel" : "") + '"><span>' + esc(a.label) + "</span><small>" + esc(a.hint) + "</small></li>";
      }).join("") || '<li class="muted">No matches</li>';
    }
    function open() { inp.value = ""; sel = 0; render(); openDialog(dlg); inp.focus(); }
    function exec(i) { var a = shown[i]; if (!a) return; dlg.close(); closeMenu(); setTimeout(a.run, 60); }
    $("#palette-btn").addEventListener("click", open);
    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); if (dlg.open) dlg.close(); else open(); }
    });
    inp.addEventListener("input", function () { sel = 0; render(); });
    inp.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { sel = Math.min(sel + 1, shown.length - 1); render(); e.preventDefault(); }
      if (e.key === "ArrowUp") { sel = Math.max(sel - 1, 0); render(); e.preventDefault(); }
      if (e.key === "Enter") { exec(sel); e.preventDefault(); }
    });
    list.addEventListener("click", function (e) { var li = e.target.closest("li[data-i]"); if (li) exec(+li.dataset.i); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  })();

  /* ---------------- split headings into words ---------------- */
  function splitWords(node, counter) {
    Array.prototype.slice.call(node.childNodes).forEach(function (n) {
      if (n.nodeType === 3) {
        var frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
          var w = el("span", "w"), inner = el("span");
          inner.textContent = part; inner.style.setProperty("--i", counter.i++);
          w.appendChild(inner); frag.appendChild(w);
        });
        n.parentNode.replaceChild(frag, n);
      } else if (n.nodeType === 1) splitWords(n, counter);
    });
  }
  $$("[data-split]").forEach(function (h) { splitWords(h, { i: 0 }); });

  /* ---------------- reveal on scroll ---------------- */
  var revealables = $$(".reveal, [data-split]");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var rio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-visible"); rio.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealables.forEach(function (r) { rio.observe(r); });
  } else {
    revealables.forEach(function (r) { r.classList.add("is-visible"); });
  }

  /* ---------------- custom cursor ---------------- */
  (function cursor() {
    if (!fancy) return;
    root.classList.add("has-cursor");
    var dot = $("#cursor-dot"), ring = $("#cursor-ring"), label = $("#cursor-label");
    var rx = window.innerWidth / 2, ry = window.innerHeight / 2, shown = false;
    root.classList.add("cursor-out");
    function setMode(mode, text) {
      root.classList.toggle("cursor-hover", mode === "hover");
      root.classList.toggle("cursor-label", mode === "label");
      root.classList.toggle("cursor-text", mode === "text");
      if (mode === "label") label.textContent = text;
    }
    window.addEventListener("pointermove", function (e) {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      dot.style.transform = "translate3d(" + e.clientX + "px," + e.clientY + "px,0)";
      if (!shown) { rx = e.clientX; ry = e.clientY; shown = true; root.classList.remove("cursor-out"); }
    }, { passive: true });
    document.addEventListener("pointerover", function (e) {
      var t = e.target;
      if (!t.closest) return;
      var lab = t.closest("[data-cursor]");
      if (lab) return setMode("label", lab.getAttribute("data-cursor"));
      if (t.closest("input, textarea, [contenteditable]")) return setMode("text");
      if (t.closest("a, button, [role='tab'], label, .chip, select, summary")) return setMode("hover");
      setMode("none");
    });
    document.addEventListener("pointerdown", function () { root.classList.add("cursor-down"); });
    document.addEventListener("pointerup", function () { root.classList.remove("cursor-down"); });
    document.documentElement.addEventListener("pointerleave", function () { root.classList.add("cursor-out"); shown = false; });
    (function loop() {
      if (shown) {
        rx = lerp(rx, ptr.x, 0.2); ry = lerp(ry, ptr.y, 0.2);
        ring.style.transform = "translate3d(" + rx.toFixed(1) + "px," + ry.toFixed(1) + "px,0)";
      }
      requestAnimationFrame(loop);
    })();
  })();

  /* ---------------- magnetic elements ---------------- */
  (function magnetic() {
    if (!fancy) return;
    document.addEventListener("pointermove", function (e) {
      var m = e.target.closest && e.target.closest("[data-magnetic]");
      if (!m) return;
      var r = m.getBoundingClientRect(), s = parseFloat(m.getAttribute("data-magnetic-strength")) || 0.3;
      var dx = (e.clientX - (r.left + r.width / 2)) * s, dy = (e.clientY - (r.top + r.height / 2)) * s;
      m.style.transform = "translate3d(" + dx.toFixed(1) + "px," + dy.toFixed(1) + "px,0)";
      var lab = m.querySelector(".btn__label");
      if (lab) lab.style.transform = "translate3d(" + (dx * 0.45).toFixed(1) + "px," + (dy * 0.45).toFixed(1) + "px,0)";
    }, { passive: true });
    document.addEventListener("pointerout", function (e) {
      var m = e.target.closest && e.target.closest("[data-magnetic]");
      if (!m || (e.relatedTarget && m.contains(e.relatedTarget))) return;
      m.style.transform = "";
      var lab = m.querySelector(".btn__label");
      if (lab) lab.style.transform = "";
    });
  })();

  /* ---------------- tilt cards ---------------- */
  (function tilt() {
    if (!fancy) return;
    document.addEventListener("pointermove", function (e) {
      var c = e.target.closest && e.target.closest("[data-tilt]");
      if (!c) return;
      var r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      c.style.setProperty("--ry", ((px - 0.5) * 12).toFixed(2) + "deg");
      c.style.setProperty("--rx", (-(py - 0.5) * 12).toFixed(2) + "deg");
      c.style.setProperty("--gx", (px * 100).toFixed(1) + "%");
      c.style.setProperty("--gy", (py * 100).toFixed(1) + "%");
    }, { passive: true });
    document.addEventListener("pointerout", function (e) {
      var c = e.target.closest && e.target.closest("[data-tilt]");
      if (!c || (e.relatedTarget && c.contains(e.relatedTarget))) return;
      c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg");
    });
  })();

  $("#year").textContent = new Date().getFullYear();
})();
