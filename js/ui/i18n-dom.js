// Tłumaczenie tekstów zapisanych w index.html (atrybuty data-i18n*) i zakładki Pomoc.
// Strona jest napisana po polsku, więc dla polskiego nic nie trzeba zmieniać. Zmiana języka w Ustawieniach
// przeładowuje stronę – dzięki temu wszystkie teksty (także te budowane w kodzie) są od razu w nowym języku.

import { getLanguage, has, locale, t } from "../i18n/i18n.js";
import HELP_EN from "../i18n/help-en.js";
import HELP_DE from "../i18n/help-de.js";
import HELP_ES from "../i18n/help-es.js";

const HELP = { en: HELP_EN, de: HELP_DE, es: HELP_ES };

/** Atrybut z kluczem → co ustawić w elemencie. @type {[string, (el: Element, v: string) => void][]} */
const TARGETS = [
  ["data-i18n", (el, v) => (el.innerHTML = v)],
  ["data-i18n-title", (el, v) => el.setAttribute("title", v)],
  ["data-i18n-placeholder", (el, v) => el.setAttribute("placeholder", v)],
  ["data-i18n-aria", (el, v) => el.setAttribute("aria-label", v)]
];

/** @param {ParentNode} [root] */
export function applyTranslations(root = document) {
  const lang = getLanguage();
  document.documentElement.lang = locale();
  if (lang === "pl") return;
  for (const [attr, set] of TARGETS)
    for (const el of root.querySelectorAll(`[${attr}]`)) {
      const key = el.getAttribute(attr);
      if (has(key)) set(el, t(key)); // brak tłumaczenia → zostaje polski tekst
    }
  const help = document.getElementById("helpContent");
  if (help && HELP[lang]) help.innerHTML = HELP[lang];
}
