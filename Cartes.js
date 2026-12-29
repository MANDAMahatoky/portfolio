// Cartes dépliables : à charger APRÈS le script qui affiche le portfolio.
(function () {
  const css = `
    .grid { align-items: start; }
    .card.pliable { cursor: pointer; transition: border-color .2s; }
    .card.pliable:hover, .card.pliable.ouverte { border-color: var(--primary); }
    .card-toggle {
      all: unset; display: flex; width: 100%; gap: 12px;
      justify-content: space-between; align-items: center; cursor: pointer;
    }
    .card-toggle:focus-visible { outline: 2px solid var(--primary); outline-offset: 4px; }
    .card-toggle::after {
      content: ""; flex: none; width: 8px; height: 8px; margin-right: 4px;
      border: solid var(--primary); border-width: 0 2px 2px 0;
      transform: rotate(45deg); transition: transform .25s;
    }
    .card.ouverte .card-toggle::after { transform: rotate(225deg); }
    .card-corps { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .3s ease; }
    .card.ouverte .card-corps { grid-template-rows: 1fr; }
    .card-interieur { overflow: hidden; min-height: 0; }
    @media (prefers-reduced-motion: reduce) {
      .card-corps, .card-toggle::after { transition: none; }
    }
    @media print { .card-corps { grid-template-rows: 1fr; } }
  `;
  document.head.insertAdjacentHTML("beforeend", `<style>${css}</style>`);

  function initialiser() {
    document.querySelectorAll(".card").forEach((carte, i) => {
      const titre = carte.querySelector("h3");
      if (!titre || carte.classList.contains("pliable")) return;

      // Le titre, le contexte et la période restent visibles ; le reste se replie.
      const reste = [...carte.children].filter(
        el => el !== titre && !el.matches(".context, .meta")
      );
      if (!reste.length) return;

      const corps = document.createElement("div");
      corps.className = "card-corps";
      corps.id = "carte-corps-" + i;
      corps.inert = true; // liens cachés non accessibles au clavier
      const interieur = document.createElement("div");
      interieur.className = "card-interieur";
      interieur.append(...reste);
      corps.append(interieur);
      carte.append(corps);

      const bouton = document.createElement("button");
      bouton.type = "button";
      bouton.className = "card-toggle";
      bouton.setAttribute("aria-expanded", "false");
      bouton.setAttribute("aria-controls", corps.id);
      const texte = document.createElement("span");
      texte.append(...titre.childNodes);
      bouton.append(texte);
      titre.append(bouton);
      carte.classList.add("pliable");

      carte.addEventListener("click", e => {
        // Ne pas replier quand on suit un lien ou qu'on sélectionne du texte
        if (e.target.closest("a") || window.getSelection().toString()) return;
        const ouverte = carte.classList.toggle("ouverte");
        bouton.setAttribute("aria-expanded", ouverte);
        corps.inert = !ouverte;
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialiser);
  } else {
    initialiser();
  }
})();