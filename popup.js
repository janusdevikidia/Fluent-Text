const $ = id => document.getElementById(id);
const save = values => browser.storage.local.set(values);

async function init() {
  const s = await browser.storage.local.get({ enabled: true, speed: 80, blink: 1100, width: 1.5, height: 90, opacity: 80, disabledSites: [] });
  const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
  let site = "";
  try { site = new URL(tab.url).hostname; } catch (e) { /* page sans adresse lisible */ }

  $("enabled").checked = s.enabled;
  $("site").checked = !s.disabledSites.includes(site);
  $("site").disabled = !s.enabled || !site;
  $("siteLabel").textContent = site || "Ce site (indisponible)";

  $("enabled").onchange = e => {
    $("site").disabled = !e.target.checked || !site;
    save({ enabled: e.target.checked });
  };
  $("site").onchange = e => {
    s.disabledSites = s.disabledSites.filter(h => h !== site);
    if (!e.target.checked) s.disabledSites.push(site);
    save({ disabledSites: s.disabledSites });
  };

  for (const [key, unit] of [["speed", " ms"], ["blink", " ms"], ["width", " px"], ["height", " %"], ["opacity", " %"]]) {
    const input = $(key);
    const show = () => {
      $(key + "Value").textContent = input.value + unit;
      input.style.setProperty("--fill", (input.value - input.min) / (input.max - input.min) * 100 + "%");
    };
    input.value = s[key];
    show();
    input.oninput = () => { show(); save({ [key]: Number(input.value) }); };
  }

  // Les animations des interrupteurs ne démarrent qu'une fois les valeurs chargées.
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add("ready")));
}
init();
