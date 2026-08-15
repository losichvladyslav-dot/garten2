/* ============================================================
   ZENTRALE KONFIGURATION — Gartenpflege Wien
   Hier änderst du Telefonnummer, Preise, Analytics-IDs usw.
   Diese Datei wird von index.html geladen (siehe <script src="config.js">).
   ============================================================ */

const SITE_CONFIG = {
  // ---- Firma / Kontakt ----
  companyName: "Gartenpflege Wien",
  ownerName: "Vladyslav Losich",
  address: {
    street: "Gertrude-Wondrack-Platz 4",
    zip: "1120",
    city: "Wien",
    country: "Österreich"
  },
  phoneDisplay: "+43 665 67004886",
  phoneE164: "+436656700488", // used for tel: and wa.me links (no leading +, no spaces)
  whatsappNumber: "4366567004886", // digits only, country code, no +
  viberNumber: "+436656700488",
  email: "gartenservice.vienna@gmail.com",

  // ---- Preise ----
  priceSingle: 35, // € pro Stunde, 1 Person
  priceDouble: 70, // € pro Stunde, 2 Personen
  currency: "€",

  // ---- Einsatzgebiet ----
  serviceRadiusKm: 100,
  baseLocation: "1120 Wien",
  districts: ["1010","1020","1030","1040","1050","1060","1070","1080","1090",
              "1100","1110","1120","1130","1140","1150","1160","1170","1180",
              "1190","1200","1210","1220","1230"],

  // ---- Formular-Zustellung ----
  // FormSubmit.co leitet das Formular (inkl. Fotos) direkt per E-Mail an dich weiter.
  // Kein eigener Server nötig. Erste Einreichung muss per E-Mail-Link bestätigt werden.
  formEndpoint: "https://formsubmit.co/gartenservice.vienna@gmail.com",

  // ---- Analytics / Tracking ----
  // Trage hier deine EIGENEN IDs ein. Solange die Felder leer sind ("") wird
  // nichts geladen und es entstehen keine Kosten oder fremden Datenzugriffe.
  // Details: siehe ANALYTICS_SETUP.md
  ga4MeasurementId: "",        // z.B. "G-XXXXXXXXXX"
  gtmContainerId: "",          // z.B. "GTM-XXXXXXX"
  googleAdsConversionId: "",   // z.B. "AW-XXXXXXXXX"
  metaPixelId: "",             // z.B. "123456789012345"
};
