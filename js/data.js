







/* =========================================================
   AJOUTS LYA-V2 — AMAZIGH (TIFINAGH)
   ========================================================= */

/* Phrases amazigh pour la section « Phrase médecin » */
if (typeof PHRASES_LANG !== "undefined") {
  PHRASES_LANG.ber = {
    douleur: "ⵙⵙⵓⵏⵖ ⴰⵥⵕⵓ ⴳ [ZONE] ⵙⴳ [DUREE]. ⵜⴰⵙⵏⴰⵜⵜ: [INTENSITE]/10.",
    urgence: "ⵔⵖ ⴰⵎⵓⴷⴰⵢ ⵏ ⵓⵙⵍⴽⵉⵏ ⴰⵎⵥⵥⵓⵏ."
  };
}

/* Zones amazigh */
if (typeof ZONES_LANG !== "undefined") {
  ZONES_LANG.ber = {
    head: "ⴰⵥⴰⵔ", throat: "ⵜⴰⴳⵎⵓⵜ", chest: "ⵜⴰⵙⴳⴰ",
    abdomen: "ⴰⴷⵉⵙ", back: "ⴰⴷⵔⴰⵔ", arm: "ⴰⴼⵓⵙ",
    leg: "ⴰⴷⵔⴰⵔ", other: "ⴰⵎⴰⴹⴰⵍ ⵏⵏⵉⴹⵏ",
    none: "ⴰⴷⴷⴰⴷ ⵓⵔ ⵉⵜⵜⵓⵙⵙⴰⵏ"
  };
}

/* Durées amazigh */
if (typeof DUREES_LANG !== "undefined") {
  DUREES_LANG.ber = {
    minutes: "ⵜⵉⵎⵉⴹⵉ ⵜⵜⵓⵙⵙⴰⵏⵜ",
    hours: "ⵜⵉⵙⵔⴰⴷ ⵜⵜⵓⵙⵙⴰⵏⵜ",
    days: "ⵓⵙⵙⴰⵏ ⵜⵜⵓⵙⵙⴰⵏⵜ",
    weeks: "ⵉⵎⴰⵍⴰⵙⵙⵏ",
    months: "ⵉⵢⵢⵉⵔⵏ",
    unknown: "ⴰⴷⴷⴰⴷ ⵓⵔ ⵉⵜⵜⵓⵙⵙⴰⵏ"
  };
}

/* Traductions UI amazigh (minimum vital) */
if (typeof I18N !== "undefined") {
  I18N.ber = {
    brandName: "Lya",
    brandTagline: "ⵜⴰⴷⵓⵙⵉ ⴷ ⵜⵓⴷⵔⵜ, ⵙ ⵜⵓⵜⵍⴰⵢⵜ ⵉⵏⵓ",
    tabHome: "ⴰⵙⵏⵓⴱⴳ",
    tabTriage: "🚨 ⴰⵙⵎⵎⵉⴷ",
    tabPhrase: "💬 ⵜⴰⵡⴰⴹⵜ ⵏ ⵓⵙⵍⴽⵉⵏ",
    tabMtc: "🌿 ⵍⵎⵟⵟⴰⵍⵚⵚⵉⵏ",
    tabPdf: "📄 ⴰⴼⴰⵢⵍⵓ PDF",
    tabHelp: "📍 ⴰⴼ ⵜⵉⵡⵉⵙⵉ",
    tabVoice: "🔊 ⵜⵉⵖⵔⵉ",
    // ... (ajoute les autres clés au besoin)
  };
}
