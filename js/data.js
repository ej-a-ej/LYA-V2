/* =========================================================
   data.js
   Données de Lya — français, anglais et amazigh (tifinagh)
   ========================================================= */

const URGENCES_PAYS = {
FR: {
nom: "France",
numeros: [
{ label: "SAMU", numero: "15" },
{ label: "Urgences européennes", numero: "112" },
{ label: "Pompiers", numero: "18" },
{ label: "Police", numero: "17" }
]
},

BE: {
nom: "Belgique",
numeros: [
{ label: "Urgences européennes", numero: "112" },
{ label: "Police", numero: "101" },
{ label: "Pompiers / ambulance", numero: "100" }
]
},

CH: {
nom: "Suisse",
numeros: [
{ label: "Ambulance", numero: "144" },
{ label: "Urgences européennes", numero: "112" },
{ label: "Police", numero: "117" },
{ label: "Pompiers", numero: "118" }
]
},

CA: {
nom: "Canada",
numeros: [
{ label: "Urgences", numero: "911" }
]
},

DZ: {
nom: "Algérie",
numeros: [
{ label: "Protection civile", numero: "14" },
{ label: "Police", numero: "17" }
]
},

MA: {
nom: "Maroc",
numeros: [
{ label: "Urgences médicales", numero: "15" },
{ label: "Urgences européennes", numero: "112" },
{ label: "Police", numero: "19" }
]
},

TN: {
nom: "Tunisie",
numeros: [
{ label: "Protection civile", numero: "197" },
{ label: "Police", numero: "197" }
]
},

SN: {
nom: "Sénégal",
numeros: [
{ label: "SAMU", numero: "1515" },
{ label: "Pompiers", numero: "18" }
]
},

ML: {
nom: "Mali",
numeros: [
{ label: "Urgences médicales", numero: "15" },
{ label: "Urgences européennes", numero: "112" },
{ label: "Pompiers", numero: "18" }
]
},

CI: {
nom: "Côte d’Ivoire",
numeros: [
{ label: "Urgences médicales", numero: "15" },
{ label: "Urgences européennes", numero: "112" },
{ label: "Pompiers", numero: "18" },
{ label: "Police", numero: "17" }
]
},

CM: {
nom: "Cameroun",
numeros: [
{ label: "Urgences", numero: "112" },
{ label: "Pompiers", numero: "17" },
{ label: "Police", numero: "17" }
]
},

TR: {
nom: "Turquie",
numeros: [
{ label: "Urgences", numero: "112" }
]
},

KE: {
nom: "Kenya",
numeros: [
{ label: "Urgences", numero: "999" },
{ label: "Urgences européennes", numero: "112" }
]
},

TZ: {
nom: "Tanzanie",
numeros: [
{ label: "Urgences", numero: "112" }
]
},

INT: {
nom: "Autre pays",
numeros: [
{ label: "Urgences européennes / internationales", numero: "112" },
{ label: "Urgences nord-américaines", numero: "911" }
]
}
};

/* =========================================================
   PHRASES
   ========================================================= */

const PHRASES = {
fr: {
douleur: "J’ai mal au niveau de ZONE depuis DUREE. Intensité : INTENSITE sur 10.",
urgence: "J’ai besoin d’une aide médicale urgente."
},

en: {
douleur: "I have pain in ZONE for DUREE. Pain level: INTENSITE out of 10.",
urgence: "I need urgent medical help."
},

ber: {
douleur: "ⵙⵙⵓⵏⵖ ⴰⵥⵕⵓ ⴳ ZONE ⵙⴳ DUREE. ⵜⴰⵙⵏⴰⵜⵜ: INTENSITE/10.",
urgence: "ⵔⵖ ⴰⵎⵓⴷⴰⵢ ⵏ ⵓⵙⵍⴽⵉⵏ ⴰⵎⵥⵥⵓⵏ."
}
};

/* =========================================================
   ZONES
   ========================================================= */

const ZONES = {
fr: {
head: "la tête",
throat: "la gorge",
chest: "la poitrine",
abdomen: "le ventre",
back: "le dos",
arm: "le bras",
leg: "la jambe",
other: "une autre zone",
none: "une zone non précisée"
},

en: {
head: "my head",
throat: "my throat",
chest: "my chest",
abdomen: "my abdomen",
back: "my back",
arm: "my arm",
leg: "my leg",
other: "another area",
none: "an unspecified area"
},

ber: {
head: "ⴰⵥⴰⵔ",
throat: "ⵜⴰⴳⵎⵓⵜ",
chest: "ⵜⴰⵙⴳⴰ",
abdomen: "ⴰⴷⵉⵙ",
back: "ⴰⴷⵔⴰⵔ",
arm: "ⴰⴼⵓⵙ",
leg: "ⴰⴷⵔⴰⵔ",
other: "ⴰⵎⴰⴹⴰⵍ ⵏⵏⵉⴹⵏ",
none: "ⴰⴷⴷⴰⴷ ⵓⵔ ⵉⵜⵜⵓⵙⵙⴰⵏ"
}
};

