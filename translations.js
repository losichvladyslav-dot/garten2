/* ============================================================
   ÜBERSETZUNGEN — DE / UK / EN / RU
   Alle Texte der Seite befinden sich hier. Um einen Text zu
   ändern, suche den passenden Schlüssel und bearbeite ihn.
   ============================================================ */

const TRANSLATIONS = {

/* ================= DEUTSCH (Standard) ================= */
de: {
  meta: {
    title: "Gartenpflege Wien | Gartenservice, Rasenpflege & Heckenschnitt",
    description: "Professionelle Gartenpflege, Rasenpflege, Heckenschnitt und Gartenreinigung in Wien und bis zu 100 km Umgebung. Faire Preise ab 35 €/Stunde. Kostenloses Angebot per WhatsApp."
  },
  nav: { home:"Startseite", services:"Leistungen", seasons:"Saisonkalender", prices:"Preise", projects:"Projekte", about:"Über uns", faq:"FAQ", contact:"Kontakt", offerBtn:"Kostenloses Angebot" },
  hero: {
    eyebrow: "Gartenservice in Wien & Umgebung",
    title: "Gartenpflege & Gartenservice in Wien",
    subtitle: "Professionelle Gartenpflege, Rasenpflege, Reinigung und Außenarbeiten in Wien und bis zu 100 km Umgebung.",
    ctaOffer: "Kostenloses Angebot anfragen",
    ctaWhatsapp: "WhatsApp kontaktieren",
    badges: ["Zuverlässig","Faire Preise","Schnelle Termine","Wien & Umgebung","Einmalige & regelmäßige Arbeiten"]
  },
  services: {
    eyebrow: "Leistungen",
    title: "Alles für Ihren Garten — aus einer Hand",
    subtitle: "Von der regelmäßigen Pflege bis zur einmaligen Reinigung: Wir übernehmen die Arbeit an Ihrem Garten, Rasen und Außenbereich.",
    items: [
      { icon:"leaf", title:"Gartenpflege", desc:"Regelmäßiger Rundum-Service für Ihren Garten.", list:["Regelmäßige Pflege","Unkraut jäten","Pflanzenpflege","Saisonale Arbeiten","Allgemeine Instandhaltung"] },
      { icon:"grass", title:"Rasenpflege", desc:"Ein dichter, gepflegter Rasen das ganze Jahr.", list:["Rasenmähen","Kantenschnitt","Düngung","Rasen ansäen","Rasenerneuerung","Regelmäßige Pflege"] },
      { icon:"hedge", title:"Hecken & Sträucher", desc:"Sauberer Formschnitt für Hecken und Sträucher.", list:["Heckenschnitt","Strauchschnitt","Formgebung","Saisonaler Schnitt"] },
      { icon:"broom", title:"Gartenreinigung", desc:"Laub, Äste und Grünschnitt zuverlässig entfernt.", list:["Laub entfernen","Äste entfernen","Müll & Grünschnitt","Flächenreinigung","Vorbereitung des Gartens"] },
      { icon:"terrace", title:"Terrassen & Außenflächen", desc:"Saubere Terrassen und gepflegte Außenbereiche.", list:["Terrassenreinigung","Reinigung von Außenflächen","Vorbereitung der Fläche"] },
      { icon:"truck", title:"Transport & Entsorgung", desc:"Wir übernehmen Abtransport und Entsorgung.", list:["Gartenabfall-Abtransport","Astwerk-Abtransport","Kleintransporte","Fachgerechte Entsorgung"] }
    ]
  },
  seasons: {
    eyebrow: "Saisonkalender",
    title: "Was machen wir wann?",
    subtitle: "Unsere Arbeiten nach Saison — damit Sie immer wissen, was in Ihrem Garten gerade ansteht.",
    tabs: {
      spring: { label:"Frühling", emoji:"🌱", intro:"Wir machen Ihren Garten fit für die neue Saison.",
        list:["Gartenreinigung nach dem Winter","Laub & Äste entfernen","Bodenvorbereitung","Erster Rasenschnitt","Rasen ansäen","Rasenerneuerung","Düngung","Baum- & Strauchschnitt","Heckenschnitt","Pflanzung","Beetvorbereitung","Allgemeine Frühjahrspflege"] },
      summer: { label:"Sommer", emoji:"☀️", intro:"Im Sommer halten wir Ihren Garten gepflegt und sauber.",
        list:["Regelmäßiges Rasenmähen","Rasenpflege","Kontrolle des Pflanzenzustands","Heckenschnitt","Strauchschnitt","Unkraut jäten","Beetpflege","Gartenreinigung","Terrassenreinigung","Regelmäßige Flächenpflege"] },
      autumn: { label:"Herbst", emoji:"🍂", intro:"Wir bereiten Ihren Garten optimal auf den Winter vor.",
        list:["Laub entfernen","Äste entfernen","Letzter Rasenschnitt","Rasen winterfest machen","Strauchschnitt","Heckenschnitt","Terrassenreinigung","Wintervorbereitung des Gartens","Gartenabfall-Abtransport"] },
      winter: { label:"Winter", emoji:"❄️", intro:"Auch im Winter kümmern wir uns um Ihre Außenflächen und bereiten die nächste Gartensaison vor.",
        list:["Flächenreinigung","Baum- & Strauchschnitt, wenn saisonal sinnvoll","Vorbereitung auf das Frühjahr","Reinigung der Außenbereiche","Ast- & Grünabfall-Abtransport","Winterliche Flächenpflege","Arbeiten je nach Witterung"] }
    },
    winterNote: "Hinweis: Manche Arbeiten sind wetterabhängig und können bei Frost oder Schnee nicht durchgeführt werden."
  },
  prices: {
    eyebrow: "Preise",
    title: "Faire und transparente Preise",
    single: { label:"1 Person", value:"35", unit:"€ / Stunde" },
    double: { label:"2 Personen", value:"70", unit:"€ / Stunde" },
    note: "Die genaue Arbeitsdauer hängt vom Umfang und Aufwand der Arbeit ab.",
    customNote: "Individuelles Angebot nach Aufwand.",
    cta: "Kostenloses Angebot erhalten"
  },
  portfolio: {
    eyebrow: "Projekte",
    title: "Unsere Projekte",
    subtitle: "Ein Einblick in unsere Arbeit. Fotos werden laufend ergänzt.",
    categories: ["Rasen","Gartenpflege","Hecken","Terrassen","Reinigung","Vorher / Nachher"],
    placeholderNote: "Fotos folgen in Kürze."
  },
  about: {
    eyebrow: "Über uns",
    title: "Über uns",
    ownerLabel: "Inhaber",
    text: "Gartenpflege Wien steht für zuverlässige, saubere Arbeit und ehrliche, transparente Preise. Ob einmaliger Auftrag oder regelmäßige Betreuung Ihres Gartens — wir kümmern uns persönlich und mit schneller Kommunikation um Ihr Anliegen.",
    points: ["Zuverlässigkeit","Sorgfalt","Schnelle Kommunikation","Ehrliche Stundenpreise","Individueller Ansatz","Einmalige & regelmäßige Aufträge"]
  },
  whyUs: {
    eyebrow: "Warum wir",
    title: "Warum Gartenpflege Wien",
    items: ["Transparente Preise","35 € / Stunde pro Person","Wien + 100 km Umgebung","Schnelle Kommunikation","Fotos direkt über die Anfrage","Einmalige Arbeiten","Regelmäßige Gartenpflege","Flexible Termine","Saubere Arbeit"]
  },
  reviews: {
    eyebrow: "Kundenbewertungen",
    title: "Kundenbewertungen",
    note: "Diese Seite ist neu — hier erscheinen bald echte Bewertungen zufriedener Kund:innen.",
    placeholders: ["Bewertung folgt","Bewertung folgt","Bewertung folgt"]
  },
  faq: {
    eyebrow: "FAQ",
    title: "Häufige Fragen",
    items: [
      { q:"Was kostet eine Arbeitsstunde?", a:"35 € pro Stunde für eine Person." },
      { q:"Was kostet die Arbeit von zwei Personen?", a:"70 € pro Stunde." },
      { q:"Arbeiten Sie außerhalb von Wien?", a:"Ja. Wir arbeiten in Wien und bis zu 100 km Umgebung." },
      { q:"Kann ich Fotos schicken?", a:"Ja. Sie können Fotos direkt über das Anfrageformular hochladen." },
      { q:"Kann ich regelmäßige Gartenpflege buchen?", a:"Ja, gerne auch als regelmäßigen Termin." },
      { q:"Arbeiten Sie auch einmalig?", a:"Ja, einmalige Aufträge sind ebenso möglich." },
      { q:"Wie kann ich Sie kontaktieren?", a:"Per WhatsApp, Viber oder telefonisch." }
    ]
  },
  form: {
    eyebrow: "Kontakt",
    title: "Kostenloses Angebot anfragen",
    subtitle: "Beschreiben Sie kurz, was Sie brauchen — wir melden uns zeitnah bei Ihnen.",
    serviceLabel: "Was möchten Sie erledigen lassen?",
    services: ["Gartenpflege","Rasen mähen","Rasenpflege","Hecke schneiden","Sträucher schneiden","Gartenreinigung","Terrassenreinigung","Transport / Entsorgung","Sonstiges"],
    descLabel: "Ihre Beschreibung",
    descPlaceholder: "z. B. Ich brauche Rasenmähen für ca. 300 m² und Heckenschneiden.",
    photosLabel: "Fotos hinzufügen (optional)",
    photosHint: "Bis zu 5 Fotos, hilft uns bei der Einschätzung des Aufwands.",
    nameLabel: "Name",
    phoneLabel: "Telefonnummer",
    addressLabel: "Adresse / Bezirk",
    addressPlaceholder: "z. B. 1230 Wien",
    dateLabel: "Wunschtermin (optional)",
    submitBtn: "Anfrage senden",
    sending: "Wird gesendet …",
    successTitle: "Vielen Dank für Ihre Anfrage!",
    successText: "Wir haben Ihre Anfrage erhalten und melden uns so schnell wie möglich. Sie können uns die Anfrage zusätzlich direkt per WhatsApp senden:",
    whatsappCta: "Jetzt per WhatsApp senden",
    errorRequired: "Bitte füllen Sie die Pflichtfelder aus (Name, Telefon, Beschreibung).",
    errorGeneric: "Beim Senden ist ein Fehler aufgetreten. Bitte kontaktieren Sie uns direkt per WhatsApp oder Telefon.",
    requiredMark: "*"
  },
  contactBar: { whatsapp:"WhatsApp", viber:"Viber", call:"Anrufen", offer:"Angebot" },
  area: {
    eyebrow: "Einsatzgebiet",
    title: "Unser Einsatzgebiet",
    subtitle: "Wien + bis zu 100 km Umgebung",
    text: "Wir arbeiten in ganz Wien und bis zu 100 km rund um Wien.",
    districtsTitle: "Wiener Bezirke"
  },
  footer: {
    addressTitle: "Adresse",
    contactTitle: "Kontakt",
    linksTitle: "Rechtliches",
    impressum: "Impressum",
    datenschutz: "Datenschutzerklärung",
    rights: "Alle Rechte vorbehalten."
  },
  cookie: {
    text: "Wir verwenden Cookies, um diese Website zu betreiben und ihre Nutzung mit Google Analytics zu verstehen. Optionale Cookies werden erst nach Ihrer Zustimmung geladen.",
    acceptAll: "Alle akzeptieren",
    essentialOnly: "Nur notwendige",
    settingsLink: "Details in der Datenschutzerklärung"
  },
  misc: { whatsappMessageTitle: "Neue Anfrage über die Website" }
},

/* ================= УКРАЇНСЬКА ================= */
uk: {
  meta: {
    title: "Догляд за садом у Відні | Gartenpflege Wien",
    description: "Професійний догляд за садом, газоном, живоплотом та прибирання території у Відні та в радіусі до 100 км. Чесні ціни від 35 €/год. Безкоштовна пропозиція через WhatsApp."
  },
  nav: { home:"Головна", services:"Послуги", seasons:"Сезонний календар", prices:"Ціни", projects:"Проєкти", about:"Про нас", faq:"Питання", contact:"Контакти", offerBtn:"Безкоштовна пропозиція" },
  hero: {
    eyebrow: "Догляд за садом у Відні та околицях",
    title: "Догляд за садом та територією у Відні",
    subtitle: "Професійний догляд за садом, газоном, прибирання та зовнішні роботи у Відні та в радіусі до 100 км.",
    ctaOffer: "Отримати безкоштовну пропозицію",
    ctaWhatsapp: "Написати у WhatsApp",
    badges: ["Надійність","Чесні ціни","Швидкі терміни","Відень і околиці","Разові та регулярні роботи"]
  },
  services: {
    eyebrow: "Послуги",
    title: "Все для вашого саду — в одному місці",
    subtitle: "Від регулярного догляду до одноразового прибирання: ми беремо на себе роботу з садом, газоном і територією.",
    items: [
      { icon:"leaf", title:"Догляд за садом", desc:"Регулярний комплексний догляд за вашим садом.", list:["Регулярний догляд","Прополювання","Догляд за рослинами","Сезонні роботи","Загальне обслуговування"] },
      { icon:"grass", title:"Догляд за газоном", desc:"Густий, доглянутий газон цілий рік.", list:["Косіння газону","Підрізання країв","Добриво","Посів газону","Відновлення газону","Регулярний догляд"] },
      { icon:"hedge", title:"Живопліт і кущі", desc:"Акуратна обрізка живоплоту та кущів.", list:["Обрізка живоплоту","Обрізка кущів","Формування","Сезонна обрізка"] },
      { icon:"broom", title:"Прибирання саду", desc:"Надійне видалення листя, гілок і сміття.", list:["Прибирання листя","Прибирання гілок","Сміття та зелені відходи","Очищення території","Підготовка саду"] },
      { icon:"terrace", title:"Тераси та зовнішні площі", desc:"Чисті тераси та доглянуті зовнішні зони.", list:["Очищення терас","Очищення зовнішніх поверхонь","Підготовка території"] },
      { icon:"truck", title:"Транспорт і вивіз", desc:"Ми беремо на себе вивіз і утилізацію відходів.", list:["Вивіз садового сміття","Вивіз гілок","Невеликі перевезення","Фахова утилізація"] }
    ]
  },
  seasons: {
    eyebrow: "Сезонний календар",
    title: "Що ми робимо і коли?",
    subtitle: "Наші роботи за порами року — щоб ви завжди знали, що актуально для вашого саду.",
    tabs: {
      spring: { label:"Весна", emoji:"🌱", intro:"Ми готуємо ваш сад до нового сезону.",
        list:["Прибирання саду після зими","Видалення листя й гілок","Підготовка ґрунту","Перше косіння газону","Посів газону","Відновлення газону","Удобрення","Обрізка дерев і кущів","Обрізка живоплоту","Посадка рослин","Підготовка клумб","Загальний весняний догляд"] },
      summer: { label:"Літо", emoji:"☀️", intro:"Влітку ми підтримуємо ваш сад доглянутим і чистим.",
        list:["Регулярне косіння газону","Догляд за газоном","Контроль стану рослин","Обрізка живоплоту","Обрізка кущів","Прополювання","Догляд за клумбами","Прибирання саду","Очищення терас","Регулярний догляд території"] },
      autumn: { label:"Осінь", emoji:"🍂", intro:"Ми готуємо ваш сад до зими.",
        list:["Прибирання листя","Прибирання гілок","Останнє косіння","Підготовка газону до зими","Обрізка кущів","Обрізка живоплоту","Очищення терас","Підготовка саду до зими","Вивіз садового сміття"] },
      winter: { label:"Зима", emoji:"❄️", intro:"Взимку ми також дбаємо про вашу територію та готуємо сад до наступного сезону.",
        list:["Очищення території","Обрізка дерев і кущів, якщо це сезонно доречно","Підготовка до весни","Прибирання зовнішніх зон","Вивіз гілок і відходів","Зимовий догляд за територією","Роботи залежно від погодних умов"] }
    },
    winterNote: "Важливо: деякі роботи залежать від погоди і не можуть виконуватися під час морозу чи снігопаду."
  },
  prices: {
    eyebrow: "Ціни",
    title: "Чесні та прозорі ціни",
    single: { label:"1 особа", value:"35", unit:"€ / год" },
    double: { label:"2 особи", value:"70", unit:"€ / год" },
    note: "Точна тривалість роботи залежить від обсягу та складності завдання.",
    customNote: "Індивідуальна пропозиція для великих проєктів.",
    cta: "Отримати безкоштовну пропозицію"
  },
  portfolio: {
    eyebrow: "Проєкти",
    title: "Наші проєкти",
    subtitle: "Приклади нашої роботи. Фотографії постійно поповнюються.",
    categories: ["Газони","Догляд за садом","Живопліт","Тераси","Прибирання","До / Після"],
    placeholderNote: "Фотографії з'являться найближчим часом."
  },
  about: {
    eyebrow: "Про нас",
    title: "Про нас",
    ownerLabel: "Власник",
    text: "Gartenpflege Wien — це надійна, акуратна робота та чесні прозорі ціни. Незалежно від того, чи це разове замовлення, чи регулярний догляд за вашим садом — ми особисто займаємось вашим запитом і швидко виходимо на зв'язок.",
    points: ["Надійність","Акуратність","Швидка комунікація","Чесна погодинна оплата","Індивідуальний підхід","Разові та регулярні замовлення"]
  },
  whyUs: {
    eyebrow: "Чому ми",
    title: "Чому Gartenpflege Wien",
    items: ["Прозорі ціни","35 € / год за особу","Відень + 100 км околиць","Швидка комунікація","Фото прямо в заявці","Разові роботи","Регулярний догляд за садом","Гнучкі терміни","Чиста, акуратна робота"]
  },
  reviews: {
    eyebrow: "Відгуки клієнтів",
    title: "Відгуки клієнтів",
    note: "Цей розділ новий — тут скоро з'являться реальні відгуки задоволених клієнтів.",
    placeholders: ["Відгук з'явиться згодом","Відгук з'явиться згодом","Відгук з'явиться згодом"]
  },
  faq: {
    eyebrow: "Питання",
    title: "Часті запитання",
    items: [
      { q:"Скільки коштує одна година роботи?", a:"35 € за годину для однієї людини." },
      { q:"Скільки коштує робота двох людей?", a:"70 € за годину." },
      { q:"Ви працюєте за межами Відня?", a:"Так. Ми працюємо у Відні та в радіусі до 100 км." },
      { q:"Чи можу я надіслати фотографії?", a:"Так. Фотографії можна завантажити прямо у формі заявки." },
      { q:"Чи можна замовити регулярний догляд за садом?", a:"Так, з радістю оформимо регулярний графік." },
      { q:"Ви берете разові замовлення?", a:"Так, разові замовлення також можливі." },
      { q:"Як з вами зв'язатися?", a:"Через WhatsApp, Viber або телефоном." }
    ]
  },
  form: {
    eyebrow: "Контакти",
    title: "Отримати безкоштовну пропозицію",
    subtitle: "Коротко опишіть, що вам потрібно — ми зв'яжемося з вами найближчим часом.",
    serviceLabel: "Що потрібно зробити?",
    services: ["Догляд за садом","Косіння газону","Догляд за газоном","Обрізка живоплоту","Обрізка кущів","Прибирання саду","Очищення тераси","Транспорт / вивіз сміття","Інше"],
    descLabel: "Опис завдання",
    descPlaceholder: "напр. Потрібно скосити газон площею близько 300 м² та підстригти живопліт.",
    photosLabel: "Додати фотографії (необов'язково)",
    photosHint: "До 5 фото — допоможе нам оцінити обсяг роботи.",
    nameLabel: "Ім'я",
    phoneLabel: "Номер телефону",
    addressLabel: "Адреса / район",
    addressPlaceholder: "напр. 1230 Wien",
    dateLabel: "Бажана дата (необов'язково)",
    submitBtn: "Надіслати заявку",
    sending: "Надсилаємо …",
    successTitle: "Дякуємо за вашу заявку!",
    successText: "Ми отримали вашу заявку і зв'яжемося з вами якнайшвидше. Також можете надіслати заявку напряму через WhatsApp:",
    whatsappCta: "Надіслати через WhatsApp",
    errorRequired: "Будь ласка, заповніть обов'язкові поля (ім'я, телефон, опис).",
    errorGeneric: "Під час надсилання сталася помилка. Будь ласка, зв'яжіться з нами напряму через WhatsApp або телефон.",
    requiredMark: "*"
  },
  contactBar: { whatsapp:"WhatsApp", viber:"Viber", call:"Дзвінок", offer:"Заявка" },
  area: {
    eyebrow: "Зона роботи",
    title: "Наша зона роботи",
    subtitle: "Відень + до 100 км околиць",
    text: "Ми працюємо по всьому Відню та в радіусі до 100 км навколо міста.",
    districtsTitle: "Райони Відня"
  },
  footer: {
    addressTitle: "Адреса",
    contactTitle: "Контакти",
    linksTitle: "Правова інформація",
    impressum: "Вихідні дані",
    datenschutz: "Політика конфіденційності",
    rights: "Усі права захищено."
  },
  cookie: {
    text: "Ми використовуємо файли cookie для роботи сайту та аналізу відвідуваності через Google Analytics. Необов'язкові cookie завантажуються лише після вашої згоди.",
    acceptAll: "Прийняти всі",
    essentialOnly: "Лише необхідні",
    settingsLink: "Детальніше в політиці конфіденційності"
  },
  misc: { whatsappMessageTitle: "Нова заявка з сайту" }
},

/* ================= ENGLISH ================= */
en: {
  meta: {
    title: "Garden Care Vienna | Garden Service, Lawn Care & Hedge Trimming",
    description: "Professional garden care, lawn care, hedge trimming and garden cleanup in Vienna and up to 100 km around. Fair prices from €35/hour. Free quote via WhatsApp."
  },
  nav: { home:"Home", services:"Services", seasons:"Seasonal Calendar", prices:"Prices", projects:"Projects", about:"About Us", faq:"FAQ", contact:"Contact", offerBtn:"Free Quote" },
  hero: {
    eyebrow: "Garden service in Vienna & surroundings",
    title: "Garden Care & Garden Service in Vienna",
    subtitle: "Professional garden care, lawn care, cleaning and outdoor work in Vienna and up to 100 km around.",
    ctaOffer: "Request a free quote",
    ctaWhatsapp: "Contact via WhatsApp",
    badges: ["Reliable","Fair prices","Fast scheduling","Vienna & surroundings","One-off & regular work"]
  },
  services: {
    eyebrow: "Services",
    title: "Everything your garden needs — one team",
    subtitle: "From regular maintenance to a one-off clean-up: we take care of your garden, lawn and outdoor areas.",
    items: [
      { icon:"leaf", title:"Garden Care", desc:"Regular, complete care for your garden.", list:["Regular maintenance","Weeding","Plant care","Seasonal work","General upkeep"] },
      { icon:"grass", title:"Lawn Care", desc:"A thick, healthy lawn all year round.", list:["Mowing","Edge trimming","Fertilising","Overseeding","Lawn renovation","Regular maintenance"] },
      { icon:"hedge", title:"Hedges & Shrubs", desc:"Clean, precise hedge and shrub trimming.", list:["Hedge trimming","Shrub trimming","Shaping","Seasonal pruning"] },
      { icon:"broom", title:"Garden Cleanup", desc:"Reliable removal of leaves, branches and debris.", list:["Leaf removal","Branch removal","Waste & green cuttings","Area cleaning","Garden preparation"] },
      { icon:"terrace", title:"Terraces & Outdoor Areas", desc:"Clean terraces and tidy outdoor spaces.", list:["Terrace cleaning","Outdoor surface cleaning","Site preparation"] },
      { icon:"truck", title:"Transport & Disposal", desc:"We handle removal and disposal for you.", list:["Garden waste removal","Branch removal","Small transports","Proper disposal"] }
    ]
  },
  seasons: {
    eyebrow: "Seasonal Calendar",
    title: "What do we do, and when?",
    subtitle: "Our work by season — so you always know what your garden needs right now.",
    tabs: {
      spring: { label:"Spring", emoji:"🌱", intro:"We get your garden ready for the new season.",
        list:["Post-winter cleanup","Removing leaves & branches","Soil preparation","First lawn mow","Overseeding","Lawn renovation","Fertilising","Tree & shrub pruning","Hedge trimming","Planting","Bed preparation","General spring care"] },
      summer: { label:"Summer", emoji:"☀️", intro:"In summer we keep your garden tidy and well cared for.",
        list:["Regular mowing","Lawn care","Checking plant condition","Hedge trimming","Shrub trimming","Weeding","Bed maintenance","Garden cleanup","Terrace cleaning","Regular site maintenance"] },
      autumn: { label:"Autumn", emoji:"🍂", intro:"We prepare your garden for winter.",
        list:["Leaf removal","Branch removal","Last mow of the season","Winterising the lawn","Shrub trimming","Hedge trimming","Terrace cleaning","Winter garden preparation","Garden waste removal"] },
      winter: { label:"Winter", emoji:"❄️", intro:"We look after your outdoor areas in winter too, and prepare for the next garden season.",
        list:["Area cleaning","Tree & shrub pruning where seasonally appropriate","Preparing for spring","Cleaning outdoor areas","Branch & green waste removal","Winter site maintenance","Work depending on weather conditions"] }
    },
    winterNote: "Note: some work depends on the weather and cannot be carried out during frost or snow."
  },
  prices: {
    eyebrow: "Prices",
    title: "Fair, transparent pricing",
    single: { label:"1 Person", value:"35", unit:"€ / hour" },
    double: { label:"2 People", value:"70", unit:"€ / hour" },
    note: "The exact duration depends on the scope and effort of the work.",
    customNote: "Custom quote for larger projects.",
    cta: "Get a free quote"
  },
  portfolio: {
    eyebrow: "Projects",
    title: "Our Projects",
    subtitle: "A look at our work. Photos are added regularly.",
    categories: ["Lawns","Garden care","Hedges","Terraces","Cleanup","Before / After"],
    placeholderNote: "Photos coming soon."
  },
  about: {
    eyebrow: "About Us",
    title: "About Us",
    ownerLabel: "Owner",
    text: "Gartenpflege Wien stands for reliable, tidy work and honest, transparent pricing. Whether it's a one-off job or ongoing care for your garden, we handle your request personally and communicate quickly.",
    points: ["Reliability","Care and precision","Fast communication","Honest hourly rates","Personal approach","One-off & regular jobs"]
  },
  whyUs: {
    eyebrow: "Why Us",
    title: "Why Gartenpflege Wien",
    items: ["Transparent pricing","€35 / hour per person","Vienna + 100 km around","Fast communication","Photos directly in the request","One-off jobs","Regular garden care","Flexible scheduling","Clean, tidy work"]
  },
  reviews: {
    eyebrow: "Customer Reviews",
    title: "Customer Reviews",
    note: "This section is new — real reviews from happy customers will appear here soon.",
    placeholders: ["Review coming soon","Review coming soon","Review coming soon"]
  },
  faq: {
    eyebrow: "FAQ",
    title: "Frequently Asked Questions",
    items: [
      { q:"How much does an hour of work cost?", a:"€35 per hour for one person." },
      { q:"How much does it cost for two people?", a:"€70 per hour." },
      { q:"Do you work outside Vienna?", a:"Yes. We work in Vienna and up to 100 km around." },
      { q:"Can I send photos?", a:"Yes. You can upload photos directly in the request form." },
      { q:"Can I book regular garden care?", a:"Yes, we're happy to set up a regular schedule." },
      { q:"Do you also take one-off jobs?", a:"Yes, one-off jobs are also welcome." },
      { q:"How can I contact you?", a:"Via WhatsApp, Viber, or by phone." }
    ]
  },
  form: {
    eyebrow: "Contact",
    title: "Request a free quote",
    subtitle: "Briefly describe what you need — we'll get back to you soon.",
    serviceLabel: "What would you like done?",
    services: ["Garden care","Lawn mowing","Lawn care","Hedge trimming","Shrub trimming","Garden cleanup","Terrace cleaning","Transport / disposal","Other"],
    descLabel: "Your description",
    descPlaceholder: "e.g. I need lawn mowing for about 300 m² and hedge trimming.",
    photosLabel: "Add photos (optional)",
    photosHint: "Up to 5 photos, helps us estimate the work.",
    nameLabel: "Name",
    phoneLabel: "Phone number",
    addressLabel: "Address / district",
    addressPlaceholder: "e.g. 1230 Vienna",
    dateLabel: "Preferred date (optional)",
    submitBtn: "Send request",
    sending: "Sending …",
    successTitle: "Thank you for your request!",
    successText: "We've received your request and will get back to you as soon as possible. You can also send it directly via WhatsApp:",
    whatsappCta: "Send via WhatsApp",
    errorRequired: "Please fill in the required fields (name, phone, description).",
    errorGeneric: "Something went wrong while sending. Please contact us directly via WhatsApp or phone.",
    requiredMark: "*"
  },
  contactBar: { whatsapp:"WhatsApp", viber:"Viber", call:"Call", offer:"Quote" },
  area: {
    eyebrow: "Service Area",
    title: "Our Service Area",
    subtitle: "Vienna + up to 100 km around",
    text: "We work throughout Vienna and up to 100 km around the city.",
    districtsTitle: "Vienna districts"
  },
  footer: {
    addressTitle: "Address",
    contactTitle: "Contact",
    linksTitle: "Legal",
    impressum: "Legal Notice",
    datenschutz: "Privacy Policy",
    rights: "All rights reserved."
  },
  cookie: {
    text: "We use cookies to run this website and to understand its use with Google Analytics. Optional cookies are only loaded after your consent.",
    acceptAll: "Accept all",
    essentialOnly: "Essential only",
    settingsLink: "Details in our privacy policy"
  },
  misc: { whatsappMessageTitle: "New request from the website" }
},

/* ================= РУССКИЙ ================= */
ru: {
  meta: {
    title: "Уход за садом в Вене | Gartenpflege Wien",
    description: "Профессиональный уход за садом, газоном, живой изгородью и уборка территории в Вене и в радиусе до 100 км. Честные цены от 35 €/час. Бесплатное предложение через WhatsApp."
  },
  nav: { home:"Главная", services:"Услуги", seasons:"Сезонный календарь", prices:"Цены", projects:"Проекты", about:"О нас", faq:"Вопросы", contact:"Контакты", offerBtn:"Бесплатное предложение" },
  hero: {
    eyebrow: "Садовый сервис в Вене и окрестностях",
    title: "Уход за садом и территорией в Вене",
    subtitle: "Профессиональный уход за садом, газоном, уборка и наружные работы в Вене и в радиусе до 100 км.",
    ctaOffer: "Получить бесплатное предложение",
    ctaWhatsapp: "Написать в WhatsApp",
    badges: ["Надёжность","Честные цены","Быстрые сроки","Вена и окрестности","Разовые и регулярные работы"]
  },
  services: {
    eyebrow: "Услуги",
    title: "Всё для вашего сада — в одном месте",
    subtitle: "От регулярного ухода до разовой уборки: мы берём на себя работу с садом, газоном и территорией.",
    items: [
      { icon:"leaf", title:"Уход за садом", desc:"Регулярный комплексный уход за вашим садом.", list:["Регулярный уход","Прополка","Уход за растениями","Сезонные работы","Общее обслуживание"] },
      { icon:"grass", title:"Уход за газоном", desc:"Густой, ухоженный газон круглый год.", list:["Стрижка газона","Подрезка краёв","Удобрение","Посев газона","Восстановление газона","Регулярный уход"] },
      { icon:"hedge", title:"Живая изгородь и кусты", desc:"Аккуратная стрижка живой изгороди и кустов.", list:["Стрижка изгороди","Стрижка кустов","Формирование","Сезонная обрезка"] },
      { icon:"broom", title:"Уборка сада", desc:"Надёжное удаление листвы, веток и мусора.", list:["Уборка листвы","Уборка веток","Мусор и зелёные отходы","Очистка территории","Подготовка сада"] },
      { icon:"terrace", title:"Террасы и наружные площади", desc:"Чистые террасы и ухоженные зоны отдыха.", list:["Очистка террас","Очистка наружных поверхностей","Подготовка территории"] },
      { icon:"truck", title:"Транспорт и вывоз", desc:"Мы берём на себя вывоз и утилизацию отходов.", list:["Вывоз садового мусора","Вывоз веток","Небольшие перевозки","Профессиональная утилизация"] }
    ]
  },
  seasons: {
    eyebrow: "Сезонный календарь",
    title: "Что мы делаем и когда?",
    subtitle: "Наши работы по временам года — чтобы вы всегда знали, что актуально для вашего сада.",
    tabs: {
      spring: { label:"Весна", emoji:"🌱", intro:"Мы готовим ваш сад к новому сезону.",
        list:["Уборка сада после зимы","Удаление листвы и веток","Подготовка почвы","Первая стрижка газона","Посев газона","Восстановление газона","Удобрение","Обрезка деревьев и кустов","Стрижка изгороди","Посадка растений","Подготовка клумб","Общий весенний уход"] },
      summer: { label:"Лето", emoji:"☀️", intro:"Летом мы поддерживаем ваш сад ухоженным и чистым.",
        list:["Регулярная стрижка газона","Уход за газоном","Контроль состояния растений","Стрижка изгороди","Стрижка кустов","Прополка","Уход за клумбами","Уборка сада","Очистка террас","Регулярный уход за территорией"] },
      autumn: { label:"Осень", emoji:"🍂", intro:"Мы готовим ваш сад к зиме.",
        list:["Уборка листвы","Уборка веток","Последняя стрижка газона","Подготовка газона к зиме","Стрижка кустов","Стрижка изгороди","Очистка террас","Подготовка сада к зиме","Вывоз садового мусора"] },
      winter: { label:"Зима", emoji:"❄️", intro:"Зимой мы также заботимся о вашей территории и готовим сад к следующему сезону.",
        list:["Очистка территории","Обрезка деревьев и кустов, если это сезонно уместно","Подготовка к весне","Уборка наружных зон","Вывоз веток и отходов","Зимний уход за территорией","Работы в зависимости от погодных условий"] }
    },
    winterNote: "Важно: некоторые работы зависят от погоды и не могут выполняться при морозе или снегопаде."
  },
  prices: {
    eyebrow: "Цены",
    title: "Честные и прозрачные цены",
    single: { label:"1 человек", value:"35", unit:"€ / час" },
    double: { label:"2 человека", value:"70", unit:"€ / час" },
    note: "Точная продолжительность работы зависит от объёма и сложности задачи.",
    customNote: "Индивидуальное предложение для крупных проектов.",
    cta: "Получить бесплатное предложение"
  },
  portfolio: {
    eyebrow: "Проекты",
    title: "Наши проекты",
    subtitle: "Примеры нашей работы. Фотографии регулярно пополняются.",
    categories: ["Газоны","Уход за садом","Живая изгородь","Террасы","Уборка","До / После"],
    placeholderNote: "Фотографии появятся в ближайшее время."
  },
  about: {
    eyebrow: "О нас",
    title: "О нас",
    ownerLabel: "Владелец",
    text: "Gartenpflege Wien — это надёжная, аккуратная работа и честные прозрачные цены. Разовый заказ или регулярный уход за вашим садом — мы лично занимаемся вашим запросом и быстро выходим на связь.",
    points: ["Надёжность","Аккуратность","Быстрая связь","Честная почасовая оплата","Индивидуальный подход","Разовые и регулярные заказы"]
  },
  whyUs: {
    eyebrow: "Почему мы",
    title: "Почему Gartenpflege Wien",
    items: ["Прозрачные цены","35 € / час за человека","Вена + 100 км окрестностей","Быстрая связь","Фото прямо в заявке","Разовые работы","Регулярный уход за садом","Гибкие сроки","Чистая, аккуратная работа"]
  },
  reviews: {
    eyebrow: "Отзывы клиентов",
    title: "Отзывы клиентов",
    note: "Этот раздел новый — здесь скоро появятся реальные отзывы довольных клиентов.",
    placeholders: ["Отзыв появится позже","Отзыв появится позже","Отзыв появится позже"]
  },
  faq: {
    eyebrow: "Вопросы",
    title: "Частые вопросы",
    items: [
      { q:"Сколько стоит один час работы?", a:"35 € в час для одного человека." },
      { q:"Сколько стоит работа двух человек?", a:"70 € в час." },
      { q:"Вы работаете за пределами Вены?", a:"Да. Мы работаем в Вене и в радиусе до 100 км." },
      { q:"Могу ли я отправить фотографии?", a:"Да. Фотографии можно загрузить прямо в форме заявки." },
      { q:"Можно ли заказать регулярный уход за садом?", a:"Да, с радостью оформим регулярный график." },
      { q:"Вы берёте разовые заказы?", a:"Да, разовые заказы также возможны." },
      { q:"Как с вами связаться?", a:"Через WhatsApp, Viber или по телефону." }
    ]
  },
  form: {
    eyebrow: "Контакты",
    title: "Получить бесплатное предложение",
    subtitle: "Кратко опишите, что вам нужно — мы свяжемся с вами в ближайшее время.",
    serviceLabel: "Что нужно сделать?",
    services: ["Уход за садом","Стрижка газона","Уход за газоном","Стрижка изгороди","Стрижка кустов","Уборка сада","Очистка террасы","Транспорт / вывоз мусора","Другое"],
    descLabel: "Описание задачи",
    descPlaceholder: "напр. Нужно скосить газон площадью около 300 м² и подстричь изгородь.",
    photosLabel: "Добавить фото (необязательно)",
    photosHint: "До 5 фото — поможет нам оценить объём работы.",
    nameLabel: "Имя",
    phoneLabel: "Номер телефона",
    addressLabel: "Адрес / район",
    addressPlaceholder: "напр. 1230 Wien",
    dateLabel: "Желаемая дата (необязательно)",
    submitBtn: "Отправить заявку",
    sending: "Отправляем …",
    successTitle: "Спасибо за вашу заявку!",
    successText: "Мы получили вашу заявку и свяжемся с вами как можно скорее. Также можете отправить заявку напрямую через WhatsApp:",
    whatsappCta: "Отправить через WhatsApp",
    errorRequired: "Пожалуйста, заполните обязательные поля (имя, телефон, описание).",
    errorGeneric: "При отправке произошла ошибка. Пожалуйста, свяжитесь с нами напрямую через WhatsApp или телефон.",
    requiredMark: "*"
  },
  contactBar: { whatsapp:"WhatsApp", viber:"Viber", call:"Звонок", offer:"Заявка" },
  area: {
    eyebrow: "Зона обслуживания",
    title: "Наша зона обслуживания",
    subtitle: "Вена + до 100 км окрестностей",
    text: "Мы работаем по всей Вене и в радиусе до 100 км вокруг города.",
    districtsTitle: "Районы Вены"
  },
  footer: {
    addressTitle: "Адрес",
    contactTitle: "Контакты",
    linksTitle: "Правовая информация",
    impressum: "Выходные данные",
    datenschutz: "Политика конфиденциальности",
    rights: "Все права защищены."
  },
  cookie: {
    text: "Мы используем файлы cookie для работы сайта и анализа посещаемости через Google Analytics. Необязательные cookie загружаются только после вашего согласия.",
    acceptAll: "Принять все",
    essentialOnly: "Только необходимые",
    settingsLink: "Подробнее в политике конфиденциальности"
  },
  misc: { whatsappMessageTitle: "Новая заявка с сайта" }
}

};
