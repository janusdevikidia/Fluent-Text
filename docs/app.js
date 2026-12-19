(() => {
  "use strict";
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];

  // ---- Textes (FR / EN) ------------------------------------------------------------
  const TEXT = {
    fr: {
      tabPresentation: "Présentation", tabCollab: "Collaboration",
      heroEyebrow: "Extension Firefox et Chrome",
      heroTitle: "Un curseur de saisie qui glisse.",
      heroText: "Fluent Text remplace le curseur brusque de vos champs de texte par un curseur fluide, qui glisse et clignote en douceur, partout sur le web.",
      color: "Couleur", colorAuto: "Automatique", colorBlue: "Bleu", colorPink: "Rose", colorRed: "Rouge", colorGreen: "Vert", colorYellow: "Jaune",
      glide: "Glissement",
      btnFirefox: "Installer sur Firefox", btnGithub: "Voir sur GitHub",
      goalTitle: "Le but",
      goalText: "Rendre la frappe plus agréable à l'œil. Le curseur ne saute plus de lettre en lettre : il se déplace avec douceur, à votre rythme, sans changer votre façon d'écrire. Chacun règle ensuite la couleur, la vitesse et l'allure à sa convenance, et peut le désactiver sur les sites où il gênerait.",
      f1t: "Glissement fluide", f1d: "Le curseur suit la frappe en douceur, avec un niveau de glissement réglable.",
      f2t: "Couleurs au choix", f2d: "Automatique (noir ou blanc selon le champ), préréglages, ou n'importe quelle couleur avec une version adaptée au fond sombre.",
      f3t: "Entièrement réglable", f3d: "Clignotement, épaisseur, hauteur et opacité : tout se règle depuis le popup, avec un aperçu en direct.",
      f4t: "Indicateur de majuscules", f4d: "Le curseur change de couleur ou grandit quand Verr. Maj. est active.",
      f5t: "Site par site", f5d: "Désactivez l'extension partout ou seulement sur un site, avec une liste de sites ignorés.",
      f6t: "Import et export", f6d: "Sauvegardez votre configuration dans un fichier, synchronisée entre vos appareils.",
      peopleTitle: "Qui est derrière",
      roleAuthor: "Auteur", roleCollab: "Collaborateur", licenseMit: "Licence MIT",
      collabEyebrow: "Contribuer",
      collabTitle: "Collaborons.",
      collabText: "Fluent Text est un projet libre : les idées, les bugs signalés et les contributions sont les bienvenus. Voici comment faire simple.",
      s1: "Cherchez parmi les issues si le sujet existe déjà.",
      s2: "Ouvrez une issue pour un bug ou une idée.",
      s3: "Forkez, créez une branche et codez.",
      s4: "Proposez une pull request claire et testée.",
      btnIssue: "Ouvrir une issue", btnFork: "Forker le projet",
      rulesTitle: "Les règles",
      r1t: "Signaler un bug", r1d: "Indiquez votre navigateur et sa version, la version de l'extension, le site concerné, les étapes pour reproduire le problème et ce que vous attendiez. Une capture d'écran aide beaucoup.",
      r2t: "Proposer une idée", r2d: "Décrivez le besoin avant la solution. Une idée petite et ciblée avance plus vite qu'une grosse refonte : en cas de gros changement, ouvrez d'abord une issue pour en discuter.",
      r3t: "Code et conventions", r3d: "JavaScript, HTML et CSS purs, sans dépendance ni outil de build. Le code doit fonctionner sur Firefox et sur Chrome. Gardez le style existant : fonctions courtes, commentaires utiles, pas de innerHTML.",
      r4t: "Traductions", r4d: "L'interface est en français, anglais et espagnol (dossier _locales). Toute nouvelle phrase visible doit avoir sa clé dans les trois langues.",
      r5t: "Pull requests", r5d: "Une pull request, un sujet. Expliquez ce qui change et pourquoi, testez sur au moins un navigateur et vérifiez que le curseur, le popup et les options fonctionnent toujours. Soyez patient : la relecture se fait à temps perdu.",
      r6t: "Respect et licence", r6d: "Restez courtois et bienveillant, chacun apprend. En contribuant, vous acceptez que votre code soit publié sous licence MIT, comme le reste du projet.",
      thanksTitle: "Merci",
      thanksText: "Chaque retour compte, même une simple faute de frappe corrigée. Merci à celles et ceux qui font vivre ce projet.",
      footer: "Fluent Text · Licence MIT · © 2026 Janus"
    },
    en: {
      tabPresentation: "About", tabCollab: "Contribute",
      heroEyebrow: "Firefox and Chrome extension",
      heroTitle: "A text cursor that glides.",
      heroText: "Fluent Text replaces the abrupt caret in your text fields with a fluid one that glides and blinks softly, everywhere on the web.",
      color: "Color", colorAuto: "Automatic", colorBlue: "Blue", colorPink: "Pink", colorRed: "Red", colorGreen: "Green", colorYellow: "Yellow",
      glide: "Glide",
      btnFirefox: "Get it for Firefox", btnGithub: "View on GitHub",
      goalTitle: "The goal",
      goalText: "Make typing nicer to look at. The caret no longer jumps from letter to letter: it moves smoothly, at your pace, without changing how you write. You then tune color, speed and feel to taste, and can turn it off on sites where it gets in the way.",
      f1t: "Smooth glide", f1d: "The caret follows your typing gently, with an adjustable glide level.",
      f2t: "Pick your color", f2d: "Automatic (black or white depending on the field), presets, or any color, with a version tuned for dark backgrounds.",
      f3t: "Fully adjustable", f3d: "Blink, thickness, height and opacity: everything is set from the popup, with a live preview.",
      f4t: "Caps Lock indicator", f4d: "The caret changes color or grows when Caps Lock is on.",
      f5t: "Site by site", f5d: "Turn the extension off everywhere or only on one site, with a list of ignored sites.",
      f6t: "Import and export", f6d: "Back up your setup to a file, and keep it synced across your devices.",
      peopleTitle: "Who is behind it",
      roleAuthor: "Author", roleCollab: "Contributor", licenseMit: "MIT license",
      collabEyebrow: "Contribute",
      collabTitle: "Let's collaborate.",
      collabText: "Fluent Text is an open project: ideas, bug reports and contributions are all welcome. Here is the simple way to do it.",
      s1: "Search the issues to see if the topic already exists.",
      s2: "Open an issue for a bug or an idea.",
      s3: "Fork, create a branch and code.",
      s4: "Send a clear, tested pull request.",
      btnIssue: "Open an issue", btnFork: "Fork the project",
      rulesTitle: "The rules",
      r1t: "Report a bug", r1d: "Tell us your browser and its version, the extension version, the site involved, the steps to reproduce the problem and what you expected. A screenshot helps a lot.",
      r2t: "Suggest an idea", r2d: "Describe the need before the solution. A small, focused idea moves faster than a big rework: for a large change, open an issue first so we can talk it through.",
      r3t: "Code and conventions", r3d: "Plain JavaScript, HTML and CSS, with no dependencies or build step. The code must work on Firefox and Chrome. Keep the existing style: short functions, useful comments, no innerHTML.",
      r4t: "Translations", r4d: "The interface is in French, English and Spanish (_locales folder). Every new visible string needs its key in all three languages.",
      r5t: "Pull requests", r5d: "One pull request, one topic. Explain what changes and why, test on at least one browser and check that the caret, the popup and the options still work. Be patient: reviews happen in spare time.",
      r6t: "Respect and license", r6d: "Stay kind and courteous, everyone is learning. By contributing, you agree that your code is published under the MIT license, like the rest of the project.",
      thanksTitle: "Thank you",
      thanksText: "Every bit of feedback counts, even a fixed typo. Thanks to everyone who keeps this project alive.",
      footer: "Fluent Text · MIT license · © 2026 Janus"
    }
  };
  let lang = "fr";
  try { lang = localStorage.getItem("lang") || ""; } catch (_) { /* stockage indisponible */ }
  if (!TEXT[lang]) lang = (navigator.language || "fr").toLowerCase().startsWith("fr") ? "fr" : "en";

  const t = key => TEXT[lang][key] ?? key;
  function translate() {
    document.documentElement.lang = lang;
    for (const el of $$("[data-i18n]")) el.textContent = t(el.dataset.i18n);
    for (const el of $$("[data-i18n-label]")) { el.setAttribute("aria-label", t(el.dataset.i18nLabel)); el.title = t(el.dataset.i18nLabel); }
    for (const el of $$("[data-i18n-aria]")) el.setAttribute("aria-label", t(el.dataset.i18nAria));
    $("#lang").textContent = lang === "fr" ? "EN" : "FR";
    $("#lang").setAttribute("aria-label", lang === "fr" ? "Switch to English" : "Passer en français");
    document.title = lang === "fr" ? "Fluent Text – Un curseur de saisie fluide" : "Fluent Text – A fluid text cursor";
    fit(); placeIndicator(progress);
  }

  // ---- Pages côte à côte + tab bar ---------------------------------------------------
  const viewport = $("#viewport"), track = $("#track");
  const panels = $$(".panel"), tabs = $$(".tab"), indicator = $(".indicator"), tabsBox = $(".tabs");
  const NAMES = ["presentation", "collaboration"];
  let current = 0, progress = 0, dragging = false;

  const lerp = (a, b, p) => a + (b - a) * p;
  function placeIndicator(p) {
    const a = tabs[0], b = tabs[1];
    indicator.style.width = lerp(a.offsetWidth, b.offsetWidth, p) + "px";
    indicator.style.transform = `translateX(${lerp(a.offsetLeft, b.offsetLeft, p)}px)`;
  }
  function show(p) {
    progress = p;
    track.style.transform = `translateX(${-p * 100}%)`;
    viewport.style.height = lerp(panels[0].offsetHeight, panels[1].offsetHeight, p) + "px";
    placeIndicator(p);
  }
  function fit() { if (!dragging) show(current); }
  new ResizeObserver(fit).observe(panels[0]);
  new ResizeObserver(fit).observe(panels[1]);
  new ResizeObserver(() => placeIndicator(progress)).observe(tabsBox);

  function go(index, { focus = false, push = true } = {}) {
    dragging = false;
    viewport.classList.remove("drag");
    current = index;
    panels.forEach((p, i) => { p.inert = i !== index; });
    tabs.forEach((tab, i) => { tab.setAttribute("aria-selected", i === index); tab.tabIndex = i === index ? 0 : -1; });
    show(index);
    if (focus) tabs[index].focus({ preventScroll: true });
    if (push) {
      const hash = index ? "#" + NAMES[index] : "#" + NAMES[0];
      if (location.hash !== hash) history.pushState(null, "", hash);
    }
    if (current !== undefined && push) scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }
  tabs.forEach((tab, i) => {
    tab.onclick = () => go(i);
    tab.onkeydown = e => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); go(Math.min(1, Math.max(0, i + (e.key === "ArrowRight" ? 1 : -1))), { focus: true }); }
    };
  });
  const fromHash = () => (location.hash === "#" + NAMES[1] ? 1 : 0);
  addEventListener("popstate", () => go(fromHash(), { push: false }));
  addEventListener("hashchange", () => { if (fromHash() !== current) go(fromHash(), { push: false }); });
  $(".brand").onclick = e => { e.preventDefault(); go(0); };

  // Balayage horizontal à deux doigts sur pavé tactile : la page suit les doigts, puis se pose.
  // L'axe du geste est décidé sur les premiers événements : un défilement vertical n'est jamais bloqué.
  let timer = 0, axis = null, ax = 0, ay = 0, lastWheel = 0;
  addEventListener("wheel", e => {
    if (e.ctrlKey) return; // pincer pour zoomer
    if (e.timeStamp - lastWheel > 150 && !dragging) { axis = null; ax = ay = 0; }
    lastWheel = e.timeStamp;
    if (axis === "y") return;
    if (axis === null) {
      ax += e.deltaX; ay += e.deltaY;
      if (Math.abs(ax) + Math.abs(ay) < 6) return;
      axis = Math.abs(ax) > Math.abs(ay) * 1.5 ? "x" : "y";
      if (axis === "y") return;
      dragging = true; progress = current; viewport.classList.add("drag");
      e = { deltaX: ax, preventDefault() {} };
    }
    if (e.preventDefault) e.preventDefault();
    show(Math.min(1, Math.max(0, progress + e.deltaX / viewport.offsetWidth)));
    clearTimeout(timer);
    timer = setTimeout(() => { axis = null; ax = ay = 0; go(Math.abs(progress - current) > 0.25 ? 1 - current : current); }, 110);
  }, { passive: false });

  // ---- Démo du curseur ---------------------------------------------------------------
  const typed = $("#typed"), caret = $("#caret"), demo = $("#demo");
  const PHRASES = { fr: ["Écrire, tout en douceur.", "Un curseur qui glisse."], en: ["Typing, nice and smooth.", "A caret that glides."] };
  const COLORS = { auto: "", blue: "#007aff", pink: "#ff4fa8", red: "#ff3b30", green: "#34c759", yellow: "#ffcc00" };
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const place = () => { caret.style.transform = `translateX(${typed.offsetWidth}px)`; };
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let run = 0;
  async function type() {
    const id = ++run;
    const live = () => id === run;
    if (calm.matches) { typed.textContent = PHRASES[lang][0]; place(); return; }
    for (let n = 0; live(); n++) {
      const text = PHRASES[lang][n % 2];
      for (let i = 1; i <= text.length && live(); i++) { typed.textContent = text.slice(0, i); place(); await sleep(150 + Math.random() * 90); }
      await sleep(1700);
      for (let i = text.length - 1; i >= 0 && live(); i--) { typed.textContent = text.slice(0, i); place(); await sleep(60); }
      await sleep(500);
    }
  }
  for (const r of $$("input[name=color]")) r.onchange = () => { demo.style.setProperty("--c", COLORS[r.value] || ""); };
  const glide = $("#glide");
  glide.oninput = () => {
    $("#glideValue").textContent = glide.value + " ms";
    glide.style.setProperty("--fill", (glide.value - glide.min) / (glide.max - glide.min) * 100 + "%");
    demo.style.setProperty("--glide", glide.value + "ms");
  };
  glide.oninput();
  // Les couleurs du curseur du site suivent aussi le choix : le logo prend la teinte choisie.
  for (const r of $$("input[name=color]")) r.addEventListener("change", () => {
    document.querySelector(".logo").style.background = COLORS[r.value] || "";
  });
  $("#lang").onclick = () => {
    lang = lang === "fr" ? "en" : "fr";
    try { localStorage.setItem("lang", lang); } catch (_) { /* rien à faire */ }
    translate();
    type();
  };

  // ---- Démarrage ---------------------------------------------------------------------
  translate();
  go(fromHash(), { push: false });
  type();
  // Les transitions ne démarrent qu'une fois la première mise en page faite.
  requestAnimationFrame(() => requestAnimationFrame(() => { fit(); document.body.classList.add("settled"); }));
  addEventListener("load", fit);
  if (document.fonts?.ready) document.fonts.ready.then(fit);
})();