/* =========================================================
   DUREES
   ========================================================= */

const DUREES = {
fr: {
minutes: "quelques minutes",
hours: "quelques heures",
days: "quelques jours",
weeks: "plusieurs semaines",
months: "plusieurs mois",
unknown: "durée inconnue"
},

en: {
minutes: "a few minutes",
hours: "a few hours",
days: "a few days",
weeks: "several weeks",
months: "several months",
unknown: "unknown duration"
},

ber: {
minutes: "ⵜⵉⵎⵉⴹⵉ ⵜⵜⵓⵙⵙⴰⵏⵜ",
hours: "ⵜⵉⵙⵔⴰⴷ ⵜⵜⵓⵙⵙⴰⵏⵜ",
days: "ⵓⵙⵙⴰⵏ ⵜⵜⵓⵙⵙⴰⵏⵜ",
weeks: "ⵉⵎⴰⵍⴰⵙⵙⵏ",
months: "ⵉⵢⵢⵉⵔⵏ",
unknown: "ⴰⴷⴷⴰⴷ ⵓⵔ ⵉⵜⵜⵓⵙⵙⴰⵏ"
}
};

/* =========================================================
   INTERFACE — I18N
   ========================================================= */

const I18N = {
fr: {
brandName: "Lya",
brandTagline: "Santé & bien-être",

tabHome: "Accueil",
tabTriage: "🚨 Triage",
tabPhrase: "💬 Phrase",
tabVoice: "🔊 Voix",
tabMtc: "🌿 MTC",
tabPdf: "📄 Dossier",
tabHelp: "📍 Aide",
tabIA: "🤖 IA",

heroTitle1: "Écoute ton corps,",
heroTitle2: "parle au monde.",
heroText: "Lya t’aide à décrire une situation de santé, préparer une consultation et trouver les urgences. Elle ne pose pas de diagnostic.",

offline: "Fonctionne partiellement hors ligne",

btnUrgence: "🚨 Voir les urgences",
btnPosition: "📍 Détecter ma position",
btnTriage: "🚨 Obtenir une orientation",
btnPhrase: "💬 Créer ma phrase",
btnVoice: "▶️ Lire le texte",
btnStopVoice: "⏹️ Arrêter",
btnMtc: "🌿 Voir mes repères exploratoires",
btnPdf: "📄 Créer le dossier",
btnLocate: "📍 Me localiser",
btnSearch: "Rechercher",
btnPrompt: "🤖 Préparer mon prompt",
btnCopyPrompt: "📋 Copier le prompt",
btnMicro: "🎤 Parler",
btnKeyboard: "⌨️ Clavier",

privacy: "Lya ne pose pas de diagnostic, ne prescrit pas de traitement et ne remplace pas les urgences."
},

en: {
brandName: "Lya",
brandTagline: "Health & wellbeing",

tabHome: "Home",
tabTriage: "🚨 Triage",
tabPhrase: "💬 Phrase",
tabVoice: "🔊 Voice",
tabMtc: "🌿 TCM",
tabPdf: "📄 Record",
tabHelp: "📍 Help",
tabIA: "🤖 AI",

heroTitle1: "Listen to your body,",
heroTitle2: "speak to the world.",
heroText: "Lya helps you describe a health situation, prepare an appointment and find emergency services. It does not diagnose.",

offline: "Partially works offline",

btnUrgence: "🚨 See emergency numbers",
btnPosition: "📍 Detect my location",
btnTriage: "🚨 Get an orientation",
btnPhrase: "💬 Create my sentence",
btnVoice: "▶️ Read the text",
btnStopVoice: "⏹️ Stop",
btnMtc: "🌿 See my exploratory markers",
btnPdf: "📄 Create the record",
btnLocate: "📍 Locate me",
btnSearch: "Search",
btnPrompt: "🤖 Prepare my prompt",
btnCopyPrompt: "📋 Copy the prompt",
btnMicro: "🎤 Speak",
btnKeyboard: "⌨️ Keyboard",

privacy: "Lya does not diagnose, prescribe treatment or replace emergency services."
},

ber: {
brandName: "Lya",
brandTagline: "ⵜⴰⴷⵓⵙⵉ ⴷ ⵜⵓⴷⵔⵜ, ⵙ ⵜⵓⵜⵍⴰⵢⵜ ⵉⵏⵓ",

tabHome: "ⴰⵙⵏⵓⴱⴳ",
tabTriage: "🚨 ⴰⵙⵎⵎⵉⴷ",
tabPhrase: "💬 ⵜⴰⵡⴰⴹⵜ ⵏ ⵓⵙⵍⴽⵉⵏ",
tabVoice: "🔊 ⵜⵉⵖⵔⵉ",
tabMtc: "🌿 ⵍⵎⵟⵟⴰⵍⵚⵚⵉⵏ",
tabPdf: "📄 ⴰⴼⴰⵢⵍⵓ PDF",
tabHelp: "📍 ⴰⴼ ⵜⵉⵡⵉⵙⵉ",
tabIA: "🤖 IA",

heroTitle1: "ⵙⵙⵎⵖⵔ ⵉ ⵓⴳⵔⴰⵡ ⵏⵏⴽ,",
heroTitle2: "ⵙⴰⵡⴰⵍ ⴷ ⵓⵎⴰⴹⴰⵍ.",
heroText: "Lya ⵜⵜⴰⵡⵙ ⴰⴷ ⵜⵙⵙⵓⵏⵖⴷ ⴰⵎⴰⴹⴰⵍ ⵏ ⵜⴷⵓⵙⵉ, ⴰⴷ ⵜⵙⵡⵓⵔⵉⴷ ⵜⴰⵎⵍⴰⵢⵜ ⴷ ⵓⵙⵍⴽⵉⵏ. ⵓⵔ ⵜⵙⴽⴰⵔ ⴰⴷⴷⴰⴷ.",

offline: "ⵜⵜⴰⵡⵙ ⴰⴷⵔⵉⴷ ⴱⵕⵕⴰ ⵏ ⵓⵎⵙⴰⵡⴰⵍ",

btnUrgence: "🚨 ⵥⵕ ⵉⵎⵓⴷⴰⵢⵏ",
btnPosition: "📍 ⵙⵙⵏ ⴰⴷⵖⴰⵔ ⵉⵏⵓ",
btnTriage: "🚨 ⴰⵙⵎⵎⵉⴷ",
btnPhrase: "💬 ⵙⵙⵓⵏⵖ ⵜⴰⵡⴰⴹⵜ",
btnVoice: "▶️ ⵖⵔ ⴰⴹⵕⵉⵚ",
btnStopVoice: "⏹️ ⴱⴷⴷ",
btnMtc: "🌿 ⵥⵕ ⵉⵎⵉⴽ ⵉⵏⵓ",
btnPdf: "📄 ⵙⵙⵓⵏⵖ ⴰⴼⴰⵢⵍⵓ",
btnLocate: "📍 ⵙⵙⵏ ⴰⴷⵖⴰⵔ ⵉⵏⵓ",
btnSearch: "ⵔⵣⵓ",
btnPrompt: "🤖 ⵙⵙⵓⵏⵖ ⴰⵙⵙⴰⵢ",
btnCopyPrompt: "📋 ⵙⵙⵏⵖⵍ ⴰⵙⵙⴰⵢ",
btnMicro: "🎤 ⵙⴰⵡⴰⵍ",
btnKeyboard: "⌨️ ⴰⵏⴰⵎⵎⴰⵙ",

privacy: "Lya ⵓⵔ ⵜⵙⴽⴰⵔ ⴰⴷⴷⴰⴷ, ⵓⵔ ⵜⵙⵙⵉⵡⴹ ⴰⵙⵍⴽⵉⵏ ⴷ ⵓⵔ ⵜⵙⵎⵎⴰⵍ ⵉⵎⵓⴷⴰⵢⵏ."
}
};

