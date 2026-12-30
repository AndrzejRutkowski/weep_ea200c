import { test, afterEach } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DICTIONARIES, LANGUAGES, detectLanguage, setLanguage, t, tp } from "../../js/i18n/i18n.js";
import { fmtNum } from "../../js/util/format.js";
import { defaultPrograms } from "../../js/domain/program.js";
import HELP_EN from "../../js/i18n/help-en.js";
import HELP_DE from "../../js/i18n/help-de.js";
import HELP_ES from "../../js/i18n/help-es.js";

afterEach(() => setLanguage("pl"));

test("wybór języka: ustawienie, potem język przeglądarki, inaczej angielski", () => {
  assert.equal(detectLanguage("de", ["pl-PL"]), "de");
  assert.equal(detectLanguage("auto", ["fr-FR", "es-MX", "pl"]), "es");
  assert.equal(detectLanguage("auto", ["pl-PL"]), "pl");
  assert.equal(detectLanguage("auto", ["fr", "it"]), "en");
  assert.equal(detectLanguage(undefined, []), "en");
});

test("parametry, odmiana przez liczby i separator dziesiętny", () => {
  setLanguage("pl");
  assert.deepEqual(
    [1, 2, 5, 12, 22, 25].map(n => tp("unit.workouts", n)),
    ["1 trening", "2 treningi", "5 treningów", "12 treningów", "22 treningi", "25 treningów"]
  );
  assert.equal(t("summary.done", { name: "X" }), "Program zakończony – X");
  assert.equal(fmtNum(8.5), "8,5");
  setLanguage("en", ["en-US"]);
  assert.equal(tp("unit.workouts", 1), "1 workout");
  assert.equal(tp("unit.workouts", 3), "3 workouts");
  assert.equal(fmtNum(8.5), "8.5", "kropka po angielsku");
  setLanguage("de");
  assert.equal(fmtNum(8.5), "8,5");
  assert.equal(tp("hist.titleWeeks", 8), "Distanz – letzte 8 Wochen");
});

test("programy przykładowe w języku interfejsu", () => {
  setLanguage("es");
  assert.equal(defaultPrograms()[0].segments[0].name, "Calentamiento");
  setLanguage("pl");
  assert.equal(defaultPrograms()[0].name, "Interwały 25 min");
});

// --- kompletność tłumaczeń: każdy klucz z kodu (pl.js) i z index.html musi być w każdym języku
const html = readFileSync(new URL("../../index.html", import.meta.url), "utf8");
const htmlKeys = [...html.matchAll(/data-i18n(?:-title|-placeholder|-aria)?="([^"]+)"/g)].map(m => m[1]);
const codeKeys = Object.keys(DICTIONARIES.pl);

test("index.html używa tylko kluczy html.*, a pl.js nie ma kluczy html.*", () => {
  assert.ok(htmlKeys.length > 50);
  assert.deepEqual(
    htmlKeys.filter(k => !k.startsWith("html.")),
    []
  );
  assert.deepEqual(
    codeKeys.filter(k => k.startsWith("html.")),
    []
  );
});

for (const lang of Object.keys(LANGUAGES).filter(l => l !== "pl")) {
  test(`tłumaczenie ${lang}: wszystkie klucze, bez nadmiarowych, te same parametry`, () => {
    const dict = DICTIONARIES[lang];
    const expected = new Set([...codeKeys, ...htmlKeys]);
    assert.deepEqual(
      [...expected].filter(k => !(k in dict)),
      [],
      "brakujące klucze"
    );
    assert.deepEqual(
      Object.keys(dict).filter(k => !expected.has(k)),
      [],
      "nieużywane klucze"
    );
    const params = v => [...JSON.stringify(v).matchAll(/\{(\w+)\}/g)].map(m => m[1]).sort();
    for (const k of codeKeys) {
      const want = [...new Set(params(DICTIONARIES.pl[k]))];
      assert.deepEqual([...new Set(params(dict[k]))], want, `parametry w ${k}`);
    }
  });
}

test("pomoc w każdym języku ma te same sekcje co polska", () => {
  const sections = s => (s.match(/<summary>/g) || []).length;
  const pl = sections(html.slice(html.indexOf('id="helpContent"')));
  for (const h of [HELP_EN, HELP_DE, HELP_ES]) assert.equal(sections(h), pl);
});
