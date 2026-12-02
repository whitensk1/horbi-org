/*
 * HÖRBI — журнал на главной: фон справа подстраивается под фото статьи (Claude, 2026-12-02).
 * Берём цвет краёв текущей картинки (#journal-slide-img) и плавно красим в него правую часть блока.
 * Светлая банка — светлый фон, тёмное фото — тёмный фон; фото по краям растворяется в нём.
 * Подключать после js/app.js. Стили — в css/claude-polish.css (.jt-glow, .jt-dark).
 */
(function () {
  "use strict";
  var img = document.getElementById("journal-slide-img");
  var stage = document.getElementById("journal");
  if (!img || !stage) return;

  var glow = document.createElement("div");
  glow.className = "jt-glow";
  glow.setAttribute("aria-hidden", "true");
  stage.insertBefore(glow, stage.firstChild);
  stage.classList.add("jt-on");

  var cv = document.createElement("canvas");
  cv.width = cv.height = 12;
  var g = cv.getContext("2d", { willReadFrequently: true });

  function tone() {
    if (!img.complete || !img.naturalWidth) return;
    try {
      g.clearRect(0, 0, 12, 12);
      g.drawImage(img, 0, 0, 12, 12);
      var d = g.getImageData(0, 0, 12, 12).data, r = 0, gg = 0, b = 0, n = 0;
      for (var y = 0; y < 12; y++) for (var x = 0; x < 12; x++) {
        if (x > 1 && x < 10 && y > 1 && y < 10) continue;      // только рамка снимка
        var o = (y * 12 + x) * 4; r += d[o]; gg += d[o + 1]; b += d[o + 2]; n++;
      }
      r /= n; gg /= n; b /= n;
      stage.style.setProperty("--jt", "rgb(" + (r | 0) + "," + (gg | 0) + "," + (b | 0) + ")");
      var lum = (0.2126 * r + 0.7152 * gg + 0.0722 * b) / 255;
      stage.classList.toggle("jt-dark", lum < 0.5);
    } catch (e) { /* картинка с чужого сайта — оставляем фон как есть */ }
  }
  img.addEventListener("load", tone);
  new MutationObserver(tone).observe(img, { attributes: true, attributeFilter: ["src"] });
  tone();
})();
