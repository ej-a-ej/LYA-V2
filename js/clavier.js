const claviers = {};

function creerClavier(idConteneur, champ) {
  const conteneur = document.getElementById(idConteneur);
  if (!conteneur || !window.SimpleKeyboard) return;

  if (claviers[idConteneur]) {
    const inst = claviers[idConteneur];
    const nouvelleLangue = inst.options.layoutName === "latin" ? "tifinagh" : "latin";
    inst.setOptions({ layoutName: nouvelleLangue });
    return;
  }

  conteneur.classList.add("clavier-visible");
  const inst = new window.SimpleKeyboard.default({
    onChange: (texte) => { champ.value = texte; },
    layout: {
      latin: [
        "q w e r t y u i o p",
        "a s d f g h j k l",
        "z x c v b n m {bksp}",
        "{space}"
      ],
      tifinagh: [
        "ⴰ ⴱ ⴳ ⴷ ⴻ ⴼ ⴽ ⵀ ⵃ ⵄ",
        "ⵅ ⵇ ⵉ ⵊ ⵍ ⵎ ⵏ ⵓ ⵔ",
        "ⵕ ⵣ ⵙ ⵚ ⵟ ⵡ ⵢ ⵥ {bksp}",
        "{space}"
      ]
    },
    layoutName: "latin",
    display: { "{bksp}": "⌫", "{space}": "espace" }
  });

  inst.setInput(champ.value);

  const btn = document.createElement("button");
  btn.className = "secondary";
  btn.textContent = "🌐 Basculer latin / tifinagh";
  btn.addEventListener("click", () => {
    const actuelle = inst.options.layoutName;
    inst.setOptions({ layoutName: actuelle === "latin" ? "tifinagh" : "latin" });
  });
  conteneur.insertBefore(btn, conteneur.firstChild);

  claviers[idConteneur] = inst;
}

function basculerClavier(idConteneur, champ) {
  const conteneur = document.getElementById(idConteneur);
  if (!conteneur) return;
  if (conteneur.classList.contains("clavier-visible")) {
    conteneur.classList.remove("clavier-visible");
    return;
  }
  creerClavier(idConteneur, champ);
}

document.addEventListener("DOMContentLoaded", () => {
  const b1 = document.getElementById("btnClavierTriage");
  const b2 = document.getElementById("btnClavierDossier");
  const b3 = document.getElementById("btnClavierIA");
  if (b1) b1.addEventListener("click", () => basculerClavier("clavierTriage", document.getElementById("triageTexte")));
  if (b2) b2.addEventListener("click", () => basculerClavier("clavierDossier", document.getElementById("painWords")));
  if (b3) b3.addEventListener("click", () => basculerClavier("clavierIA", document.getElementById("iaTexte")));
});
