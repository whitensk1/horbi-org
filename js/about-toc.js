/*
 * HÖRBI — «О бренде» с оглавлением (Claude, 2026-12-02).
 * Слева оглавление, справа крупно текст выбранного блока. Тексты не меняются:
 * берутся из #about-copy (их туда пишет about-copy.js) и только раскладываются по блокам.
 * Весь текст остаётся в HTML (неактивные блоки просто скрыты стилями) — для поиска это важно.
 * Подключать после js/about-copy.js и js/app.js. Стили — в css/claude-polish.css.
 */
(function () {
  "use strict";
  var host = document.getElementById("about-copy");
  if (!host) return;

  // логотип-«медальон», чуть выступает над синей карточкой и иногда поблёскивает (стили — claude-polish.css)
  var about = document.getElementById("about");
  if (about && !about.querySelector(".ab-badge")) {
    var badge = document.createElement("div");
    badge.className = "ab-badge";
    badge.setAttribute("aria-hidden", "true");
    badge.innerHTML = '<img src="media/brand/logo.svg" alt="" width="132" height="40" loading="lazy" decoding="async">';
    about.insertBefore(badge, about.firstChild);
  }

  var FIRST = { ru: "Коротко о бренде", en: "In short", de: "Kurz gesagt", it: "In breve" };
  function lang() { return (document.documentElement.lang || "ru").slice(0, 2); }

  var building = false, current = 0;

  function build() {
    if (building) return;
    var nodes = Array.prototype.slice.call(host.children);
    if (!nodes.length || host.querySelector(".ab-wrap")) return;
    building = true;

    // режем поток на блоки по <h3>; хвост (.about-signoff, .about-note) остаётся под блоками
    var groups = [{ title: FIRST[lang()] || FIRST.ru, nodes: [] }], tail = [];
    nodes.forEach(function (n) {
      if (n.classList && (n.classList.contains("about-signoff") || n.classList.contains("about-note"))) { tail.push(n); return; }
      if (n.tagName === "H3") { groups.push({ title: n.textContent, head: n, nodes: [] }); return; }
      groups[groups.length - 1].nodes.push(n);
    });

    var wrap = document.createElement("div");
    wrap.className = "ab-wrap";
    var toc = document.createElement("nav");
    toc.className = "ab-toc";
    toc.setAttribute("aria-label", document.getElementById("about-title") ? document.getElementById("about-title").textContent : "About");
    var panels = document.createElement("div");
    panels.className = "ab-panels";

    groups.forEach(function (g, k) {
      var id = "about-part-" + k;
      var b = document.createElement("button");
      b.type = "button";
      b.className = "ab-tab";
      b.id = id + "-tab";
      b.setAttribute("aria-controls", id);
      b.textContent = g.title;
      b.addEventListener("click", function () { show(k, true); });
      toc.appendChild(b);

      var p = document.createElement("section");
      p.className = "ab-panel";
      p.id = id;
      p.setAttribute("aria-labelledby", id + "-tab");
      var h = g.head || document.createElement("h3");
      if (!g.head) { h.textContent = g.title; h.className = "ab-h-lead"; }
      p.appendChild(h);
      g.nodes.forEach(function (n) { p.appendChild(n); });
      panels.appendChild(p);
    });

    wrap.appendChild(toc);
    wrap.appendChild(panels);
    host.appendChild(wrap);
    tail.forEach(function (n) { host.appendChild(n); });
    host.classList.add("ab-on");
    show(Math.min(current, groups.length - 1), false);
    building = false;
  }

  function show(k, focus) {
    current = k;
    var tabs = host.querySelectorAll(".ab-tab"), panels = host.querySelectorAll(".ab-panel");
    for (var i = 0; i < tabs.length; i++) {
      var on = i === k;
      tabs[i].classList.toggle("on", on);
      tabs[i].setAttribute("aria-current", on ? "true" : "false");
      panels[i].classList.toggle("on", on);
    }
    if (focus && window.matchMedia("(max-width: 800px)").matches) {
      tabs[k].scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
  }

  // about-copy.js перерисовывает текст при смене языка — раскладываем заново
  new MutationObserver(function () { if (!building) build(); }).observe(host, { childList: true });
  build();
})();
