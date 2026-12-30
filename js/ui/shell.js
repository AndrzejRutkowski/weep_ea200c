// Elementy wspólne dla całej strony: nagłówek z połączeniem, zakładki, pasek pierwszego uruchomienia.

import { $, setText, showIf } from "./dom.js";
import { t as tr } from "../i18n/i18n.js";

const TABS = ["train", "programs", "history", "settings", "help"];

/**
 * @param {import("../app/store.js").Store<import("../app/controller.js").AppState>} store
 * @param {import("../app/controller.js").Controller} app
 * @param {{helpSeen: boolean}} options
 */
export function initShell(store, app, { helpSeen }) {
  // ---- połączenie
  $("btnConnect").onclick = () => app.connect();
  $("btnDisconnect").onclick = () => app.disconnect();

  function renderConnection() {
    const tm = store.get().treadmill;
    const connected = tm.state === "connected";
    $("connDot").className = "dot" + (connected ? " ok" : tm.state === "connecting" ? " mid" : "");
    setText(
      $("connText"),
      connected
        ? tm.name || tr("conn.connected")
        : tm.state === "connecting"
          ? tr("conn.connecting")
          : tm.known
            ? tr("conn.disconnected")
            : tr("conn.notConnected")
    );
    showIf($("btnConnect"), !connected);
    setText(
      $("btnConnect"),
      tm.state === "connecting" ? tr("conn.connecting") : tm.known ? tr("conn.reconnect") : tr("conn.connect")
    );
    showIf($("btnDisconnect"), connected);
    showIf($("noBt"), !tm.available);
    $("btnConnect").disabled = !tm.available || tm.state === "connecting";
  }
  store.subscribe((st, prev) => {
    if (st.treadmill !== prev.treadmill) renderConnection();
    if (st.connHelp !== prev.connHelp) showIf($("connHelp"), st.connHelp);
  });
  renderConnection();

  // ---- podpowiedź, gdy okno wyboru nie pokazało bieżni
  $("btnReloadApp").onclick = () => window.location.reload();
  $("btnConnHelpClose").onclick = () => app.dismissConnHelp();

  // ---- zakładki
  const buttons = /** @type {HTMLButtonElement[]} */ ([...document.querySelectorAll(".tabs button")]);
  const openTab = name => {
    for (const b of buttons) b.classList.toggle("active", b.dataset.tab === name);
    for (const t of TABS) showIf($(`tab-${t}`), t === name);
  };
  for (const b of buttons) b.addEventListener("click", () => openTab(b.dataset.tab));

  // ---- pasek „Pierwszy raz tutaj?”
  const hideFirstRun = () => {
    showIf($("firstRun"), false);
    app.markHelpSeen();
  };
  showIf($("firstRun"), !helpSeen);
  $("btnFirstHelp").onclick = () => {
    hideFirstRun();
    openTab("help");
    window.scrollTo(0, 0);
  };
  $("btnFirstClose").onclick = hideFirstRun;
  buttons.find(b => b.dataset.tab === "help")?.addEventListener("click", hideFirstRun);

  return { openTab };
}
