/*
 * HÖRBI — первый экран «шагами», версия 4 (Claude, 2026-12-02).
 * Инструкция: 02-horbi/_claude-hero-steps/ГРОКУ-полная-инструкция.md
 *
 * Слева — шаги. Один жест колёсиком / свайп / стрелка = один шаг:
 *   шаг 0 — логотип и «О бренде»;  шаг 1 — «Капсулы», «А также хлорофилл» и кнопки «где купить».
 *   Ещё лёгкий жест — сразу к каталогу. «Читать подробнее» о компании виден на обоих шагах.
 * Справа — один из двух вариантов (VARIANT ниже):
 *   "a" — ролик про капсулы по кадрам: при загрузке сам меняет этикетки на банке и замирает,
 *         шаг 1 — цельный ролик: банка открывается, капсулы вылетают, капсула раскрывается, формулы разлетаются.
 *         Пока ролик играет, жесты не принимаются и уйти к каталогу нельзя. Плашки слева открывают карточку товара.
 *         Тот же ролик еле заметно идёт фоном на весь первый экран (BG_VIDEO).
 *   "b" — все товары (11 банок капсул и 5 вкусов хлорофилла) сами по очереди сменяют друг друга,
 *         без рамки — как часть фона; к прокрутке не привязаны. Под банкой — подпись «Подробнее →», по ней карточка товара.
 *         Плашки слева в этом режиме не открывают карточку, а показывают товар справа.
 * Телефон и планшет «стоя»: картинка занимает всё место над текстом и плавно подстраивается под высоту текста.
 *
 * Разметку Грока не меняет, опирается на: .hero, #hero-stage, .hero-copy, #hero-lead, #hero-more,
 * #flavor-rail > .rail-row (1-й ряд в разметке — хлорофилл, 2-й — капсулы; порядок показа меняет CSS),
 * .actions, #hero-cta, #site-nav, #products/#catalog-band. Без скрипта первый экран остаётся прежним.
 */
