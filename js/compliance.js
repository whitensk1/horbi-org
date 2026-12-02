/*
 * HÖRBI — требования закона РФ к сайту (Claude, 2026-12-02). Инструкция: ГРОКУ-полная-инструкция.md, часть L.
 *   1) баннер cookie: «Принять все» / «Только необходимые», ссылка на политику; выбор хранится в браузере.
 *      Аналитику (Яндекс.Метрика) включать только после согласия: window.horbiConsent() === "all"
 *      или событие document "horbi:consent" (detail = "all" | "necessary").
 *   2) форма «Контакты»: отдельная галочка согласия на обработку персональных данных (152-ФЗ, с 01.09.2025);
 *      без неё форма не отправляется.
 *   3) подвал: сведения о владельце сайта (149-ФЗ, ст. 10 ч. 2) — заполнить OWNER ниже данными от Евгения.
 *      Пока OWNER пустой, строка не показывается.
 *   4) первый экран: строка «Биологически активные добавки. Не являются лекарственными средствами».
 * Подключать последним, после app.js. Стили — в css/claude-polish.css (раздел «закон»).
 */
(function () {
  "use strict";

  // ЗАПОЛНИТЬ данными от Евгения (как в выписке ЕГРЮЛ / ЕГРИП). Пустые поля не выводятся.
  var OWNER = {
    name: "",      // например: ООО «ТПК Успешное Дело»
    inn: "",
    ogrn: "",
    address: "",   // место нахождения и адрес
    email: ""      // почта для юридически значимых сообщений
  };

  var T = {
    ru: {
      cookie: "Мы используем файлы cookie: необходимые — чтобы сайт работал и запоминал язык, аналитические — только с вашего согласия.",
      all: "Принять все", nec: "Только необходимые", more: "Подробнее",
      pd: 'Я даю <a href="consent.html" target="_blank" rel="noopener">согласие на обработку персональных данных</a> и ознакомлен(а) с <a href="privacy.html" target="_blank" rel="noopener">политикой конфиденциальности</a>',
      pdNeed: "Отметьте согласие на обработку персональных данных — без него мы не можем принять заявку.",
      bad: "Биологически активные добавки. Не являются лекарственными средствами.",
      owner: "Владелец сайта", inn: "ИНН", ogrn: "ОГРН", mail: "Почта для юридически значимых сообщений"
    },
    en: {
      cookie: "We use cookies: essential ones keep the site working and remember your language; analytics only with your consent.",
      all: "Accept all", nec: "Essential only", more: "Details",
      pd: 'I give <a href="consent.html" target="_blank" rel="noopener">consent to the processing of personal data</a> and have read the <a href="privacy.html" target="_blank" rel="noopener">privacy policy</a>',
      pdNeed: "Please tick the consent to personal data processing — we cannot accept the request without it.",
      bad: "Food supplements. Not medicinal products.",
      owner: "Site owner", inn: "INN", ogrn: "OGRN", mail: "E-mail for legal notices"
    },
    de: {
      cookie: "Wir verwenden Cookies: notwendige für den Betrieb und die Sprachwahl, Analyse nur mit Ihrer Zustimmung.",
      all: "Alle akzeptieren", nec: "Nur notwendige", more: "Mehr",
      pd: 'Ich willige in die <a href="consent.html" target="_blank" rel="noopener">Verarbeitung personenbezogener Daten</a> ein und habe die <a href="privacy.html" target="_blank" rel="noopener">Datenschutzerklärung</a> gelesen',
      pdNeed: "Bitte bestätigen Sie die Einwilligung zur Datenverarbeitung — sonst können wir die Anfrage nicht annehmen.",
      bad: "Nahrungsergänzungsmittel. Keine Arzneimittel.",
      owner: "Websitebetreiber", inn: "INN", ogrn: "OGRN", mail: "E-Mail für rechtliche Mitteilungen"
    },
    it: {
      cookie: "Usiamo i cookie: quelli necessari per il funzionamento e la lingua; quelli analitici solo con il tuo consenso.",
      all: "Accetta tutti", nec: "Solo necessari", more: "Dettagli",
      pd: 'Do il <a href="consent.html" target="_blank" rel="noopener">consenso al trattamento dei dati personali</a> e ho letto l’<a href="privacy.html" target="_blank" rel="noopener">informativa privacy</a>',
      pdNeed: "Spunta il consenso al trattamento dei dati personali: senza non possiamo accettare la richiesta.",
      bad: "Integratori alimentari. Non sono medicinali.",
      owner: "Titolare del sito", inn: "INN", ogrn: "OGRN", mail: "E-mail per comunicazioni legali"
    }
  };
  function t() { var l = (document.documentElement.lang || "ru").slice(0, 2); return T[l] || T.ru; }

  // ---------- 1. cookie ----------
  var KEY = "horbi_cookie";
  function getChoice() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  window.horbiConsent = getChoice;
  var bar = null;
  function choose(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
    if (bar) { bar.classList.remove("on"); setTimeout(function () { if (bar && bar.parentNode) bar.parentNode.removeChild(bar); bar = null; }, 400); }
    try { document.dispatchEvent(new CustomEvent("horbi:consent", { detail: v })); } catch (e) {}
  }
  function paintBar() {
    if (!bar) return;
    var x = t();
    bar.querySelector(".ck-t").textContent = x.cookie;
    bar.querySelector(".ck-more").textContent = x.more;
    bar.querySelector('[data-v="all"]').textContent = x.all;
    bar.querySelector('[data-v="necessary"]').textContent = x.nec;
  }
  if (!getChoice()) {
    bar = document.createElement("div");
    bar.className = "ck-bar";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "Cookie");
    bar.innerHTML = '<p><span class="ck-t"></span> <a class="ck-more" href="privacy.html" target="_blank" rel="noopener"></a></p>' +
      '<div class="ck-btns"><button type="button" class="ck-btn" data-v="necessary"></button><button type="button" class="ck-btn ck-main" data-v="all"></button></div>';
    bar.addEventListener("click", function (e) {
      var v = e.target && e.target.getAttribute && e.target.getAttribute("data-v");
      if (v) choose(v);
    });
    document.body.appendChild(bar);
    paintBar();
    setTimeout(function () { if (bar) bar.classList.add("on"); }, 1200);   // не мешает первому впечатлению
  }

  // ---------- 2. согласие в форме ----------
  var form = document.getElementById("contact-form");
  var box = null, msg = null;
  if (form && !form.querySelector('[name="pd_consent"]')) {
    var send = document.getElementById("contact-send");
    var lab = document.createElement("label");
    lab.className = "pd-consent";
    lab.innerHTML = '<input type="checkbox" name="pd_consent" value="yes" required> <span class="pd-t"></span>';
    msg = document.createElement("p");
    msg.className = "pd-need";
    msg.hidden = true;
    if (send && send.parentNode === form) { form.insertBefore(lab, send); form.insertBefore(msg, send); }
    else { form.appendChild(lab); form.appendChild(msg); }
    box = lab.querySelector("input");
    box.addEventListener("change", function () { if (box.checked) msg.hidden = true; });
    // срабатывает раньше обработчика app.js: без галочки заявка не уходит
    document.addEventListener("submit", function (e) {
      if (e.target !== form || box.checked) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      msg.hidden = false;
      box.focus();
    }, true);
  }

  // ---------- 3. владелец сайта в подвале ----------
  function paintOwner() {
    var foot = document.querySelector(".foot");
    if (!foot || !(OWNER.name || OWNER.address || OWNER.email)) return;
    var x = t(), el = foot.querySelector(".foot-owner");
    if (!el) { el = document.createElement("p"); el.className = "foot-owner"; foot.appendChild(el); }
    var parts = [];
    if (OWNER.name) parts.push(x.owner + ": " + OWNER.name);
    if (OWNER.inn) parts.push(x.inn + " " + OWNER.inn);
    if (OWNER.ogrn) parts.push(x.ogrn + " " + OWNER.ogrn);
    if (OWNER.address) parts.push(OWNER.address);
    el.textContent = parts.join(" · ");
    if (OWNER.email) {
      el.appendChild(document.createTextNode(" · " + x.mail + ": "));
      var a = document.createElement("a"); a.href = "mailto:" + OWNER.email; a.textContent = OWNER.email; el.appendChild(a);
    }
  }

  // ---------- 4. «не является лекарственным средством» на первом экране ----------
  var note = null, copy = document.querySelector(".hero .hero-copy");
  if (copy) { note = document.createElement("p"); note.className = "hero-bad-note"; copy.appendChild(note); }

  function paint() {
    var x = t();
    paintBar();
    var pt = form && form.querySelector(".pd-t"); if (pt) pt.innerHTML = x.pd;
    if (msg) msg.textContent = x.pdNeed;
    if (note) note.textContent = x.bad;
    paintOwner();
  }
  paint();
  new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
