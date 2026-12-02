/*
 * HÖRBI — ответы на вопросы во всплывающем окне (Claude, 2026-12-02).
 * Плашки вопросов больше не раскрываются и не двигаются: по клику поверх страницы
 * появляется окно с ответом, полезными кнопками и, где уместно, картинками.
 * Закрыть: крестик, клик по фону, Esc. Работает поверх текущей разметки
 * (#faq-list > details.faq-item > summary + .faq-a), тексты не трогает.
 * Подключать после js/app.js. Стили — в css/claude-polish.css.
 */
(function () {
  "use strict";
  var list = document.getElementById("faq-list");
  if (!list) return;

  var WB = "https://www.wildberries.ru/brands/312311510-horbi";
  var OZ = "https://www.ozon.ru/category/bad-dlya-korrektsii-vesa-35174/horbi-102087142/";
  var TG = "https://t.me/horbiorg";
  var CZ = "https://xn--80ajghhoc2aj1c8b.xn--p1ai/";   // честныйзнак.рф

  var L = {
    ru: { close: "Закрыть", products: "Смотреть продукты", about: "О бренде", journal: "Журнал: статьи с источниками", write: "Написать нам", wb: "Бренд на Wildberries", oz: "Бренд на Ozon", cz: "Сайт «Честный ЗНАК»", how: "Как проверить через «Честный ЗНАК»", docs: "Где состав и документы", tg: "Telegram", line: "Вся линейка — нажмите на товар" },
    en: { close: "Close", products: "Explore products", about: "About the brand", journal: "Journal: articles with sources", write: "Write to us", wb: "Brand on Wildberries", oz: "Brand on Ozon", cz: "Chestny ZNAK website", how: "How to check with Chestny ZNAK", docs: "Ingredients and documents", tg: "Telegram", line: "The whole line — tap a product" },
    de: { close: "Schließen", products: "Produkte ansehen", about: "Über die Marke", journal: "Journal: Artikel mit Quellen", write: "Schreiben Sie uns", wb: "Marke auf Wildberries", oz: "Marke auf Ozon", cz: "Website Chestny ZNAK", how: "Prüfen mit Chestny ZNAK", docs: "Zusammensetzung und Dokumente", tg: "Telegram", line: "Die ganze Linie — Produkt antippen" },
    it: { close: "Chiudi", products: "Vedi i prodotti", about: "Il marchio", journal: "Journal: articoli con fonti", write: "Scrivici", wb: "Marchio su Wildberries", oz: "Marchio su Ozon", cz: "Sito Chestny ZNAK", how: "Come verificare con Chestny ZNAK", docs: "Composizione e documenti", tg: "Telegram", line: "Tutta la linea — tocca un prodotto" }
  };
  function t() { var l = (document.documentElement.lang || "ru").slice(0, 2); return L[l] || L.ru; }

  // Что показать под ответом. Номер = порядок вопроса в списке (одинаков на всех языках).
  // a: [вид, цель] — "go" якорь на странице, "out" внешняя ссылка, "faq" открыть другой вопрос.
  var EXTRA = {
    0:  { a: [["go", "#catalog-band", "products"], ["go", "#about", "about"]] },
    1:  { a: [["go", "#about", "about"]] },
    2:  { a: [["faq", 12, "docs"]] },
    3:  { a: [["out", "articles.html", "journal"]] },
    4:  { a: [["go", "#contact", "write"]] },
    5:  { a: [["go", "#catalog-band", "products"]], grid: true },
    6:  { a: [["out", WB, "wb"], ["out", OZ, "oz"]] },
    7:  { a: [["out", WB, "wb"], ["out", OZ, "oz"]] },
    9:  { a: [["out", WB, "wb"], ["out", OZ, "oz"]] },
    10: { a: [["out", WB, "wb"], ["out", OZ, "oz"], ["faq", 11, "how"]] },
    11: { a: [["out", CZ, "cz"]], steps: true },
    12: { a: [["go", "#catalog-band", "products"], ["go", "#contact", "write"]] },
    14: { a: [["go", "#catalog-band", "products"]] },
    15: { a: [["out", "articles.html", "journal"]] },
    18: { a: [["go", "#contact", "write"]] },
    19: { a: [["go", "#contact", "write"], ["out", TG, "tg"]] }
  };

  // ---------- окно ----------
  var wrap = document.createElement("div");
  wrap.className = "qa-pop";
  wrap.hidden = true;
  wrap.innerHTML =
    '<div class="qa-back" data-close></div>' +
    '<div class="qa-card" role="dialog" aria-modal="true" aria-labelledby="qa-title">' +
    '<button type="button" class="qa-x" data-close aria-label=""></button>' +
    '<h3 id="qa-title"></h3><div class="qa-body"></div><div class="qa-grid"></div><div class="qa-acts"></div></div>';
  document.body.appendChild(wrap);
  var card = wrap.querySelector(".qa-card");
  var lastFocus = null, savedOverflow = "";

  function items() { return Array.prototype.slice.call(list.querySelectorAll(".faq-item")); }

  function open(idx) {
    var it = items()[idx];
    if (!it) return;
    var L1 = t(), ex = EXTRA[idx] || {};
    wrap.querySelector(".qa-x").setAttribute("aria-label", L1.close);
    wrap.querySelector("#qa-title").textContent = it.querySelector("summary").textContent;
    var body = wrap.querySelector(".qa-body");
    body.innerHTML = it.querySelector(".faq-a").innerHTML;   // тексты из about-copy.js (свои, не пользовательские)
    body.classList.toggle("qa-steps", !!ex.steps);

    var grid = wrap.querySelector(".qa-grid");
    grid.innerHTML = "";
    if (ex.grid) {
      var cards = document.querySelectorAll(".card[data-id]");
      if (cards.length) {
        var cap = document.createElement("p");
        cap.className = "qa-cap";
        cap.textContent = L1.line;
        grid.appendChild(cap);
        Array.prototype.forEach.call(cards, function (cd) {
          var img = cd.querySelector("img"), h = cd.querySelector("h3");
          if (!img) return;
          var b = document.createElement("button");
          b.type = "button";
          b.className = "qa-thumb";
          b.innerHTML = '<img alt="" loading="lazy"><span></span>';
          b.querySelector("img").src = img.currentSrc || img.src;
          b.querySelector("span").textContent = h ? h.textContent.replace(/^HÖRBI\s+/, "") : "";
          b.addEventListener("click", function () { close(); setTimeout(function () { cd.click(); }, 180); });
          grid.appendChild(b);
        });
      }
    }

    var acts = wrap.querySelector(".qa-acts");
    acts.innerHTML = "";
    (ex.a || []).forEach(function (a, k) {
      var el;
      if (a[0] === "faq") {
        el = document.createElement("button");
        el.type = "button";
        el.addEventListener("click", function () { open(a[1]); });
      } else {
        el = document.createElement("a");
        el.href = a[1];
        if (a[0] === "out" && /^https?:/.test(a[1])) { el.target = "_blank"; el.rel = "noopener"; }
        if (a[0] === "go") el.addEventListener("click", function () { close(); });
      }
      el.className = "qa-btn" + (k === 0 ? " qa-main" : "");
      el.textContent = L1[a[2]];
      acts.appendChild(el);
    });
    // ссылки внутри ответа на «Контакты» закрывают окно
    Array.prototype.forEach.call(body.querySelectorAll('a[href^="#"]'), function (a) {
      a.addEventListener("click", close);
    });

    if (wrap.hidden) {
      lastFocus = document.activeElement;
      savedOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      wrap.hidden = false;
      requestAnimationFrame(function () { wrap.classList.add("on"); });
    }
    card.scrollTop = 0;
    wrap.querySelector(".qa-x").focus();
    items().forEach(function (x, k) { x.classList.toggle("qa-cur", k === idx); });
  }
  function close() {
    if (wrap.hidden) return;
    wrap.classList.remove("on");
    document.body.style.overflow = savedOverflow;
    setTimeout(function () { wrap.hidden = true; }, 260);
    items().forEach(function (x) { x.classList.remove("qa-cur"); });
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  wrap.addEventListener("click", function (e) { if (e.target.closest("[data-close]")) close(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });

  // плашки больше не раскрываются: клик (и Enter/пробел) открывает окно
  list.addEventListener("click", function (e) {
    var s = e.target.closest("summary");
    if (!s || !list.contains(s)) return;
    e.preventDefault();
    var it = s.parentNode;
    it.open = false;
    open(items().indexOf(it));
  });
  // на случай, если плашка уже открыта (старый код или ссылка) — закрываем
  new MutationObserver(function () {
    items().forEach(function (x) { if (x.open) x.open = false; });
  }).observe(list, { subtree: true, attributes: true, attributeFilter: ["open"] });
  list.classList.add("qa-on");
})();
