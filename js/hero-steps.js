/*
 * HÖRBI — первый экран «шагами» (сделал Claude, 2026-12-02).
 * Инструкция: 02-horbi/ГРОКУ-первый-экран-шагами.md
 *
 * Что делает: один жест колёсиком / свайп / стрелка = один шаг.
 * Шаги: 0 бренд → 1 вкусы хлорофилла → 2 капсулы → 3 кнопки «где купить» → уезжаем к каталогу.
 * Справа ролик (кадры media/hero-steps/{d,m}/fNNN.webp) сам доигрывает до следующей сцены.
 * Разметку Грока не меняет: берёт .hero, #hero-stage, .hero-lead, #hero-more, #flavor-rail, .actions.
 * Если скрипт не загрузился, первый экран остаётся прежним (всё завязано на класс .hs).
 */
(function () {
  "use strict";

  var hero = document.querySelector(".hero");
  var stageBox = document.getElementById("hero-stage");
  if (!hero || !stageBox || !window.requestAnimationFrame || !window.HTMLCanvasElement) return;

  var N = 121;                    // кадров в наборе
  var STOPS = [0, 30, 66, 120];   // на каком кадре стоит каждый шаг
  var LAST = STOPS.length - 1;
  var VER = "20261202";
  var isMobile = window.matchMedia("(max-width: 800px)").matches;
  var SET = isMobile ? "m" : "d"; // m — лёгкие кадры для телефона
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var TEXT = {
    ru: { next: "Дальше", steps: ["О бренде", "Хлорофилл", "Капсулы", "Где купить"] },
    en: { next: "Next", steps: ["About", "Chlorophyll", "Capsules", "Where to buy"] },
    de: { next: "Weiter", steps: ["Über uns", "Chlorophyll", "Kapseln", "Kaufen"] },
    it: { next: "Avanti", steps: ["Il marchio", "Clorofilla", "Capsule", "Dove acquistare"] }
  };
  function tx() {
    var l = (document.documentElement.lang || "ru").slice(0, 2).toLowerCase();
    return TEXT[l] || TEXT.ru;
  }

  // ---------- разметка ----------
  hero.classList.add("hs");
  hero.setAttribute("data-hs", "0");

  var vis = document.createElement("div");
  vis.className = "hs-vis";
  vis.setAttribute("aria-hidden", "true");
  var c = document.createElement("canvas");
  vis.appendChild(c);
  hero.appendChild(vis);

  // «Читать подробнее» + «Дальше ↓» в одну строку, прячется после первого шага
  var more = document.getElementById("hero-more");
  var row = document.createElement("div");
  row.className = "hs-morerow";
  var nextBtn = document.createElement("button");
  nextBtn.type = "button";
  nextBtn.className = "hs-next";
  nextBtn.innerHTML = '<span class="hs-next-t"></span><span class="hs-arrow" aria-hidden="true">↓</span>';
  if (more && more.parentNode) {
    more.parentNode.insertBefore(row, more);
    row.appendChild(more);
  } else {
    var lead0 = hero.querySelector(".hero-lead");
    if (lead0 && lead0.parentNode) lead0.parentNode.insertBefore(row, lead0.nextSibling);
  }
  row.appendChild(nextBtn);

  var dots = document.createElement("div");
  dots.className = "hs-dots";
  for (var i = 0; i <= LAST; i++) {
    var b = document.createElement("button");
    b.type = "button";
    b.setAttribute("data-step", String(i));
    dots.appendChild(b);
  }
  hero.appendChild(dots);
  var dotBtns = dots.querySelectorAll("button");

  function paintText() {
    var t = tx();
    nextBtn.querySelector(".hs-next-t").textContent = t.next;
    for (var k = 0; k < dotBtns.length; k++) {
      dotBtns[k].setAttribute("aria-label", t.steps[k]);
      dotBtns[k].title = t.steps[k];
    }
  }
  paintText();
  // язык переключается без перезагрузки — следим за <html lang>
  new MutationObserver(paintText).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  function navH() {
    var n = document.getElementById("site-nav") || document.querySelector(".nav");
    return n ? n.offsetHeight : 64;
  }
  function fit() {
    hero.style.setProperty("--hs-nav", navH() + "px");
    hero.classList.toggle("hs-compact", window.innerHeight < 700 || window.innerWidth <= 800);
  }

  // ---------- шаги ----------
  var stage = 0, lastStep = 0;
  function setStage(s) {
    s = Math.max(0, Math.min(LAST, s));
    stage = s;
    lastStep = performance.now();
    hero.setAttribute("data-hs", String(s));
    for (var k = 0; k < dotBtns.length; k++) dotBtns[k].classList.toggle("on", k === s);
    playTo(STOPS[s]);
  }
  function leave() {
    lastStep = performance.now();
    var target = document.getElementById("catalog-band") || hero.nextElementSibling;
    if (!target) return;
    var y = target.getBoundingClientRect().top + window.scrollY - navH();
    window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
  }
  function step(dir) {
    if (performance.now() - lastStep < 750) return; // предыдущий шаг ещё идёт
    if (dir > 0) { if (stage < LAST) setStage(stage + 1); else leave(); }
    else if (stage > 0) setStage(stage - 1);
  }
  function atTop() { return window.scrollY <= 2; }
  function modalOpen() { return document.body.style.overflow === "hidden"; } // карточка товара / лайтбокс

  nextBtn.addEventListener("click", function () { setStage(1); });
  for (var d = 0; d < dotBtns.length; d++) {
    dotBtns[d].addEventListener("click", function (e) {
      if (!atTop()) window.scrollTo({ top: 0, behavior: "smooth" });
      setStage(+e.currentTarget.getAttribute("data-step"));
    });
  }
  // «Смотреть продукты» на последнем шаге — плавно к каталогу
  var cta = document.getElementById("hero-cta");
  if (cta) cta.addEventListener("click", function (e) { e.preventDefault(); leave(); });

  // колёсико и тачпад: один жест = один шаг, инерцию тачпада гасим паузой
  var wheelT = 0, used = false, acc = 0;
  window.addEventListener("wheel", function (e) {
    var now = performance.now();
    if (now - wheelT > 220) { used = false; acc = 0; }
    wheelT = now;
    if (!atTop() || modalOpen() || e.ctrlKey) return;
    var dir = e.deltaY > 0 ? 1 : e.deltaY < 0 ? -1 : 0;
    if (!dir || (dir < 0 && stage === 0)) return;
    e.preventDefault();
    if (used) return;
    acc += e.deltaY;
    if (Math.abs(acc) < 12) return;
    used = true;
    step(dir);
  }, { passive: false });

  // свайп
  var ty = null;
  window.addEventListener("touchstart", function (e) { ty = e.touches[0].clientY; }, { passive: true });
  window.addEventListener("touchmove", function (e) {
    if (ty === null || !atTop() || modalOpen()) return;
    var dy = ty - e.touches[0].clientY;
    if (dy > 0 || (dy < 0 && stage > 0)) e.preventDefault();
  }, { passive: false });
  window.addEventListener("touchend", function (e) {
    if (ty === null) return;
    var dy = ty - e.changedTouches[0].clientY;
    ty = null;
    if (atTop() && !modalOpen() && Math.abs(dy) > 40) step(dy > 0 ? 1 : -1);
  }, { passive: true });

  // клавиатура
  window.addEventListener("keydown", function (e) {
    if (!atTop() || modalOpen()) return;
    if (e.target && e.target.closest && e.target.closest("input,textarea,select,[contenteditable]")) return;
    if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") { e.preventDefault(); step(1); }
    else if ((e.key === "ArrowUp" || e.key === "PageUp") && stage > 0) { e.preventDefault(); step(-1); }
  });

  // ---------- ролик ----------
  var ctx = c.getContext("2d");
  var sc = document.createElement("canvas");
  sc.width = sc.height = 8;
  var sx = sc.getContext("2d", { willReadFrequently: true });
  var imgs = new Array(N), pos = 0, drawn = -1, raf = 0;

  function near(i) {
    for (var k = 0; k < N; k++) {
      if (imgs[i - k] && imgs[i - k].ok) return imgs[i - k];
      if (imgs[i + k] && imgs[i + k].ok) return imgs[i + k];
    }
    return null;
  }
  function draw(force) {
    var i = Math.round(pos);
    if (i === drawn && !force) return;
    var im = near(i);
    if (!im || !c.width) return;
    drawn = i;
    var W = c.width, H = c.height;
    var s = Math.max(W / im.naturalWidth, H / im.naturalHeight) * (isMobile ? 1 : 1.04);
    var w = im.naturalWidth * s, h = im.naturalHeight * s;
    ctx.drawImage(im, (W - w) / 2, (H - h) / 2, w, h);
    // фон экрана подстраиваем под левый край кадра — чтобы не было шва
    try {
      sx.drawImage(im, 0, 0, 8, 8);
      var px = sx.getImageData(0, 0, 8, 8).data, r = 0, g = 0, bl = 0, n = 0;
      for (var y = 0; y < 8; y++) for (var x = 0; x < 2; x++) {
        var o = (y * 8 + x) * 4; r += px[o]; g += px[o + 1]; bl += px[o + 2]; n++;
      }
      hero.style.setProperty("--hs-bg", "rgb(" + (r / n | 0) + "," + (g / n | 0) + "," + (bl / n | 0) + ")");
    } catch (err) { /* без подстройки фона */ }
  }
  function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function playTo(target) {
    cancelAnimationFrame(raf);
    var from = pos, dist = Math.abs(target - from);
    if (reduce || dist < 0.5) { pos = target; draw(true); return; }
    var dur = Math.min(2200, 700 + dist * 24), t0 = performance.now();
    (function tick(now) {
      var t = Math.min(1, (now - t0) / dur);
      pos = from + (target - from) * ease(t);
      draw(false);
      if (t < 1) raf = requestAnimationFrame(tick);
    })(t0);
  }
  function size() {
    var r = c.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = Math.round(r.width * dpr);
    c.height = Math.round(r.height * dpr);
    draw(true);
  }

  // кадры грузим по порядку: первая сцена появляется сразу, остальное догружается
  var next = 0, inFlight = 0;
  function pump() {
    while (inFlight < 6 && next < N) {
      (function (i) {
        var im = new Image();
        im.decoding = "async";
        inFlight++;
        im.onload = function () {
          im.ok = true; inFlight--;
          if (Math.abs(i - Math.round(pos)) < 3 || drawn === -1) draw(true);
          if (i === 0) hero.classList.add("hs-ready");
          pump();
        };
        im.onerror = function () { inFlight--; pump(); };
        im.src = "media/hero-steps/" + SET + "/f" + ("00" + (i + 1)).slice(-3) + ".webp?v=" + VER;
        imgs[i] = im;
      })(next++);
    }
  }
  pump();

  if (window.ResizeObserver) new ResizeObserver(size).observe(c);
  else window.addEventListener("resize", size);
  window.addEventListener("resize", fit);
  fit();
  setStage(0);
})();
