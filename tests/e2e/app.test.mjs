// Testy end-to-end całej aplikacji z symulowaną bieżnią FTMS.
// Uruchomienie: npm run test:e2e  (wymaga Chrome; ścieżkę można podać w CHROME_PATH)
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { setup, sent, until, TEST_PROGRAM } from "./helpers.mjs";

let env;
before(async () => {
  env = await setup();
});
after(async () => {
  await env.close();
});

const hex = cmds => cmds.map(c => c.map(b => b.toString(16).padStart(2, "0")).join(" "));

async function connect(page) {
  await page.click("#btnConnect");
  await until(page, () => document.getElementById("connText").textContent.includes("FS-"));
}

test("strona ładuje się bez błędów, zakładki działają", async () => {
  const { page, ctx, errors } = await env.openApp({ seen: false });
  assert.equal(await page.title(), "Bieżnia Weep EA200C");
  assert.ok(await page.isVisible("#firstRun"), "pasek pierwszego uruchomienia");
  await page.click("#btnFirstHelp");
  assert.ok(await page.isVisible("#tab-help"));
  assert.ok(await page.isHidden("#firstRun"));
  for (const tab of ["programs", "history", "settings", "help", "train"]) {
    await page.click(`.tabs button[data-tab=${tab}]`);
    assert.ok(await page.isVisible(`#tab-${tab}`), `zakładka ${tab}`);
  }
  await page.reload();
  assert.ok(await page.isHidden("#firstRun"), "pasek nie wraca po przeładowaniu");
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("połączenie odczytuje model i zakresy bieżni", async () => {
  const { page, ctx, errors } = await env.openApp();
  await connect(page);
  await page.click(".tabs button[data-tab=settings]");
  const info = await page.innerText("#devInfo");
  assert.match(info, /FITSHOW/);
  assert.match(info, /FS-BT-D2/);
  assert.match(info, /1–12 km\/h/);
  assert.match(info, /0–15/);
  assert.deepEqual(hex(await sent(page)), ["00"], "po połączeniu tylko Request Control");
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("program: start, zmiany odcinków, stop na końcu, podsumowanie", async () => {
  const { page, ctx, errors } = await env.openApp({ programs: [TEST_PROGRAM] });
  await connect(page);
  await page.click("#btnStart");
  await until(
    page,
    () => /1\/3/.test(document.getElementById("segName").textContent) && window.__ble.sent.some(c => c[0] === 2)
  );
  assert.ok(
    await page.locator("#btnStop").evaluate(b => b.classList.contains("danger")),
    "w trakcie programu Stop jest czerwony"
  );
  await until(page, () => !document.getElementById("summary").classList.contains("hidden"));
  const cmds = hex(await sent(page));
  assert.equal(cmds[1], "07", "start taśmy");
  assert.ok(cmds.includes("03 14 00"), "nachylenie 2 (odcinek A)");
  assert.ok(cmds.includes("02 58 02"), "prędkość 6,0 km/h (odcinek A)");
  assert.ok(cmds.includes("02 52 03"), "prędkość 8,5 km/h (odcinek B)");
  assert.ok(cmds.includes("03 32 00"), "nachylenie 5 (odcinek B)");
  assert.ok(cmds.includes("02 90 01"), "prędkość 4,0 km/h (odcinek C)");
  assert.equal(cmds[cmds.length - 1], "08 01", "stop na końcu");
  assert.match(await page.innerText("#summary"), /Program zakończony – Test/);
  await until(page, () => !document.getElementById("btnStop").classList.contains("danger"));
  assert.ok(await page.locator("#btnStart").evaluate(b => b.classList.contains("primary")), "wyróżniony tylko Start");
  assert.equal(
    await page.innerText("#mSpeed"),
    "0,0",
    "sterowanie ręczne pokazuje rzeczywistą prędkość po zatrzymaniu"
  );
  assert.equal(await page.innerText("#mIncl"), "0", "i rzeczywiste nachylenie");
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("pauza z pilota wstrzymuje program, Wznów uruchamia taśmę", async () => {
  const prog = { ...TEST_PROGRAM, segments: TEST_PROGRAM.segments.map(s => ({ ...s, dur: 30 })) };
  const { page, ctx, errors } = await env.openApp({ programs: [prog] });
  await connect(page);
  await page.click("#btnStart");
  await until(page, () => window.__ble.sent.some(c => c[0] === 2));
  await page.evaluate(() => window.__ble.emitStatus([2, 2]));
  await until(page, () => /Pauza/.test(document.getElementById("phaseMsg").textContent));
  assert.ok(await page.isVisible("#btnResume"));
  const sentBefore = (await sent(page)).length;
  await page.click("#btnResume");
  await until(page, n => window.__ble.sent.length > n && window.__ble.sent.slice(n).some(c => c[0] === 2), sentBefore);
  // przed kliknięciem mogło jeszcze dojść nachylenie z poprzedniego odcinka – liczy się kolejność start → prędkość
  const resumed = hex((await sent(page)).slice(sentBefore));
  const startAt = resumed.indexOf("07");
  assert.ok(startAt >= 0, "wznowienie wysyła start");
  assert.ok(startAt < resumed.findIndex(c => c.startsWith("02 ")), "start przed ustawieniem prędkości");
  await page.click("#btnStop");
  assert.equal(hex(await sent(page)).pop(), "08 01");
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("pauza z aplikacji zatrzymuje taśmę, Wznów przywraca nachylenie i prędkość, kalorie się sumują", async () => {
  const prog = { ...TEST_PROGRAM, segments: TEST_PROGRAM.segments.map(s => ({ ...s, dur: 30 })) };
  const { page, ctx, errors } = await env.openApp({ programs: [prog] });
  await connect(page);
  await page.click("#btnStart");
  await until(page, () => window.__ble.speed === 6 && window.__ble.kcal >= 6);
  const n = (await sent(page)).length;
  await page.click("#btnPause");
  await until(page, k => window.__ble.sent.length > k, n);
  assert.equal(hex((await sent(page)).slice(n))[0], "08 01", "pauza = stop (bieżnia ignoruje 08 02)");
  await until(page, () => window.__ble.speed === 0 && window.__ble.kcal === 0);
  await page.evaluate(() => window.__ble.emitStatus([2, 1])); // bieżnia zgłasza zatrzymanie
  assert.ok(await page.isVisible("#btnResume"), "nadal pauza, nie koniec treningu");
  const m = (await sent(page)).length;
  await page.click("#btnResume");
  await until(page, k => window.__ble.sent.slice(k).some(c => c[0] === 2), m);
  const resumed = hex((await sent(page)).slice(m));
  assert.equal(resumed[0], "07", "start taśmy");
  assert.ok(resumed.includes("03 14 00"), "nachylenie odcinka wraca (poz. 2)");
  assert.ok(resumed.includes("02 58 02"), "prędkość odcinka wraca (6,0 km/h)");
  await until(page, () => window.__ble.kcal >= 2);
  await page.click("#btnStop");
  await until(page, () => !document.getElementById("summary").classList.contains("hidden"));
  const kcal = Number((await page.textContent("#summary")).match(/(\d+) kcal/)?.[1]);
  assert.ok(kcal >= 8, `kalorie sprzed pauzy nie giną (${kcal})`);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("wolna pauza: taśma zwalnia do minimum, nachylenie zostaje, Wznów od razu wraca do prędkości", async () => {
  const prog = { ...TEST_PROGRAM, segments: TEST_PROGRAM.segments.map(s => ({ ...s, dur: 30 })) };
  const { page, ctx, errors } = await env.openApp({ programs: [prog], settings: { pauseMode: "slow" } });
  await connect(page);
  await page.click("#btnStart");
  await until(page, () => window.__ble.speed === 6 && window.__ble.incline === 2);
  const n = (await sent(page)).length;
  await page.click("#btnPause");
  await until(page, () => window.__ble.speed === 1);
  assert.deepEqual(hex((await sent(page)).slice(n)), ["02 64 00"], "tylko prędkość 1,0 km/h, bez stopu");
  assert.equal(await page.evaluate(() => window.__ble.incline), 2, "nachylenie bez zmian");
  assert.match(await page.textContent("#phaseMsg"), /najwolniej \(1,0 km\/h\)/);
  const m = (await sent(page)).length;
  await page.click("#btnResume");
  await until(page, () => window.__ble.speed === 6);
  assert.ok(!hex((await sent(page)).slice(m)).includes("07"), "bez komendy start");
  await page.click("#btnStop");
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("tryb chodzenia: ostrzeżenie i przycięcie prędkości do 6 km/h", async () => {
  const { page, ctx, errors } = await env.openApp({ programs: [TEST_PROGRAM], mock: { speedMax: 6 } });
  await connect(page);
  await page.click("#btnStart");
  assert.ok(await page.isVisible("#runWarn"), "ostrzeżenie o 6 km/h");
  await until(page, () => window.__ble.sent.some(c => c[0] === 2 && (c[1] | (c[2] << 8)) === 600));
  await page.click("#btnStop");
  assert.ok(!(await sent(page)).some(c => c[0] === 2 && (c[1] | (c[2] << 8)) > 600), "nic powyżej 6 km/h");
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("historia: trening ≥ 1 min trafia do historii, przerwany jest odzyskiwany", async () => {
  const prog = { id: "h1", name: "Minuta", segments: [{ id: "s", name: "S", dur: 62, speed: 6, incline: 0 }] };
  const now = Date.now();
  const interrupted = {
    id: "x1",
    start: now - 3 * 864e5,
    end: now - 3 * 864e5 + 15e5,
    program: "Przerwany",
    duration: 1500,
    dist: 3.1,
    kcal: 200,
    elev: 10,
    maxSpeed: 9,
    segDone: 3,
    segTotal: 8,
    status: "przerwany"
  };
  const { page, ctx, errors } = await env.openApp({
    programs: [prog],
    storage: { "bieznia.currentrun.v1": interrupted }
  });
  await page.click(".tabs button[data-tab=history]");
  assert.match(await page.innerText("#hList"), /Przerwany/, "odzyskany trening");
  await page.click(".tabs button[data-tab=train]");
  await connect(page);
  await page.click("#btnStart");
  await until(page, () => !document.getElementById("summary").classList.contains("hidden"), null, 80000);
  assert.match(await page.innerText("#summary"), /Zapisano w historii/);
  await page.click(".tabs button[data-tab=history]");
  const list = await page.innerText("#hList");
  assert.match(list, /Minuta/);
  assert.match(list, /ukończony/);
  assert.equal(await page.locator(".hitem").count(), 2);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("edytor: zmiany odcinków, generator interwałów, zapis po przeładowaniu", async () => {
  const { page, ctx, errors } = await env.openApp({ programs: [TEST_PROGRAM] });
  await page.click(".tabs button[data-tab=programs]");
  await page.fill("#edName", "Mój program");
  const row = page.locator(".segrow").nth(1); // pierwsza to nagłówek
  await row.locator("input[data-f=dur]").fill("2:30");
  await row.locator("input[data-f=dur]").press("Tab");
  await row.locator("input[data-f=speed]").fill("7.5");
  await row.locator("input[data-f=speed]").press("Tab");
  await page.fill("#gN", "2");
  await page.click("#btnGen");
  assert.equal(await page.locator("#segList .segrow").count(), 3 + 4);
  await page.reload();
  await page.click(".tabs button[data-tab=programs]");
  assert.equal(await page.inputValue("#edName"), "Mój program");
  const first = page.locator("#segList .segrow").first();
  assert.equal(await first.locator("input[data-f=dur]").inputValue(), "2:30");
  assert.equal(await first.locator("input[data-f=speed]").inputValue(), "7.5");
  assert.equal(await page.locator("#segList .segrow").count(), 7);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("kolejność programów: strzałki i przeciąganie", async () => {
  const { page, ctx, errors } = await env.openApp();
  await page.click(".tabs button[data-tab=programs]");
  const names = () => page.locator("#plist .pitem > button").evaluateAll(b => b.map(x => x.firstChild.textContent));
  const start = await names();
  await page.locator(".pitem .handle").first().focus();
  await page.keyboard.press("ArrowDown");
  assert.deepEqual(await names(), [start[1], start[0], start[2]]);
  const h = await page.locator(".pitem .handle").nth(2).boundingBox();
  const top = await page.locator(".pitem").first().boundingBox();
  await page.mouse.move(h.x + 10, h.y + 10);
  await page.mouse.down();
  for (let y = h.y + 10; y > top.y + 4; y -= 8) await page.mouse.move(h.x + 10, y);
  await page.mouse.up();
  assert.deepEqual(await names(), [start[2], start[1], start[0]]);
  const select = await page.locator("#selProgram option").allInnerTexts();
  assert.deepEqual(select, [start[2], start[1], start[0]], "ta sama kolejność w zakładce Trening");
  await page.reload();
  await page.click(".tabs button[data-tab=programs]");
  assert.deepEqual(await names(), [start[2], start[1], start[0]]);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("eksport i import programów przez JSON", async () => {
  const { page, ctx, errors } = await env.openApp({ programs: [TEST_PROGRAM] });
  await page.click(".tabs button[data-tab=programs]");
  await page.click("#btnExportCopy");
  const json = await page.inputValue("#jsonBox");
  assert.match(json, /"Test"/);
  await page.click("#btnImportText");
  assert.match(await page.innerText("#ioMsg"), /Dodano programów: 1/);
  assert.equal(await page.locator("#plist .pitem").count(), 2);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("wykres: tooltip z parametrami odcinka", async () => {
  const { page, ctx, errors } = await env.openApp({ programs: [TEST_PROGRAM] });
  const box = await page.locator("#profileTrain").boundingBox();
  await page.mouse.move(box.x + box.width - 20, box.y + 40);
  const tip = await page.innerText("#segTip");
  assert.match(tip, /3\/3 · C/);
  assert.match(tip, /4,0 km\/h/);
  await page.mouse.move(5, 5);
  assert.ok(await page.isHidden("#segTip"));
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("aktualizacja: pasek nowej wersji i przeładowanie po kliknięciu", async () => {
  const { page, ctx, errors } = await env.openApp({ mock: false });
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload();
  await until(page, () => !!navigator.serviceWorker.controller);
  await until(page, () => /^v\d+$/.test(document.getElementById("appVersion").textContent));
  const v = Number((await page.innerText("#appVersion")).slice(1));
  assert.ok(await page.isHidden("#updBar"));
  const fs = await import("node:fs/promises");
  const sw = await fs.readFile(new URL("../../sw.js", import.meta.url), "utf8");
  env.server.overrides.set("sw.js", sw.replace(/const VERSION = "[^"]+"/, `const VERSION = "${v + 1}"`));
  try {
    await page.click(".tabs button[data-tab=settings]");
    await page.click("#btnCheckUpd");
    await until(page, () => !document.getElementById("updBar").classList.contains("hidden"));
    await Promise.all([page.waitForEvent("load"), page.click("#btnUpdate")]);
    await until(page, n => document.getElementById("appVersion").textContent === "v" + n, v + 1);
  } finally {
    env.server.overrides.clear();
  }
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("historia: grupowanie wykresu po dniach, tygodniach i miesiącach", async () => {
  const now = Date.now();
  const h = (id, daysAgo, dist) => ({
    id,
    start: now - daysAgo * 864e5,
    end: now,
    program: "P",
    duration: 600,
    dist,
    kcal: 10,
    elev: 0,
    maxSpeed: 6,
    segDone: 1,
    segTotal: 1,
    status: "ukończony"
  });
  // stare treningi (ponad rok temu) nie wpływają na wykres, ale wydłużają listę
  const old = Array.from({ length: 30 }, (_, i) => h(`o${i}`, 400 + i, 1));
  const { page, ctx, errors } = await env.openApp({
    storage: { "bieznia.history.v1": [h("a", 0, 2), h("b", 1, 3), ...old] }
  });
  await page.click(".tabs button[data-tab=history]");
  assert.equal(await page.textContent("#hCount"), "(32)");
  const box = await page.locator("#hList").evaluate(el => ({ h: el.clientHeight, sh: el.scrollHeight }));
  assert.ok(box.h <= 600 && box.sh > box.h, `lista ma ograniczoną wysokość i przewija się (${box.h}/${box.sh})`);
  const cols = () => page.locator("#hWeeks .col").count();
  assert.equal(await cols(), 8, "domyślnie tygodnie");
  assert.match(await page.textContent("#hChartTitle"), /8 tygodni/);
  await page.click("#hGroup button[data-g=day]");
  assert.equal(await cols(), 14);
  assert.match(await page.textContent("#hChartTitle"), /14 dni/);
  assert.match(await page.locator("#hWeeks .col.cur").getAttribute("title"), /2,00 km, 1 trening/);
  await page.click("#hGroup button[data-g=month]");
  assert.equal(await cols(), 12);
  assert.match(await page.textContent("#hChartTitle"), /12 miesięcy/);
  await page.reload();
  await page.click(".tabs button[data-tab=history]");
  assert.equal(await cols(), 12, "wybór zapamiętany");
  assert.ok(await page.locator("#hGroup button[data-g=month]").evaluate(b => b.classList.contains("active")));
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("sterowanie ręczne: start taśmy bez programu, kroki 0,1 i duży krok", async () => {
  const { page, ctx, errors } = await env.openApp({ settings: { spdStep: 1 } });
  await connect(page);
  assert.equal(await page.innerText("#spdUpBig"), "+1,0", "duży krok z ustawień");
  // poczekaj na pierwszy odczyt z bieżni – bez niego punktem wyjścia jest prędkość minimalna
  await until(page, () => document.getElementById("sSpeed").textContent === "0,0");
  await page.click("#btnBeltStart");
  await until(page, () => window.__ble.sent.some(c => c[0] === 7));
  await page.click("#spdUpBig"); // od 0 → 1,0 (minimum bieżni)
  await page.click("#spdUpBig"); // 2,0
  await page.click("#spdUp"); // 2,1
  await page.click("#spdUp"); // 2,2
  await page.click("#spdDown"); // 2,1
  await until(page, () => document.getElementById("mSpeed").textContent === "2,1");
  const speeds = (await sent(page)).filter(c => c[0] === 2).map(c => (c[1] | (c[2] << 8)) / 100);
  assert.deepEqual(speeds, [1, 2, 2.1, 2.2, 2.1]);
  await page.click("#incUp");
  await until(page, () => window.__ble.sent.some(c => c[0] === 3 && c[1] === 10));
  await page.click("#btnStop");
  assert.equal(hex(await sent(page)).pop(), "08 01");
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("ponowne połączenie po zerwaniu – bez okna wyboru", async () => {
  const { page, ctx, errors } = await env.openApp();
  await connect(page);
  await page.evaluate(() => window.__ble.drop());
  await until(page, () => document.getElementById("btnConnect").textContent === "Połącz ponownie");
  assert.equal(await page.innerText("#connText"), "Rozłączona");
  await page.click("#btnConnect");
  await until(page, () => document.getElementById("connText").textContent.includes("FS-"));
  assert.equal(await page.evaluate(() => window.__ble.chooserOpened), 1, "okno wyboru tylko za pierwszym razem");
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("nieudane ponowne połączenie: limit czasu, potem okno wyboru", async () => {
  const { page, ctx, errors } = await env.openApp();
  await connect(page);
  await page.evaluate(() => {
    window.__ble.drop();
    window.__ble.connectMode = "hang";
  });
  await until(page, () => document.getElementById("btnConnect").textContent === "Połącz ponownie");
  await page.click("#btnConnect");
  await until(page, () => document.getElementById("btnConnect").disabled);
  assert.equal(await page.innerText("#btnConnect"), "Łączenie…");
  await until(
    page,
    () => /Nie udało się połączyć ponownie/.test(document.getElementById("phaseMsg").textContent),
    null,
    20000
  );
  assert.equal(await page.innerText("#btnConnect"), "Połącz z bieżnią");
  assert.equal(await page.evaluate(() => window.__ble.connects), 2, "jedna próba, bez dublowania");
  await page.evaluate(() => {
    window.__ble.connectMode = "ok";
  });
  await page.click("#btnConnect");
  await until(page, () => document.getElementById("connText").textContent.includes("FS-"));
  assert.equal(await page.evaluate(() => window.__ble.chooserOpened), 2, "drugi raz przez okno wyboru");
  assert.equal(await page.innerText("#phaseMsg"), "", "komunikat znika po połączeniu");
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("pusta lista po wcześniejszym połączeniu: podpowiedź z odświeżeniem aplikacji", async () => {
  const { page, ctx, errors } = await env.openApp();
  await page.evaluate(() => {
    window.__ble.chooserMode = "cancel";
  });
  await page.click("#btnConnect");
  await until(page, () => window.__ble.chooserOpened === 1);
  assert.ok(await page.locator("#connHelp").isHidden(), "bez wcześniejszego połączenia nie ma podpowiedzi");
  await page.evaluate(() => {
    window.__ble.chooserMode = "ok";
  });
  await connect(page);
  await page.evaluate(() => {
    window.__ble.drop();
    window.__ble.connectMode = "fail";
    window.__ble.chooserMode = "cancel";
  });
  await until(page, () => document.getElementById("btnConnect").textContent === "Połącz ponownie");
  await page.click("#btnConnect"); // ponowne połączenie się nie udaje
  await until(page, () => document.getElementById("btnConnect").textContent === "Połącz z bieżnią");
  await page.click("#btnConnect"); // okno wyboru zamknięte bez wyboru
  await page.locator("#connHelp").waitFor();
  await page.click("#btnConnHelpClose");
  assert.ok(await page.locator("#connHelp").isHidden());
  await page.click("#btnConnect");
  await page.locator("#connHelp").waitFor();
  await Promise.all([page.waitForEvent("load"), page.click("#btnReloadApp")]);
  assert.ok(await page.locator("#connHelp").isHidden(), "po odświeżeniu podpowiedź znika");
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("log Bluetooth zostaje po przeładowaniu strony", async () => {
  const { page, ctx, errors } = await env.openApp();
  await connect(page);
  await page.reload();
  const log = await page.evaluate(() => document.getElementById("log").textContent);
  assert.match(log, /Połączono ✔/, "wpisy z poprzedniej sesji");
  assert.equal((log.match(/uruchomienie aplikacji/g) || []).length, 2, "znacznik każdego uruchomienia");
  await page.click(".tabs button[data-tab=settings]");
  await page.click("details summary");
  await page.click("#btnClearLog");
  await page.reload();
  const cleared = await page.evaluate(() => document.getElementById("log").textContent);
  assert.doesNotMatch(cleared, /Połączono/, "wyczyszczony log nie wraca");
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("język: angielski z przeglądarki, zmiana na niemiecki w Ustawieniach przeładowuje aplikację", async () => {
  const { page, ctx, errors } = await env.openApp({ locale: "en-US", seen: false });
  assert.equal(await page.getAttribute("html", "lang"), "en-US");
  assert.equal(await page.textContent(".tabs button[data-tab=train]"), "Workout");
  assert.equal(await page.textContent("#btnConnect"), "Connect to treadmill");
  assert.equal(await page.title(), "Weep EA200C Treadmill");
  assert.match(await page.textContent("#firstRun"), /First time here/);
  assert.equal(await page.textContent("#sDist"), "0.00", "kropka dziesiętna");
  assert.equal(await page.textContent("#selProgram option"), "Intervals 25 min", "programy przykładowe po angielsku");
  await page.click(".tabs button[data-tab=help]");
  assert.match(await page.textContent("#tab-help"), /Connecting to the treadmill/);
  await page.click(".tabs button[data-tab=settings]");
  assert.equal(await page.inputValue("#setLang"), "auto");
  await Promise.all([page.waitForEvent("load"), page.selectOption("#setLang", "de")]);
  assert.equal(await page.textContent(".tabs button[data-tab=settings]"), "Einstellungen");
  assert.equal(await page.inputValue("#setLang"), "de");
  assert.equal(await page.textContent("#btnConnect"), "Mit Laufband verbinden");
  assert.equal(await page.textContent("#sDist"), "0,00");
  await connect(page);
  assert.match(await page.textContent("#devInfo"), /Statusverbunden/);
  assert.deepEqual(errors, []);
  await ctx.close();
});
