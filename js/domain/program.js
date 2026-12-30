// @ts-check
// Model programu treningowego: odcinki, wyliczenia, programy przykładowe, import i eksport.

import { uid } from "../util/format.js";
import { t } from "../i18n/i18n.js";

/**
 * @typedef {object} Segment
 * @property {string} id
 * @property {string} name
 * @property {number} dur      czas w sekundach
 * @property {number} speed    km/h
 * @property {number} incline  poziom nachylenia (0–15)
 */
/** @typedef {{id: string, name: string, segments: Segment[]}} Program */

/**
 * @param {string} name
 * @param {number} dur
 * @param {number} speed
 * @param {number} incline
 * @returns {Segment}
 */
export const createSegment = (name, dur, speed, incline) => ({ id: uid(), name, dur, speed, incline });

/** Łączny czas programu (s). @param {Program} p */
export const programDuration = p => p.segments.reduce((a, s) => a + s.dur, 0);

/** Szacowany dystans programu (km). @param {Program} p */
export const programDistance = p => p.segments.reduce((a, s) => a + (s.speed * s.dur) / 3600, 0);

/** Moment rozpoczęcia odcinka od startu programu (s). @param {Program} p @param {number} index */
export const segmentStart = (p, index) => p.segments.slice(0, index).reduce((a, s) => a + s.dur, 0);

/**
 * Indeks odcinka trwającego w chwili sec (s od startu programu).
 * @param {Program} p
 * @param {number} sec
 */
export function segmentIndexAt(p, sec) {
  let acc = 0;
  for (let i = 0; i < p.segments.length; i++) {
    acc += p.segments[i].dur;
    if (sec < acc) return i;
  }
  return p.segments.length - 1;
}

/** Głęboka kopia programu z nowymi identyfikatorami. @param {Program} p @param {string} [name] @returns {Program} */
export function copyProgram(p, name) {
  return { id: uid(), name: name ?? p.name, segments: p.segments.map(s => ({ ...s, id: uid() })) };
}

/** @returns {Program} */
export function newProgram() {
  return {
    id: uid(),
    name: t("prog.newName"),
    segments: [
      createSegment(t("seg.warmup"), 300, 5, 0),
      createSegment(t("seg.main"), 1200, 7, 0),
      createSegment(t("seg.cooldown"), 180, 4, 0)
    ]
  };
}

/**
 * Odcinki interwałowe: count × (szybko + wolno).
 * @param {{count: number, workDur: number, workSpeed: number, restDur: number, restSpeed: number, incline: number}} o
 * @returns {Segment[]} pusta lista, gdy parametry są błędne
 */
export function generateIntervals({ count, workDur, workSpeed, restDur, restSpeed, incline }) {
  if (!(workDur > 0) || !(workSpeed > 0)) return [];
  const n = Math.max(1, Math.min(50, Math.floor(count) || 1));
  const out = [];
  for (let i = 1; i <= n; i++) {
    out.push(createSegment(t("seg.fast", { n: i }), workDur, workSpeed, incline || 0));
    if (restDur > 0 && restSpeed > 0)
      out.push(createSegment(t("seg.slow", { n: i }), restDur, restSpeed, incline || 0));
  }
  return out;
}

/** Programy na pierwsze uruchomienie. @returns {Program[]} */
export function defaultPrograms() {
  const s = createSegment;
  const intervals = [s(t("seg.warmup"), 300, 5, 0)];
  for (let i = 1; i <= 6; i++)
    intervals.push(s(t("seg.fast", { n: i }), 60, 9, 0), s(t("seg.slow", { n: i }), 120, 5.5, 0));
  intervals.push(s(t("seg.cooldown"), 120, 4, 0));
  const incl = n => t("seg.inclN", { n });
  return [
    { id: uid(), name: t("prog.demoIntervals"), segments: intervals },
    {
      id: uid(),
      name: t("prog.demoHill"),
      segments: [
        s(t("seg.warmup"), 180, 4, 0),
        s(t("seg.uphill"), 600, 5, 4),
        s(t("seg.steep"), 300, 5, 8),
        s(t("seg.uphill"), 300, 5, 4),
        s(t("seg.cooldown"), 180, 4, 0)
      ]
    },
    {
      id: uid(),
      name: t("prog.demoInclineTest"),
      segments: [
        s(t("seg.flat"), 60, 3, 0),
        s(incl(2), 60, 3, 2),
        s(incl(5), 60, 3, 5),
        s(incl(10), 60, 3, 10),
        s(incl(15), 60, 3, 15),
        s(t("seg.flat"), 60, 3, 0)
      ]
    }
  ];
}

/** Eksport programów do JSON. @param {Program[]} programs */
export const programsToJson = programs => JSON.stringify({ app: "bieznia-ftms", version: 1, programs }, null, 2);

/**
 * Odczyt programów z JSON (eksport tej aplikacji albo sama tablica). Zwraca poprawione kopie z nowymi id;
 * odcinki bez prędkości są pomijane, programy bez odcinków też.
 * @param {string} text
 * @returns {Program[]}
 * @throws {Error} gdy tekst nie jest poprawnym plikiem programów
 */
export function parseProgramsJson(text) {
  const obj = JSON.parse(text);
  const list = Array.isArray(obj) ? obj : obj?.programs;
  if (!Array.isArray(list)) throw new Error(t("err.noPrograms"));
  return list
    .filter(p => p && Array.isArray(p.segments))
    .map(p => ({
      id: uid(),
      name: String(p.name || t("prog.imported")),
      segments: p.segments
        .map(x =>
          createSegment(String(x.name || ""), Math.max(1, +x.dur || 60), Math.max(0, +x.speed || 0), +x.incline || 0)
        )
        .filter(x => x.speed > 0)
    }))
    .filter(p => p.segments.length);
}

/**
 * Przenosi element tablicy (zwraca nową tablicę).
 * @template T
 * @param {T[]} arr
 * @param {number} from
 * @param {number} to
 */
export function moveItem(arr, from, to) {
  const out = arr.slice();
  if (from < 0 || from >= out.length || to < 0 || to >= out.length) return out;
  const [x] = out.splice(from, 1);
  out.splice(to, 0, x);
  return out;
}
