/**
 * HÖRBI Journal — шесть новых баночных формул (Claude, 2026-12-02):
 * L-аргинин, L-таурин, цинка пиколинат, D3 + K2, комплекс B1–B12, глюкозамин + хондроитин + MSM.
 * Подключать после articles-capsules.js и перед articles-app.js (на article.html, articles.html и index.html — там же, где articles-capsules.js).
 * Цифры доз — из таблиц состава на этикетках HÖRBI (как в products.js). Без лечебных обещаний: это БАД, не лекарство.
 */
(function () {
  "use strict";

  var data = window.HORBI_ARTICLES;
  if (!data || !data.categories || !data.articles) return;

  var note = function (en, ru, de, it) { return { en: en, ru: ru, de: de || en, it: it || en }; };
  var A = function (href, text) { return '<a href="' + href + '" target="_blank" rel="noopener">' + text + "</a>"; };

  var SRC = {
    hathcock: {
      id: "shao-hathcock-2008",
      label: "Regul Toxicol Pharmacol",
      title: "Shao A., Hathcock J.N. Risk assessment for the amino acids taurine, L-glutamine and L-arginine (2008)",
      url: "https://pubmed.ncbi.nlm.nih.gov/18325648/",
      note: note(
        "Observed safe levels from human studies: taurine up to 3 g/day, L-arginine up to 20 g/day. These are safety reference points, not recommended doses.",
        "Наблюдаемые безопасные уровни по исследованиям на людях: таурин до 3 г/сутки, L-аргинин до 20 г/сутки. Это ориентиры безопасности, а не рекомендуемые дозы.",
        "Beobachtete sichere Mengen aus Humanstudien: Taurin bis 3 g/Tag, L-Arginin bis 20 g/Tag. Sicherheitsmarken, keine Empfehlungen.",
        "Livelli sicuri osservati negli studi sull’uomo: taurina fino a 3 g/giorno, L-arginina fino a 20 g/giorno. Riferimenti di sicurezza, non dosi consigliate."
      ),
    },
    medlineArg: {
      id: "medlineplus-arginine",
      label: "MedlinePlus",
      title: "L-arginine — MedlinePlus (U.S. National Library of Medicine)",
      url: "https://medlineplus.gov/druginfo/natural/875.html",
      note: note(
        "Overview of uses, safety and interactions; notes caution with blood-pressure medicines and after a recent heart attack.",
        "Обзор применения, безопасности и взаимодействий; отдельно — осторожность при лекарствах от давления и после недавнего инфаркта.",
        "Überblick zu Anwendung, Sicherheit und Wechselwirkungen; Vorsicht bei Blutdruckmitteln und nach kürzlichem Herzinfarkt.",
        "Panoramica su usi, sicurezza e interazioni; cautela con farmaci per la pressione e dopo un infarto recente."
      ),
    },
    nihZn: {
      id: "nih-zinc",
      label: "NIH ODS",
      title: "Zinc — Health Professional Fact Sheet",
      url: "https://ods.od.nih.gov/factsheets/Zinc-HealthProfessional/",
      note: note(
        "Adult RDA 11 mg (men) and 8 mg (women); upper level 40 mg/day; long-term high zinc can lower copper.",
        "Норма для взрослых: 11 мг (мужчины) и 8 мг (женщины); верхний уровень 40 мг/сутки; долгий избыток цинка снижает медь.",
        "Empfehlung 11 mg (Männer) und 8 mg (Frauen); Höchstmenge 40 mg/Tag; viel Zink über lange Zeit senkt Kupfer.",
        "RDA 11 mg (uomini) e 8 mg (donne); livello massimo 40 mg/giorno; troppo zinco a lungo abbassa il rame."
      ),
    },
    nihD: {
      id: "nih-vitamin-d",
      label: "NIH ODS",
      title: "Vitamin D — Health Professional Fact Sheet",
      url: "https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/",
      note: note(
        "RDA for adults 19–70 years: 15 µg (600 IU) a day; upper level 100 µg (4000 IU).",
        "Норма для взрослых 19–70 лет: 15 мкг (600 МЕ) в сутки; верхний уровень 100 мкг (4000 МЕ).",
        "Empfehlung 19–70 Jahre: 15 µg (600 IE) täglich; Höchstmenge 100 µg (4000 IE).",
        "RDA 19–70 anni: 15 µg (600 UI) al giorno; livello massimo 100 µg (4000 UI)."
      ),
    },
    efsaD: {
      id: "efsa-vitamin-d-ul-2023",
      label: "EFSA",
      title: "Scientific opinion on the tolerable upper intake level for vitamin D (EFSA Journal, 2023)",
      url: "https://efsa.onlinelibrary.wiley.com/doi/10.2903/j.efsa.2023.8145",
      note: note(
        "EFSA kept 100 µg/day as the upper level for adults, including pregnancy and lactation.",
        "EFSA сохранила верхний уровень 100 мкг/сутки для взрослых, включая беременность и лактацию.",
        "EFSA bestätigte 100 µg/Tag als Höchstmenge für Erwachsene.",
        "EFSA ha confermato 100 µg/giorno come livello massimo per gli adulti."
      ),
    },
    nihK: {
      id: "nih-vitamin-k",
      label: "NIH ODS",
      title: "Vitamin K — Health Professional Fact Sheet",
      url: "https://ods.od.nih.gov/factsheets/VitaminK-HealthProfessional/",
      note: note(
        "Adequate intake 120 µg (men) and 90 µg (women); vitamin K can interact with warfarin and similar anticoagulants.",
        "Адекватное потребление 120 мкг (мужчины) и 90 мкг (женщины); витамин K взаимодействует с варфарином и похожими антикоагулянтами.",
        "Angemessene Zufuhr 120 µg (Männer), 90 µg (Frauen); Wechselwirkung mit Warfarin.",
        "Assunzione adeguata 120 µg (uomini), 90 µg (donne); interazione con warfarin."
      ),
    },
    fdaBiotin: {
      id: "fda-biotin-lab-tests",
      label: "FDA",
      title: "FDA: biotin may interfere with lab tests (safety communication)",
      url: "https://www.fda.gov/medical-devices/safety-communications/update-fda-warns-biotin-may-interfere-lab-tests-fda-safety-communication",
      note: note(
        "Biotin in supplements can distort some lab tests, including troponin and thyroid hormones; tell the lab and the doctor.",
        "Биотин из добавок может искажать часть анализов, включая тропонин и гормоны щитовидной железы; об этом говорят лаборатории и врачу.",
        "Biotin kann Laborwerte verfälschen, z. B. Troponin und Schilddrüsenhormone.",
        "La biotina può alterare alcuni esami, come troponina e ormoni tiroidei."
      ),
    },
    nihFol: {
      id: "nih-folate",
      label: "NIH ODS",
      title: "Folate — Health Professional Fact Sheet",
      url: "https://ods.od.nih.gov/factsheets/Folate-HealthProfessional/",
      note: note(
        "Upper level for folic acid from supplements and fortified food: 1000 µg/day for adults.",
        "Верхний уровень фолиевой кислоты из добавок и обогащённых продуктов — 1000 мкг/сутки для взрослых.",
        "Höchstmenge Folsäure aus Ergänzungen: 1000 µg/Tag.",
        "Livello massimo di acido folico da integratori: 1000 µg/giorno."
      ),
    },
    nccihGlc: {
      id: "nccih-glucosamine",
      label: "NIH NCCIH",
      title: "Glucosamine and chondroitin for osteoarthritis — NCCIH",
      url: "https://www.nccih.nih.gov/health/glucosamine-and-chondroitin-for-osteoarthritis",
      note: note(
        "Studies give mixed results; glucosamine may interact with warfarin; people with shellfish allergy should check the source.",
        "Результаты исследований противоречивы; глюкозамин может взаимодействовать с варфарином; при аллергии на морепродукты стоит уточнить источник сырья.",
        "Studien uneinheitlich; mögliche Wechselwirkung mit Warfarin; Vorsicht bei Schalentierallergie.",
        "Risultati contrastanti; possibile interazione con warfarin; cautela con allergia ai crostacei."
      ),
    },
    gait: {
      id: "gait-2006",
      label: "NEJM",
      title: "Clegg D.O. et al. Glucosamine, chondroitin sulfate, and the two in combination for painful knee osteoarthritis (GAIT, 2006)",
      url: "https://www.nejm.org/doi/full/10.1056/NEJMoa052771",
      note: note(
        "Large randomised trial: across all participants the combination did not differ significantly from placebo.",
        "Большое рандомизированное исследование: в целом по всем участникам комбинация достоверно не отличалась от плацебо.",
        "Große randomisierte Studie: insgesamt kein signifikanter Unterschied zu Placebo.",
        "Ampio studio randomizzato: nel complesso nessuna differenza significativa rispetto al placebo."
      ),
    },
  };

  // категория «Капсулы»: теперь 11 формул
  data.categories.forEach(function (c) {
    if (c.id !== "capsules" || !c.i18n) return;
    if (c.i18n.ru) c.i18n.ru.blurb = "Одиннадцать баночных формул: магний, инозитол, коллаген, тестобустер, аргинин, таурин, цинк, D3 + K2, витамины группы B и глюкозамин. Доза — с этикетки, остальное — по источникам.";
    if (c.i18n.en) c.i18n.en.blurb = "Eleven jar formulas: magnesium, inositol, collagen, testobooster, arginine, taurine, zinc, D3 + K2, B vitamins and glucosamine. The dose comes from the label; the rest follows the sources.";
    if (c.i18n.de) c.i18n.de.blurb = "Elf Formeln: Magnesium, Inositol, Kollagen, Testobooster, Arginin, Taurin, Zink, D3 + K2, B-Vitamine und Glucosamin. Die Dosis steht auf dem Etikett.";
    if (c.i18n.it) c.i18n.it.blurb = "Undici formule: magnesio, inositolo, collagene, testobooster, arginina, taurina, zinco, D3 + K2, vitamine B e glucosamina. La dose è quella in etichetta.";
  });

  var LIST = [
    ["capsule-arginine", { ru: "L-аргинин", en: "L-arginine", de: "L-Arginin", it: "L-arginina" }],
    ["capsule-taurine", { ru: "L-таурин", en: "L-taurine", de: "L-Taurin", it: "L-taurina" }],
    ["capsule-zinc", { ru: "цинка пиколинат", en: "zinc picolinate", de: "Zinkpicolinat", it: "zinco picolinato" }],
    ["capsule-d3-k2", { ru: "D3 + K2", en: "D3 + K2", de: "D3 + K2", it: "D3 + K2" }],
    ["capsule-b-complex", { ru: "витамины группы B", en: "B-complex", de: "B-Komplex", it: "complesso B" }],
    ["capsule-glucosamine", { ru: "глюкозамин + хондроитин + MSM", en: "glucosamine + chondroitin + MSM", de: "Glucosamin + Chondroitin + MSM", it: "glucosamina + condroitina + MSM" }],
    ["capsule-magnesium-chelate", { ru: "хелат магния", en: "magnesium chelate", de: "Magnesiumchelat", it: "magnesio chelato" }],
    ["capsule-collagen", { ru: "морской коллаген", en: "marine collagen", de: "Meereskollagen", it: "collagene marino" }],
  ];
  var MORE = { ru: "Другие капсулы в журнале: ", en: "Other capsule notes: ", de: "Weitere Kapseln im Journal: ", it: "Altre capsule nel journal: " };
  function more(skip, lang) {
    return "<p>" + MORE[lang] + LIST.filter(function (x) { return x[0] !== skip; })
      .map(function (x) { return '<a href="article.html?id=' + x[0] + '">' + x[1][lang] + "</a>"; }).join(", ") + ".</p>";
  }
  var SHOP = {
    ru: ["Смотреть продукты HÖRBI", "HÖRBI на Wildberries", "HÖRBI на Ozon"],
    en: ["View HÖRBI products", "HÖRBI on Wildberries", "HÖRBI on Ozon"],
    de: ["HÖRBI-Produkte ansehen", "HÖRBI bei Wildberries", "HÖRBI bei Ozon"],
    it: ["Vedi i prodotti HÖRBI", "HÖRBI su Wildberries", "HÖRBI su Ozon"],
  };
  // своей карточки товара на маркетплейсе у этих позиций пока нет — ведём в магазин бренда (заменить, когда появятся)
  function shop(lang) {
    return '<p><a class="btn btn-dark" href="index.html#products">' + SHOP[lang][0] + "</a> " +
      '<a class="btn btn-ghost" href="https://www.wildberries.ru/brands/312311510-horbi" target="_blank" rel="noopener">' + SHOP[lang][1] + "</a> " +
      '<a class="btn btn-ghost" href="https://www.ozon.ru/category/bad-dlya-korrektsii-vesa-35174/horbi-102087142/" target="_blank" rel="noopener">' + SHOP[lang][2] + "</a></p>";
  }
  var NOTE = {
    ru: '<p class="article-note">Это биологически активная добавка к пище, не лекарство. Текст не ставит диагноз и не заменяет врача.</p>',
    en: '<p class="article-note">This is a food supplement, not a medicine. The text does not diagnose and does not replace a doctor.</p>',
    de: '<p class="article-note">Nahrungsergänzungsmittel, kein Arzneimittel. Ersetzt keinen Arzt.</p>',
    it: '<p class="article-note">Integratore alimentare, non un medicinale. Non sostituisce il medico.</p>',
  };
  function dose(items) {
    return '<div class="dose">' + items.map(function (i) {
      return '<div class="dose-item"><div class="k">' + i[0] + '</div><div class="v">' + i[1] + '</div><div class="s">' + i[2] + "</div></div>";
    }).join("") + "</div>";
  }
  function art(id, product, sources, i18n) {
    return {
      id: id,
      categoryId: "capsules",
      cover: "media/web/" + product + "/00.jpg",
      images: { hero: "media/web/" + product + "/00.jpg" },
      published: "2026-12-02",
      sources: sources,
      i18n: i18n,
    };
  }

  data.articles.push(
    // ---------------------------------------------------------------- L-аргинин
    art("capsule-arginine", "soon-arginine", [SRC.hathcock, SRC.medlineArg], {
      ru: {
        title: "L-аргинин 1000 мг: что значит цифра на банке и как её читать",
        kicker: "Журнал · Капсулы · Аминокислоты",
        lead: "На банке HÖRBI крупно написано «1000 мг». По таблице состава это суточная доза из трёх капсул, а не масса одной. Разбираем форму аргинина, порядок приёма и где у этой аминокислоты проходят ориентиры безопасности.",
        readMin: "6 мин",
        sections: [
          { h: "Что такое аргинин и в какой он форме",
            html: "<p>L-аргинин — аминокислота. Организм получает её с белковой едой (мясо, рыба, молочные продукты, орехи, бобовые) и частично синтезирует сам. Аргинин участвует в обмене азота и служит исходным веществом для оксида азота, поэтому его часто обсуждают в спортивном питании.</p>" +
              "<p>В капсулах HÖRBI аргинин находится в форме <strong>аргинина альфа-кетоглутарата</strong> — соли аргинина с альфа-кетоглутаровой кислотой. Масса одной капсулы — 695 мг, в банке 120 капсул.</p>" },
          { h: "Доза с этикетки",
            html: dose([["Аргинин", "1000 мг", "в 3 капсулах · 16,5% адекватного уровня"], ["Приём", "1 × 3", "капсула 3 раза в день, с едой"], ["Курс", "1 месяц", "повтор — через месяц"]]) +
              "<p>Взрослым — по 1 капсуле 3 раза в день во время еды. Перед применением рекомендуется консультация врача. Состав: аргинина альфа-кетоглутарат, желатин (оболочка), микрокристаллическая целлюлоза. Противопоказания: индивидуальная непереносимость, беременность, кормление грудью. СГР AM.01.11.01.003.R.000137.02.24 от 29.02.2024.</p>" + NOTE.ru },
          { h: "С чем сравнивают 1000 мг",
            html: "<p>В обзоре " + A("https://pubmed.ncbi.nlm.nih.gov/18325648/", "Shao и Hathcock (2008)") + " для L-аргинина приведён наблюдаемый безопасный уровень до 20 г в сутки по исследованиям на людях. 1000 мг с банки HÖRBI — в двадцать раз ниже этой отметки. Это ориентир безопасности, а не рекомендация принимать больше.</p>" +
              "<p>Справочник " + A("https://medlineplus.gov/druginfo/natural/875.html", "MedlinePlus") + " отдельно говорит об осторожности: аргинин может усиливать действие лекарств, снижающих давление, и его не советуют принимать без врача после недавно перенесённого инфаркта. Поэтому строка «перед применением — консультация врача» на этикетке здесь не формальность.</p>" },
          { h: "Чего не обещаем",
            html: "<p>Аргинин не лечит давление, сосуды или эректильную функцию и не заменяет спортивную подготовку. Аргинин в коротких спортивных исследованиях давал разные результаты, а на банке HÖRBI не изучали отдельно. Честное чтение: это дополнительный источник аминокислоты в понятной дозе.</p>" + more("capsule-arginine", "ru") + shop("ru") },
        ],
        callouts: [
          { title: "1000 мг = 3 капсулы", text: "Цифра на банке — суточная доза, а не одна капсула." },
          { title: "Альфа-кетоглутарат", text: "Форма аргинина в составе HÖRBI." },
          { title: "До 20 г/сутки", text: "Наблюдаемый безопасный уровень в обзоре 2008 года. Не рекомендация." },
          { title: "Давление и сердце", text: "При лекарствах от давления и после инфаркта — только с врачом." },
        ],
      },
      en: {
        title: "L-arginine 1000 mg: what the number on the jar means",
        kicker: "Journal · Capsules · Amino acids",
        lead: "The HÖRBI jar says “1000 mg” in large type. According to the composition table this is the daily amount in three capsules, not the weight of one. Here is the form of arginine, how it is taken and where the safety reference points lie.",
        readMin: "5 min",
        sections: [
          { h: "Arginine and its form",
            html: "<p>L-arginine is an amino acid that comes with protein foods and is partly made by the body. It is a precursor of nitric oxide, which is why sports nutrition talks about it. In HÖRBI capsules it is <strong>arginine alpha-ketoglutarate</strong>. One capsule weighs 695 mg; 120 capsules per jar.</p>" },
          { h: "Label dose",
            html: dose([["Arginine", "1000 mg", "in 3 capsules · 16.5% of adequate intake"], ["Use", "1 × 3", "one capsule three times a day with meals"], ["Course", "1 month", "repeat after a month"]]) +
              "<p>Adults: 1 capsule 3 times a day with meals; a doctor’s advice is recommended first. Contraindications: intolerance, pregnancy, breastfeeding. Registration AM.01.11.01.003.R.000137.02.24.</p>" + NOTE.en },
          { h: "Reference points",
            html: "<p>" + A("https://pubmed.ncbi.nlm.nih.gov/18325648/", "Shao and Hathcock (2008)") + " give an observed safe level of up to 20 g/day for L-arginine. 1000 mg is far below. " + A("https://medlineplus.gov/druginfo/natural/875.html", "MedlinePlus") + " advises caution with blood-pressure medicines and after a recent heart attack. Arginine does not treat blood pressure or erectile function.</p>" + more("capsule-arginine", "en") + shop("en") },
        ],
        callouts: [
          { title: "1000 mg = 3 capsules", text: "The jar number is the daily amount." },
          { title: "Up to 20 g/day", text: "Observed safe level in a 2008 review. Not a recommendation." },
          { title: "Blood pressure", text: "With BP medicines or after a heart attack — only with a doctor." },
        ],
      },
      de: {
        title: "L-Arginin 1000 mg: was die Zahl auf der Dose bedeutet",
        kicker: "Journal · Kapseln · Aminosäuren",
        lead: "„1000 mg“ auf der HÖRBI-Dose ist die Tagesmenge aus drei Kapseln. Form: Arginin-Alpha-Ketoglutarat.",
        readMin: "3 Min",
        sections: [
          { h: "Dosis laut Etikett",
            html: dose([["Arginin", "1000 mg", "in 3 Kapseln"], ["Einnahme", "1 × 3", "zu den Mahlzeiten"], ["Kur", "1 Monat", "Wiederholung nach 1 Monat"]]) +
              "<p>Kontraindikationen: Unverträglichkeit, Schwangerschaft, Stillzeit. Vorher ärztlichen Rat einholen.</p>" + NOTE.de },
          { h: "Einordnung",
            html: "<p>Beobachtete sichere Menge laut " + A("https://pubmed.ncbi.nlm.nih.gov/18325648/", "Shao & Hathcock 2008") + ": bis 20 g/Tag. Vorsicht bei Blutdruckmitteln und nach Herzinfarkt (" + A("https://medlineplus.gov/druginfo/natural/875.html", "MedlinePlus") + ").</p>" + more("capsule-arginine", "de") + shop("de") },
        ],
        callouts: [{ title: "1000 mg = 3 Kapseln", text: "Tagesmenge, nicht eine Kapsel." }],
      },
      it: {
        title: "L-arginina 1000 mg: cosa significa il numero sul barattolo",
        kicker: "Journal · Capsule · Aminoacidi",
        lead: "“1000 mg” sul barattolo HÖRBI è la dose giornaliera di tre capsule. Forma: arginina alfa-chetoglutarato.",
        readMin: "3 min",
        sections: [
          { h: "Dose in etichetta",
            html: dose([["Arginina", "1000 mg", "in 3 capsule"], ["Assunzione", "1 × 3", "ai pasti"], ["Ciclo", "1 mese", "ripetere dopo 1 mese"]]) +
              "<p>Controindicazioni: intolleranza, gravidanza, allattamento. Consultare prima il medico.</p>" + NOTE.it },
          { h: "Riferimenti",
            html: "<p>Livello sicuro osservato secondo " + A("https://pubmed.ncbi.nlm.nih.gov/18325648/", "Shao & Hathcock 2008") + ": fino a 20 g/giorno. Cautela con farmaci per la pressione e dopo un infarto (" + A("https://medlineplus.gov/druginfo/natural/875.html", "MedlinePlus") + ").</p>" + more("capsule-arginine", "it") + shop("it") },
        ],
        callouts: [{ title: "1000 mg = 3 capsule", text: "Dose giornaliera, non una capsula." }],
      },
    }),

    // ---------------------------------------------------------------- L-таурин
    art("capsule-taurine", "soon-taurine", [SRC.hathcock], {
      ru: {
        title: "L-таурин 1000 мг: 1005 мг в трёх капсулах и что о нём известно",
        kicker: "Журнал · Капсулы · Аминокислоты",
        lead: "Таурин знаком по энергетикам, но в банке HÖRBI он без кофеина и сахара: не менее 1005 мг в трёх капсулах. Разбираем, откуда он в еде, как читать 251% на этикетке и где проходит ориентир безопасности.",
        readMin: "6 мин",
        sections: [
          { h: "Что такое таурин",
            html: "<p>Таурин — серосодержащее органическое вещество, которое часто называют аминокислотой. Его много в мясе, рыбе и морепродуктах; организм взрослого человека тоже синтезирует таурин. Он участвует в образовании желчных кислот и содержится в сердце, мышцах, сетчатке глаза.</p>" +
              "<p>В капсуле HÖRBI — таурин, желатин оболочки, диоксид кремния и стеарат магния. Масса капсулы — 500 мг, в банке 180 капсул: это два месячных курса.</p>" },
          { h: "Доза с этикетки",
            html: dose([["Таурин", "≥ 1005 мг", "в 3 капсулах · 251%*"], ["Приём", "1 × 3", "капсула 3 раза в день, с едой"], ["Курс", "1 месяц", "повтор — через месяц"]]) +
              "<p>Звёздочка у 251% означает, что верхний допустимый уровень по российской маркировке не превышен. Процент считается от адекватного уровня потребления, а не от максимума. Противопоказания: индивидуальная непереносимость, беременность, кормление грудью. СГР AM.01.11.01.003.R.000148.02.24 от 29.02.2024. Срок годности — 3 года.</p>" + NOTE.ru },
          { h: "С чем сравнивают 1 грамм",
            html: "<p>С обычной едой человек получает таурина от нескольких десятков до нескольких сотен миллиграммов в день — больше у тех, кто ест мясо и рыбу. В обзоре " + A("https://pubmed.ncbi.nlm.nih.gov/18325648/", "Shao и Hathcock (2008)") + " наблюдаемый безопасный уровень таурина в добавках — до 3 г в сутки. Доза HÖRBI — около трети этой отметки.</p>" +
              "<p>В последние годы о таурине много пишут из-за исследований старения у животных. Это интересное направление, но результаты на мышах и червях не переносятся на людей автоматически, и обещать «молодость» или «выносливость» банка не может.</p>" },
          { h: "Таурин без энергетика",
            html: "<p>В энергетических напитках таурин идёт вместе с кофеином и сахаром, и бодрость там дают именно они. В капсулах HÖRBI кофеина нет. Это просто дополнительный источник таурина в понятной дозе — например, для тех, кто редко ест мясо и рыбу.</p>" + more("capsule-taurine", "ru") + shop("ru") },
        ],
        callouts: [
          { title: "≥ 1005 мг", text: "Таурин в трёх капсулах по таблице состава." },
          { title: "До 3 г/сутки", text: "Наблюдаемый безопасный уровень в обзоре 2008 года." },
          { title: "Без кофеина", text: "В отличие от энергетиков — только таурин." },
          { title: "180 капсул", text: "Хватает на два месячных курса." },
        ],
      },
      en: {
        title: "L-taurine 1000 mg: 1005 mg in three capsules, without the energy drink",
        kicker: "Journal · Capsules · Amino acids",
        lead: "Taurine is known from energy drinks, but the HÖRBI jar has no caffeine or sugar: at least 1005 mg in three capsules. Food sources, the label dose and the safety reference point.",
        readMin: "5 min",
        sections: [
          { h: "What taurine is",
            html: "<p>Taurine is a sulphur-containing compound found in meat, fish and seafood; adults also make it. It takes part in bile acid formation. HÖRBI capsule: taurine, gelatin shell, silicon dioxide, magnesium stearate; 500 mg per capsule, 180 capsules per jar.</p>" },
          { h: "Label dose",
            html: dose([["Taurine", "≥ 1005 mg", "in 3 capsules · 251%*"], ["Use", "1 × 3", "with meals"], ["Course", "1 month", "repeat after a month"]]) +
              "<p>The asterisk means the Russian upper level is not exceeded. Contraindications: intolerance, pregnancy, breastfeeding.</p>" + NOTE.en },
          { h: "Reference points",
            html: "<p>" + A("https://pubmed.ncbi.nlm.nih.gov/18325648/", "Shao and Hathcock (2008)") + " give an observed safe level of up to 3 g/day for supplemental taurine. Ageing research in animals is interesting but does not translate automatically to people. No caffeine here, so no “energy drink” effect.</p>" + more("capsule-taurine", "en") + shop("en") },
        ],
        callouts: [
          { title: "≥ 1005 mg", text: "Taurine in three capsules." },
          { title: "Up to 3 g/day", text: "Observed safe level, 2008 review." },
          { title: "No caffeine", text: "Taurine only." },
        ],
      },
      de: {
        title: "L-Taurin 1000 mg: 1005 mg in drei Kapseln, ohne Koffein",
        kicker: "Journal · Kapseln · Aminosäuren",
        lead: "Mindestens 1005 mg Taurin in drei Kapseln, ohne Koffein und Zucker.",
        readMin: "3 Min",
        sections: [
          { h: "Dosis laut Etikett",
            html: dose([["Taurin", "≥ 1005 mg", "in 3 Kapseln"], ["Einnahme", "1 × 3", "zu den Mahlzeiten"], ["Kur", "1 Monat", ""]]) + NOTE.de },
          { h: "Einordnung",
            html: "<p>Beobachtete sichere Menge: bis 3 g/Tag (" + A("https://pubmed.ncbi.nlm.nih.gov/18325648/", "Shao & Hathcock 2008") + "). Tierstudien zum Altern lassen sich nicht direkt auf Menschen übertragen.</p>" + more("capsule-taurine", "de") + shop("de") },
        ],
        callouts: [{ title: "Ohne Koffein", text: "Nur Taurin." }],
      },
      it: {
        title: "L-taurina 1000 mg: 1005 mg in tre capsule, senza caffeina",
        kicker: "Journal · Capsule · Aminoacidi",
        lead: "Almeno 1005 mg di taurina in tre capsule, senza caffeina né zucchero.",
        readMin: "3 min",
        sections: [
          { h: "Dose in etichetta",
            html: dose([["Taurina", "≥ 1005 mg", "in 3 capsule"], ["Assunzione", "1 × 3", "ai pasti"], ["Ciclo", "1 mese", ""]]) + NOTE.it },
          { h: "Riferimenti",
            html: "<p>Livello sicuro osservato: fino a 3 g/giorno (" + A("https://pubmed.ncbi.nlm.nih.gov/18325648/", "Shao & Hathcock 2008") + "). Gli studi sull’invecchiamento negli animali non valgono automaticamente per l’uomo.</p>" + more("capsule-taurine", "it") + shop("it") },
        ],
        callouts: [{ title: "Senza caffeina", text: "Solo taurina." }],
      },
    }),

    // ---------------------------------------------------------------- Цинк
    art("capsule-zinc", "soon-zinc", [SRC.nihZn], {
      ru: {
        title: "Цинка пиколинат 25 мг: одна капсула в день и почему не стоит удваивать",
        kicker: "Журнал · Капсулы · Минералы",
        lead: "В одной капсуле HÖRBI — 25 мг цинка в форме пиколината, 167% от рекомендуемого суточного потребления. Объясняем, что это за форма, почему 25 мг — серьёзная доза и с чем цинк конфликтует.",
        readMin: "6 мин",
        sections: [
          { h: "Цинк и пиколинат",
            html: "<p>Цинк — микроэлемент, который нужен множеству ферментов, иммунной системе, коже и волосам. С едой его дают мясо, морепродукты (особенно устрицы), сыр, бобовые и цельные злаки.</p>" +
              "<p>Пиколинат цинка — соединение цинка с пиколиновой кислотой. Это одна из распространённых форм в добавках. На этикетке указан именно цинк — 25 мг, а не масса всей соли, поэтому сравнивать можно сразу с нормами.</p>" },
          { h: "Доза с этикетки",
            html: dose([["Цинк", "25 мг", "1 капсула · 167% РСП*"], ["Приём", "1 в день", "во время еды"], ["Курс", "1 месяц", "можно повторить"]]) +
              "<p>Состав: микрокристаллическая целлюлоза (Е460), пиколинат цинка, желатин (оболочка), мальтодекстрин. Противопоказания: индивидуальная непереносимость, беременность, кормление грудью. СГР AM.01.11.01.003.R.000157.03.24 от 04.03.2024. В банке 120 капсул — на четыре месяца.</p>" + NOTE.ru },
          { h: "Почему 25 мг — это много",
            html: "<p>По " + A("https://ods.od.nih.gov/factsheets/Zinc-HealthProfessional/", "справочнику NIH") + " взрослому мужчине нужно около 11 мг цинка в день, женщине — 8 мг, причём часть приходит с едой. Верхний уровень в США — 40 мг в сутки, в Европе для цинка из всех источников ориентир ниже — 25 мг. Одна капсула HÖRBI уже на европейской планке.</p>" +
              "<p>Отсюда практическое правило: <strong>не сочетать</strong> эту банку с другими добавками, где тоже есть цинк — например, с тестобустером HÖRBI (там 25 мг) или поливитаминами. Долгий избыток цинка снижает усвоение меди, а это уже не полезно.</p>" },
          { h: "Чего не обещаем",
            html: "<p>Цинк важен при дефиците, а у человека с нормальным уровнем добавка не «усиливает иммунитет» и не повышает тестостерон. Проверить свой уровень можно анализом и разговором с врачом.</p>" + more("capsule-zinc", "ru") + shop("ru") },
        ],
        callouts: [
          { title: "25 мг", text: "Цинк в одной капсуле, 167% РСП." },
          { title: "Без второго цинка", text: "Не сочетать с тестобустером и поливитаминами с цинком." },
          { title: "Медь", text: "Долгий избыток цинка снижает медь." },
          { title: "120 капсул", text: "На четыре месяца по одной в день." },
        ],
      },
      en: {
        title: "Zinc picolinate 25 mg: one capsule a day and why not to double up",
        kicker: "Journal · Capsules · Minerals",
        lead: "One HÖRBI capsule contains 25 mg of zinc as picolinate, 167% of the reference intake. What the form is, why 25 mg is a substantial dose and what zinc conflicts with.",
        readMin: "5 min",
        sections: [
          { h: "Label dose",
            html: dose([["Zinc", "25 mg", "1 capsule · 167%*"], ["Use", "1 a day", "with a meal"], ["Course", "1 month", "may be repeated"]]) +
              "<p>Contraindications: intolerance, pregnancy, breastfeeding. 120 capsules per jar.</p>" + NOTE.en },
          { h: "Why 25 mg is plenty",
            html: "<p>" + A("https://ods.od.nih.gov/factsheets/Zinc-HealthProfessional/", "NIH") + ": adults need about 11 mg (men) and 8 mg (women), upper level 40 mg/day; the European reference for all sources is 25 mg. Do not combine with other zinc products such as the HÖRBI testobooster. Long-term excess lowers copper.</p>" + more("capsule-zinc", "en") + shop("en") },
        ],
        callouts: [
          { title: "25 mg", text: "Zinc in one capsule." },
          { title: "No second zinc", text: "Not together with other zinc products." },
        ],
      },
      de: {
        title: "Zinkpicolinat 25 mg: eine Kapsel täglich",
        kicker: "Journal · Kapseln · Mineralstoffe",
        lead: "25 mg Zink als Picolinat pro Kapsel. Nicht mit anderen Zinkprodukten kombinieren.",
        readMin: "3 Min",
        sections: [
          { h: "Dosis laut Etikett",
            html: dose([["Zink", "25 mg", "1 Kapsel"], ["Einnahme", "1 täglich", "zur Mahlzeit"], ["Kur", "1 Monat", ""]]) + NOTE.de },
          { h: "Einordnung",
            html: "<p>Bedarf 8–11 mg, US-Höchstmenge 40 mg/Tag (" + A("https://ods.od.nih.gov/factsheets/Zinc-HealthProfessional/", "NIH") + "). Zu viel Zink über lange Zeit senkt Kupfer.</p>" + more("capsule-zinc", "de") + shop("de") },
        ],
        callouts: [{ title: "Kein zweites Zink", text: "Nicht mit dem Testobooster kombinieren." }],
      },
      it: {
        title: "Zinco picolinato 25 mg: una capsula al giorno",
        kicker: "Journal · Capsule · Minerali",
        lead: "25 mg di zinco come picolinato per capsula. Non combinare con altri prodotti a base di zinco.",
        readMin: "3 min",
        sections: [
          { h: "Dose in etichetta",
            html: dose([["Zinco", "25 mg", "1 capsula"], ["Assunzione", "1 al giorno", "al pasto"], ["Ciclo", "1 mese", ""]]) + NOTE.it },
          { h: "Riferimenti",
            html: "<p>Fabbisogno 8–11 mg, livello massimo USA 40 mg/giorno (" + A("https://ods.od.nih.gov/factsheets/Zinc-HealthProfessional/", "NIH") + "). Troppo zinco a lungo abbassa il rame.</p>" + more("capsule-zinc", "it") + shop("it") },
        ],
        callouts: [{ title: "Niente secondo zinco", text: "Non con il testobooster." }],
      },
    }),

    // ---------------------------------------------------------------- D3 + K2
    art("capsule-d3-k2", "soon-d3-k2", [SRC.nihD, SRC.efsaD, SRC.nihK], {
      ru: {
        title: "Витамин D3 600 МЕ + K2: суточная норма D и 100 мкг менахинона-7",
        kicker: "Журнал · Капсулы · Витамины",
        lead: "Одна капсула HÖRBI — 15 мкг (600 МЕ) витамина D3 и 100 мкг витамина K2 в форме менахинона-7. Разбираем, что значат эти цифры, почему пару D3 и K2 часто ставят вместе и кому нужен разговор с врачом до первой капсулы.",
        readMin: "7 мин",
        sections: [
          { h: "Два витамина в одной капсуле",
            html: "<p>Витамин D3 (холекальциферол) образуется в коже под солнцем и приходит с жирной рыбой и яйцами. Он нужен для усвоения кальция и фосфора. В северных широтах зимой солнца мало, поэтому D — одна из самых обсуждаемых добавок.</p>" +
              "<p>Витамин K2 в форме менахинона-7 (MK-7) участвует в работе белков, связанных со свёртыванием крови и обменом кальция. Его ставят рядом с D3, потому что оба витамина связаны с кальцием, но это не делает пару лекарством для костей или сосудов.</p>" },
          { h: "Доза с этикетки",
            html: dose([["Витамин D3", "15 мкг", "600 МЕ · 100% РСП*"], ["Витамин K2 (MK-7)", "100 мкг", "83% адекватного уровня"], ["Приём", "1 в день", "во время еды"]]) +
              "<p>Капсула 400 мг, в банке 120 штук — на четыре месяца. Курс — 1 месяц, при необходимости повторяют. Состав: микрокристаллическая целлюлоза (Е460), желатин (оболочка), витамин K2 (менахинон-7), витамин D3 (холекальциферол), стеарат кальция или магния (Е470). Противопоказания: индивидуальная непереносимость, беременность, кормление грудью. СГР AM.01.11.01.003.R.000138.02.24 от 29.02.2024.</p>" + NOTE.ru },
          { h: "С чем сравнивают 600 МЕ",
            html: "<p>По " + A("https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/", "справочнику NIH") + " норма витамина D для взрослых 19–70 лет — 15 мкг (600 МЕ) в сутки. Капсула HÖRBI ровно на этой норме. Верхний уровень для взрослых — 100 мкг (4000 МЕ); " + A("https://efsa.onlinelibrary.wiley.com/doi/10.2903/j.efsa.2023.8145", "EFSA в 2023 году") + " сохранила ту же планку. 600 МЕ — спокойная профилактическая доза, а не «ударная».</p>" +
              "<p>Если врач по анализу назначил другую дозу витамина D, ориентироваться нужно на назначение, а не на банку.</p>" },
          { h: "Главное предупреждение — антикоагулянты",
            html: "<p>Витамин K влияет на свёртывание крови. " + A("https://ods.od.nih.gov/factsheets/VitaminK-HealthProfessional/", "NIH") + " отдельно предупреждает: людям, которые принимают варфарин и похожие препараты, нельзя самостоятельно начинать или бросать добавки с витамином K. Если вы на таких лекарствах — эта банка только по согласованию с врачом.</p>" + more("capsule-d3-k2", "ru") + shop("ru") },
        ],
        callouts: [
          { title: "600 МЕ", text: "Суточная норма витамина D для взрослых." },
          { title: "100 мкг MK-7", text: "Витамин K2 в форме менахинона-7." },
          { title: "Варфарин", text: "При антикоагулянтах — только с врачом." },
          { title: "До 4000 МЕ", text: "Верхний уровень D для взрослых (NIH, EFSA)." },
        ],
      },
      en: {
        title: "Vitamin D3 600 IU + K2: the daily D reference and 100 µg of menaquinone-7",
        kicker: "Journal · Capsules · Vitamins",
        lead: "One HÖRBI capsule: 15 µg (600 IU) of vitamin D3 and 100 µg of vitamin K2 as MK-7. What the numbers mean and who should talk to a doctor first.",
        readMin: "5 min",
        sections: [
          { h: "Label dose",
            html: dose([["Vitamin D3", "15 µg", "600 IU · 100%*"], ["Vitamin K2 (MK-7)", "100 µg", "83% of adequate intake"], ["Use", "1 a day", "with a meal"]]) +
              "<p>400 mg capsule, 120 per jar. Contraindications: intolerance, pregnancy, breastfeeding.</p>" + NOTE.en },
          { h: "Reference points and warfarin",
            html: "<p>" + A("https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/", "NIH") + ": 600 IU is the adult RDA (19–70 years); the upper level is 4000 IU, kept by " + A("https://efsa.onlinelibrary.wiley.com/doi/10.2903/j.efsa.2023.8145", "EFSA in 2023") + ". Vitamin K affects clotting: people on warfarin should not start or stop vitamin K supplements on their own (" + A("https://ods.od.nih.gov/factsheets/VitaminK-HealthProfessional/", "NIH") + ").</p>" + more("capsule-d3-k2", "en") + shop("en") },
        ],
        callouts: [
          { title: "600 IU", text: "Adult daily reference." },
          { title: "Warfarin", text: "Only with a doctor." },
        ],
      },
      de: {
        title: "Vitamin D3 600 IE + K2: Tagesbedarf D und 100 µg MK-7",
        kicker: "Journal · Kapseln · Vitamine",
        lead: "15 µg (600 IE) D3 und 100 µg K2 (MK-7) pro Kapsel.",
        readMin: "3 Min",
        sections: [
          { h: "Dosis laut Etikett",
            html: dose([["Vitamin D3", "15 µg", "600 IE"], ["Vitamin K2", "100 µg", "MK-7"], ["Einnahme", "1 täglich", "zur Mahlzeit"]]) + NOTE.de },
          { h: "Einordnung",
            html: "<p>600 IE entsprechen dem Bedarf Erwachsener; Höchstmenge 4000 IE (" + A("https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/", "NIH") + "). Bei Warfarin nur nach ärztlicher Absprache (" + A("https://ods.od.nih.gov/factsheets/VitaminK-HealthProfessional/", "NIH") + ").</p>" + more("capsule-d3-k2", "de") + shop("de") },
        ],
        callouts: [{ title: "Warfarin", text: "Nur mit Arzt." }],
      },
      it: {
        title: "Vitamina D3 600 UI + K2: fabbisogno di D e 100 µg di MK-7",
        kicker: "Journal · Capsule · Vitamine",
        lead: "15 µg (600 UI) di D3 e 100 µg di K2 (MK-7) per capsula.",
        readMin: "3 min",
        sections: [
          { h: "Dose in etichetta",
            html: dose([["Vitamina D3", "15 µg", "600 UI"], ["Vitamina K2", "100 µg", "MK-7"], ["Assunzione", "1 al giorno", "al pasto"]]) + NOTE.it },
          { h: "Riferimenti",
            html: "<p>600 UI è il fabbisogno degli adulti; livello massimo 4000 UI (" + A("https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/", "NIH") + "). Con warfarin solo d’accordo con il medico (" + A("https://ods.od.nih.gov/factsheets/VitaminK-HealthProfessional/", "NIH") + ").</p>" + more("capsule-d3-k2", "it") + shop("it") },
        ],
        callouts: [{ title: "Warfarin", text: "Solo con il medico." }],
      },
    }),

    // ---------------------------------------------------------------- B-комплекс
    art("capsule-b-complex", "soon-b-complex", [SRC.fdaBiotin, SRC.nihFol], {
      ru: {
        title: "Комплекс витаминов группы B: восемь витаминов в одной капсуле и одна важная оговорка про анализы",
        kicker: "Журнал · Капсулы · Витамины",
        lead: "B1, B2, B3, B5, B6, B7 (биотин), B9 и B12 — по 100% рекомендуемого суточного потребления, биотин — 300%. Разбираем таблицу состава построчно и объясняем, почему перед анализами крови стоит сказать врачу о биотине.",
        readMin: "7 мин",
        sections: [
          { h: "Что в капсуле",
            html: dose([["B1 тиамин", "1,4 мг", "100%"], ["B2 рибофлавин", "1,6 мг", "100%"], ["B3 никотинамид", "18 мг", "100%"], ["B5 пантотенат", "6 мг", "100%"], ["B6 пиридоксин", "2 мг", "100%"], ["B7 биотин", "150 мкг", "300%*"], ["B9 фолиевая кислота", "200 мкг", "100%"], ["B12 цианокобаламин", "1 мкг", "100%"]]) +
              "<p>Взрослым — по 1 капсуле в день во время еды, курс 1 месяц. Капсула 500 мг, в банке 120 штук. Противопоказания: индивидуальная непереносимость, беременность, кормление грудью. СГР AM.01.11.01.003.R.000368.06.24 от 12.06.2024. Срок годности — 3 года.</p>" + NOTE.ru },
          { h: "Как читать 100%",
            html: "<p>Витамины группы B водорастворимые: организм почти не запасает их (кроме B12), и они участвуют в энергетическом обмене. 100% РСП означает, что одна капсула закрывает суточную норму по российской шкале. Это не «мегадозы»: например, B6 здесь 2 мг, а европейский верхний уровень для взрослых — 12 мг; фолиевой кислоты 200 мкг при верхнем уровне 1000 мкг по " + A("https://ods.od.nih.gov/factsheets/Folate-HealthProfessional/", "NIH") + ".</p>" +
              "<p>B3 здесь в форме никотинамида — он не вызывает «приливов» и покраснения кожи, как никотиновая кислота.</p>" },
          { h: "Биотин и анализы крови",
            html: "<p>Биотина в капсуле 150 мкг — 300% нормы, но в пределах допустимого. Важная деталь из " + A("https://www.fda.gov/medical-devices/safety-communications/update-fda-warns-biotin-may-interfere-lab-tests-fda-safety-communication", "предупреждения FDA") + ": биотин в добавках может искажать часть лабораторных анализов, где используется связка биотин–стрептавидин, — например, гормоны щитовидной железы или тропонин. Поэтому перед сдачей крови стоит сказать врачу или лаборатории, что вы принимаете витамины с биотином; часто советуют сделать перерыв.</p>" },
          { h: "Чего не обещаем",
            html: "<p>Витамины группы B не снимают стресс и усталость сами по себе и не лечат анемию или нервную систему. Если есть симптомы дефицита — сначала анализы и врач. Для вегетарианцев стоит отдельно обсудить B12: 1 мкг в капсуле — это суточная норма по российской маркировке, но при подтверждённом дефиците нужна другая схема.</p>" + more("capsule-b-complex", "ru") + shop("ru") },
        ],
        callouts: [
          { title: "8 витаминов", text: "B1, B2, B3, B5, B6, B7, B9, B12 в одной капсуле." },
          { title: "Биотин 300%", text: "Перед анализами крови скажите врачу." },
          { title: "Никотинамид", text: "Форма B3 без «приливов»." },
          { title: "1 капсула", text: "В день, во время еды." },
        ],
      },
      en: {
        title: "B-complex: eight B vitamins in one capsule and a note about lab tests",
        kicker: "Journal · Capsules · Vitamins",
        lead: "B1, B2, B3, B5, B6, B7, B9 and B12 at 100% of the reference intake, biotin at 300%. Why to tell the doctor about biotin before blood tests.",
        readMin: "5 min",
        sections: [
          { h: "In the capsule",
            html: dose([["B1", "1.4 mg", "100%"], ["B2", "1.6 mg", "100%"], ["B3 nicotinamide", "18 mg", "100%"], ["B5", "6 mg", "100%"], ["B6", "2 mg", "100%"], ["B7 biotin", "150 µg", "300%*"], ["B9 folic acid", "200 µg", "100%"], ["B12", "1 µg", "100%"]]) +
              "<p>Adults: 1 capsule a day with a meal; 120 per jar. Contraindications: intolerance, pregnancy, breastfeeding.</p>" + NOTE.en },
          { h: "Biotin and lab tests",
            html: "<p>Doses are moderate: folic acid 200 µg against a 1000 µg upper level (" + A("https://ods.od.nih.gov/factsheets/Folate-HealthProfessional/", "NIH") + "). Biotin can distort some lab tests such as thyroid hormones and troponin (" + A("https://www.fda.gov/medical-devices/safety-communications/update-fda-warns-biotin-may-interfere-lab-tests-fda-safety-communication", "FDA") + "); tell the lab and the doctor.</p>" + more("capsule-b-complex", "en") + shop("en") },
        ],
        callouts: [
          { title: "8 vitamins", text: "One capsule a day." },
          { title: "Biotin", text: "Mention it before blood tests." },
        ],
      },
      de: {
        title: "B-Komplex: acht B-Vitamine in einer Kapsel",
        kicker: "Journal · Kapseln · Vitamine",
        lead: "B1–B12 zu 100% des Referenzwerts, Biotin 300%. Vor Blutuntersuchungen Biotin erwähnen.",
        readMin: "3 Min",
        sections: [
          { h: "Dosis laut Etikett",
            html: dose([["B1–B12", "100%", "pro Kapsel"], ["Biotin", "150 µg", "300%"], ["Einnahme", "1 täglich", "zur Mahlzeit"]]) + NOTE.de },
          { h: "Biotin und Laborwerte",
            html: "<p>Biotin kann Laborwerte verfälschen (" + A("https://www.fda.gov/medical-devices/safety-communications/update-fda-warns-biotin-may-interfere-lab-tests-fda-safety-communication", "FDA") + ").</p>" + more("capsule-b-complex", "de") + shop("de") },
        ],
        callouts: [{ title: "Biotin", text: "Vor Bluttests erwähnen." }],
      },
      it: {
        title: "Complesso B: otto vitamine B in una capsula",
        kicker: "Journal · Capsule · Vitamine",
        lead: "B1–B12 al 100% del riferimento, biotina 300%. Prima degli esami del sangue segnalare la biotina.",
        readMin: "3 min",
        sections: [
          { h: "Dose in etichetta",
            html: dose([["B1–B12", "100%", "per capsula"], ["Biotina", "150 µg", "300%"], ["Assunzione", "1 al giorno", "al pasto"]]) + NOTE.it },
          { h: "Biotina ed esami",
            html: "<p>La biotina può alterare alcuni esami (" + A("https://www.fda.gov/medical-devices/safety-communications/update-fda-warns-biotin-may-interfere-lab-tests-fda-safety-communication", "FDA") + ").</p>" + more("capsule-b-complex", "it") + shop("it") },
        ],
        callouts: [{ title: "Biotina", text: "Segnalarla prima degli esami." }],
      },
    }),

    // ---------------------------------------------------------------- Глюкозамин
    art("capsule-glucosamine", "soon-glucosamine", [SRC.nccihGlc, SRC.gait], {
      ru: {
        title: "Глюкозамин + хондроитин + MSM: 1500, 1200 и 1000 мг — что известно по исследованиям",
        kicker: "Журнал · Капсулы · Суставы",
        lead: "Самая «тяжёлая» банка линейки: четыре капсулы в день дают 1500 мг глюкозамина сульфата, 1200 мг хондроитина сульфата и 1000 мг метилсульфонилметана. Разбираем дозу, честно пересказываем исследования и называем, кому нужен врач.",
        readMin: "7 мин",
        sections: [
          { h: "Три компонента",
            html: "<p>Глюкозамин и хондроитин — вещества, из которых организм строит хрящевую ткань. В добавках их получают из природного сырья. MSM (метилсульфонилметан) — органическое соединение серы, его часто добавляют в такие комплексы.</p>" +
              "<p>Капсула крупная — 1070 мг, в банке 120 штук, то есть на месячный курс.</p>" },
          { h: "Доза с этикетки",
            html: dose([["Глюкозамина сульфат", "1500 мг", "214% РСП*"], ["Хондроитин сульфат", "1200 мг", "200% РСП*"], ["MSM", "1000 мг", "процент не указан"], ["Приём", "2 × 2", "по 2 капсулы 2 раза в день, с едой"]]) +
              "<p>Курс — 1 месяц. Противопоказания: индивидуальная непереносимость, беременность, кормление грудью, <strong>возраст до 18 лет</strong>. Перед применением рекомендуется консультация врача. СГР AM.01.11.01.003.R.000158.03.24 от 04.03.2024. Срок годности — 3 года.</p>" + NOTE.ru },
          { h: "Что говорят исследования",
            html: "<p>Самое известное исследование — " + A("https://www.nejm.org/doi/full/10.1056/NEJMoa052771", "GAIT (2006)") + ": полторы тысячи людей с болью в коленях. В целом по всем участникам глюкозамин, хондроитин и их сочетание достоверно не отличались от плацебо; в подгруппе с умеренной и сильной болью сочетание выглядело лучше, но это не основной вывод. Обзор " + A("https://www.nccih.nih.gov/health/glucosamine-and-chondroitin-for-osteoarthritis", "NCCIH") + " подытоживает: результаты противоречивы.</p>" +
              "<p>Поэтому честное чтение такое: это дополнительный источник глюкозамина и хондроитина, а не средство, которое лечит артроз или восстанавливает хрящ.</p>" },
          { h: "Кому сначала к врачу",
            html: "<p>По данным " + A("https://www.nccih.nih.gov/health/glucosamine-and-chondroitin-for-osteoarthritis", "NCCIH") + ", глюкозамин может взаимодействовать с варфарином, а людям с аллергией на моллюсков и ракообразных стоит уточнить происхождение сырья. При диабете, болезнях почек и любом постоянном лечении — тоже сначала разговор с врачом. Если сустав болит, опух или ограничено движение — нужен осмотр, а не банка.</p>" + more("capsule-glucosamine", "ru") + shop("ru") },
        ],
        callouts: [
          { title: "4 капсулы в день", text: "По 2 капсулы 2 раза, во время еды." },
          { title: "1500 / 1200 / 1000", text: "Глюкозамин, хондроитин, MSM в суточной дозе." },
          { title: "GAIT, 2006", text: "В целом — без достоверной разницы с плацебо." },
          { title: "Варфарин и аллергия", text: "Сначала к врачу." },
        ],
      },
      en: {
        title: "Glucosamine + chondroitin + MSM: 1500, 1200 and 1000 mg — what research says",
        kicker: "Journal · Capsules · Joints",
        lead: "Four capsules a day give 1500 mg glucosamine sulfate, 1200 mg chondroitin sulfate and 1000 mg MSM. The dose, the evidence in plain words and who should see a doctor first.",
        readMin: "5 min",
        sections: [
          { h: "Label dose",
            html: dose([["Glucosamine sulfate", "1500 mg", "214%*"], ["Chondroitin sulfate", "1200 mg", "200%*"], ["MSM", "1000 mg", "no % on label"], ["Use", "2 × 2", "two capsules twice a day"]]) +
              "<p>Contraindications: intolerance, pregnancy, breastfeeding, under 18.</p>" + NOTE.en },
          { h: "Evidence and cautions",
            html: "<p>In the " + A("https://www.nejm.org/doi/full/10.1056/NEJMoa052771", "GAIT trial (2006)") + " the products did not differ significantly from placebo across all participants. " + A("https://www.nccih.nih.gov/health/glucosamine-and-chondroitin-for-osteoarthritis", "NCCIH") + " calls the results mixed and notes a possible interaction with warfarin and caution with shellfish allergy. This is a supplement, not a treatment for osteoarthritis.</p>" + more("capsule-glucosamine", "en") + shop("en") },
        ],
        callouts: [
          { title: "4 capsules", text: "Two, twice a day." },
          { title: "Warfarin", text: "Doctor first." },
        ],
      },
      de: {
        title: "Glucosamin + Chondroitin + MSM: 1500, 1200 und 1000 mg",
        kicker: "Journal · Kapseln · Gelenke",
        lead: "Vier Kapseln täglich. Studienlage uneinheitlich, kein Arzneimittel.",
        readMin: "3 Min",
        sections: [
          { h: "Dosis laut Etikett",
            html: dose([["Glucosamin", "1500 mg", ""], ["Chondroitin", "1200 mg", ""], ["MSM", "1000 mg", ""]]) + "<p>Nicht unter 18 Jahren.</p>" + NOTE.de },
          { h: "Einordnung",
            html: "<p>GAIT 2006: insgesamt kein signifikanter Unterschied zu Placebo (" + A("https://www.nejm.org/doi/full/10.1056/NEJMoa052771", "NEJM") + "). Vorsicht bei Warfarin und Schalentierallergie (" + A("https://www.nccih.nih.gov/health/glucosamine-and-chondroitin-for-osteoarthritis", "NCCIH") + ").</p>" + more("capsule-glucosamine", "de") + shop("de") },
        ],
        callouts: [{ title: "Warfarin", text: "Erst zum Arzt." }],
      },
      it: {
        title: "Glucosamina + condroitina + MSM: 1500, 1200 e 1000 mg",
        kicker: "Journal · Capsule · Articolazioni",
        lead: "Quattro capsule al giorno. Studi contrastanti, non è un medicinale.",
        readMin: "3 min",
        sections: [
          { h: "Dose in etichetta",
            html: dose([["Glucosamina", "1500 mg", ""], ["Condroitina", "1200 mg", ""], ["MSM", "1000 mg", ""]]) + "<p>Non sotto i 18 anni.</p>" + NOTE.it },
          { h: "Riferimenti",
            html: "<p>GAIT 2006: nel complesso nessuna differenza significativa rispetto al placebo (" + A("https://www.nejm.org/doi/full/10.1056/NEJMoa052771", "NEJM") + "). Cautela con warfarin e allergia ai crostacei (" + A("https://www.nccih.nih.gov/health/glucosamine-and-chondroitin-for-osteoarthritis", "NCCIH") + ").</p>" + more("capsule-glucosamine", "it") + shop("it") },
        ],
        callouts: [{ title: "Warfarin", text: "Prima il medico." }],
      },
    })
  );
})();