/* =========================================================
   QUESTIONS MTC
   ========================================================= */

const QUESTIONS_MTC = [
{
id: "energie",
texte: "Comment décririez-vous votre énergie ces derniers jours ?",
options: [
"Plutôt bonne",
"Fatigue",
"Très fatigué",
"Agité",
"Je ne sais pas"
],
tendances: {
"Fatigue": ["fatigue"],
"Très fatigué": ["fatigue"],
"Agité": ["tension"]
}
},

{
id: "temperature",
texte: "Avez-vous plutôt tendance à avoir froid ou chaud ?",
options: [
"J’ai souvent froid",
"J’ai souvent chaud",
"J’alterne",
"Ni l’un ni l’autre",
"Je ne sais pas"
],
tendances: {
"J’ai souvent froid": ["froid"],
"J’ai souvent chaud": ["chaleur"],
"J’alterne": ["alternance"]
}
},

{
id: "sommeil",
texte: "Comment est votre sommeil ?",
options: [
"Bon",
"Difficulté à m’endormir",
"Réveils nocturnes",
"Je ne sais pas"
],
tendances: {
"Difficulté à m’endormir": ["tension"],
"Réveils nocturnes": ["tension"]
}
},

{
id: "emotion",
texte: "Quelle émotion domine le plus ?",
options: [
"Aucune",
"Stress",
"Colère",
"Tristesse",
"Peur",
"Je ne sais pas"
],
tendances: {
"Stress": ["tension"],
"Colère": ["tension"],
"Tristesse": ["tristesse"],
"Peur": ["peur"]
}
},

{
id: "digestion",
texte: "Comment est votre digestion ?",
options: [
"Normale",
"Ballonnements",
"Lente",
"Nausées",
"Je ne sais pas"
],
tendances: {
"Ballonnements": ["digestion"],
"Lente": ["digestion"],
"Nausées": ["digestion"]
}
},

{
id: "douleur",
texte: "Avez-vous une douleur actuellement ?",
options: [
"Non",
"Légère",
"Modérée",
"Intense",
"Je ne sais pas"
],
tendances: {
"Modérée": ["douleur"],
"Intense": ["douleur"]
}
}
];

