// Ouvre la présentation une seule fois : à l'installation, ou à la première mise à jour
// (ou au premier rechargement) si elle n'a encore jamais été affichée.
const api = globalThis.browser ?? globalThis.chrome;
api.runtime.onInstalled.addListener(async ({ reason }) => {
  if (reason !== "install" && reason !== "update") return;
  const { onboardingSeen } = await api.storage.local.get("onboardingSeen");
  if (onboardingSeen) return;
  await api.tabs.create({ url: api.runtime.getURL("onboarding.html") });
  await api.storage.local.set({ onboardingSeen: true });
});