(function () {
  "use strict";

  var hero = document.querySelector(".hero");
  var stageBox = document.getElementById("hero-stage");
  if (!hero || !stageBox || !window.requestAnimationFrame || !window.HTMLCanvasElement) return;

  // ---------- настройки ----------
  var VER = "20261202p";
  var BASE = "media/hero-steps/";
  var VARIANT = "a";       // что справа: "a" — ролик про капсулы, "b" — товары сменяют друг друга сами
  var SWITCHER = true;     // ВРЕМЕННАЯ кнопка «Ролик / Товары» на первом экране, чтобы выбрать вариант. Когда выберете — false

  // вариант "a": ролик
  var N = 121;                       // кадров в наборе
  var STOPS = [46, 120];             // кадр, на котором стоит каждый шаг
  var DUR = [3400, 4600];            // сколько длится проигрывание до каждой остановки, мс (шаг 1 — цельный ролик до конца)
  var IDLE = [2.0, 1.2];             // сила покачивания в паузе (в кадрах)
  var BG_VIDEO = true;               // тот же ролик еле заметно на весь фон первого экрана (новые файлы не грузит)
  var AUTO = 3000;                   // если сам не листнул: через 3 с после остановки — сам переходит к шагу 1 (полоска под «Дальше»)
  var PHONE_ZOOM = 1.4;              // телефон и планшет стоя: на шаге 1 ролик крупнее и выходит за края

  // вариант "b": товары по очереди (капсулы и хлорофилл вперемешку). Фото: media/hero-steps/p/{d|m}/<id>.webp
  var PRODUCTS = [
    "soon-collagen", "soon-inositol", "myata", "soon-magnesium-citrate", "soon-testobooster", "smorodina",
    "soon-d3-k2", "soon-b-complex", "marakuya", "soon-magnesium-chelate", "soon-zinc", "soon-lesnye-yagody",
    "soon-arginine", "soon-taurine", "soon-malina", "soon-glucosamine"
  ];
  var CHLOROPHYLL = { "myata": 1, "smorodina": 1, "marakuya": 1, "soon-lesnye-yagody": 1, "soon-malina": 1 };
  var HOLD = 2600;                   // сколько стоит один товар, мс
  var FADE = 1300;                   // сколько длится смена, мс

  var LAST = STOPS.length - 1;
  var SET = window.innerWidth <= 800 ? "m" : "d";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function pickVariant() {
    var q = /[?&]hero=([ab])(?:&|$)/.exec(location.search);
    if (q) return q[1];
    if (SWITCHER) { try { var v = localStorage.getItem("horbi-hero"); if (v === "a" || v === "b") return v; } catch (e) {} }
    return VARIANT === "b" ? "b" : "a";
  }
  var mode = pickVariant();

  var TEXT = {
    ru: { next: "Дальше", steps: ["О бренде", "Капсулы, хлорофилл и где купить"], caps: "Капсулы", chl: "Хлорофилл", open: "Открыть карточку товара", more: "Подробнее" },
    en: { next: "Next", steps: ["About", "Capsules, chlorophyll and where to buy"], caps: "Capsules", chl: "Chlorophyll", open: "Open product card", more: "Details" },
    de: { next: "Weiter", steps: ["Über uns", "Kapseln, Chlorophyll und Kaufen"], caps: "Kapseln", chl: "Chlorophyll", open: "Produktkarte öffnen", more: "Mehr" },
    it: { next: "Avanti", steps: ["Il marchio", "Capsule, clorofilla e dove acquistare"], caps: "Capsule", chl: "Clorofilla", open: "Apri la scheda prodotto", more: "Dettagli" }
  };
  function tx() {
    var l = (document.documentElement.lang || "ru").slice(0, 2).toLowerCase();
    return TEXT[l] || TEXT.ru;
  }

  // ---------- разметка ----------
  hero.classList.add("hs", "hs-v" + mode);
  hero.setAttribute("data-hs", "0");

  var vis = document.createElement("div");
  vis.className = "hs-vis";
  var c = document.createElement("canvas");
  c.setAttribute("aria-hidden", "true");
  vis.appendChild(c);
  hero.appendChild(vis);
  // тот же ролик фоном на весь первый экран — маленький холст, растянут и размыт стилями (почти не нагружает)
  var bgv = null, bgc = null, bgx = null;
  if (mode === "a" && BG_VIDEO) {
    bgv = document.createElement("div");
    bgv.className = "hs-bgv";
    bgv.setAttribute("aria-hidden", "true");
    bgc = document.createElement("canvas");
    bgv.appendChild(bgc);
    hero.insertBefore(bgv, hero.firstChild);
    bgx = bgc.getContext("2d");
  }

  function makeNext(cls) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "hs-next " + cls;
    b.innerHTML = '<span class="hs-next-t"></span><span class="hs-arrow" aria-hidden="true">↓</span><i class="hs-autobar" aria-hidden="true"><b></b></i>';
    b.addEventListener("click", function () { step(1); });
    return b;
  }
  var more = document.getElementById("hero-more");
  var row = document.createElement("div");
  row.className = "hs-morerow";
  if (more && more.parentNode) { more.parentNode.insertBefore(row, more); row.appendChild(more); }
  else {
    var lead0 = hero.querySelector(".hero-lead");
    if (lead0 && lead0.parentNode) lead0.parentNode.insertBefore(row, lead0.nextSibling);
  }
  row.appendChild(makeNext("hs-next0"));
  var copy = hero.querySelector(".hero-copy") || row.parentNode;
  copy.appendChild(makeNext("hs-next1"));

  // живая стрелка вниз — зовёт листать (клик = следующий шаг)
  var cue = document.createElement("button");
  cue.type = "button";
  cue.className = "hs-cue";
  cue.innerHTML = '<svg class="hs-ring" viewBox="0 0 54 54" aria-hidden="true"><circle cx="27" cy="27" r="25"/></svg>' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="#232552" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v13M6 12l6 6 6-6"/></svg>';
  cue.addEventListener("click", function () { step(1); });
  hero.appendChild(cue);
  // индикатор загрузки: тонкая полоса вверху + кольцо вокруг стрелки
  var bar = document.createElement("div");
  bar.className = "hs-load";
  bar.setAttribute("aria-hidden", "true");
  bar.innerHTML = "<i></i>";
  document.body.appendChild(bar);
  var ringLen = 2 * Math.PI * 25, loadedCount = 0, toLoad = mode === "a" ? N : PRODUCTS.length;
  function progress() {
    var p = Math.min(1, loadedCount / toLoad);
    bar.firstChild.style.width = (p * 100).toFixed(1) + "%";
    var ring = cue.querySelector(".hs-ring circle");
    if (ring) ring.style.strokeDashoffset = (ringLen * (1 - p)).toFixed(1);
    if (p >= 1) { hero.classList.add("hs-loaded"); bar.classList.add("done"); }
  }

  var dots = document.createElement("div");
  dots.className = "hs-dots";
  for (var i = 0; i <= LAST; i++) {
    var db = document.createElement("button");
    db.type = "button";
    db.setAttribute("data-step", String(i));
    dots.appendChild(db);
  }
  hero.appendChild(dots);
  var dotBtns = dots.querySelectorAll("button");

  // подпись под товаром (вариант "b"): «Капсулы · Коллаген», по нажатию — карточка товара
  var cap = null;
  if (mode === "b") {
    cap = document.createElement("button");
    cap.type = "button";
    cap.className = "hs-cap";
    cap.innerHTML = '<small></small><b></b><i></i><span class="hs-cap-arr" aria-hidden="true">→</span><u class="hs-cap-bar" aria-hidden="true"></u>';
    cap.addEventListener("click", function () {
      var id = PRODUCTS[shown], a = document.querySelector('#flavor-rail a[data-open="' + id + '"]');
      if (a) a.click();
    });
    vis.appendChild(cap);
  }

  // ВРЕМЕННЫЙ переключатель вариантов (SWITCHER = false — и его нет)
  if (SWITCHER) {
    var sw = document.createElement("div");
    sw.className = "hs-switch";
    sw.innerHTML = '<span>Справа:</span><button type="button" data-v="a">Ролик</button><button type="button" data-v="b">Товары</button>';
    sw.querySelector('[data-v="' + mode + '"]').classList.add("on");
    sw.addEventListener("click", function (e) {
      var v = e.target && e.target.getAttribute && e.target.getAttribute("data-v");
      if (!v || v === mode) return;
      try { localStorage.setItem("horbi-hero", v); } catch (err) {}
      var s = location.search.replace(/([?&])hero=[ab](&|$)/, "$1").replace(/[?&]$/, "");
      location.replace(location.pathname + (s ? s + "&" : "?") + "hero=" + v + location.hash);
    });
    hero.appendChild(sw);
  }

  function railName(id) {
    var a = document.querySelector('#flavor-rail a[data-open="' + id + '"]');
    return a ? a.textContent.trim() : "";
  }
  function paintCap() {
    if (!cap) return;
    var t = tx(), id = PRODUCTS[shown];
    var nm = railName(id);
    cap.children[0].textContent = CHLOROPHYLL[id] ? t.chl : t.caps;
    cap.children[1].textContent = nm;
    cap.children[2].textContent = t.more;
    cap.setAttribute("aria-label", t.open + ": " + nm);
  }
  function paintText() {
    var t = tx();
    var nx = hero.querySelectorAll(".hs-next-t");
    for (var k = 0; k < nx.length; k++) nx[k].textContent = t.next;
    cue.setAttribute("aria-label", t.next);
    for (k = 0; k < dotBtns.length; k++) {
      dotBtns[k].setAttribute("aria-label", t.steps[k]);
      dotBtns[k].title = t.steps[k];
    }
    paintCap();
  }
  new MutationObserver(paintText).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  var nav = document.getElementById("site-nav") || document.querySelector(".nav");
  function navH() { return nav ? nav.offsetHeight : 64; }
  var stack = null, snap = true;
  function fit() {
    var w = window.innerWidth, h = window.innerHeight;
    var st = w <= 800 || h > w * 1.05;              // телефон и планшет «стоя»: картинка над текстом
    if (st !== stack) { stack = st; hero.classList.toggle("hs-stack", st); buildMasks(); snap = true; }
    hero.style.setProperty("--hs-nav", navH() + "px");
    hero.classList.toggle("hs-compact", h < 820 || w <= 800);   // мало места: на шаге 2 только хлорофилл и кнопки
    hero.classList.toggle("hs-tiny", h < 520);                   // телефон «лёжа»: всё мельче, ряды плашек — лентой
  }

  // ---------- шаги ----------
  var prevStage = 0, stage = 0, pos = 0, anim = null, pending = null, cooldown = 0, started = mode === "b";
  function busy() {
    if (mode === "b") return performance.now() < cooldown;
    return !started || anim !== null || pending !== null || performance.now() < cooldown;
  }

  function setStage(s) {
    s = Math.max(0, Math.min(LAST, s));
    stage = s;
    hero.setAttribute("data-hs", String(s));
    for (var k = 0; k < dotBtns.length; k++) dotBtns[k].classList.toggle("on", k === s);
    if (mode === "a") playTo(STOPS[s], 0, s > prevStage ? DUR[s] : Math.round(DUR[Math.min(LAST, s + 1)] * 0.7));
    else cooldown = performance.now() + 900;      // справа товары идут сами; короткая пауза, чтобы текст успел смениться
    prevStage = s;
  }
  function leave() {
    cooldown = performance.now() + 900;
    var target = document.getElementById("products") || document.getElementById("catalog-band") || hero.nextElementSibling;
    if (!target) return;
    var sm = parseFloat(getComputedStyle(target).scrollMarginTop) || navH();
    var y = target.getBoundingClientRect().top + window.scrollY - sm;
    window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
  }
  var autoOff = false;                       // пользователь сам листнул или авто уже сработало — больше не торопим
  function step(dir) {
    if (busy()) return;
    autoOff = true;                       // пока ролик не доиграл — никуда
    if (dir > 0) { if (stage < LAST) setStage(stage + 1); else leave(); }
    else if (stage > 0) setStage(stage - 1);
  }
  function atTop() { return window.scrollY <= 2; }
  function modalOpen() { return document.body.style.overflow === "hidden"; }

  for (var d = 0; d < dotBtns.length; d++) {
    dotBtns[d].addEventListener("click", function (e) {
      if (busy()) return;
      if (!atTop()) window.scrollTo({ top: 0, behavior: "smooth" });
      setStage(+e.currentTarget.getAttribute("data-step"));
    });
  }
  var cta = document.getElementById("hero-cta");
  if (cta) cta.addEventListener("click", function (e) { e.preventDefault(); if (!busy()) leave(); });

  // Один лёгкий жест = один шаг. Новый жест — это пауза в прокрутке или резкий разгон после затухания;
  // хвост инерции тачпада (затухающие толчки) новым жестом не считается и никуда не уводит.
  var wheelT = 0, used = false, acc = 0, lastAbs = 0;
  window.addEventListener("wheel", function (e) {
    var now = performance.now(), ad = Math.abs(e.deltaY);
    if (now - wheelT > 200 || ad > lastAbs * 1.6 + 6) { used = false; acc = 0; }
    wheelT = now; lastAbs = ad;
    if (!atTop() || modalOpen() || e.ctrlKey) return;
    var dir = e.deltaY > 0 ? 1 : e.deltaY < 0 ? -1 : 0;
    if (!dir || (dir < 0 && stage === 0)) return;
    e.preventDefault();
    if (used) return;
    if (busy()) { used = true; return; }
    acc += e.deltaY;
    if (Math.abs(acc) < 6) return;
    used = true;
    step(dir);
  }, { passive: false });

  // свайп вверх/вниз = шаг; свайп вбок (лента плашек) — обычная прокрутка ленты
  var ty = null, tx0 = 0;
  window.addEventListener("touchstart", function (e) { ty = e.touches[0].clientY; tx0 = e.touches[0].clientX; }, { passive: true });
  window.addEventListener("touchmove", function (e) {
    if (ty === null || !atTop() || modalOpen()) return;
    var dy = ty - e.touches[0].clientY, dx = tx0 - e.touches[0].clientX;
    if (Math.abs(dx) > Math.abs(dy)) return;
    if (dy > 0 || (dy < 0 && stage > 0)) e.preventDefault();
  }, { passive: false });
  window.addEventListener("touchend", function (e) {
    if (ty === null) return;
    var dy = ty - e.changedTouches[0].clientY, dx = tx0 - e.changedTouches[0].clientX;
    ty = null;
    if (atTop() && !modalOpen() && Math.abs(dy) > 40 && Math.abs(dy) > Math.abs(dx)) step(dy > 0 ? 1 : -1);
  }, { passive: true });

  window.addEventListener("keydown", function (e) {
    if (!atTop() || modalOpen()) return;
    if (e.target && e.target.closest && e.target.closest("input,textarea,select,[contenteditable]")) return;
    if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") { e.preventDefault(); step(1); }
    else if ((e.key === "ArrowUp" || e.key === "PageUp") && stage > 0) { e.preventDefault(); step(-1); }
  });

  // ---------- рисование ----------
  var ctx = c.getContext("2d");
  var PIX = SET === "m" ? 480 : 720;                 // ширина кадров и фото в наборе
  var off = document.createElement("canvas"), octx = off.getContext("2d");
  var maskC = document.createElement("canvas");
  var AR = mode === "a" ? 1 : 0.75;                  // ширина/высота картинки: ролик квадратный, фото товаров 3:4
  off.width = PIX; off.height = Math.round(PIX / AR);
  var sc = document.createElement("canvas"); sc.width = sc.height = 8;
  var sx = sc.getContext("2d", { willReadFrequently: true });
  var bg = [236, 235, 237], bgTarget = [236, 235, 237], bgTick = 0;
  var box = { x: 0, y: 0, w: 0, h: 0 };

  // края картинки растворяются в фоне: насколько (доля стороны) слева, справа, сверху, снизу
  function buildMasks() {
    var w = off.width, h = off.height, f;
    if (mode === "a") f = stack ? [0.1, 0.1, 0.07, 0.24] : [0.09, 0.09, 0.09, 0.09];
    else f = stack ? [0.16, 0.16, 0.1, 0.2] : [0.2, 0.2, 0.12, 0.16];
    maskC.width = w; maskC.height = h;
    var m = maskC.getContext("2d");
    m.globalCompositeOperation = "source-over";
    m.fillStyle = "#000"; m.fillRect(0, 0, w, h);
    m.globalCompositeOperation = "destination-in";
    var g = m.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(f[0], "#000"); g.addColorStop(1 - f[1], "#000"); g.addColorStop(1, "rgba(0,0,0,0)");
    m.fillStyle = g; m.fillRect(0, 0, w, h);
    g = m.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(f[2], "#000"); g.addColorStop(1 - f[3], "#000"); g.addColorStop(1, "rgba(0,0,0,0)");
    m.fillStyle = g; m.fillRect(0, 0, w, h);
    m.globalCompositeOperation = "source-over";
  }

  // где рисовать картинку (в точках холста)
  function targetBox() {
    var W = c.width, H = c.height, k = W / Math.max(1, c.clientWidth), w, h, x, y;
    if (!stack) {
      // компьютер и планшет «лёжа»: справа, крупно, до правого края
      var s = Math.min(W, H) * 0.98, cx = W - s / 2 - Math.max(0, (W - s) * 0.35);
      if (mode === "a") { w = h = s; }
      else { h = H * 0.95; w = h * AR; if (w > W * 0.8) { w = W * 0.8; h = w / AR; } }
      return { x: cx - w / 2, y: (H - h) / 2, w: w, h: h };
    }
    // стоя: всё место от шапки до текста
    var cr = c.getBoundingClientRect();
    var top = nav ? Math.max(0, nav.getBoundingClientRect().bottom - cr.top) * k : 0;
    var bot = (copy.getBoundingClientRect().top - cr.top + 2) * k;
    var aH = Math.max(H * 0.3, bot - top);
    if (mode === "a") {
      h = Math.min(aH * 1.06, W * 1.32); w = h;
      if (stage > 0) {                              // шаг 1: крупнее, ролик выходит за края экрана
        var z = Math.min(PHONE_ZOOM, W * 1.9 / h); h *= z; w = h;
        x = (W - w) / 2; y = top + (aH - h) * 0.55;
        return { x: x, y: y, w: w, h: h };
      }
    }
    else { h = aH * (stage > 0 ? 1.2 : 1.03); w = h * AR; if (w > W * 0.96) { w = W * 0.96; h = w / AR; } }
    x = (W - w) / 2;
    y = bot - h;                                    // низ картинки — ровно у текста, лишнее уходит под шапку
    return { x: x, y: y, w: w, h: h };
  }
  function moveBox() {
    var t = targetBox();
    if (snap || !box.w) { box = t; snap = false; return; }
    var q = 0.07;
    box.x += (t.x - box.x) * q; box.y += (t.y - box.y) * q;
    box.w += (t.w - box.w) * q; box.h += (t.h - box.h) * q;
  }

  function cover(g, im, w, h) {
    var iw = im.naturalWidth, ih = im.naturalHeight, k = Math.max(w / iw, h / ih);
    g.drawImage(im, (w - iw * k) / 2, (h - ih * k) / 2, iw * k, ih * k);
  }
  function edgeColor(im) {
    try {
      sx.clearRect(0, 0, 8, 8);
      sx.drawImage(im, 0, 0, 8, 8);
      var p = sx.getImageData(0, 0, 8, 8).data, r = 0, gg = 0, bl = 0, n = 0;
      for (var y = 0; y < 8; y++) for (var x = 0; x < 8; x++) {
        if (x > 0 && x < 7 && y > 0 && y < 7) continue;     // только рамка кадра
        var o = (y * 8 + x) * 4; r += p[o]; gg += p[o + 1]; bl += p[o + 2]; n++;
      }
      return light([r / n, gg / n, bl / n]);
    } catch (err) { return null; }
  }
  // фон всегда светлый, чтобы тёмно-синий текст хорошо читался
  function light(rgb) {
    var L = (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255;
    if (L >= 0.82) return rgb;
    var k = (0.82 - L) / (0.97 - L);
    return [rgb[0] + (247 - rgb[0]) * k, rgb[1] + (246 - rgb[1]) * k, rgb[2] + (246 - rgb[2]) * k];
  }
  // нарисовать картинку с растворёнными краями: прозрачность, сдвиг (доля ширины), масштаб
  function paint(im, alpha, dx, z, now) {
    octx.clearRect(0, 0, off.width, off.height);
    cover(octx, im, off.width, off.height);
    octx.globalCompositeOperation = "destination-in";
    octx.drawImage(maskC, 0, 0);
    octx.globalCompositeOperation = "source-over";
    var fy = reduce ? 0 : Math.sin(now / 2800) * box.h * 0.007;     // лёгкое «плавание»
    var fz = (reduce ? 1 : 1 + Math.sin(now / 4300) * 0.008) * z;
    ctx.globalAlpha = alpha;
    ctx.save();
    ctx.translate(box.x + box.w / 2 + dx * box.w, box.y + box.h / 2 + fy);
    ctx.scale(fz, fz);
    ctx.drawImage(off, -box.w / 2, -box.h / 2, box.w, box.h);
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  // ---------- вариант "a": ролик ----------
  var frames = mode === "a" ? new Array(N) : null;
  function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function playTo(target, delay, dur) {
    var dist = Math.abs(target - pos);
    if (reduce || dist < 0.5) { pos = target; anim = null; cooldown = performance.now() + 250; idleT0 = performance.now(); return; }
    anim = { from: pos, to: target, t0: performance.now() + (delay || 0), dur: dur || Math.min(2400, 600 + dist * 26) };
  }
  // все ли кадры отрезка уже загружены (ролик никогда не играет через пропуски)
  function rangeReady(a, b) {
    var lo = Math.max(0, Math.floor(Math.min(a, b))), hi = Math.min(N - 1, Math.ceil(Math.max(a, b)));
    for (var k = lo; k <= hi; k++) if (!frames[k] || !frames[k].done) return false;
    return true;
  }
  function nearFrame(i) {
    for (var k = 0; k < N; k++) {
      if (frames[i - k] && frames[i - k].ok) return frames[i - k];
      if (frames[i + k] && frames[i + k].ok) return frames[i + k];
    }
    return null;
  }
  var idleT0 = 0, lastNow = 0;
  function drawA(now) {
    var idle = 0;
    if (anim && now > anim.t0) {
      var ahead = anim.to > anim.from ? Math.min(anim.to, Math.ceil(pos) + 3) : Math.max(anim.to, Math.floor(pos) - 3);
      if (!rangeReady(pos, ahead)) anim.t0 += now - (lastNow || now);   // следующие кадры не пришли — время «стоит»
    }
    lastNow = now;
    if (anim) {
      var t = (now - anim.t0) / anim.dur;
      if (t >= 1) { pos = anim.to; anim = null; cooldown = now + 250; idleT0 = now; }
      else if (t > 0) pos = anim.from + (anim.to - anim.from) * ease(t);
    } else if (!reduce && started && idleT0) {
      // микродинамика в паузе: кадр медленно покачивается около остановки, начинается с нуля и плавно набирает силу
      var it = now - idleT0, ramp = Math.min(1, it / 2500);
      idle = (1 - Math.cos(it / 7000 * Math.PI * 2)) / 2 * IDLE[stage] * ramp;
    }
    var p = Math.max(0, pos - idle), i0 = Math.floor(p), fr = p - i0;
    var a = nearFrame(i0), b2 = frames[i0 + 1];
    if (!a) return;
    var col = edgeColor(a); if (col) bgTarget = col;
    if (bgx && !stack && bgc.width) {
      bgx.fillStyle = "rgb(" + (bg[0] | 0) + "," + (bg[1] | 0) + "," + (bg[2] | 0) + ")";
      bgx.fillRect(0, 0, bgc.width, bgc.height);
      cover(bgx, a, bgc.width, bgc.height);
    }
    if (b2 && b2.ok && fr > 0.01) {
      // смешиваем соседние кадры прямо в маске
      octx.clearRect(0, 0, off.width, off.height);
      cover(octx, a, off.width, off.height);
      octx.globalAlpha = fr; cover(octx, b2, off.width, off.height); octx.globalAlpha = 1;
      octx.globalCompositeOperation = "destination-in"; octx.drawImage(maskC, 0, 0); octx.globalCompositeOperation = "source-over";
      var fy = reduce ? 0 : Math.sin(now / 2800) * box.h * 0.007, fz = reduce ? 1 : 1 + Math.sin(now / 4300) * 0.008;
      ctx.save();
      ctx.translate(box.x + box.w / 2, box.y + box.h / 2 + fy);
      ctx.scale(fz, fz);
      ctx.drawImage(off, -box.w / 2, -box.h / 2, box.w, box.h);
      ctx.restore();
    } else paint(a, 1, 0, 1, now);
  }

  // ---------- вариант "b": товары сами по очереди ----------
  var photos = mode === "b" ? new Array(PRODUCTS.length) : null;
  var shown = 0, holdT0 = 0, fadeT0 = 0, nextIdx = -1;
  function markRail() {
    var id = PRODUCTS[shown], links = document.querySelectorAll("#flavor-rail a[data-open]");
    for (var k = 0; k < links.length; k++) {
      var on = links[k].getAttribute("data-open") === id;
      links[k].classList.toggle("hs-cur", on);
      var strip = links[k].parentNode;                     // в ленте (телефон) — прокрутить к текущей плашке
      if (on && strip && strip.scrollWidth > strip.clientWidth + 4 && links[k].offsetParent) {
        strip.scrollTo({ left: Math.max(0, links[k].offsetLeft - strip.clientWidth / 2 + links[k].offsetWidth / 2), behavior: "smooth" });
      }
    }
  }
  // режим «Товары»: плашка слева показывает товар справа (карточку открывает подпись «Подробнее →»)
  var manualUntil = 0;
  function showProduct(id) {
    var idx = PRODUCTS.indexOf(id), now = performance.now();
    if (idx < 0) return false;
    manualUntil = now + HOLD * 2.5;                // после выбора товар стоит подольше
    if (nextIdx >= 0) { shown = nextIdx; nextIdx = -1; }
    if (idx === shown) { holdT0 = now; markRail(); paintCap(); if (cap) cap.classList.add("on"); return true; }
    nextIdx = idx; fadeT0 = now; if (cap) cap.classList.remove("on");
    return true;
  }
  if (mode === "b") {
    document.addEventListener("click", function (e) {
      var a = e.target && e.target.closest && e.target.closest("#flavor-rail a[data-open]");
      if (!a) return;
      if (showProduct(a.getAttribute("data-open"))) { e.preventDefault(); e.stopPropagation(); }
    }, true);
  }
  function drawB(now) {
    var cur = photos[shown];
    if (!cur || !cur.ok) return;
    if (!holdT0) { holdT0 = now; paintCap(); markRail(); if (cap) cap.classList.add("on"); }
    if (nextIdx < 0 && now - holdT0 > HOLD && now > manualUntil && !reduce) {
      var n = (shown + 1) % PRODUCTS.length;
      if (photos[n] && photos[n].ok) { nextIdx = n; fadeT0 = now; if (cap) cap.classList.remove("on"); }
      else if (photos[n] && photos[n].done) { shown = n; holdT0 = 0; }   // фото не загрузилось — пропускаем
    }
    var zoomHold = 1 + 0.018 * Math.min(1, (now - holdT0) / (HOLD + FADE));
    if (cap) {                                     // полоска под подписью: сколько осталось до смены товара
      var span = Math.max(HOLD, manualUntil - holdT0), cp = nextIdx < 0 ? Math.min(1, (now - holdT0) / span) : 1;
      cap.lastChild.style.transform = "scaleX(" + cp.toFixed(3) + ")";
    }
    if (nextIdx < 0) { bgTarget = cur.bg || bgTarget; paint(cur, 1, 0, zoomHold, now); return; }
    var nx = photos[nextIdx];
    if (!nx || !nx.ok) { fadeT0 = now; paint(cur, 1, 0, zoomHold, now); return; }   // фото ещё грузится — ждём
    var u = Math.min(1, (now - fadeT0) / FADE), e = ease(u);
    if (cur.bg && nx.bg) bgTarget = [0, 1, 2].map(function (k) { return cur.bg[k] + (nx.bg[k] - cur.bg[k]) * e; });
    paint(cur, 1 - e, -0.06 * e, zoomHold - 0.025 * e, now);          // уходит влево и тает
    paint(nx, e, 0.07 * (1 - e), 1.035 - 0.035 * e, now);             // приходит справа и проявляется
    if (u >= 1) {
      shown = nextIdx; nextIdx = -1; holdT0 = now;
      paintCap(); markRail(); if (cap) cap.classList.add("on");
    }
  }
  function placeCap() {
    if (!cap || !box.w) return;
    var k = c.width / Math.max(1, c.clientWidth), x = (box.x + box.w / 2) / k, y = (box.y + box.h * 0.875) / k;
    if (stack) {
      var lim = copy.getBoundingClientRect().top - c.getBoundingClientRect().top - cap.offsetHeight - 6;
      y = Math.min(y, lim);
    }
    cap.style.transform = "translate(" + Math.round(x) + "px," + Math.round(y) + "px) translateX(-50%)";
  }

  // ---------- авто-переход: полоска под «Дальше» заполняется 3 с, потом сам шаг 1 ----------
  var autoBars = hero.querySelectorAll(".hs-autobar b"), autoT0 = 0;
  function autoTick(now, b) {
    var p = 0;
    if (!autoOff && stage === 0 && !b && started && atTop() && !modalOpen() && !reduce) {
      if (!autoT0) autoT0 = now;
      p = Math.min(1, (now - autoT0) / AUTO);
      if (p >= 1) { autoOff = true; setStage(1); p = 0; }
    } else autoT0 = 0;
    for (var k = 0; k < autoBars.length; k++) autoBars[k].style.transform = "scaleX(" + p.toFixed(3) + ")";
    hero.classList.toggle("hs-auto", p > 0);
  }

  // ---------- кадр ----------
  var wasBusy = null;
  function render(now) {
    var b = !!busy();
    if (b !== wasBusy) {
      wasBusy = b; hero.classList.toggle("hs-busy", b);
    }
    autoTick(now, b);
    if (window.scrollY < hero.offsetHeight + 40 && c.width) {       // ниже первого экрана не рисуем
      moveBox();
      var W = c.width, H = c.height;
      for (var k = 0; k < 3; k++) bg[k] += (bgTarget[k] - bg[k]) * 0.08;
      var bgcol = "rgb(" + (bg[0] | 0) + "," + (bg[1] | 0) + "," + (bg[2] | 0) + ")";
      if (++bgTick % 3 === 0) hero.style.setProperty("--hs-bg", bgcol);
      if (bgx && !stack) ctx.clearRect(0, 0, W, H);      // под холстом виден фон с еле заметным роликом
      else { ctx.fillStyle = bgcol; ctx.fillRect(0, 0, W, H); }
      if (mode === "a") drawA(now); else { drawB(now); placeCap(); }
    }
    requestAnimationFrame(render);
  }

  function size() {
    var r = c.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = Math.round(r.width * dpr);
    c.height = Math.round(r.height * dpr);
    if (bgc) { var hr = hero.getBoundingClientRect(); bgc.width = 160; bgc.height = Math.max(60, Math.round(160 * hr.height / Math.max(1, window.innerWidth))); }
    snap = true;
  }

  // ---------- загрузка ----------
  function start() {
    if (started) return;
    started = true;
    // при загрузке ролик сам проигрывает смену этикеток (коллаген → инозитол → цитрат) — не спеша, и замирает
    playTo(STOPS[0], 300, DUR[0]);
  }
  var queue = 0, inFlight = 0, loadedFirst = 0;
  var MAXF = mode === "a" ? 8 : 3;
  function pump() {
    while (inFlight < MAXF && queue < toLoad) {
      (function (fi) {
        inFlight++;
        var im = new Image();
        im.decoding = "async";
        var done = function () {
          inFlight--;
          im.done = true;
          loadedCount++; progress();
          if (mode === "a" && fi <= 12 && ++loadedFirst > 12) start();   // первые кадры пришли — начинаем
          pump();
        };
        im.onload = function () {
          im.ok = true;
          if (mode === "b") im.bg = edgeColor(im);
          if (fi === 0) { hero.classList.add("hs-ready"); if (im.bg) bg = bgTarget = im.bg.slice(); }
          done();
        };
        im.onerror = done;
        // первые кадры (их ролик играет сразу) — в приоритете у браузера перед фото каталога ниже
        if (fi <= (mode === "a" ? 12 : 1)) { try { im.fetchPriority = "high"; } catch (e) {} }
        if (mode === "a") { im.src = BASE + SET + "/f" + ("00" + (fi + 1)).slice(-3) + ".webp?v=" + VER; frames[fi] = im; }
        else { im.src = BASE + "p/" + SET + "/" + PRODUCTS[fi] + ".webp?v=" + VER; photos[fi] = im; }
      })(queue++);
    }
  }
  pump();
  // если сеть очень медленная — через 12 с разрешаем листать; ролик всё равно ждёт свои кадры
  if (mode === "a") setTimeout(start, 12000);

  if (window.ResizeObserver) new ResizeObserver(size).observe(c);
  else window.addEventListener("resize", size);
  window.addEventListener("resize", fit);
  fit();
  size();
  paintText();
  dotBtns[0].classList.add("on");
  requestAnimationFrame(render);
})();
