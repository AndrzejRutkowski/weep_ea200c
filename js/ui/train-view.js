// Zakładka „Trening”: odczyty z bieżni, wybór programu, wykres z podpowiedzią,
// przebieg treningu, przyciski sterowania i sterowanie ręczne.

import { $, setHtml, setText, showIf } from "./dom.js";
import { positionTooltip, renderProgramChart, segmentAtX, segmentTooltipHtml } from "./chart.js";
import { escapeHtml, fmtLevel, fmtNum, fmtTime } from "../util/format.js";
import { programDistance, programDuration } from "../domain/program.js";
import { describeIncline } from "../domain/units.js";
import { t } from "../i18n/i18n.js";

/**
 * @param {import("../app/store.js").Store<import("../app/controller.js").AppState>} store
 * @param {import("../app/controller.js").Controller} app
 */
export function initTrainView(store, app) {
  const svg = $("profileTrain");
  const tip = $("segTip");
  let tipIdx = null;
  let tipX = 0;

  const s = () => store.get();
  const describe = level => describeIncline(level, s().treadmill.inclineRange.max, s().settings.inclMaxDeg);
  const activeWorkout = () => (s().workout?.active ? s().workout : null);
  const shownProgram = () => activeWorkout()?.program ?? s().programs.find(p => p.id === s().selectedId);

  // ---------------------------------------------------------------- przyciski
  $("btnStart").onclick = () => app.startProgram();
  $("btnPause").onclick = () => app.pause();
  $("btnResume").onclick = () => app.resume();
  $("btnStop").onclick = () => app.stop();
  $("btnPrev").onclick = () => app.previous();
  $("btnNext").onclick = () => app.skip();
  $("btnPlus").onclick = () => app.addMinute();
  const SMALL_STEP = 0.1;
  $("spdUp").onclick = () => app.changeSpeed(SMALL_STEP);
  $("spdDown").onclick = () => app.changeSpeed(-SMALL_STEP);
  $("spdUpBig").onclick = () => app.changeSpeed(s().settings.spdStep);
  $("spdDownBig").onclick = () => app.changeSpeed(-s().settings.spdStep);
  $("incUp").onclick = () => app.changeIncline(1);
  $("incDown").onclick = () => app.changeIncline(-1);
  $("btnBeltStart").onclick = () => app.beltStart();
  $("btnBeltPause").onclick = () => app.beltPause();
  $("selProgram").onchange = e => {
    hideTip();
    app.selectProgram(e.target.value);
  };

  // ---------------------------------------------------------------- wykres i podpowiedź
  function drawChart() {
    const p = shownProgram();
    if (!p) return;
    const w = activeWorkout();
    const { inclineMax } = renderProgramChart(svg, p, {
      speedMax: s().treadmill.speedRange.max,
      inclineMax: s().treadmill.inclineRange.max,
      progress: w ? w.elapsedPlanned : null,
      activeIndex: w ? w.segIdx : null,
      hoverIndex: tipIdx
    });
    setText($("inclScale"), t("train.inclScale", { max: fmtLevel(inclineMax) }));
    if (tipIdx != null) updateTip();
  }

  function updateTip() {
    const p = shownProgram();
    if (!p || tipIdx == null || !p.segments[tipIdx]) {
      hideTip();
      return;
    }
    const w = activeWorkout();
    tip.innerHTML = segmentTooltipHtml(p, tipIdx, {
      speedRange: s().treadmill.speedRange,
      describeIncline: describe,
      workout: w ? { segIdx: w.segIdx, elapsed: w.elapsedPlanned } : null
    });
    showIf(tip, true);
    positionTooltip(tip, $("profWrap"), tipX);
  }

  function showTipAt(clientX) {
    const p = shownProgram();
    const i = p ? segmentAtX(svg, p, clientX) : null;
    if (i == null) return;
    tipX = clientX;
    if (i !== tipIdx) {
      tipIdx = i;
      drawChart();
    } else updateTip();
  }

  function hideTip() {
    if (tipIdx == null && tip.classList.contains("hidden")) return;
    tipIdx = null;
    showIf(tip, false);
    drawChart();
  }

  svg.addEventListener("pointermove", e => showTipAt(e.clientX));
  svg.addEventListener("pointerdown", e => showTipAt(e.clientX));
  svg.addEventListener("pointerleave", e => {
    if (e.pointerType === "mouse") hideTip();
  });
  document.addEventListener("pointerdown", e => {
    if (tipIdx != null && !(/** @type {Element} */ (e.target).closest("#profileTrain"))) hideTip();
  });
  if (window.ResizeObserver) new ResizeObserver(() => drawChart()).observe(svg);

  // ---------------------------------------------------------------- renderowanie
  function renderStats(st) {
    const d = st.treadmill.data;
    const w = st.workout;
    setText($("sSpeed"), fmtNum(d.speed));
    setText($("sIncl"), fmtLevel(d.incline));
    setText($("sInclX"), d.incline == null ? " " : describe(d.incline));
    const kcal = w ? w.kcal : d.kcal; // w treningu suma z całego treningu (pauza zeruje licznik bieżni)
    setText($("sKcal"), kcal == null ? "–" : String(kcal));
    setText($("sHr"), d.hr == null ? "–" : String(d.hr));
    setText($("sTime"), fmtTime(w ? w.t : 0));
    setText($("sDist"), fmtNum(w ? w.dist : d.dist == null ? 0 : d.dist / 1000, 2));
    const sp = st.treadmill.target.speed ?? d.speed;
    const inc = st.treadmill.target.incline ?? d.incline;
    setText($("mSpeed"), fmtNum(sp));
    setText($("mIncl"), fmtLevel(inc));
    setText($("mInclX"), inc == null ? " " : describe(inc));
    const small = fmtNum(SMALL_STEP);
    setText($("spdUp"), `+${small}`);
    setText($("spdDown"), `−${small}`);
    const big = fmtNum(st.settings.spdStep);
    setText($("spdUpBig"), `+${big}`);
    setText($("spdDownBig"), `−${big}`);
  }

  function renderProgramSelect(st) {
    setHtml(
      $("selProgram"),
      st.programs
        .map(p => `<option value="${p.id}" ${p.id === st.selectedId ? "selected" : ""}>${escapeHtml(p.name)}</option>`)
        .join("")
    );
    $("selProgram").value = st.selectedId;
    const p = st.programs.find(x => x.id === st.selectedId);
    setText(
      $("progInfo"),
      p
        ? t("train.progInfo", {
            n: p.segments.length,
            time: fmtTime(programDuration(p)),
            dist: fmtNum(programDistance(p), 2)
          })
        : ""
    );
  }

  function segmentLabel(seg) {
    const incl = s().treadmill.canIncline
      ? t("train.segInclSuffix", { lvl: fmtLevel(seg.incline), pct: describe(seg.incline) })
      : "";
    return `${fmtNum(seg.speed)} km/h${incl}`;
  }

  function renderRun(st) {
    const w = st.workout;
    const active = !!w?.active;
    $("selProgram").disabled = active;
    showIf($("segBox"), active);
    showIf($("btnStart"), !active);
    showIf($("btnPause"), active && w.phase !== "paused");
    showIf($("btnResume"), active && w.phase === "paused");
    // Stop jest zawsze dostępny, ale wyróżniony tylko wtedy, gdy jest co zatrzymać
    $("btnStop").classList.toggle("danger", active || (st.treadmill.data.speed || 0) > 0);
    for (const id of ["btnPrev", "btnNext", "btnPlus"]) $(id).disabled = !active;
    $("btnStart").disabled = st.treadmill.state !== "connected";
    showIf($("runWarn"), !!st.runWarning);
    setText($("runWarn"), st.runWarning ? t(st.runWarning.key, st.runWarning.params) : "");

    if (active) {
      const seg = w.current;
      const nx = w.next;
      setText($("segName"), `${w.segIdx + 1}/${w.segments.length} · ${seg.name || t("seg.default")}`);
      setText($("segRemain"), fmtTime(w.segmentRemaining));
      setText($("segTarget"), t("train.target", { what: segmentLabel(seg) }));
      $("segBar").style.width = `${((w.segT / seg.dur) * 100).toFixed(1)}%`;
      setText(
        $("segNext"),
        nx
          ? t("train.nextSeg", { name: nx.name || t("seg.default"), what: segmentLabel(nx), time: fmtTime(nx.dur) })
          : t("train.programEnd")
      );
      setText($("progRemain"), fmtTime(w.remainingPlanned));
      const wait = Math.max(0, Math.ceil(w.wait));
      setText(
        $("phaseMsg"),
        {
          starting: t("phase.starting", { s: wait }),
          resuming: t("phase.resuming", { s: wait }),
          paused: w.slowPause
            ? t("phase.slowPause", { speed: fmtNum(st.treadmill.speedRange.min) })
            : w.pausedBy
              ? t("phase.pausedBy", { why: t(`pausedBy.${w.pausedBy}`) })
              : t("phase.paused"),
          running: ""
        }[w.phase] ?? ""
      );
    } else {
      setText($("phaseMsg"), st.notice ? t(st.notice) : "");
    }

    const sum = st.summary;
    showIf($("summary"), !!sum);
    if (sum) {
      setHtml(
        $("summary"),
        `<b>${escapeHtml(t(sum.done ? "summary.done" : "summary.stopped", { name: sum.program }))}</b><br>
        ${t("summary.time")} <b>${fmtTime(sum.time)}</b> · ${t("summary.dist")} <b>${fmtNum(sum.dist, 2)} km</b>` +
          (sum.kcal != null ? ` · ${t("summary.kcal")} <b>${sum.kcal} kcal</b>` : "") +
          (sum.elev >= 1 ? ` · ${t("summary.elev")} <b>${Math.round(sum.elev)} m</b>` : "") +
          `<br><span class="hint">${t(sum.saved ? "summary.saved" : "summary.tooShort")}</span>`
      );
    }
  }

  store.subscribe((st, prev) => {
    if (st.treadmill !== prev.treadmill || st.workoutRev !== prev.workoutRev || st.settings !== prev.settings)
      renderStats(st);
    if (st.programs !== prev.programs || st.selectedId !== prev.selectedId) {
      renderProgramSelect(st);
      if (!st.workout?.active) hideTip();
    }
    if (
      st.workoutRev !== prev.workoutRev ||
      st.treadmill !== prev.treadmill ||
      st.summary !== prev.summary ||
      st.runWarning !== prev.runWarning ||
      st.notice !== prev.notice ||
      st.selectedId !== prev.selectedId
    )
      renderRun(st);
    if (
      st.workoutRev !== prev.workoutRev ||
      st.programs !== prev.programs ||
      st.selectedId !== prev.selectedId ||
      st.settings !== prev.settings ||
      st.treadmill.speedRange.max !== prev.treadmill.speedRange.max ||
      st.treadmill.inclineRange.max !== prev.treadmill.inclineRange.max
    )
      drawChart();
  });

  const st = s();
  renderStats(st);
  renderProgramSelect(st);
  renderRun(st);
  drawChart();
}