/* =========================================================
   PROFILS MTC
   ========================================================= */

const PROFILS = {
fatigue: {
nom: "Fatigue et besoin de récupération",
description: "Vos réponses évoquent une fatigue ou un besoin de repos.",
piste: "Repos régulier, hydratation et rythme de vie régulier. Consultez si la fatigue est intense, nouvelle ou persistante.",
carnet: "Le corps demande parfois du repos avant d’aller plus loin."
},

froid: {
nom: "Tendance à la sensation de froid",
description: "Vos réponses évoquent une sensibilité au froid.",
piste: "Protégez-vous du froid et maintenez une activité douce adaptée à votre état.",
carnet: "La chaleur douce, le repos et la régularité peuvent aider."
},

chaleur: {
nom: "Tendance à la sensation de chaleur",
description: "Vos réponses évoquent une sensation de chaleur.",
piste: "Hydratation, repos et environnement frais peuvent aider au confort.",
carnet: "Parfois, le corps demande simplement du calme et du repos."
},

tension: {
nom: "Tension, stress ou agitation",
description: "Vos réponses évoquent une tension ou une agitation.",
piste: "Respiration lente, marche douce, temps calme et soutien social peuvent aider.",
carnet: "Parler, marcher, respirer : parfois, la tension a besoin d’une sortie."
},

tristesse: {
nom: "Tristesse ou besoin de soutien",
description: "Vos réponses évoquent de la tristesse ou un besoin de soutien.",
piste: "Parlez-en à une personne de confiance ou à un professionnel. En cas de détresse importante, demandez une aide immédiate.",
carnet: "On n’a pas à porter seul ce qui pèse."
},

peur: {
nom: "Peur ou inquiétude",
description: "Vos réponses évoquent de la peur ou de l’inquiétude.",
piste: "Prenez un moment calme, respirez doucement et parlez-en à quelqu’un de confiance.",
carnet: "La peur demande parfois simplement d’être entendue."
},

digestion: {
nom: "Digestion à surveiller",
description: "Vos réponses évoquent une gêne digestive.",
piste: "Hydratation et alimentation simple peuvent aider au confort. Consultez en cas de douleur intense, sang, vomissements répétés ou déshydratation.",
carnet: "Le ventre a parfois besoin de calme et de simplicité."
},

douleur: {
nom: "Douleur ou gêne à surveiller",
description: "Vos réponses évoquent une douleur ou une gêne.",
piste: "Évitez de forcer. Consultez si la douleur est intense, nouvelle ou persistante.",
carnet: "Une douleur qui reste au même endroit mérite d’être écoutée."
},

alternance: {
nom: "Alternance entre chaud et froid",
description: "Vos réponses évoquent une alternance entre chaud et froid.",
piste: "Surveillez l’évolution. Consultez si cela s’accompagne de fièvre, frissons importants ou malaise.",
carnet: "Le corps a parfois besoin de temps pour retrouver son équilibre."
}
};
