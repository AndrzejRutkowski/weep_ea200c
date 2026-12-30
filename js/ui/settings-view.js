// Zakładka „Ustawienia”: formularz ustawień, informacje o bieżni i log Bluetooth.

import { $, setHtml } from "./dom.js";
import { escapeHtml } from "../util/format.js";
import { LANGUAGES, t } from "../i18n/i18n.js";

/**
 * @param {import("../app/store.js").Store<import("../app/controller.js").AppState>} store
 * @param {import("../app/controller.js").Controller} app
 */
export function initSettingsView(store, app) {
  const fields = {
    setDelay: ["startDelay", "value"],
    setEnd: ["endAction", "value"],
    setPause: ["pauseMode", "value"],
    setInclDeg: ["inclMaxDeg", "value"],
    setSpdStep: ["spdStep", "value"],
    setBeep: ["beep", "checked"],
    setVoice: ["voice", "checked"]
  };

  function fillForm() {
    const s = store.get().settings;
    for (const [id, [key, prop]] of Object.entries(fields)) $(id)[prop] = s[key];
  }

  // język: zmiana przeładowuje stronę (wszystkie teksty od razu w nowym języku), ale nie w trakcie treningu
  setHtml(
    $("setLang"),
    `<option value="auto">${escapeHtml(t("lang.auto"))}</option>` +
      Object.entries(LANGUAGES)
        .map(([code, name]) => `<option value="${code}">${escapeHtml(name)}</option>`)
        .join("")
  );
  $("setLang").value = store.get().settings.lang;
  $("setLang").addEventListener("change", () => {
    if (app.isTrainingActive()) {
      $("setLang").value = store.get().settings.lang;
      $("langMsg").textContent = t("lang.notDuringWorkout");
      $("langMsg").classList.remove("hidden");
      return;
    }
    app.updateSettings({ lang: $("setLang").value });
    window.location.reload();
  });

  for (const [id, [key, prop]] of Object.entries(fields)) {
    $(id).addEventListener("change", () => {
      app.updateSettings({ [key]: $(id)[prop] });
      fillForm(); // pokaż wartość po walidacji (np. przyciętą do zakresu)
    });
  }

  function renderDevice() {
    const tm = store.get().treadmill;
    const connected = tm.state === "connected";
    const state = connected ? "dev.connected" : tm.state === "connecting" ? "dev.connecting" : "dev.notConnected";
    const rows = [[t("dev.status"), t(state)]];
    if (tm.name) rows.push([t("dev.name"), tm.name]);
    // klucze info pochodzą z modułu bieżni (po polsku)
    const INFO = { Producent: "dev.maker", Model: "dev.model", Firmware: "dev.firmware", Hardware: "dev.hardware" };
    INFO["Nr seryjny"] = "dev.serial";
    for (const [k, key] of Object.entries(INFO)) if (tm.info[k]) rows.push([t(key), tm.info[k]]);
    if (connected) {
      const sr = tm.speedRange;
      const ir = tm.inclineRange;
      const def = known => (known ? "" : t("dev.default"));
      const yes = v => t(v ? "dev.yes" : "dev.no");
      rows.push([t("dev.speed"), t("dev.speedRange", { min: sr.min, max: sr.max, inc: sr.inc, def: def(sr.known) })]);
      rows.push([t("dev.incline"), t("dev.inclRange", { min: ir.min, max: ir.max, inc: ir.inc, def: def(ir.known) })]);
      rows.push([
        t("dev.control"),
        tm.canControl
          ? t("dev.controlWhat", { speed: yes(tm.canSpeed), incline: yes(tm.canIncline) })
          : t("dev.readOnly")
      ]);
    }
    setHtml($("devInfo"), rows.map(([a, b]) => `<div>${a}</div><div>${escapeHtml(b)}</div>`).join(""));
  }

  function renderLog() {
    const el = $("log");
    el.textContent = store.get().log.join("\n");
    el.scrollTop = el.scrollHeight;
  }

  $("btnClearLog").onclick = () => app.clearLog();
  $("btnCopyLog").onclick = async () => {
    try {
      await navigator.clipboard.writeText(store.get().log.join("\n"));
      $("btnCopyLog").textContent = t("log.copied");
    } catch {
      /* brak dostępu */
    }
  };

  store.subscribe((st, prev) => {
    if (st.treadmill !== prev.treadmill) renderDevice();
    if (st.log !== prev.log) renderLog();
    if (st.settings !== prev.settings) fillForm();
  });
  fillForm();
  renderDevice();
  renderLog();
}
