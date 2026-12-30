// @ts-check
// Tłumaczenia: wybór języka, teksty z parametrami i odmiana przez liczby.
// Moduł nie zna DOM (używają go też warstwy domeny i testy w Node). Teksty w HTML tłumaczy ui/i18n-dom.js.
//
// Słowniki są płaskie: klucz → tekst. Parametry w tekście: {name}. Odmiana przez liczby: wartość to obiekt
// z formami Intl.PluralRules ({one, few, many, other}), np. tp("unit.workouts", 5) → "5 treningów".
// Polskie teksty z index.html nie są w pl.js – są w samym HTML; pozostałe języki mają je pod kluczami "html.*".

import { setDecimalComma } from "../util/format.js";
import pl from "./pl.js";
import en from "./en.js";
import de from "./de.js";
import es from "./es.js";

/** Dostępne języki: kod → nazwa w tym języku (do listy w Ustawieniach). */
export const LANGUAGES = Object.freeze({ pl: "Polski", en: "English", de: "Deutsch", es: "Español" });

/** @typedef {keyof typeof LANGUAGES} Lang */
/** @typedef {Record<string, string | Record<string, string>>} Dictionary */

/** @type {Record<Lang, Dictionary>} */
export const DICTIONARIES = { pl, en, de, es };

/** Domyślne ustawienia regionalne, gdy przeglądarka używa innego języka. */
const DEFAULT_LOCALE = { pl: "pl-PL", en: "en-GB", de: "de-DE", es: "es-ES" };
/** Języki z przecinkiem dziesiętnym. */
const DECIMAL_COMMA = new Set(["pl", "de", "es"]);

/** @type {Lang} */
let lang = "pl";
let loc = DEFAULT_LOCALE.pl;
let pluralRules = new Intl.PluralRules(loc);

/**
 * Język do użycia: wybrany w Ustawieniach albo pierwszy obsługiwany z języków przeglądarki, inaczej angielski.
 * @param {string|undefined} setting  "auto" albo kod języka
 * @param {readonly string[]} [browserLangs]  np. navigator.languages
 * @returns {Lang}
 */
export function detectLanguage(setting, browserLangs = []) {
  if (setting && setting in LANGUAGES) return /** @type {Lang} */ (setting);
  for (const l of browserLangs) {
    const code = String(l).toLowerCase().split("-")[0];
    if (code in LANGUAGES) return /** @type {Lang} */ (code);
  }
  return "en";
}

/**
 * Ustawia język interfejsu.
 * @param {Lang} code
 * @param {readonly string[]} [browserLangs]  język przeglądarki w tym samym języku wybiera wariant regionalny (np. en-US)
 */
export function setLanguage(code, browserLangs = []) {
  lang = code in LANGUAGES ? code : "pl";
  const regional = browserLangs.find(l => String(l).toLowerCase().split("-")[0] === lang && l.includes("-"));
  loc = regional || DEFAULT_LOCALE[lang];
  pluralRules = new Intl.PluralRules(loc);
  setDecimalComma(DECIMAL_COMMA.has(lang));
}

/** @returns {Lang} */
export const getLanguage = () => lang;

/** Ustawienia regionalne do formatowania dat i mowy, np. "pl-PL". */
export const locale = () => loc;

/** @param {string} text @param {Record<string, unknown>} [params] */
const fill = (text, params) =>
  params ? text.replace(/\{(\w+)\}/g, (m, k) => (k in params ? String(params[k]) : m)) : text;

/** Surowa wartość klucza w bieżącym języku (z zapasem po polsku). */
const raw = key => DICTIONARIES[lang][key] ?? pl[key];

/**
 * Tekst w bieżącym języku.
 * @param {string} key
 * @param {Record<string, unknown>} [params]
 */
export function t(key, params) {
  const v = raw(key);
  return typeof v === "string" ? fill(v, params) : key;
}

/**
 * Tekst z odmianą przez liczbę; {n} w tekście to sama liczba.
 * @param {string} key
 * @param {number} n
 * @param {Record<string, unknown>} [params]
 */
export function tp(key, n, params) {
  const v = raw(key);
  if (!v || typeof v === "string") return t(key, { n, ...params });
  const form = v[pluralRules.select(n)] ?? v.other ?? v.many ?? "";
  return fill(form, { n, ...params });
}

/** Czy bieżący język ma tłumaczenie dla klucza (bez zapasu po polsku). */
export const has = key => key in DICTIONARIES[lang];
