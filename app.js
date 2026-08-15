/* ============================================================
   GARTENPFLEGE WIEN — App-Logik
   Rendert Inhalte aus TRANSLATIONS/SITE_CONFIG, steuert Formular,
   WhatsApp-Integration, Sprache, Cookie-Consent und Analytics-Events.
   ============================================================ */

(function(){
  "use strict";

  const SUPPORTED_LANGS = ["de","uk","en","ru"];
  const LANG_LABELS = { de:"Deutsch", uk:"Українська", en:"English", ru:"Русский" };
  let currentLang = detectInitialLang();

  function detectInitialLang(){
    const stored = localStorage.getItem("gp_lang");
    if (stored && SUPPORTED_LANGS.includes(stored)) return stored;
    return "de"; // Standard: Deutsch
  }

  const SVG = {
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 4 13c0-4 3-8 8-9 5 1 8 5 8 9a7 7 0 0 1-7 7"/><path d="M4 13c3 0 6-1 8-4"/></svg>',
    grass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21c0-6 2-9 2-9M12 21c0-8 1-12 1-12M19 21c0-6-2-9-2-9"/></svg>',
    hedge: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20h18M5 20v-6a3 3 0 0 1 6 0v6M13 20v-9a3 3 0 0 1 6 0v9"/></svg>',
    broom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l6-6M13 4l7 7-9 9-4-4 6-12z"/></svg>',
    terrace: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="10" width="18" height="10" rx="1"/><path d="M3 10l9-6 9 6"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="7" width="13" height="10"/><path d="M14 11h4l3 3v3h-7z"/><circle cx="6" cy="19" r="1.6"/><circle cx="17.5" cy="19" r="1.6"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="9" r="2.4"/></svg>',
    star: '<svg viewBox="0 0 24 24" stroke-width="1.5"><path d="M12 2l2.9 6.6 7.1.7-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7-5.4-4.7 7.1-.7z"/></svg>',
    photo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="15" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M21 16l-5-5-4 4-3-3-6 6"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.6 6.3A8.7 8.7 0 0 0 3.7 16.4L2.5 21.5l5.2-1.4A8.7 8.7 0 1 0 17.6 6.3zM12 19.8a7 7 0 0 1-3.6-1l-.3-.2-2.9.8.8-2.8-.2-.3A7 7 0 1 1 12 19.8zm3.9-5.2c-.2-.1-1.3-.6-1.5-.7-.2-.1-.3-.1-.5.1-.1.2-.5.7-.6.8-.1.2-.2.2-.4.1-.2-.1-.9-.3-1.7-1.1-.6-.6-1-1.3-1.2-1.5-.1-.2 0-.3.1-.4l.3-.4c.1-.1.2-.2.2-.4.1-.1 0-.3 0-.4-.1-.1-.5-1.2-.7-1.7-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2 1 2.4c.1.2 1.6 2.5 4 3.4.5.2.9.4 1.3.5.5.2 1 .1 1.3.1.4-.1 1.3-.5 1.5-1 .2-.5.2-.9.1-1z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 3a2 2 0 0 1-.5 2.1L8 10.1a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c1 .3 2 .5 3 .7a2 2 0 0 1 1.6 2z"/></svg>',
    viber: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.1 2C7 2 3.2 5.4 3.2 10c0 2.4 1 4.4 2.7 5.9-.1.9-.4 2.5-1.5 3.7 0 0 2.1-.1 4-1.3.9.3 1.8.4 2.7.4 5.1 0 8.9-3.4 8.9-8 0-4.6-3.8-7.7-8-7.7zm3.6 10.5c-.2.4-1 .9-1.4.9-.4 0-1-.2-3.1-1.4-1.9-1.1-3-2.9-3.1-3.1-.1-.2-.9-1.2-.9-2.3s.6-1.6.8-1.9c.2-.2.5-.3.6-.3h.5c.2 0 .4 0 .5.4l.7 1.7c0 .1.1.3 0 .4l-.5.6c-.1.2-.2.3-.1.5.2.4.7 1.2 1.4 1.8.8.7 1.5 1 1.8 1.1.2.1.4.1.5-.1l.5-.7c.1-.2.3-.2.5-.1l1.6.9c.2.1.3.1.3.4 0 .2 0 .8-.2 1.2z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>'
  };

  /* ---------- Analytics helper (dataLayer push, works with or without GTM/GA4) ---------- */
  window.dataLayer = window.dataLayer || [];
  function track(eventName, params){
    params = params || {};
    window.dataLayer.push(Object.assign({ event: eventName }, params));
    if (typeof gtag === "function") {
      gtag("event", eventName, params);
    }
  }
  window.gpTrack = track; // exposed for debugging

  /* ---------- UTM capture ---------- */
  function captureUTM(){
    const params = new URLSearchParams(window.location.search);
    const keys = ["utm_source","utm_medium","utm_campaign","utm_term","utm_content","gclid","fbclid"];
    const data = {};
    let found = false;
    keys.forEach(k => { const v = params.get(k); if (v){ data[k]=v; found=true; } });
    if (found) sessionStorage.setItem("gp_utm", JSON.stringify(data));
    return JSON.parse(sessionStorage.getItem("gp_utm") || "{}");
  }

  /* ============================================================
     RENDERING
     ============================================================ */
  function t(){ return TRANSLATIONS[currentLang]; }
  function esc(s){ const d=document.createElement("div"); d.textContent=s; return d.innerHTML; }

  function renderAll(){
    const T = t();
    document.documentElement.lang = currentLang;
    document.title = T.meta.title;
    setMeta("description", T.meta.description);

    renderNav(T);
    renderHero(T);
    renderServices(T);
    renderSeasons(T);
    renderPrices(T);
    renderPortfolio(T);
    renderAbout(T);
    renderWhyUs(T);
    renderReviews(T);
    renderFAQ(T);
    renderForm(T);
    renderArea(T);
    renderContactBar(T);
    renderFooter(T);
    renderCookieBanner(T);
    updateLangUI();
  }

  function setMeta(name, content){
    let el = document.querySelector(`meta[name="${name}"]`);
    if (!el){ el = document.createElement("meta"); el.setAttribute("name", name); document.head.appendChild(el); }
    el.setAttribute("content", content);
  }

  function renderNav(T){
    const items = [
      ["#home", T.nav.home], ["#leistungen", T.nav.services], ["#saisonkalender", T.nav.seasons],
      ["#preise", T.nav.prices], ["#projekte", T.nav.projects], ["#ueber-uns", T.nav.about],
      ["#faq", T.nav.faq], ["#kontakt", T.nav.contact]
    ];
    const html = items.map(([href,label]) => `<a href="${href}">${esc(label)}</a>`).join("");
    document.getElementById("navDesktop").innerHTML = html;
    document.getElementById("navMobile").innerHTML = html;
    document.querySelectorAll("[data-offer-label]").forEach(el => el.textContent = T.nav.offerBtn);
  }

  function renderHero(T){
    document.getElementById("heroEyebrow").textContent = T.hero.eyebrow;
    document.getElementById("heroTitle").textContent = T.hero.title;
    document.getElementById("heroSubtitle").textContent = T.hero.subtitle;
    document.getElementById("heroCtaOffer").querySelector("span").textContent = T.hero.ctaOffer;
    document.getElementById("heroCtaWhatsapp").querySelector("span").textContent = T.hero.ctaWhatsapp;
    document.getElementById("heroBadges").innerHTML = T.hero.badges.map(b =>
      `<div class="hero-badge">${SVG.check}<span>${esc(b)}</span></div>`).join("");
  }

  function renderServices(T){
    document.getElementById("servicesEyebrow").textContent = T.services.eyebrow;
    document.getElementById("servicesTitle").textContent = T.services.title;
    document.getElementById("servicesSubtitle").textContent = T.services.subtitle;
    document.getElementById("servicesGrid").innerHTML = T.services.items.map(s => `
      <div class="service-card reveal">
        <div class="service-icon">${SVG[s.icon] || SVG.leaf}</div>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.desc)}</p>
        <ul class="service-list">${s.list.map(li => `<li>${SVG.check}<span>${esc(li)}</span></li>`).join("")}</ul>
      </div>`).join("");
    observeReveal();
  }

  let activeSeason = "spring";
  function renderSeasons(T){
    document.getElementById("seasonsEyebrow").textContent = T.seasons.eyebrow;
    document.getElementById("seasonsTitle").textContent = T.seasons.title;
    document.getElementById("seasonsSubtitle").textContent = T.seasons.subtitle;

    const order = ["spring","summer","autumn","winter"];
    const dial = document.getElementById("seasonDial");
    dial.innerHTML = `<div class="season-ring" id="seasonRing"></div>` + order.map(key => {
      const s = T.seasons.tabs[key];
      return `<button class="season-tab" data-season="${key}" aria-selected="${key===activeSeason}">
        <span class="emoji">${s.emoji}</span><span class="label">${esc(s.label)}</span>
      </button>`;
    }).join("");

    dial.querySelectorAll(".season-tab").forEach(btn => {
      btn.addEventListener("click", () => {
        activeSeason = btn.dataset.season;
        renderSeasonPanel(T);
        dial.querySelectorAll(".season-tab").forEach(b => b.setAttribute("aria-selected", String(b===btn)));
        rotateRing();
      });
    });
    rotateRing();
    renderSeasonPanel(T);
  }
  function rotateRing(){
    const order = ["spring","summer","autumn","winter"];
    const idx = order.indexOf(activeSeason);
    const ring = document.getElementById("seasonRing");
    if (ring) ring.style.transform = `rotate(${idx*90}deg)`;
  }
  function renderSeasonPanel(T){
    const s = T.seasons.tabs[activeSeason];
    document.getElementById("seasonPanel").innerHTML = `
      <div class="season-panel-head"><span class="emoji">${s.emoji}</span><h3>${esc(s.label)}</h3></div>
      <p class="season-intro">${esc(s.intro)}</p>
      <ul class="season-list">${s.list.map(li => `<li>${SVG.check}<span>${esc(li)}</span></li>`).join("")}</ul>
      <div class="season-note">${SVG.pin.replace('viewBox="0 0 24 24"','viewBox="0 0 24 24" style="width:14px;height:14px;flex-shrink:0"')}<span>${esc(T.seasons.winterNote)}</span></div>
    `;
  }

  function renderPrices(T){
    document.getElementById("pricesEyebrow").textContent = T.prices.eyebrow;
    document.getElementById("pricesTitle").textContent = T.prices.title;
    document.getElementById("priceSingleLabel").textContent = T.prices.single.label;
    document.getElementById("priceSingleValue").textContent = T.prices.single.value;
    document.getElementById("priceSingleUnit").textContent = T.prices.single.unit;
    document.getElementById("priceDoubleLabel").textContent = T.prices.double.label;
    document.getElementById("priceDoubleValue").textContent = T.prices.double.value;
    document.getElementById("priceDoubleUnit").textContent = T.prices.double.unit;
    document.getElementById("pricesNote").textContent = T.prices.note;
    document.getElementById("pricesCustomNote").textContent = T.prices.customNote;
    document.getElementById("pricesCta").querySelector("span").textContent = T.prices.cta;
  }

  let activePortfolio = 0;
  function renderPortfolio(T){
    document.getElementById("portfolioEyebrow").textContent = T.portfolio.eyebrow;
    document.getElementById("portfolioTitle").textContent = T.portfolio.title;
    document.getElementById("portfolioSubtitle").textContent = T.portfolio.subtitle;
    const tabs = document.getElementById("portfolioTabs");
    tabs.innerHTML = T.portfolio.categories.map((c,i) =>
      `<button class="portfolio-tab" data-i="${i}" aria-selected="${i===activePortfolio}">${esc(c)}</button>`).join("");
    tabs.querySelectorAll(".portfolio-tab").forEach(btn => btn.addEventListener("click", () => {
      activePortfolio = Number(btn.dataset.i);
      tabs.querySelectorAll(".portfolio-tab").forEach(b => b.setAttribute("aria-selected", String(b===btn)));
    }));
    document.getElementById("portfolioGrid").innerHTML = Array.from({length:6}).map(() =>
      `<div class="portfolio-item">${SVG.photo}<span>${esc(T.portfolio.placeholderNote)}</span></div>`).join("");
  }

  function renderAbout(T){
    document.getElementById("aboutEyebrow").textContent = T.about.eyebrow;
    document.getElementById("aboutTitle").textContent = T.about.title;
    document.getElementById("aboutOwnerLabel").textContent = T.about.ownerLabel;
    document.getElementById("aboutOwnerName").textContent = SITE_CONFIG.ownerName;
    document.getElementById("aboutText").textContent = T.about.text;
    document.getElementById("aboutPoints").innerHTML = T.about.points.map(p =>
      `<li>${SVG.check}<span>${esc(p)}</span></li>`).join("");
  }

  function renderWhyUs(T){
    document.getElementById("whyEyebrow").textContent = T.whyUs.eyebrow;
    document.getElementById("whyTitle").textContent = T.whyUs.title;
    document.getElementById("whyGrid").innerHTML = T.whyUs.items.map(it =>
      `<div class="why-item">${SVG.leaf}<span>${esc(it)}</span></div>`).join("");
  }

  function renderReviews(T){
    document.getElementById("reviewsEyebrow").textContent = T.reviews.eyebrow;
    document.getElementById("reviewsTitle").textContent = T.reviews.title;
    document.getElementById("reviewsNote").textContent = T.reviews.note;
    document.getElementById("reviewsGrid").innerHTML = T.reviews.placeholders.map(p => `
      <div class="review-card">
        <div class="review-stars">${SVG.star.repeat(5)}</div>
        <p>${esc(p)}</p>
      </div>`).join("");
  }

  function renderFAQ(T){
    document.getElementById("faqEyebrow").textContent = T.faq.eyebrow;
    document.getElementById("faqTitle").textContent = T.faq.title;
    const list = document.getElementById("faqList");
    list.innerHTML = T.faq.items.map((item,i) => `
      <div class="faq-item" data-open="${i===0}">
        <button class="faq-q" data-i="${i}">${esc(item.q)}${SVG.plus}</button>
        <div class="faq-a"><div class="faq-a-inner">${esc(item.a)}</div></div>
      </div>`).join("");
    list.querySelectorAll(".faq-item").forEach(item => {
      const btn = item.querySelector(".faq-q");
      const panel = item.querySelector(".faq-a");
      const setState = (open) => {
        item.dataset.open = open;
        panel.style.maxHeight = open ? panel.scrollHeight + "px" : "0px";
      };
      setState(item.dataset.open === "true");
      btn.addEventListener("click", () => setState(item.dataset.open !== "true"));
    });
  }

  function renderForm(T){
    document.getElementById("serviceLabel").innerHTML = `${esc(T.form.serviceLabel)} <span class="required">${T.form.requiredMark}</span>`;
    document.getElementById("serviceOptions").innerHTML = T.form.services.map((s,i) => `
      <label class="checkbox-pill"><input type="checkbox" name="leistung" value="${esc(s)}" data-track-service="${esc(s)}"><span>${esc(s)}</span></label>`).join("");
    document.getElementById("descLabel").innerHTML = `${esc(T.form.descLabel)} <span class="required">${T.form.requiredMark}</span>`;
    document.getElementById("descInput").placeholder = T.form.descPlaceholder;
    document.getElementById("photosLabel").textContent = T.form.photosLabel;
    document.getElementById("photosDropText").textContent = T.form.photosHint;
    document.getElementById("nameLabel").innerHTML = `${esc(T.form.nameLabel)} <span class="required">${T.form.requiredMark}</span>`;
    document.getElementById("phoneLabel").innerHTML = `${esc(T.form.phoneLabel)} <span class="required">${T.form.requiredMark}</span>`;
    document.getElementById("addressLabel").textContent = T.form.addressLabel;
    document.getElementById("addressInput").placeholder = T.form.addressPlaceholder;
    document.getElementById("dateLabel").textContent = T.form.dateLabel;
    document.getElementById("submitBtnText").textContent = T.form.submitBtn;
    document.getElementById("formSideTitle").textContent = T.form.title;
    document.getElementById("formSideSubtitle").textContent = T.form.subtitle;
    document.getElementById("formErrorMsg").textContent = T.form.errorRequired;
    document.getElementById("successTitle").textContent = T.form.successTitle;
    document.getElementById("successText").textContent = T.form.successText;
    document.getElementById("whatsappSendBtn").querySelector("span").textContent = T.form.whatsappCta;

    // re-attach service tracking listeners (elements were re-rendered)
    document.querySelectorAll("[data-track-service]").forEach(el => {
      el.addEventListener("change", (e) => {
        if (e.target.checked) track("service_select", { service_name: e.target.value });
      });
    });
  }

  function renderArea(T){
    document.getElementById("areaEyebrow").textContent = T.area.eyebrow;
    document.getElementById("areaTitle").textContent = T.area.title;
    document.getElementById("areaSubtitle").textContent = T.area.subtitle;
    document.getElementById("areaText").textContent = T.area.text;
    document.getElementById("districtsTitle").textContent = T.area.districtsTitle;
    document.getElementById("districtsGrid").innerHTML = SITE_CONFIG.districts.map(d =>
      `<div class="district-chip">${d}</div>`).join("");
  }

  function renderContactBar(T){
    document.querySelectorAll("[data-bar-whatsapp]").forEach(el => el.textContent = T.contactBar.whatsapp);
    document.querySelectorAll("[data-bar-viber]").forEach(el => el.textContent = T.contactBar.viber);
    document.querySelectorAll("[data-bar-call]").forEach(el => el.textContent = T.contactBar.call);
    document.querySelectorAll("[data-bar-offer]").forEach(el => el.textContent = T.contactBar.offer);
  }

  function renderFooter(T){
    document.getElementById("footerAddressTitle").textContent = T.footer.addressTitle;
    document.getElementById("footerContactTitle").textContent = T.footer.contactTitle;
    document.getElementById("footerLinksTitle").textContent = T.footer.linksTitle;
    document.getElementById("footerImpressum").textContent = T.footer.impressum;
    document.getElementById("footerDatenschutz").textContent = T.footer.datenschutz;
    document.getElementById("footerRights").textContent = `© ${new Date().getFullYear()} ${SITE_CONFIG.companyName}. ${T.footer.rights}`;
  }

  function renderCookieBanner(T){
    document.getElementById("cookieText").innerHTML =
      `${esc(T.cookie.text)} <a href="datenschutz.html" target="_blank" rel="noopener">${esc(T.cookie.settingsLink)}</a>`;
    document.getElementById("cookieAcceptAll").textContent = T.cookie.acceptAll;
    document.getElementById("cookieEssential").textContent = T.cookie.essentialOnly;
  }

  /* ---------- Static contact links / config-driven fields ---------- */
  function renderConfig(){
    document.querySelectorAll("[data-cfg-phone-display]").forEach(el => el.textContent = SITE_CONFIG.phoneDisplay);
    document.querySelectorAll("[data-cfg-tel-href]").forEach(el => el.href = "tel:" + SITE_CONFIG.phoneE164);
    document.querySelectorAll("[data-cfg-whatsapp-href]").forEach(el => el.href = `https://wa.me/${SITE_CONFIG.whatsappNumber}`);
    document.querySelectorAll("[data-cfg-viber-href]").forEach(el => el.href = `viber://chat?number=${encodeURIComponent(SITE_CONFIG.viberNumber)}`);
    document.querySelectorAll("[data-cfg-email]").forEach(el => { el.textContent = SITE_CONFIG.email; el.href = "mailto:" + SITE_CONFIG.email; });
    document.querySelectorAll("[data-cfg-address]").forEach(el => el.textContent = `${SITE_CONFIG.address.street}, ${SITE_CONFIG.address.zip} ${SITE_CONFIG.address.city}`);
    document.querySelectorAll("[data-cfg-company]").forEach(el => el.textContent = SITE_CONFIG.companyName);
    document.getElementById("leadForm").action = SITE_CONFIG.formEndpoint;
  }

  /* ============================================================
     LANGUAGE SWITCH
     ============================================================ */
  function updateLangUI(){
    document.getElementById("langBtnLabel").textContent = currentLang.toUpperCase();
    document.querySelectorAll("#langMenu button, #langMenuMobile button").forEach(b => {
      b.setAttribute("aria-current", String(b.dataset.lang === currentLang));
    });
  }
  function setLang(lang){
    if (!SUPPORTED_LANGS.includes(lang)) return;
    currentLang = lang;
    localStorage.setItem("gp_lang", lang);
    renderAll();
    track("language_select", { language: lang });
    document.getElementById("langMenu").classList.remove("open");
  }

  /* ============================================================
     WHATSAPP MESSAGE BUILDER
     ============================================================ */
  function buildWhatsappMessage(data){
    const T = t();
    const lines = [
      T.misc.whatsappMessageTitle,
      "",
      `${T.form.nameLabel}: ${data.name}`,
      `${T.form.phoneLabel}: ${data.phone}`,
      `${T.form.addressLabel}: ${data.address || "—"}`,
      `${T.form.serviceLabel}: ${data.services.join(", ") || "—"}`,
      `${T.form.descLabel}: ${data.desc}`,
      `${T.form.dateLabel}: ${data.date || "—"}`,
      `${T.form.photosLabel}: ${data.photoCount > 0 ? data.photoCount + " (per E-Mail-Formular gesendet)" : "—"}`
    ];
    return lines.join("\n");
  }
  function whatsappLink(message){
    return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  /* ============================================================
     FORM HANDLING
     ============================================================ */
  let formStarted = false;
  let photoFiles = [];

  function initForm(){
    const form = document.getElementById("leadForm");
    const fileInput = document.getElementById("photoInput");
    const fileDrop = document.getElementById("fileDrop");
    const preview = document.getElementById("filePreview");

    form.addEventListener("focusin", () => {
      if (!formStarted){ formStarted = true; track("form_start"); }
    }, { once:false });

    fileDrop.addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", () => {
      photoFiles = Array.from(fileInput.files).slice(0,5);
      preview.innerHTML = "";
      photoFiles.forEach(file => {
        const url = URL.createObjectURL(file);
        const img = document.createElement("img");
        img.src = url;
        preview.appendChild(img);
      });
      if (photoFiles.length){ track("photo_upload", { photo_count: photoFiles.length }); }
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      handleSubmit(form);
    });
  }

  function handleSubmit(form){
    const T = t();
    const errorBox = document.getElementById("formErrorMsg");
    const name = form.querySelector("#nameInput").value.trim();
    const phone = form.querySelector("#phoneInput").value.trim();
    const desc = form.querySelector("#descInput").value.trim();
    const address = form.querySelector("#addressInput").value.trim();
    const date = form.querySelector("#dateInput").value;
    const services = Array.from(form.querySelectorAll('input[name="leistung"]:checked')).map(i => i.value);

    if (!name || !phone || !desc){
      errorBox.style.display = "block";
      errorBox.textContent = T.form.errorRequired;
      errorBox.scrollIntoView({ behavior:"smooth", block:"center" });
      return;
    }
    errorBox.style.display = "none";

    const submitBtn = document.getElementById("submitBtn");
    submitBtn.disabled = true;
    const originalLabel = document.getElementById("submitBtnText").textContent;
    document.getElementById("submitBtnText").textContent = T.form.sending;

    const utm = captureUTM();
    const message = buildWhatsappMessage({ name, phone, address, services, desc, date, photoCount: photoFiles.length });
    const waLink = whatsappLink(message);

    // Send via FormSubmit (delivers to the business email, including photos as attachments)
    const fd = new FormData(form);
    fd.set("_subject", `${T.misc.whatsappMessageTitle} — ${name}`);
    fd.append("Nachricht_WhatsApp_Format", message);
    Object.keys(utm).forEach(k => fd.append(k, utm[k]));
    fd.append("_template", "table");
    fd.append("_captcha", "false");

    fetch(SITE_CONFIG.formEndpoint, { method:"POST", body: fd, headers: { "Accept":"application/json" } })
      .then(() => onSubmitSuccess(waLink))
      .catch(() => onSubmitSuccess(waLink)) // even if email delivery fails, still offer WhatsApp as reliable fallback
      .finally(() => {
        submitBtn.disabled = false;
        document.getElementById("submitBtnText").textContent = originalLabel;
      });

    track("form_submit", { services: services.join(",") });
    track("generate_lead", { value: 1, currency: "EUR", services: services.join(",") });
  }

  function onSubmitSuccess(waLink){
    document.getElementById("leadForm").style.display = "none";
    const success = document.getElementById("formSuccess");
    success.classList.add("show");
    const waBtn = document.getElementById("whatsappSendBtn");
    waBtn.href = waLink;
    waBtn.addEventListener("click", () => track("whatsapp_click", { source:"form_success" }));
    success.scrollIntoView({ behavior:"smooth", block:"center" });
  }

  /* ============================================================
     GLOBAL CLICK TRACKING (whatsapp / phone / viber / offer buttons)
     ============================================================ */
  function initGlobalTracking(){
    document.addEventListener("click", (e) => {
      const wa = e.target.closest("[data-cfg-whatsapp-href]");
      if (wa) track("whatsapp_click", { source: wa.dataset.source || "generic" });
      const ph = e.target.closest("[data-cfg-tel-href]");
      if (ph) track("phone_click", { source: ph.dataset.source || "generic" });
      const vb = e.target.closest("[data-cfg-viber-href]");
      if (vb) track("viber_click", { source: vb.dataset.source || "generic" });
      const offer = e.target.closest("[data-offer-cta]");
      if (offer) track("offer_button_click", { source: offer.dataset.source || "generic" });
    });
  }

  /* ============================================================
     UI: header, mobile menu, lang menu, reveal animations
     ============================================================ */
  function initUI(){
    const langBtn = document.getElementById("langBtn");
    const langMenu = document.getElementById("langMenu");
    langBtn.addEventListener("click", () => langMenu.classList.toggle("open"));
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".lang-switch")) langMenu.classList.remove("open");
    });
    document.querySelectorAll("[data-lang]").forEach(btn => btn.addEventListener("click", () => setLang(btn.dataset.lang)));

    const navToggle = document.getElementById("navToggle");
    const mobileMenu = document.getElementById("mobileMenu");
    const mobileClose = document.getElementById("mobileMenuClose");
    navToggle.addEventListener("click", () => mobileMenu.classList.add("open"));
    mobileClose.addEventListener("click", () => mobileMenu.classList.remove("open"));
    mobileMenu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => mobileMenu.classList.remove("open")));
  }

  function observeReveal(){
    const els = document.querySelectorAll(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)){ els.forEach(el => el.classList.add("in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => { if (entry.isIntersecting){ entry.target.classList.add("in"); io.unobserve(entry.target); } });
    }, { threshold:0.12 });
    els.forEach(el => io.observe(el));
  }

  /* ============================================================
     COOKIE CONSENT (basic DSGVO-compliant gate for GA4/GTM)
     ============================================================ */
  function initCookieConsent(){
    const banner = document.getElementById("cookieBanner");
    const consent = localStorage.getItem("gp_consent");
    if (!consent) banner.classList.add("show");
    document.getElementById("cookieAcceptAll").addEventListener("click", () => {
      localStorage.setItem("gp_consent", "all");
      banner.classList.remove("show");
      loadAnalytics();
    });
    document.getElementById("cookieEssential").addEventListener("click", () => {
      localStorage.setItem("gp_consent", "essential");
      banner.classList.remove("show");
    });
    if (consent === "all") loadAnalytics();
  }

  function loadAnalytics(){
    // GA4 / GTM werden nur geladen, wenn IDs in config.js hinterlegt sind UND Zustimmung vorliegt.
    if (SITE_CONFIG.gtmContainerId){
      const s = document.createElement("script");
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtm.js?id=${SITE_CONFIG.gtmContainerId}`;
      document.head.appendChild(s);
    }
    if (SITE_CONFIG.ga4MeasurementId){
      const s1 = document.createElement("script");
      s1.async = true;
      s1.src = `https://www.googletagmanager.com/gtag/js?id=${SITE_CONFIG.ga4MeasurementId}`;
      document.head.appendChild(s1);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function(){ dataLayer.push(arguments); };
      gtag("js", new Date());
      gtag("config", SITE_CONFIG.ga4MeasurementId, { anonymize_ip:true });
      if (SITE_CONFIG.googleAdsConversionId) gtag("config", SITE_CONFIG.googleAdsConversionId);
    }
  }

  /* ============================================================
     INIT
     ============================================================ */
  document.addEventListener("DOMContentLoaded", () => {
    captureUTM();
    renderConfig();
    renderAll();
    initUI();
    initForm();
    initGlobalTracking();
    initCookieConsent();
    observeReveal();
    track("page_view", { page_path: window.location.pathname });
    window.addEventListener("scroll", observeReveal, { passive:true });
  });
})();
