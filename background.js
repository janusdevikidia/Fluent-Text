// Ouvre la présentation à la première installation seulement (pas lors des mises à jour).
const api = globalThis.browser ?? globalThis.chrome;
api.runtime.onInstalled.addListener(({ reason }) => {
  if (reason === "install") api.tabs.create({ url: api.runtime.getURL("onboarding.html") });
});
