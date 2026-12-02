/**
 * About and FAQ copy. Russian is the source text from the brand.
 * Other languages follow the same facts.
 */
(function () {
  const contact = '<a href="#contact">«Контакты»</a>';
  const contactEn = '<a href="#contact">Contacts</a>';
  const contactDe = '<a href="#contact">Kontakt</a>';
  const contactIt = '<a href="#contact">Contatti</a>';
  const site = '<a href="https://horbi.org/">horbi.org</a>';

  function qa(q, a) {
    return `<details class="faq-item"><summary>${q}</summary><div class="faq-a">${a}</div></details>`;
  }

  const ru = {
    title: "О бренде HÖRBI",
    html: `
      <p>HÖRBI (HORBI, «Хорби») — бренд биологически активных добавок к пище, принадлежащий группе компаний «ТПК Успешное Дело», в которую входят ООО «ТПК Успешное Дело» и ООО «МТПК». Мы объединяем немецкие формулы, тщательный подход к составам и внимание к происхождению ингредиентов.</p>
      <p>Наша задача — создавать продукты с понятным составом для людей, которые осознанно подходят к питанию и заботе о себе.</p>
      <h3>За брендом — более 10 лет опыта</h3>
      <p>Группа компаний «ТПК Успешное Дело» — крупная дистрибьюторская компания, которая более 10 лет работает на рынке товаров повседневного спроса — FMCG. Группа специализируется на онлайн- и офлайн-торговле, развивая поставки через маркетплейсы, розничные и оптовые каналы продаж.</p>
      <p>Этот опыт стал основой для развития HÖRBI: понимание потребностей покупателей, работа с поставщиками и организация дистрибуции помогают делать продукцию бренда доступной широкой аудитории.</p>
      <h3>Немецкие формулы и внимание к составу</h3>
      <p>При производстве продукции HÖRBI используются немецкие формулы. Каждый состав тщательно выверяется: мы уделяем внимание выбору компонентов, их сочетанию и содержанию в рекомендуемой суточной порции.</p>
      <p>При работе над продуктами учитываются применимые требования законодательства, данные о безопасности ингредиентов и современные медицинские и нутрициологические рекомендации. Для нас важно, чтобы информация о составе и применении была точной, понятной и соответствовала документации на конкретный продукт.</p>
      <h3>Ингредиенты, соответствующие требованиям халяль</h3>
      <p>При производстве HÖRBI используются только компоненты, соответствующие требованиям халяль, что подтверждается соответствующими сертификатами.</p>
      <p>Для нас происхождение сырья — существенная часть работы над продуктом. Мы внимательно относимся к выбору ингредиентов и учитываем потребности покупателей, которым важно соответствие продукции их убеждениям и образу жизни.</p>
      <h3>Ассортимент HÖRBI</h3>
      <p>В линейке HÖRBI представлены жидкий хлорофилл, магний в хелатной и цитратной формах с витамином B6, морской коллаген, инозитол и другие комплексы с витаминами, минералами и растительными компонентами.</p>
      <p>Мы развиваем ассортимент, сохраняя общий подход: тщательно проработанные составы, понятная информация о компонентах и удобные форматы применения.</p>
      <h3>HÖRBI в странах СНГ</h3>
      <p>Продукция HÖRBI представлена во всех странах СНГ. Покупатели могут приобрести продукты бренда на Wildberries, Ozon и Яндекс Маркете, а также в аптеках. Ассортимент и наличие зависят от страны и конкретной точки продаж.</p>
      <p>Мы развиваем партнёрскую сеть, чтобы продукция HÖRBI была доступна покупателям через привычные и удобные каналы.</p>
      <p class="about-signoff">HÖRBI — немецкие формулы, тщательно выверенные составы и внимание к каждому ингредиенту.</p>
      <p class="about-note">Биологически активные добавки к пище. Не являются лекарственными средствами.</p>
    `,
    faqTitle: "Часто задаваемые вопросы о HÖRBI",
    faq: [
      ["Что такое HÖRBI?", `<p>HÖRBI — бренд биологически активных добавок к пище российского производства, созданных с использованием немецких формул. В ассортименте представлены жидкий хлорофилл, аминокислоты, витамины, минералы и многокомпонентные комплексы.</p><p>HÖRBI, HORBI и «Хорби» — варианты написания названия одного бренда.</p>`],
      ["Кому принадлежит бренд HÖRBI?", `<p>HÖRBI принадлежит группе компаний «ТПК Успешное Дело», в которую входят ООО «ТПК Успешное Дело» и ООО «МТПК».</p><p>Группа более 10 лет работает на рынке товаров повседневного спроса — FMCG. Это крупная дистрибьюторская компания, специализирующаяся на онлайн- и офлайн-торговле через маркетплейсы, розничные и оптовые каналы.</p>`],
      ["Где производится продукция HÖRBI?", `<p>Продукция HÖRBI производится в России с использованием немецких формул.</p><p>На каждой упаковке указаны изготовитель, его адрес и сведения о конкретном продукте.</p>`],
      ["Как вы проверяете составы продуктов?", `<p>Мы тщательно выверяем составы: уделяем внимание происхождению ингредиентов, их формам, сочетанию и содержанию в рекомендуемой суточной порции.</p><p>При работе над продуктами учитываются применимые требования законодательства, данные о безопасности компонентов и современные медицинские и нутрициологические рекомендации. Информация на упаковке соответствует документации на продукт.</p>`],
      ["Соответствуют ли ингредиенты HÖRBI требованиям халяль?", `<p>Да. При производстве HÖRBI используются только компоненты, соответствующие требованиям халяль. Это подтверждается соответствующими сертификатами.</p><p>Чтобы получить сведения о сертификате на конкретный компонент или продукт, напишите нам через раздел ${contact} и укажите название интересующей добавки.</p>`],
      ["Какие продукты выпускает HÖRBI?", `<p>Линейка HÖRBI включает 16 товарных позиций: 11 добавок в капсулах и 5 вариантов вкуса жидкого хлорофилла.</p><p>Добавки в капсулах:</p><ul><li>HÖRBI L-аргинин AAKG 1000 мг.</li><li>HÖRBI Цинка пиколинат 25 мг.</li><li>HÖRBI L-таурин 1000 мг.</li><li>HÖRBI Витамин D3 600 МЕ + K2.</li><li>HÖRBI Инозитол + фолиевая кислота.</li><li>HÖRBI Морской коллаген с гиалуроновой кислотой.</li><li>HÖRBI Комплекс витаминов группы B — от B1 до B12.</li><li>HÖRBI Комплекс глюкозамин + хондроитин + MSM.</li><li>HÖRBI Магний хелат + B6.</li><li>HÖRBI Магний цитрат 800 мг + B6.</li><li>HÖRBI Тестобустер.</li></ul><p>Жидкий хлорофилл HÖRBI — концентрат во флаконах по 500 мл, рассчитанных на 100 порций, в пяти вариантах вкуса:</p><ul><li>мята;</li><li>чёрная смородина;</li><li>маракуйя;</li><li>малина;</li><li>лесные ягоды.</li></ul><p>Подробный состав, содержание действующих веществ в суточной порции, рекомендации по применению и противопоказания указаны на упаковке и в карточке каждого продукта.</p>`],
      ["Планируется ли расширение ассортимента HÖRBI?", `<p>Да. Текущая линейка — только начало развития ассортимента HÖRBI. В 2027 году мы планируем представить около 100 дополнительных товарных позиций (SKU), расширяя выбор составов и форматов продукции.</p><p>Следите за новинками на официальном сайте ${site} и в магазинах бренда на Wildberries, Ozon и Яндекс Маркете.</p>`],
      ["Где купить продукцию HÖRBI онлайн?", `<p>Продукцию HÖRBI (HORBI, «Хорби») можно приобрести на Wildberries, Ozon и Яндекс Маркете.</p><p>Ссылки на магазины бренда размещены на официальном сайте ${site}. Цены, наличие, условия оплаты и доставки уточняйте в выбранном магазине. При покупке обращайте внимание на отметку «Оригинал», присвоенную маркетплейсом.</p>`],
      ["Продаётся ли продукция HÖRBI в аптеках?", `<p>Да, продукция HÖRBI представлена в аптеках. Наличие и ассортимент уточняйте в аптеках своего города.</p>`],
      ["В каких странах представлена продукция HÖRBI?", `<p>Продукция HÖRBI (HORBI, «Хорби») представлена в России и странах СНГ: Беларуси, Казахстане, Кыргызстане (Киргизии), Узбекистане, Таджикистане, Туркменистане, Армении, Азербайджане и Молдове.</p><p>Ассортимент и каналы продаж могут различаться в зависимости от страны. Возможность доставки по вашему адресу проверяйте на выбранном маркетплейсе или уточняйте у продавца до оформления заказа.</p>`],
      ["Как убедиться, что я покупаю оригинальную продукцию HÖRBI?", `<p>При покупке на маркетплейсе обращайте внимание на отметку «Оригинал», присвоенную самой площадкой. Это специальный статус, который предоставляется по правилам маркетплейса и связан с подтверждением оригинальности товара или прав продавца на его реализацию.</p><p>Для покупки используйте ссылки на магазины с официального сайта HÖRBI. После получения дополнительно проверьте целостность упаковки и код маркировки «Честный ЗНАК».</p><p>Вся продукция HÖRBI оформляется с соблюдением применимых требований к упаковке и маркировке БАДов. Все БАДы бренда маркируются в системе «Честный ЗНАК».</p>`],
      ["Как проверить HÖRBI через «Честный ЗНАК»?", `<p>Проверить маркировку можно самостоятельно с помощью смартфона:</p><ol><li>Установите официальное приложение «Честный ЗНАК».</li><li>Найдите на упаковке квадратный код Data Matrix.</li><li>Откройте сканер в приложении и наведите камеру на код.</li><li>Сравните сведения о товаре в приложении с информацией на упаковке и ознакомьтесь с результатом проверки.</li></ol><p>Используйте именно код маркировки Data Matrix: обычный QR-код со ссылкой на сайт выполняет другую функцию.</p><p>Если код не считывается, попробуйте изменить освещение и положение камеры. Если приложение сообщает о проблеме или данные не совпадают, сохраните упаковку и результат проверки и обратитесь к продавцу либо к нам через раздел ${contact}.</p>`],
      ["Где посмотреть состав и документы на продукт?", `<p>Полный состав, рекомендуемая суточная порция, способ применения, противопоказания и условия хранения указаны на упаковке. Эти сведения также следует проверять в карточке конкретного товара.</p><p>Для получения регистрационных документов или сертификатов напишите нам через раздел ${contact}, указав полное название продукта. Если вопрос касается уже купленной упаковки, приложите фотографию этикетки и номер партии.</p>`],
      ["Являются ли продукты HÖRBI лекарствами?", `<p>Нет. Продукция HÖRBI — биологически активные добавки к пище, а не лекарственные средства.</p><p>БАДы не заменяют назначенное лечение и полноценный разнообразный рацион. Выбирать продукт необходимо с учётом его состава, рекомендаций по применению и индивидуальных ограничений.</p>`],
      ["Как правильно принимать HÖRBI?", `<p>Принимайте конкретный продукт по рекомендациям на его упаковке. Соблюдайте указанную суточную порцию, способ и продолжительность приёма.</p><p>У разных добавок HÖRBI разные составы и схемы применения, поэтому единой дозировки для всей линейки нет. Не превышайте рекомендуемую порцию.</p>`],
      ["Можно ли одновременно принимать несколько добавок HÖRBI?", `<p>Возможность совместного приёма зависит от состава каждого продукта, суммарного количества повторяющихся компонентов и вашего состояния здоровья.</p><p>Перед сочетанием добавок согласуйте схему со специалистом. Сообщите ему названия и составы всех добавок и лекарств, которые уже принимаете. Принадлежность продуктов одному бренду сама по себе не означает, что их нужно принимать вместе.</p>`],
      ["Можно ли принимать HÖRBI детям, беременным и кормящим женщинам?", `<p>Ориентируйтесь на возрастные ограничения и противопоказания конкретного продукта. Добавку, предназначенную для взрослых, нельзя самостоятельно давать ребёнку, просто уменьшив порцию.</p><p>Во время беременности, грудного вскармливания и при выборе добавок для ребёнка согласуйте применение с врачом. Если соответствующее состояние указано в противопоказаниях, продукт применять нельзя.</p>`],
      ["Как хранить продукцию HÖRBI?", `<p>Соблюдайте температуру и другие условия хранения, указанные на упаковке конкретного продукта. Храните добавки в недоступном для детей месте.</p><p>Для жидкого хлорофилла отдельно проверьте условия и срок хранения после вскрытия. Дата окончания общего срока годности не заменяет ограничение по использованию открытого флакона.</p>`],
      ["Что делать, если упаковка повреждена или возник вопрос по заказу?", `<p>Если нарушена целостность первичной упаковки или защитных элементов, не используйте продукт до выяснения обстоятельств.</p><p>Сфотографируйте повреждение, этикетку, номер партии и код маркировки. По вопросам доставки, возврата или комплектации обратитесь в поддержку площадки, на которой оформлен заказ. По вопросам самого продукта дополнительно свяжитесь с HÖRBI через раздел ${contact}.</p>`],
      ["Как связаться с HÖRBI?", `<p>Актуальные способы связи размещены в разделе ${contact} на сайте ${site}.</p><p>Чтобы мы могли разобраться в вопросе, укажите название продукта и причину обращения. Для вопросов по покупке добавьте название магазина или маркетплейса, номер заказа и фотографии упаковки, если они нужны для проверки.</p>`],
    ].map(([q, a]) => qa(q, a)).join(""),
    faqFoot: `Не нашли ответ на свой вопрос? Напишите нам через раздел ${contact}.`,
  };

  const en = {
    title: "About HÖRBI",
    html: `
      <p>HÖRBI (HORBI, “Khorbi”) is a food-supplement brand owned by the TPK Uspeshnoe Delo group, which includes OOO TPK Uspeshnoe Delo and OOO MTPK. We bring together German formulas, a careful approach to composition, and attention to where ingredients come from.</p>
      <p>Our task is to make products with a clear composition for people who are deliberate about food and self-care.</p>
      <h3>More than 10 years behind the brand</h3>
      <p>The TPK Uspeshnoe Delo group is a large distribution company that has worked in everyday consumer goods — FMCG — for more than 10 years. The group specialises in online and offline trade, supplying marketplaces, retail, and wholesale.</p>
      <p>That experience is the basis of HÖRBI: understanding what buyers need, working with suppliers, and organising distribution make the brand’s products available to a wide audience.</p>
      <h3>German formulas and attention to composition</h3>
      <p>HÖRBI products are made with German formulas. Each composition is checked carefully: we pay attention to the choice of components, how they are combined, and how much is in the recommended daily portion.</p>
      <p>Work on a product takes into account the applicable legal requirements, safety data on the ingredients, and current medical and nutrition guidance. The information on composition and use should be accurate, clear, and match the documents for that product.</p>
      <h3>Ingredients that meet halal requirements</h3>
      <p>HÖRBI production uses only components that meet halal requirements, confirmed by the relevant certificates.</p>
      <p>Where the raw material comes from is a real part of the work. We choose ingredients with care and take into account buyers for whom that match with their beliefs and way of life matters.</p>
      <h3>The HÖRBI range</h3>
      <p>The line includes liquid chlorophyll, magnesium in chelate and citrate forms with vitamin B6, marine collagen, inositol, and other complexes with vitamins, minerals, and plant components.</p>
      <p>We grow the range while keeping the same approach: carefully worked compositions, clear information about the components, and practical formats.</p>
      <h3>HÖRBI in the CIS</h3>
      <p>HÖRBI products are available across the CIS. Buyers can find them on Wildberries, Ozon, and Yandex Market, and in pharmacies. The range and stock depend on the country and the specific shop.</p>
      <p>We are building a partner network so HÖRBI is available through familiar channels.</p>
      <p class="about-signoff">HÖRBI — German formulas, carefully checked compositions, and attention to every ingredient.</p>
      <p class="about-note">Food supplements. Not medicinal products.</p>
    `,
    faqTitle: "Frequently asked questions about HÖRBI",
    faq: [
      ["What is HÖRBI?", `<p>HÖRBI is a Russian-made food-supplement brand created with German formulas. The range includes liquid chlorophyll, amino acids, vitamins, minerals, and multi-component complexes.</p><p>HÖRBI, HORBI, and “Khorbi” are spellings of the same brand name.</p>`],
      ["Who owns HÖRBI?", `<p>HÖRBI belongs to the TPK Uspeshnoe Delo group, which includes OOO TPK Uspeshnoe Delo and OOO MTPK.</p><p>The group has worked in everyday consumer goods — FMCG — for more than 10 years. It is a large distributor in online and offline trade through marketplaces, retail, and wholesale.</p>`],
      ["Where are HÖRBI products made?", `<p>HÖRBI products are made in Russia using German formulas.</p><p>Each pack names the manufacturer, the address, and the details of that product.</p>`],
      ["How do you check the formulas?", `<p>We check compositions carefully: the origin of ingredients, their forms, how they are combined, and the amount in the recommended daily portion.</p><p>Work on a product takes into account applicable law, safety data, and current medical and nutrition guidance. The pack matches the documents for that product.</p>`],
      ["Do HÖRBI ingredients meet halal requirements?", `<p>Yes. HÖRBI production uses only components that meet halal requirements. The relevant certificates confirm this.</p><p>For a certificate on a specific component or product, write through ${contactEn} and name the supplement.</p>`],
      ["Which products does HÖRBI make?", `<p>The line has 16 items: 11 capsule supplements and 5 tastes of liquid chlorophyll.</p><p>Capsules:</p><ul><li>HÖRBI L-arginine AAKG 1000 mg.</li><li>HÖRBI Zinc picolinate 25 mg.</li><li>HÖRBI L-taurine 1000 mg.</li><li>HÖRBI Vitamin D3 600 IU + K2.</li><li>HÖRBI Inositol + folic acid.</li><li>HÖRBI Marine collagen with hyaluronic acid.</li><li>HÖRBI B-vitamin complex, B1 to B12.</li><li>HÖRBI Glucosamine + chondroitin + MSM.</li><li>HÖRBI Magnesium chelate + B6.</li><li>HÖRBI Magnesium citrate 800 mg + B6.</li><li>HÖRBI Testobooster.</li></ul><p>HÖRBI liquid chlorophyll is a concentrate in 500 ml bottles, counted as 100 portions, in five tastes:</p><ul><li>mint;</li><li>blackcurrant;</li><li>passion fruit;</li><li>raspberry;</li><li>forest berries.</li></ul><p>The full composition, the actives in a daily portion, how to use the product, and the contraindications are on the pack and on each product card.</p>`],
      ["Will the range grow?", `<p>Yes. The current line is only the start. In 2027 we plan to present about 100 additional SKUs, widening the choice of compositions and formats.</p><p>Watch ${site} and the brand shops on Wildberries, Ozon, and Yandex Market.</p>`],
      ["Where can I buy HÖRBI online?", `<p>HÖRBI (HORBI, “Khorbi”) is sold on Wildberries, Ozon, and Yandex Market.</p><p>Shop links are on ${site}. Check price, stock, payment, and delivery in the shop you choose. Look for the marketplace’s own “Original” mark.</p>`],
      ["Is HÖRBI sold in pharmacies?", `<p>Yes. Stock and the range depend on the pharmacy in your city.</p>`],
      ["In which countries is HÖRBI sold?", `<p>HÖRBI is sold in Russia and the CIS: Belarus, Kazakhstan, Kyrgyzstan, Uzbekistan, Tajikistan, Turkmenistan, Armenia, Azerbaijan, and Moldova.</p><p>The range and sales channels can differ by country. Check delivery to your address on the marketplace, or with the seller, before you order.</p>`],
      ["How do I know it is original HÖRBI?", `<p>On a marketplace, look for the “Original” mark given by that platform. It is a status under the marketplace’s own rules, tied to confirmation of the goods or of the seller’s right to sell them.</p><p>Use the shop links from the official HÖRBI site. After delivery, also check that the pack is intact and that the Chestny ZNAK code is there.</p><p>HÖRBI products are packed and labelled under the rules that apply to food supplements. Every HÖRBI supplement is marked in Chestny ZNAK.</p>`],
      ["How do I check HÖRBI in Chestny ZNAK?", `<p>You can check the mark yourself with a phone:</p><ol><li>Install the official Chestny ZNAK app.</li><li>Find the square Data Matrix code on the pack.</li><li>Open the scanner and point the camera at the code.</li><li>Compare the product details in the app with the pack and read the result.</li></ol><p>Use the Data Matrix mark. An ordinary QR code that opens a website does a different job.</p><p>If the code will not scan, change the light and the camera angle. If the app reports a problem or the details do not match, keep the pack and the result and contact the seller or us through ${contactEn}.</p>`],
      ["Where are the composition and the documents?", `<p>The full composition, the recommended daily portion, how to take it, contraindications, and storage are on the pack. Check the same details on the product card.</p><p>For registration documents or certificates, write through ${contactEn} and give the full product name. If the question is about a pack you already bought, add a photo of the label and the batch number.</p>`],
      ["Are HÖRBI products medicines?", `<p>No. HÖRBI products are food supplements, not medicinal products.</p><p>Supplements do not replace prescribed treatment or a varied diet. Choose a product by its composition, the directions, and your own limits.</p>`],
      ["How should I take HÖRBI?", `<p>Follow the directions on that product’s pack. Keep to the stated daily portion, the method, and the length of use.</p><p>HÖRBI supplements do not share one dose. Do not take more than the recommended portion.</p>`],
      ["Can I take several HÖRBI supplements together?", `<p>That depends on each composition, the combined amount of any ingredient that repeats, and your health.</p><p>Agree a plan with a professional before you combine them. Tell them the names and compositions of every supplement and medicine you already take. Sharing a brand does not mean the products should be taken together.</p>`],
      ["Can children, or pregnant or breastfeeding women, take HÖRBI?", `<p>Follow the age limits and contraindications of the specific product. A product made for adults should not be given to a child just by reducing the portion.</p><p>During pregnancy, breastfeeding, and when choosing a supplement for a child, agree the use with a doctor. If that condition is listed as a contraindication, do not use the product.</p>`],
      ["How should I store HÖRBI?", `<p>Follow the temperature and other storage conditions on that pack. Keep supplements out of children’s reach.</p><p>For liquid chlorophyll, also check the conditions and the time limit after opening. The date on the unopened product does not replace the limit for an opened bottle.</p>`],
      ["What if the pack is damaged, or I have a question about an order?", `<p>If the primary pack or a protective element is broken, do not use the product until the situation is clear.</p><p>Photograph the damage, the label, the batch number, and the marking code. For delivery, returns, or what was in the parcel, contact the platform where you ordered. For a question about the product itself, also write to HÖRBI through ${contactEn}.</p>`],
      ["How do I contact HÖRBI?", `<p>Current contact details are in ${contactEn} on ${site}.</p><p>Name the product and why you are writing. For a purchase, add the shop or marketplace, the order number, and photos of the pack if they are needed.</p>`],
    ].map(([q, a]) => qa(q, a)).join(""),
    faqFoot: `Did not find an answer? Write to us through ${contactEn}.`,
  };

  const packs = { ru, en };

  packs.de = {
    title: "Über die Marke HÖRBI",
    html: `
      <p>HÖRBI (HORBI, „Chorbi“) ist eine Marke für Nahrungsergänzungsmittel der Gruppe TPK Uspeshnoe Delo, zu der OOO TPK Uspeshnoe Delo und OOO MTPK gehören. Wir verbinden deutsche Formeln, eine sorgfältige Arbeit an den Zusammensetzungen und Aufmerksamkeit für die Herkunft der Inhaltsstoffe.</p>
      <p>Unsere Aufgabe ist es, Produkte mit klarer Zusammensetzung für Menschen zu machen, die bewusst mit Ernährung und Selbstfürsorge umgehen.</p>
      <h3>Mehr als 10 Jahre hinter der Marke</h3>
      <p>Die Gruppe TPK Uspeshnoe Delo ist ein großes Vertriebsunternehmen und arbeitet seit mehr als 10 Jahren im Markt für Güter des täglichen Bedarfs — FMCG. Die Gruppe handelt online und offline über Marktplätze, Einzelhandel und Großhandel.</p>
      <p>Diese Erfahrung ist die Grundlage von HÖRBI: die Bedürfnisse der Käufer zu verstehen, mit Lieferanten zu arbeiten und den Vertrieb zu organisieren, damit die Produkte vielen Menschen zugänglich sind.</p>
      <h3>Deutsche Formeln und Blick auf die Zusammensetzung</h3>
      <p>HÖRBI-Produkte werden mit deutschen Formeln hergestellt. Jede Zusammensetzung wird genau geprüft: Auswahl der Komponenten, ihre Kombination und der Gehalt in der empfohlenen Tagesportion.</p>
      <p>Dabei gelten die anwendbaren gesetzlichen Anforderungen, Sicherheitsdaten zu den Inhaltsstoffen und aktuelle medizinische und ernährungswissenschaftliche Empfehlungen. Angaben zu Zusammensetzung und Anwendung sollen genau und verständlich sein und zur Dokumentation des jeweiligen Produkts passen.</p>
      <h3>Zutaten nach Halal-Anforderungen</h3>
      <p>Bei der Herstellung von HÖRBI werden nur Komponenten verwendet, die den Halal-Anforderungen entsprechen. Das bestätigen die jeweiligen Zertifikate.</p>
      <p>Die Herkunft der Rohstoffe ist ein wesentlicher Teil der Arbeit. Wir wählen Inhaltsstoffe sorgfältig und berücksichtigen Käufer, denen die Übereinstimmung mit Überzeugung und Lebensweise wichtig ist.</p>
      <h3>Das Sortiment</h3>
      <p>Die Linie umfasst flüssiges Chlorophyll, Magnesium als Chelat und als Citrat mit Vitamin B6, Meereskollagen, Inositol und weitere Komplexe mit Vitaminen, Mineralstoffen und pflanzlichen Komponenten.</p>
      <p>Wir erweitern das Sortiment und behalten denselben Ansatz: sorgfältig ausgearbeitete Zusammensetzungen, klare Angaben und praktische Formen.</p>
      <h3>HÖRBI in der GUS</h3>
      <p>HÖRBI ist in allen GUS-Ländern erhältlich: auf Wildberries, Ozon und Yandex Market sowie in Apotheken. Sortiment und Verfügbarkeit hängen vom Land und von der Verkaufsstelle ab.</p>
      <p>Wir bauen ein Partnernetz auf, damit HÖRBI über vertraute Wege erreichbar ist.</p>
      <p class="about-signoff">HÖRBI — deutsche Formeln, genau geprüfte Zusammensetzungen und Aufmerksamkeit für jeden Inhaltsstoff.</p>
      <p class="about-note">Nahrungsergänzungsmittel. Keine Arzneimittel.</p>
    `,
    faqTitle: "Häufige Fragen zu HÖRBI",
    faq: en.faq.replaceAll(contactEn, contactDe).replaceAll("Frequently asked questions about HÖRBI", "Häufige Fragen zu HÖRBI"),
    faqFoot: `Keine Antwort gefunden? Schreiben Sie uns über ${contactDe}.`,
  };

  packs.it = {
    title: "Il marchio HÖRBI",
    html: `
      <p>HÖRBI (HORBI, «Chorbi») è un marchio di integratori alimentari del gruppo TPK Uspeshnoe Delo, che comprende OOO TPK Uspeshnoe Delo e OOO MTPK. Uniamo formule tedesche, un lavoro attento sulle composizioni e attenzione all’origine degli ingredienti.</p>
      <p>Il nostro compito è creare prodotti dalla composizione chiara per chi sceglie con consapevolezza alimentazione e cura di sé.</p>
      <h3>Oltre 10 anni alle spalle del marchio</h3>
      <p>Il gruppo TPK Uspeshnoe Delo è una grande società di distribuzione e da più di 10 anni opera nel mercato dei beni di largo consumo — FMCG. Il gruppo commercia online e offline, attraverso marketplace, dettaglio e ingrosso.</p>
      <p>Questa esperienza è la base di HÖRBI: capire le esigenze di chi acquista, lavorare con i fornitori e organizzare la distribuzione rende i prodotti accessibili a un pubblico ampio.</p>
      <h3>Formule tedesche e attenzione alla composizione</h3>
      <p>I prodotti HÖRBI sono realizzati con formule tedesche. Ogni composizione è verificata con cura: scelta dei componenti, loro combinazione e quantità nella porzione giornaliera consigliata.</p>
      <p>Nel lavoro su un prodotto si tengono presenti i requisiti di legge applicabili, i dati di sicurezza degli ingredienti e le indicazioni mediche e nutrizionali attuali. Le informazioni su composizione e uso devono essere precise, chiare e coerenti con i documenti di quel prodotto.</p>
      <h3>Ingredienti conformi ai requisiti halal</h3>
      <p>Nella produzione HÖRBI si usano solo componenti conformi ai requisiti halal, come confermato dai relativi certificati.</p>
      <p>L’origine della materia prima è una parte sostanziale del lavoro. Scegliamo gli ingredienti con attenzione e teniamo conto di chi vuole che il prodotto sia coerente con le proprie convinzioni e il proprio stile di vita.</p>
      <h3>La gamma HÖRBI</h3>
      <p>La linea comprende clorofilla liquida, magnesio in forma chelata e citrato con vitamina B6, collagene marino, inositolo e altri complessi con vitamine, minerali e componenti vegetali.</p>
      <p>Ampliamo la gamma mantenendo lo stesso approccio: composizioni curate, informazioni chiare e formati pratici.</p>
      <h3>HÖRBI nei paesi della CSI</h3>
      <p>I prodotti HÖRBI sono presenti in tutti i paesi della CSI. Si acquistano su Wildberries, Ozon e Yandex Market e in farmacia. Gamma e disponibilità dipendono dal paese e dal punto vendita.</p>
      <p>Stiamo costruendo una rete di partner perché HÖRBI sia raggiungibile attraverso canali abituali.</p>
      <p class="about-signoff">HÖRBI — formule tedesche, composizioni verificate con cura e attenzione a ogni ingrediente.</p>
      <p class="about-note">Integratori alimentari. Non sono medicinali.</p>
    `,
    faqTitle: "Domande frequenti su HÖRBI",
    faq: en.faq.replaceAll(contactEn, contactIt),
    faqFoot: `Non hai trovato la risposta? Scrivici dalla sezione ${contactIt}.`,
  };

  window.HORBI_ABOUT = packs;

  window.renderHorbiAbout = function (lang) {
    const pack = packs[lang] || packs.ru;
    const title = document.getElementById("about-title");
    const copy = document.getElementById("about-copy");
    const faqTitle = document.getElementById("faq-title");
    const list = document.getElementById("faq-list");
    const foot = document.getElementById("faq-foot");
    if (title) title.textContent = pack.title;
    if (copy) copy.innerHTML = pack.html;
    const lead = document.getElementById("hero-lead");
    if (lead) {
      const paras = pack.html.match(/<p>[\s\S]*?<\/p>/g) || [];
      lead.innerHTML = paras.slice(0, 2).join("");
    }
    if (faqTitle) faqTitle.textContent = pack.faqTitle;
    if (list) list.innerHTML = pack.faq;
    if (foot) foot.innerHTML = pack.faqFoot || "";
  };
})();
