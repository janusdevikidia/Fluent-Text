// Présentation affichée à l'installation : quatre étapes, avec le vrai curseur (content.js).
(() => {
  "use strict";
  const { api, LIMITS, PRESETS, load } = FluentSettings;
  const $ = id => document.getElementById(id);
  const all = q => [...document.querySelectorAll(q)];
  const t = key => api.i18n.getMessage(key);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const preview = $("preview"), steps = all("section[data-icon]");
  let current = 0, auto = true, leaving = false;

  function icon(name) {
    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    for (const [d, evenodd] of PAPICONS[name]) {
      const path = document.createElementNS(NS, "path");
      path.setAttribute("d", d);
      if (evenodd) path.setAttribute("fill-rule", "evenodd");
      svg.append(path);
    }
    return svg;
  }

  // Comme dans le popup : les changements sont regroupés pour respecter le quota de storage.sync.
  let pending = {}, timer = 0;
  function flush() {
    clearTimeout(timer);
    timer = 0;
    if (Object.keys(pending).length) api.storage.sync.set(pending);
    pending = {};
  }
  function save(values) {
    Object.assign(pending, values);
    if (!timer) timer = setTimeout(flush, 500);
  }
  addEventListener("pagehide", flush);

  // Les réglages peuvent prendre le focus sans que content.js le sache : le curseur
  // fluide reste ainsi dans la ligne d'essai pendant qu'on les change.
  for (const type of ["focusin", "focusout"]) {
    window.addEventListener(type, e => {
      if (!leaving && !(type === "focusin" && e.target === preview)) e.stopPropagation();
    }, true);
  }

  // La ligne s'écrit toute seule tant qu'on n'a pas pris la main.
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  function put(text) {
    preview.value = text;
    preview.setSelectionRange(text.length, text.length);
  }
  async function demo() {
    const phrase = t("obPhrase");
    while (auto) {
      for (let i = 0; i <= phrase.length && auto; i++) { put(phrase.slice(0, i)); await sleep(150); }
      await sleep(1800);
      for (let i = phrase.length; i >= 0 && auto; i--) { put(phrase.slice(0, i)); await sleep(55); }
      await sleep(500);
    }
  }
  function takeOver() {
    if (!auto) return;
    auto = false;
    put("");
    preview.placeholder = t("obTry");
  }
  preview.addEventListener("pointerdown", takeOver);
  preview.addEventListener("keydown", e => { if (e.key !== "Tab") takeOver(); });

  function show(index) {
    const last = steps.length - 1;
    const previous = current;
    current = Math.max(0, Math.min(last, index));
    steps.forEach((step, i) => { step.hidden = i !== current; step.classList.remove("enter"); });
    const step = steps[current];
    step.style.setProperty("--from", current < previous ? "-40px" : "40px");
    step.classList.add("enter");
    all("#dots button").forEach((dot, i) => dot.toggleAttribute("aria-current", i === current));
    $("back").style.visibility = current ? "visible" : "hidden";
    $("nextLabel").textContent = t(current === last ? "obClose" : current === last - 1 ? "obStart" : "obNext");
    $("next").lastElementChild.hidden = current === last;
    const stage = document.querySelector(".stage");
    if (current === last) {
      // On laisse content.js voir la perte de focus, pour qu'il retire son curseur.
      leaving = true;
      preview.focus();
      preview.blur();
      leaving = false;
      stage.hidden = true;
      checkPermission();
      if (previous !== last) celebrate();
    } else {
      stage.hidden = false;
      preview.focus({ preventScroll: true });
    }
  }

  // Une pluie de petits curseurs.
  function celebrate() {
    if (reduced) return;
    const colors = Object.values(PRESETS);
    for (let i = 0; i < 60; i++) {
      const bit = document.createElement("i");
      bit.className = "confetti";
      bit.style.left = Math.random() * 100 + "vw";
      bit.style.background = colors[i % colors.length];
      document.body.append(bit);
      bit.animate(
        [{ transform: "none" }, { transform: `translate(${Math.random() * 160 - 80}px, 110vh) rotate(${Math.random() * 720}deg)` }],
        { duration: 1800 + Math.random() * 1800, delay: Math.random() * 500, easing: "cubic-bezier(.3,.2,.7,1)", fill: "forwards" }
      ).onfinish = () => bit.remove();
    }
  }

  async function checkPermission() {
    if (!api.permissions?.contains) return;
    $("perm").hidden = await api.permissions.contains({ origins: ["<all_urls>"] });
  }
  $("grant").onclick = async () => {
    try {
      if (await api.permissions.request({ origins: ["<all_urls>"] })) { $("perm").hidden = true; return; }
    } catch (_) { /* demande impossible : on explique le chemin */ }
    $("permHint").hidden = false;
  };

  function setupColors(s) {
    const names = { auto: "colorAuto", blue: "colorBlue", pink: "colorPink", red: "colorRed", green: "colorGreen", yellow: "colorYellow" };
    const tint = () => document.documentElement.style.setProperty("--c", s.color === "auto" ? "var(--accent)" : s.color);
    for (const [name, key] of Object.entries(names)) {
      const value = PRESETS[name] ?? "auto";
      const input = document.createElement("input");
      Object.assign(input, { type: "radio", name: "color", title: t(key), checked: s.color === value });
      input.setAttribute("aria-label", t(key));
      input.style.background = value === "auto" ? "linear-gradient(135deg, #fff 50%, #000 50%)" : value;
      input.onchange = () => {
        s.color = value;
        s.darkAuto = true;
        s.colorDark = value === "auto" ? "" : FluentColor.autoDark(value, s.opacity / 100);
        save({ color: s.color, colorDark: s.colorDark, darkAuto: true });
        tint();
      };
      $("swatches").append(input);
    }
    tint();
  }

  function setupSettings(s) {
    for (const key of ["speed", "blink", "width"]) {
      const input = $(key);
      const [min, max, step] = LIMITS[key];
      // step "any" : la poignée suit le doigt en continu ; la valeur enregistrée reste un palier.
      Object.assign(input, { min, max, step: "any" });
      input.value = s[key];
      const snap = v => Math.max(min, Math.min(max, Number((min + Math.round((v - min) / step) * step).toFixed(2))));
      let value = s[key];
      const show = () => {
        input.previousElementSibling.textContent = value + (key === "width" ? " px" : " ms");
        input.style.setProperty("--fill", (input.value - min) / (max - min) * 100 + "%");
      };
      input.oninput = () => {
        const next = snap(Number(input.value));
        if (next !== value) save({ [key]: value = next });
        show();
      };
      // Au clavier : un palier par appui.
      input.onkeydown = e => {
        const move = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[e.key];
        if (!move) return;
        e.preventDefault();
        input.value = snap(value + move * step);
        input.oninput();
      };
      show();
    }
    $("caps").checked = s.caps;
    $("caps").onchange = e => save({ caps: e.target.checked });
  }

  async function init() {
    document.documentElement.lang = api.i18n.getUILanguage();
    for (const el of all("[data-i18n]")) el.textContent = t(el.dataset.i18n);
    for (const el of all("[data-label]")) el.setAttribute("aria-label", t(el.dataset.label));
    for (const el of all("[data-papicon]")) el.append(icon(el.dataset.papicon));
    $("dots").setAttribute("aria-label", t("obStep"));
    steps.forEach((step, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", step.querySelector("h1").textContent);
      dot.append(icon(step.dataset.icon));
      dot.onclick = () => show(i);
      $("dots").append(dot);
    });
    $("back").onclick = () => show(current - 1);
    $("next").onclick = async () => {
      if (current < steps.length - 1) return show(current + 1);
      flush();
      const tab = await api.tabs.getCurrent();
      api.tabs.remove(tab.id);
    };
    const s = await load();
    setupColors(s);
    setupSettings(s);
    show(0);
    demo();
  }
  init();
})();