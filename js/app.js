(() => {
  "use strict";

  const I18N = window.HORBI_I18N;
  const PRODUCTS = window.HORBI_PRODUCTS || [];
  const LANGS = ["en", "de", "ru", "it"];
  const WB_BRAND = "https://www.wildberries.ru/brands/312311510-horbi";
  const OZON_BRAND = "https://www.ozon.ru/category/bad-dlya-korrektsii-vesa-35174/horbi-102087142/";
  const CONTACT = "https://dluck.ru/#kontact";
  const TELEGRAM = "https://t.me/horbiorg";
  const SITE = "https://horbi.org/";
  const $ = (id) => document.getElementById(id);

  let lang = detectLang();
  if (!LANGS.includes(lang)) lang = "en";

  function detectLang() {
    try {
      const q = new URLSearchParams(location.search).get("lang");
      if (q && LANGS.includes(q.toLowerCase())) return q.toLowerCase();
    } catch (_) {}
    const stored = localStorage.getItem("horbi_lang");
    if (stored && LANGS.includes(stored)) return stored;
    const n = (navigator.language || "en").slice(0, 2).toLowerCase();
    return LANGS.includes(n) ? n : "en";
  }

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  }

  function setMeta(nameOrProp, content, attr) {
    if (!content) return;
    const a = attr || (nameOrProp.startsWith("og:") ? "property" : "name");
    let el = document.head.querySelector(`meta[${a}="${nameOrProp}"]`);
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute(a, nameOrProp);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function applySeo() {
    const title = t("seo_title");
    const desc = t("seo_description");
    const keys = t("seo_keywords");
    const locale = t("seo_og_locale") || "en_US";
    document.title = title;
    document.documentElement.lang = lang;
    setMeta("description", desc);
    setMeta("keywords", keys);
    setMeta("og:title", title, "property");
    setMeta("og:description", desc, "property");
    setMeta("og:locale", locale, "property");
    setMeta("og:url", `${SITE}?lang=${lang}`, "property");
    setMeta("twitter:title", title);
    setMeta("twitter:description", desc);
    const md = $("meta-description");
    if (md) md.setAttribute("content", desc);
    const mk = $("meta-keywords");
    if (mk) mk.setAttribute("content", keys);
    const ogt = $("og-title");
    if (ogt) ogt.setAttribute("content", title);
    const ogd = $("og-description");
    if (ogd) ogd.setAttribute("content", desc);
    const ogl = $("og-locale");
    if (ogl) ogl.setAttribute("content", locale);
    const twt = $("tw-title");
    if (twt) twt.setAttribute("content", title);
    const twd = $("tw-description");
    if (twd) twd.setAttribute("content", desc);
    // keep URL shareable with ?lang=
    try {
      const u = new URL(location.href);
      if (u.searchParams.get("lang") !== lang) {
        u.searchParams.set("lang", lang);
        history.replaceState(null, "", u.pathname + "?" + u.searchParams.toString() + u.hash);
      }
    } catch (_) {}
  }

  function productText(p) {
    return (p.i18n && (p.i18n[lang] || p.i18n.ru || p.i18n.en)) || {
      name: p.id,
      short: "",
      descriptionHtml: "",
    };
  }

  function applyStatic() {
    document.documentElement.lang = lang;
    applySeo();
    const map = {
      "nav-products": "nav_products",
      "nav-about": "nav_about",
      "nav-faq": "nav_faq",
      "nav-contact": "nav_contact",
      "nav-telegram": "nav_telegram",
      "nav-articles": "nav_articles",
      "footer-telegram-label": "footer_telegram",
      "tg-channel-kicker": "tg_kicker",
      "tg-channel-title": "tg_title",
      "tg-channel-sub": "tg_sub",
      "tg-channel-cta": "tg_cta",
      "hero-kicker": "hero_kicker",
      "hero-more": "hero_more",
      "hero-cta": "hero_cta",
      "hero-cta2": "hero_cta2",
      "hero-cta-ozon": "hero_cta_ozon",
      "sec-live-kicker": "sec_live_kicker",
      "sec-live": "section_live",
      "sec-caps-kicker": "sec_caps_kicker",
      "sec-caps": "sec_caps",
      "sec-soon": "section_soon",
      "journal-teaser-kicker": "journal_teaser_kicker",
      "journal-teaser-all": "journal_teaser_all",
      "journal-open": "journal_teaser_cta",
      "press-title": "press_title",
      "press-note": "press_note",
      "modal-close-2": "modal_close",
      "contact-title": "contact_title",
      "contact-body": "contact_body",
      "contact-reason-label": "contact_reason_label",
      "contact-reason-maker": "contact_reason_maker",
      "contact-reason-dist": "contact_reason_dist",
      "contact-name-label": "contact_name_label",
      "contact-phone-label": "contact_phone_label",
      "contact-comment-label": "contact_comment_label",
      "contact-send": "contact_send",
      "footer-text": "footer",
      "footer-privacy": "footer_privacy",
      "footer-cookies": "footer_cookies",
      "footer-disclaimer": "footer_disclaimer",
      "footer-articles": "nav_articles",
    };
    Object.entries(map).forEach(([id, key]) => {
      const el = $(id);
      if (el) el.textContent = t(key);
    });
    if (window.renderHorbiAbout) window.renderHorbiAbout(lang);
    const fa = $("footer-articles");
    if (fa) fa.href = `articles.html?lang=${lang}`;
    const fp = $("footer-privacy");
    if (fp) fp.href = `privacy.html?lang=${lang}`;
    const fc = $("footer-cookies");
    if (fc) fc.href = `cookies.html?lang=${lang}`;
    const contactLink = $("contact-link");
    if (contactLink) contactLink.href = CONTACT;
    const contactCta = $("contact-cta");
    if (contactCta) contactCta.textContent = t("contact_cta");
    const footerTg = $("footer-telegram");
    if (footerTg) footerTg.href = TELEGRAM;
    const navTg = $("nav-telegram");
    if (navTg) {
      navTg.href = TELEGRAM;
      navTg.textContent = t("nav_telegram");
    }
    const tgCard = $("tg-channel-link");
    if (tgCard) tgCard.href = TELEGRAM;
    const wbHero = $("hero-cta2");
    if (wbHero) wbHero.href = WB_BRAND;
    const ozonHero = $("hero-cta-ozon");
    if (ozonHero) ozonHero.href = OZON_BRAND;
    const heroScroll = $("hero-scroll");
    if (heroScroll) heroScroll.setAttribute("aria-label", t("section_live"));
    const modalX = $("modal-close");
    if (modalX) modalX.setAttribute("aria-label", t("modal_close"));
    const articleHref = `article.html?id=chlorophyll-green-ritual&lang=${lang}`;
    const teaserCta = $("journal-teaser-cta");
    if (teaserCta) teaserCta.href = articleHref;
    const teaserMedia = $("journal-teaser-media");
    if (teaserMedia) teaserMedia.href = articleHref;
    const teaserAll = $("journal-teaser-all");
    if (teaserAll) teaserAll.href = `articles.html?lang=${lang}`;
    const shop = $("nav-shop");
    if (shop) {
      shop.href = WB_BRAND;
      shop.textContent = t("nav_shop");
    }
    const ozonNav = $("nav-ozon");
    if (ozonNav) {
      ozonNav.href = OZON_BRAND;
      ozonNav.textContent = t("nav_ozon");
    }
    document.querySelectorAll(".lang button").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === lang);
    });
  }

  function setNavOpen(open) {
    const nav = $("site-nav");
    const toggle = $("nav-toggle");
    if (!nav || !toggle) return;
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  function closeNav() {
    setNavOpen(false);
  }

  const MEDIA_REV = "20261006jar";
  function mediaSrc(src) {
    if (!src) return "";
    return src + (src.includes("?") ? "&" : "?") + "v=" + MEDIA_REV;
  }

  function coverOf(p) {
    return mediaSrc((p.images && p.images[0]) || "");
  }

  const FLAVOR_KEYS = {
    mint: "flavor_mint",
    blackcurrant: "flavor_blackcurrant",
    passionfruit: "flavor_passionfruit",
    "forest-berries": "flavor_forest",
    raspberry: "flavor_raspberry",
  };

  function renderCards() {
    const live = PRODUCTS.filter((p) => p.status === "live");
    const soon = PRODUCTS.filter((p) => p.status === "soon");
    const liquid = live.filter((p) => p.flavorKey);
    const caps = live.filter((p) => !p.flavorKey);
    const liquidGrid = $("grid-liquid") || $("grid-live");
    if (liquidGrid) liquidGrid.innerHTML = liquid.map(cardHTML).join("");
    const capsGrid = $("grid-caps");
    const capsBlock = document.querySelector(".caps-block");
    if (capsGrid) {
      capsGrid.innerHTML = caps.map(cardHTML).join("") + capsuleGhostsHTML(capsGrid, caps.length);
      capsGrid.hidden = caps.length === 0;
    }
    if (capsBlock) capsBlock.hidden = caps.length === 0;
    const soonGrid = $("grid-soon");
    const soonSec = document.querySelector(".section-soon");
    if (soonGrid) soonGrid.innerHTML = soon.map(cardHTML).join("");
    if (soonSec) soonSec.hidden = soon.length === 0;
    document.querySelectorAll(".card[data-id]").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        openProduct(card.dataset.id);
      });
      card.addEventListener("keydown", (e) => {
        if (e.target.closest("a")) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openProduct(card.dataset.id);
        }
      });
    });
    renderFlavorRail();
    scheduleCapsuleGhosts();
  }

  function gridColumns(grid) {
    const cols = getComputedStyle(grid).gridTemplateColumns;
    if (!cols || cols === "none") return 1;
    return cols.split(" ").filter((part) => part && part !== "0px").length || 1;
  }

  function capsuleGhostsHTML(grid, count) {
    const cols = gridColumns(grid);
    const rest = count % cols;
    const need = rest === 0 ? 0 : cols - rest;
    if (!need) return "";
    let html = "";
    for (let i = 0; i < need; i++) {
      const fade = (0.66 * (1 - i / need)).toFixed(2);
      html += `<article class="card card-capsule card-soon-ghost" style="--ghost:${fade}" aria-hidden="true"><div class="card-media"><span class="soon-ghost-word">${esc(t("soon_badge"))}</span></div></article>`;
    }
    return html;
  }

  let ghostTimer = 0;
  function scheduleCapsuleGhosts() {
    window.clearTimeout(ghostTimer);
    ghostTimer = window.setTimeout(refitCapsuleGhosts, 80);
  }

  function refitCapsuleGhosts() {
    const grid = $("grid-caps");
    if (!grid || grid.hidden) return;
    const real = grid.querySelectorAll(".card:not(.card-soon-ghost)").length;
    grid.querySelectorAll(".card-soon-ghost").forEach((el) => el.remove());
    grid.insertAdjacentHTML("beforeend", capsuleGhostsHTML(grid, real));
  }

  const HERO_CAP_KEYS = {
    "soon-magnesium-chelate": "hero_chelate",
    "soon-inositol": "hero_inositol",
    "soon-collagen": "hero_collagen",
    "soon-magnesium-citrate": "hero_citrate",
    "soon-testobooster": "hero_testo",
    "soon-arginine": "hero_arg",
    "soon-taurine": "hero_tau",
    "soon-zinc": "hero_zinc",
    "soon-d3-k2": "hero_d3k2",
    "soon-b-complex": "hero_bcomp",
    "soon-glucosamine": "hero_joint",
  };
  const HERO_DWELL = 4000;
  let heroIndex = 0;
  let heroTimer = 0;
  let heroHold = null;
  let heroStarted = false;
  let heroToken = 0;

  function heroLoop() {
    const chloro = {
      id: "chlorophyll",
      rail: "smorodina",
      title: t("hero_chlorophyll"),
      sub: t("hero_sub"),
      src: "media/web/smorodina/00.jpg",
      alt: t("hero_chlorophyll"),
    };
    const caps = PRODUCTS.filter((p) => p.status === "live" && !p.flavorKey).map((p) => {
      const tx = productText(p);
      return {
        id: p.id,
        title: t(HERO_CAP_KEYS[p.id] || "sec_caps"),
        sub: tx.short || tx.name,
        src: coverOf(p),
        alt: tx.name,
      };
    });
    return [chloro, ...caps];
  }

  function slideForProduct(p) {
    const tx = productText(p);
    if (p.flavorKey) {
      return {
        id: p.id,
        title: t(FLAVOR_KEYS[p.flavorKey] || "hero_chlorophyll"),
        sub: tx.short || tx.name,
        src: coverOf(p),
        alt: tx.name,
      };
    }
    return {
      id: p.id,
      title: t(HERO_CAP_KEYS[p.id] || "sec_caps"),
      sub: tx.short || tx.name,
      src: coverOf(p),
      alt: tx.name,
    };
  }

  function currentHeroSlide() {
    if (heroHold) return heroHold;
    const slides = heroLoop();
    return slides[heroIndex % slides.length];
  }

  function markHeroRail(id) {
    document.querySelectorAll("#flavor-rail a[data-open]").forEach((a) => {
      const on = a.dataset.open === id;
      a.classList.toggle("is-on", on);
      if (!on) {
        a.removeAttribute("aria-current");
        return;
      }
      a.setAttribute("aria-current", "true");
      const row = a.parentElement;
      if (row && row.scrollWidth > row.clientWidth + 8) {
        const aRect = a.getBoundingClientRect();
        const rRect = row.getBoundingClientRect();
        const delta = aRect.left + aRect.width / 2 - (rRect.left + rRect.width / 2);
        row.scrollBy({ left: delta, behavior: "smooth" });
      }
    });
  }

  function paintHero(slide, animate) {
    const title = $("hero-title");
    const sub = $("hero-sub");
    const photo = $("hero-photo");
    if (!photo || !slide) return;
    if (!title || !sub) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const apply = () => {
      title.textContent = slide.title;
      title.classList.toggle("is-long", slide.title.length > 18);
      sub.textContent = slide.sub;
      photo.src = slide.src;
      photo.alt = slide.alt;
      markHeroRail(slide.rail || slide.id);
    };
    heroToken += 1;
    const token = heroToken;
    if (!animate || reduce) {
      title.classList.remove("is-out");
      sub.classList.remove("is-out");
      photo.classList.remove("is-out");
      apply();
      return;
    }
    const preload = new Image();
    preload.src = slide.src;
    title.classList.add("is-out");
    sub.classList.add("is-out");
    photo.classList.add("is-out");
    window.setTimeout(() => {
      if (token !== heroToken) return;
      apply();
      requestAnimationFrame(() => {
        title.classList.remove("is-out");
        sub.classList.remove("is-out");
        photo.classList.remove("is-out");
      });
    }, 420);
  }

  function armHero() {
    window.clearTimeout(heroTimer);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    heroTimer = window.setTimeout(() => {
      heroHold = null;
      const slides = heroLoop();
      heroIndex = (heroIndex + 1) % slides.length;
      paintHero(slides[heroIndex], true);
      armHero();
    }, HERO_DWELL);
  }

  function showHeroProduct(p) {
    if (!p) return;
    if (p.flavorKey) {
      heroHold = slideForProduct(p);
      paintHero(heroHold, true);
    } else {
      heroHold = null;
      const slides = heroLoop();
      const idx = slides.findIndex((s) => s.id === p.id);
      if (idx >= 0) heroIndex = idx;
      paintHero(slides[heroIndex] || slideForProduct(p), true);
    }
    armHero();
  }

  function startHero() {
    if (!$("hero-photo")) return;
    paintHero(currentHeroSlide(), false);
    if (heroStarted) return;
    heroStarted = true;
    const hero = document.querySelector(".hero");
    if (hero) {
      hero.addEventListener("pointerenter", (e) => {
        if (e.pointerType === "mouse") window.clearTimeout(heroTimer);
      });
      hero.addEventListener("pointerleave", (e) => {
        if (e.pointerType === "mouse") armHero();
      });
    }
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) window.clearTimeout(heroTimer);
      else armHero();
    });
    armHero();
  }

  function renderFlavorRail() {
    const rail = $("flavor-rail");
    if (!rail) return;
    rail.setAttribute("aria-label", t("rail_aria"));
    const liquids = PRODUCTS.filter((p) => p.flavorKey && p.status === "live");
    const caps = PRODUCTS.filter((p) => !p.flavorKey && p.status === "live");
    const links = (list, offset) =>
      list
        .map((p, i) => {
          const label = p.flavorKey
            ? t(FLAVOR_KEYS[p.flavorKey] || "card_open")
            : t(HERO_CAP_KEYS[p.id] || "sec_caps");
          return `<a href="#products" data-open="${esc(p.id)}">${esc(label)}</a>`;
        })
        .join("");
    const row = (label, html) =>
      `<div class="rail-row"><span class="rail-label">${esc(label)}</span><div class="rail-links">${html}</div></div>`;
    rail.innerHTML =
      row(t("rail_tastes"), links(liquids, 0)) + row(t("rail_caps"), links(caps, liquids.length));
    rail.querySelectorAll("[data-open]").forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        const id = a.dataset.open;
        document.querySelectorAll("#flavor-rail a[data-open]").forEach((link) => {
          link.classList.toggle("is-on", link === a);
        });
        const card = document.querySelector(`.card[data-id="${CSS.escape(id)}"]`);
        if (card) {
          card.scrollIntoView({ behavior: "smooth", block: "center" });
          card.classList.remove("is-pulse");
          void card.offsetWidth;
          card.classList.add("is-pulse");
          window.setTimeout(() => card.classList.remove("is-pulse"), 1800);
        } else {
          $("products")?.scrollIntoView({ behavior: "smooth" });
        }
        openProduct(id);
      });
    });
  }

  function shopLinksHTML(p) {
    if (p.status !== "live") return "";
    const bits = [];
    if (p.wb) {
      bits.push(
        `<a class="card-shop" href="${esc(p.wb)}" target="_blank" rel="noopener">${esc(t("nav_shop"))}</a>`
      );
    }
    if (p.ozon) {
      bits.push(
        `<a class="card-shop" href="${esc(p.ozon)}" target="_blank" rel="noopener">${esc(t("nav_ozon"))}</a>`
      );
    }
    if (!bits.length) return "";
    return `<div class="card-shops">${bits.join("")}</div>`;
  }

  function cardHTML(p) {
    const tx = productText(p);
    const cover = coverOf(p);
    const soon = p.status === "soon";
    const flavorName = p.flavorKey ? t(FLAVOR_KEYS[p.flavorKey] || "card_open") : "";
    const heading = flavorName || tx.name;
    // Live products with photos: only <img>. Never render «фото скоро» over real images.
    // Soon products without photos: placeholder badge only.
    let media;
    if (cover) {
      media = `<img class="card-img" src="${esc(cover)}" alt="${esc(tx.name)}" loading="lazy" decoding="async" width="600" height="750" />`;
    } else if (soon) {
      media = `<div class="ph"><span class="soon-big">${esc(t("soon_badge"))}</span><span>${esc(tx.name)}</span></div>`;
    } else {
      media = `<div class="ph"><span class="soon-big">${esc(t("soon_badge"))}</span></div>`;
    }
    return `
      <article class="card ${p.flavorKey ? "card-liquid" : "card-capsule"} ${soon ? "soon" : ""}" data-id="${esc(p.id)}">
        <div class="card-media">
          ${soon ? `<span class="badge">${esc(t("soon_badge"))}</span>` : ""}
          ${media}
        </div>
        <div class="card-body">
          ${p.sku ? `<div class="card-sku">${esc(p.sku)}</div>` : ""}
          <h3>${esc(heading)}</h3>
          <p>${esc(tx.short || tx.name)}</p>
          ${shopLinksHTML(p)}
          <div class="more">${esc(soon ? t("soon_badge") : t("card_open"))}</div>
        </div>
      </article>`;
  }

  let galleryImages = [];
  let galleryIndex = 0;
  const swipeBoundEls = new WeakSet();
  let lightboxOpen = false;

  function isLightboxOpen() {
    return lightboxOpen && $("lightbox")?.classList.contains("open");
  }

  function openProduct(id) {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p) return;
    const tx = productText(p);
    $("sheet-name").textContent = tx.name;
    $("sheet-desc").innerHTML =
      tx.descriptionHtml || `<p class="lead">${esc(tx.short || "")}</p>`;
    $("sheet-sku").textContent = p.sku || "HÖRBI";

    const wb = $("sheet-wb");
    if (p.status === "live") {
      wb.href = p.wb || WB_BRAND;
      wb.hidden = false;
      wb.textContent = t("modal_wb");
    } else {
      wb.hidden = true;
    }
    const ozon = $("sheet-ozon");
    if (ozon) {
      if (p.status === "live" && p.ozon) {
        ozon.href = p.ozon;
        ozon.hidden = false;
        ozon.textContent = t("modal_ozon");
      } else {
        ozon.hidden = true;
        ozon.removeAttribute("href");
      }
    }

    galleryImages = (p.images || []).filter(Boolean).map(mediaSrc);
    galleryIndex = 0;
    const main = $("sheet-main");
    const thumbs = $("sheet-thumbs");
    if (!galleryImages.length) {
      main.innerHTML = `<div class="ph"><span class="soon-big">${esc(t("soon_badge"))}</span></div>`;
      thumbs.innerHTML = "";
      thumbs.hidden = true;
      updateGalleryChrome();
    } else {
      thumbs.hidden = galleryImages.length < 2;
      renderThumbs();
      showGalleryAt(0, false);
      bindSwipeSurface(main, {
        getImg: () => main.querySelector("img.sheet-photo"),
        onTap: () => openLightbox(),
      });
    }

    $("overlay").classList.add("open");
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflowX = "hidden";
  }

  function renderThumbs() {
    const thumbs = $("sheet-thumbs");
    if (!thumbs) return;
    thumbs.innerHTML = galleryImages
      .map(
        (src, i) =>
          `<button type="button" class="${i === galleryIndex ? "active" : ""}" data-index="${i}" data-src="${esc(src)}"><img src="${esc(src)}" alt="" loading="lazy" decoding="async" width="112" height="112" /></button>`
      )
      .join("");
    thumbs.querySelectorAll("button").forEach((b) => {
      b.addEventListener("click", () => {
        showGalleryAt(Number(b.dataset.index), true);
      });
    });
  }

  function updateGalleryChrome() {
    const main = $("sheet-main");
    if (!main) return;
    let prev = main.querySelector(".sheet-nav.prev");
    let next = main.querySelector(".sheet-nav.next");
    let counter = main.querySelector(".sheet-counter");
    const multi = galleryImages.length > 1;

    if (multi) {
      if (!prev) {
        prev = document.createElement("button");
        prev.type = "button";
        prev.className = "sheet-nav prev";
        prev.setAttribute("aria-label", "Previous photo");
        prev.textContent = "‹";
        prev.addEventListener("click", (e) => {
          e.stopPropagation();
          showGalleryAt(galleryIndex - 1, true);
        });
        main.appendChild(prev);
      }
      if (!next) {
        next = document.createElement("button");
        next.type = "button";
        next.className = "sheet-nav next";
        next.setAttribute("aria-label", "Next photo");
        next.textContent = "›";
        next.addEventListener("click", (e) => {
          e.stopPropagation();
          showGalleryAt(galleryIndex + 1, true);
        });
        main.appendChild(next);
      }
      if (!counter) {
        counter = document.createElement("div");
        counter.className = "sheet-counter";
        main.appendChild(counter);
      }
      prev.hidden = false;
      next.hidden = false;
      counter.hidden = false;
      counter.textContent = `${galleryIndex + 1} / ${galleryImages.length}`;
    } else {
      if (prev) prev.hidden = true;
      if (next) next.hidden = true;
      if (counter) counter.hidden = true;
    }

    // lightbox chrome
    const lbPrev = $("lightbox-prev");
    const lbNext = $("lightbox-next");
    const lbCount = $("lightbox-counter");
    if (lbPrev) lbPrev.hidden = !multi;
    if (lbNext) lbNext.hidden = !multi;
    if (lbCount) {
      lbCount.hidden = !multi;
      if (multi) lbCount.textContent = `${galleryIndex + 1} / ${galleryImages.length}`;
    }
  }

  function setImgSrc(img, src, animate) {
    if (!img) return;
    if (animate) {
      img.style.opacity = "0.35";
      img.style.transform = "scale(0.985)";
      requestAnimationFrame(() => {
        img.src = src;
        const done = () => {
          img.style.opacity = "1";
          img.style.transform = "scale(1)";
        };
        img.onload = done;
        if (img.complete) done();
      });
    } else {
      img.src = src;
      img.style.opacity = "1";
      img.style.transform = "scale(1)";
    }
  }

  function showGalleryAt(index, animate) {
    if (!galleryImages.length) return;
    const n = galleryImages.length;
    galleryIndex = ((index % n) + n) % n;
    const src = galleryImages[galleryIndex];
    const main = $("sheet-main");
    if (main) {
      let img = main.querySelector("img.sheet-photo");
      if (!img) {
        main.querySelectorAll(".ph, img.sheet-photo").forEach((el) => el.remove());
        img = document.createElement("img");
        img.className = "sheet-photo";
        img.alt = "";
        img.decoding = "async";
        img.title = "Click to enlarge";
        main.insertBefore(img, main.firstChild);
      }
      setImgSrc(img, src, animate);
    }

    const lbImg = $("lightbox-img");
    if (lbImg && isLightboxOpen()) {
      setImgSrc(lbImg, src, animate);
    }

    const thumbs = $("sheet-thumbs");
    if (thumbs) {
      thumbs.querySelectorAll("button").forEach((b, i) => {
        b.classList.toggle("active", i === galleryIndex);
      });
      const active = thumbs.querySelector("button.active");
      if (active && active.scrollIntoView) {
        active.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    }
    updateGalleryChrome();
  }

  /**
   * Swipe left/right + tap (no drag) on a surface.
   * opts.getImg() — image to translate during drag
   * opts.onTap() — short click without swipe
   */
  function bindSwipeSurface(el, opts) {
    if (!el || swipeBoundEls.has(el)) return;
    swipeBoundEls.add(el);

    let startX = 0;
    let startY = 0;
    let dx = 0;
    let dy = 0;
    let tracking = false;
    let locked = null; // "h" | "v"
    let moved = false;

    const point = (e) => {
      if (e.touches && e.touches[0]) return { x: e.touches[0].clientX, y: e.touches[0].clientY };
      return { x: e.clientX, y: e.clientY };
    };

    const onStart = (e) => {
      if (e.target.closest && e.target.closest(".sheet-nav, .lightbox-nav, .lightbox-close, .x")) return;
      const p = point(e);
      startX = p.x;
      startY = p.y;
      dx = 0;
      dy = 0;
      tracking = true;
      locked = null;
      moved = false;
      el.classList.add("is-swiping");
    };

    const onMove = (e) => {
      if (!tracking) return;
      const p = point(e);
      dx = p.x - startX;
      dy = p.y - startY;
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) moved = true;
      if (!locked) {
        if (Math.abs(dx) > 8 || Math.abs(dy) > 8) {
          locked = Math.abs(dx) > Math.abs(dy) ? "h" : "v";
        }
      }
      if (locked === "h" && galleryImages.length > 1) {
        if (e.cancelable) e.preventDefault();
        const img = opts.getImg && opts.getImg();
        if (img) {
          img.style.transform = `translateX(${dx * 0.35}px)`;
          img.style.opacity = String(Math.max(0.45, 1 - Math.abs(dx) / 420));
        }
      }
    };

    const onEnd = () => {
      if (!tracking) return;
      tracking = false;
      el.classList.remove("is-swiping");
      const img = opts.getImg && opts.getImg();
      if (img) {
        img.style.transform = "";
        img.style.opacity = "1";
      }
      if (locked === "h" && galleryImages.length > 1 && Math.abs(dx) > 48) {
        if (dx < 0) showGalleryAt(galleryIndex + 1, true);
        else showGalleryAt(galleryIndex - 1, true);
      } else if (!moved && opts.onTap) {
        opts.onTap();
      }
      locked = null;
      dx = 0;
      dy = 0;
      moved = false;
    };

    el.addEventListener("touchstart", onStart, { passive: true });
    el.addEventListener("touchmove", onMove, { passive: false });
    el.addEventListener("touchend", onEnd);
    el.addEventListener("touchcancel", onEnd);
    el.addEventListener("mousedown", onStart);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onEnd);
  }

  function openLightbox() {
    if (!galleryImages.length) return;
    const lb = $("lightbox");
    const lbImg = $("lightbox-img");
    const stage = $("lightbox-stage");
    if (!lb || !lbImg) return;
    lightboxOpen = true;
    lb.hidden = false;
    // force reflow then open for fade
    void lb.offsetWidth;
    lb.classList.add("open");
    lbImg.src = galleryImages[galleryIndex];
    lbImg.style.opacity = "1";
    lbImg.style.transform = "scale(1)";
    updateGalleryChrome();
    if (stage) {
      bindSwipeSurface(stage, {
        getImg: () => $("lightbox-img"),
        onTap: () => {}, // tap on dim area handled separately; image tap does nothing
      });
    }
  }

  function closeLightbox() {
    const lb = $("lightbox");
    if (!lb) return;
    lightboxOpen = false;
    lb.classList.remove("open");
    setTimeout(() => {
      if (!lightboxOpen) lb.hidden = true;
    }, 220);
  }

  function closeModal() {
    closeLightbox();
    $("overlay").classList.remove("open");
    document.body.style.overflow = "";
    document.documentElement.style.overflowX = "";
  }

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  document.querySelectorAll(".lang button").forEach((b) => {
    b.addEventListener("click", () => {
      lang = b.dataset.lang;
      localStorage.setItem("horbi_lang", lang);
      applyStatic();
      renderCards();
      renderJournal();
      paintHero(currentHeroSlide(), false);
    });
  });

  // mobile hamburger menu
  $("nav-toggle")?.addEventListener("click", () => {
    const nav = $("site-nav");
    setNavOpen(!nav?.classList.contains("is-open"));
  });
  document.querySelectorAll("#nav-panel a").forEach((a) => {
    a.addEventListener("click", () => closeNav());
  });
  document.addEventListener("click", (e) => {
    const nav = $("site-nav");
    if (!nav?.classList.contains("is-open")) return;
    if (!nav.contains(e.target)) closeNav();
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 900) closeNav();
  });

  $("modal-close")?.addEventListener("click", closeModal);
  $("modal-close-2")?.addEventListener("click", closeModal);
  $("overlay")?.addEventListener("click", (e) => {
    if (e.target === $("overlay")) closeModal();
  });

  $("lightbox-close")?.addEventListener("click", (e) => {
    e.stopPropagation();
    closeLightbox();
  });
  $("lightbox-prev")?.addEventListener("click", (e) => {
    e.stopPropagation();
    showGalleryAt(galleryIndex - 1, true);
  });
  $("lightbox-next")?.addEventListener("click", (e) => {
    e.stopPropagation();
    showGalleryAt(galleryIndex + 1, true);
  });
  $("lightbox")?.addEventListener("click", (e) => {
    // click dark background (not stage/nav) closes lightbox
    if (e.target === $("lightbox")) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (isLightboxOpen()) {
        closeLightbox();
        return;
      }
      closeModal();
      closeNav();
      return;
    }
    if (!$("overlay")?.classList.contains("open") && !isLightboxOpen()) return;
    if (galleryImages.length < 2) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      showGalleryAt(galleryIndex - 1, true);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      showGalleryAt(galleryIndex + 1, true);
    }
  });

  // hero + catalog background videos
  ["hero-video", "catalog-video"].forEach((id) => {
    const v = $(id);
    if (!v) return;
    v.muted = true;
    v.playsInline = true;
    v.setAttribute("playsinline", "");
    v.setAttribute("muted", "");
    const tryPlay = () => v.play().catch(() => {});
    tryPlay();
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) tryPlay();
    });
  });

  const siteNav = $("site-nav");
  if (siteNav) {
    const onScroll = () => siteNav.classList.toggle("is-scrolled", window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }
  window.addEventListener("resize", scheduleCapsuleGhosts);

  let journalIndex = 0;
  let journalTimer = 0;
  let journalReady = false;

  function journalList() {
    const data = window.HORBI_ARTICLES;
    const list = (data && data.articles) || [];
    return [...list].sort((a, b) => String(b.published || "").localeCompare(String(a.published || "")));
  }

  function journalText(article) {
    const bag = article.i18n || {};
    return bag[lang] || bag.ru || bag.en || {};
  }

  function journalTopic(kicker) {
    return String(kicker || "")
      .replace(/^(журнал|journal)\s*[·•|-]\s*/i, "")
      .trim();
  }

  function journalCover(article) {
    return article.cover || article.images?.hero || "";
  }

  function renderJournal() {
    const list = journalList();
    const title = $("journal-slide-title");
    if (!title || !list.length) return;
    journalIndex = (journalIndex + list.length) % list.length;
    const article = list[journalIndex];
    const atx = journalText(article);
    const kick = $("journal-slide-kicker");
    const lead = $("journal-slide-lead");
    const img = $("journal-slide-img");
    if (kick) kick.textContent = journalTopic(atx.kicker);
    title.textContent = atx.title || article.id;
    if (lead) lead.textContent = atx.lead || "";
    if (img) {
      img.src = journalCover(article);
      img.alt = atx.title || "";
    }
    const dots = $("journal-dots");
    if (dots) {
      dots.innerHTML = list
        .map((_, i) => `<button type="button" class="journal-dot${i === journalIndex ? " is-on" : ""}" data-journal="${i}" aria-label="${i + 1}"></button>`)
        .join("");
    }
    if ($("journal-overlay")?.classList.contains("is-open")) fillJournalOverlay();
  }

  function stepJournal(dir) {
    const list = journalList();
    if (!list.length) return;
    journalIndex = (journalIndex + dir + list.length) % list.length;
    renderJournal();
  }

  function fillJournalOverlay() {
    const list = journalList();
    const article = list[journalIndex];
    const body = $("journal-overlay-body");
    if (!article || !body) return;
    const atx = journalText(article);
    const sections = (atx.sections || [])
      .map((s) => `<section><h3>${esc(s.h)}</h3>${s.html || ""}</section>`)
      .join("");
    const sources = (article.sources || [])
      .map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title || s.url)}</a>`)
      .join("");
    body.innerHTML = `
      <img class="journal-overlay-photo" src="${esc(journalCover(article))}" alt="">
      <p class="journal-slide-kicker">${esc(journalTopic(atx.kicker))}</p>
      <h2 id="journal-overlay-title">${esc(atx.title || article.id)}</h2>
      <p class="journal-overlay-lead">${esc(atx.lead || "")}</p>
      <div class="journal-overlay-copy">${sections}</div>
      ${sources ? `<div class="journal-overlay-sources">${sources}</div>` : ""}`;
    const dots = $("journal-overlay-dots");
    if (dots) {
      dots.innerHTML = list
        .map((_, i) => `<button type="button" class="journal-dot${i === journalIndex ? " is-on" : ""}" data-journal="${i}" aria-label="${i + 1}"></button>`)
        .join("");
    }
  }

  function openJournal(index) {
    if (typeof index === "number") journalIndex = index;
    const box = $("journal-overlay");
    if (!box) return;
    fillJournalOverlay();
    box.hidden = false;
    box.classList.add("is-open");
    document.body.style.overflow = "hidden";
    window.clearInterval(journalTimer);
  }

  function closeJournal() {
    const box = $("journal-overlay");
    if (!box) return;
    box.classList.remove("is-open");
    box.hidden = true;
    document.body.style.overflow = "";
    armJournal();
  }

  function armJournal() {
    window.clearInterval(journalTimer);
    if (!$("journal-slide")) return;
    journalTimer = window.setInterval(() => {
      if ($("journal-overlay")?.classList.contains("is-open")) return;
      stepJournal(1);
    }, 7000);
  }

  function initJournal() {
    if (journalReady || !$("journal-slide")) return;
    journalReady = true;
    $("journal-open")?.addEventListener("click", () => openJournal());
    $("journal-photo")?.addEventListener("click", () => openJournal());
    $("journal-prev")?.addEventListener("click", () => { stepJournal(-1); armJournal(); });
    $("journal-next")?.addEventListener("click", () => { stepJournal(1); armJournal(); });
    $("journal-overlay-prev")?.addEventListener("click", () => stepJournal(-1));
    $("journal-overlay-next")?.addEventListener("click", () => stepJournal(1));
    $("journal-overlay-close")?.addEventListener("click", closeJournal);
    $("journal-overlay-backdrop")?.addEventListener("click", closeJournal);
    document.addEventListener("click", (e) => {
      const dot = e.target.closest("[data-journal]");
      if (!dot) return;
      journalIndex = Number(dot.dataset.journal) || 0;
      renderJournal();
      armJournal();
    });
    document.addEventListener("keydown", (e) => {
      const open = $("journal-overlay")?.classList.contains("is-open");
      if (!open) return;
      if (e.key === "Escape") closeJournal();
      if (e.key === "ArrowRight") stepJournal(1);
      if (e.key === "ArrowLeft") stepJournal(-1);
    });
    const stage = $("journal");
    if (stage) {
      stage.addEventListener("mouseenter", () => window.clearInterval(journalTimer));
      stage.addEventListener("mouseleave", armJournal);
    }
    renderJournal();
    armJournal();
  }

  const DLUCK_REASONS = {
    maker: "Сотрудничество (вы производитель и хотите чтобы мы стали вашим дистрибьютором).",
    distributor: "Сотрудничество (вы дистрибьютор и хотите чтобы мы стали вашим партнером).",
  };
  const contactForm = $("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const status = $("contact-status");
      const send = $("contact-send");
      const data = new FormData(contactForm);
      const reason = DLUCK_REASONS[data.get("reason")];
      const name = String(data.get("name") || "").trim();
      const phone = String(data.get("phone") || "").trim();
      const comment = String(data.get("comment") || "").trim();
      if (!reason || !name || !phone) return;
      const body = new URLSearchParams();
      body.set("formid", "288180310");
      body.append("formservices[]", "231d507e60fd274f33829725ef10ba66");
      body.append("formservices[]", "c9cbbb4bb461c4199930b64b013b63b2");
      body.set("Выберите причину контакта", reason);
      body.set("Name", name);
      body.set("Phone", phone);
      body.set("Textarea", "Заявка с сайта horbi.org");
      body.set("Textarea_2", comment ? `Сайт horbi.org\n${comment}` : "Сайт horbi.org");
      if (send) send.disabled = true;
      try {
        const res = await fetch("https://forms.tildacdn.com/procces/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body,
        });
        const json = await res.json().catch(() => ({}));
        const ok = res.ok && json && json.message === "OK";
        if (status) {
          status.hidden = false;
          status.textContent = t(ok ? "contact_ok" : "contact_err");
        }
        if (ok) contactForm.reset();
      } catch (_) {
        if (status) {
          status.hidden = false;
          status.textContent = t("contact_err");
        }
      } finally {
        if (send) send.disabled = false;
      }
    });
  }

  const faqList = $("faq-list");
  if (faqList) {
    faqList.addEventListener("toggle", (e) => {
      const item = e.target;
      if (!item || item.tagName !== "DETAILS" || !item.open) return;
      faqList.querySelectorAll("details[open]").forEach((other) => {
        if (other !== item) other.open = false;
      });
    }, true);
  }

  applyStatic();
  renderCards();
  initJournal();
  startHero();
})();
