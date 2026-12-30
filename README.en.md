# Weep EA200C Treadmill

[Polski](README.md) · **English** · [Deutsch](README.de.md) · [Español](README.es.md)

A browser app for creating your own workout programs and controlling the **WEEP Easy EA200C** treadmill over Bluetooth. You can save any number of programs (segments with time, speed and incline) and run them without the FitShow app. No account, server or subscription needed.

**App:** https://andrzejrutkowski.github.io/weep_ea200c/

A short guide is also in the app itself, in the **Help** tab. The app is available in Polish, English, German and Spanish.

The treadmill has a FitShow FS-BT-D2 Bluetooth module, which supports the **FTMS** standard (Fitness Machine Service). So the app should also work with other FTMS-compatible treadmills.

---

## Contents

1. [Requirements](#requirements)
2. [Installing as an app](#installing-as-an-app)
3. [First connection to the treadmill](#first-connection-to-the-treadmill)
4. [Workout](#workout)
5. [Creating programs](#creating-programs)
6. [Where programs are saved](#where-programs-are-saved)
7. [Workout history](#workout-history)
8. [Settings](#settings)
9. [Troubleshooting](#troubleshooting)
10. [Safety](#safety)
11. [Technical details](#technical-details)
12. [For developers](#for-developers)

---

## Requirements

| Device | Browser |
|---|---|
| Mac, Windows, Linux | **Chrome** or **Edge** |
| iPhone / iPad | **Bluefy** (free, from the App Store) |
| Android | Chrome |

Safari (on Mac and iPhone) **doesn't support Web Bluetooth**, so it can't connect to the treadmill. The program editor works in any browser.

## Installing as an app

You can install the app so it has its own window and icon, like a regular program.

- **Chrome:** open the app's address and click the install icon on the right side of the address bar.
- **Edge:** menu **⋯ → Apps → Install this site as an app**.
- **iPhone (Bluefy):** open the app's address in Bluefy. You can add a bookmark or a shortcut on the home screen.

Once installed, the app also opens without internet.

### Updates

The app checks for new versions every time it opens, when you return to its window and every 30 minutes. When there's a new version, it downloads it in the background and shows a bar at the bottom of the screen: **“A new version of the app is available”**:
- **Update** reloads the app with the new version. Programs, history and settings are kept.
- **Later** hides the bar until the next time you open the app.

During a workout the bar isn't shown, so that reloading doesn't break the connection to the treadmill. It appears after the program ends.

The installed version number and the **Check for updates** button are in **Settings → App**.

> For developers: run `npm run version` before committing. The script bumps the version in `sw.js` whenever app files have changed (CI makes sure you don't forget).

## First connection to the treadmill

1. Turn on the treadmill.
2. **Close the FitShow app** on your phone. The treadmill accepts only one Bluetooth connection at a time.
3. Click **Connect to treadmill** and pick the device whose name starts with `FS-` (e.g. `FS-C7F4F0`) from the list.
4. Once connected, a green dot with the treadmill's name appears in the header.

**Settings → Treadmill** shows the data read from the treadmill: module model, speed range, incline range and available controls.

> **Walking and running mode.** The EA200C has two modes: walking (up to 6 km/h) and running (up to 12 km/h). If the treadmill reports a maximum of 6 km/h, unfold the handrail (running mode). The app checks the speed range before each program start and warns you when the program has faster segments than the treadmill currently accepts.

## Workout

### Starting a program

1. In the **Workout** tab pick a program from the list. The chart shows speed (green bars, km/h scale on the left), incline (blue line, from level 0 at the bottom to the highest at the top) and time on the horizontal axis. Hovering over a segment (on a phone: tapping it) shows a tooltip with its number, name, duration and position in the program, speed, incline level with %, distance and, during a workout, whether the segment is done, in progress or still to come.
2. Step onto the treadmill and click **▶ Start program**.
3. The treadmill counts down 3 seconds and starts. After a short delay (4 s by default) the app sets the speed and incline of the first segment.
4. Each following segment switches the treadmill automatically.

On screen you see:
- speed, incline (level and approximate %), time, distance, calories and heart rate (if the treadmill reports them),
- the current segment with a countdown and progress bar,
- the next segment and the time until the end of the program.

### Buttons during a program

| Button | What it does |
|---|---|
| **❚❚ Pause** / **▶ Resume** | Pauses the program timer. By default it stops the belt: the treadmill then resets the incline, so on resume the belt starts and the app sets the segment's incline and speed again. In **Settings → Pause** you can instead choose slowing down to the lowest speed (1 km/h): the incline stays and resuming is instant. Calories add up across the whole workout. |
| **■ Stop** | Stops the belt immediately and ends the program. |
| **◀ Previous segment** | Within the first 5 s of a segment goes back to the previous one, later restarts the current one. |
| **Next segment ▶** | Skips the rest of the current segment. |
| **+1 min to segment** | Extends the current segment by a minute (for this workout only, the saved program doesn't change). |

Pause and start from the **treadmill's remote** work too: the app detects them and pauses or resumes the program timer.

When the program ends, a summary appears: time, distance and calories.

### Manual control

- **Speed:** the inner **−0.1 / +0.1** buttons change it by 0.1 km/h, the outer **−0.5 / +0.5** buttons by a big step (0.5 km/h by default, adjustable in Settings).
- **Incline:** the **− / +** buttons change it by one level.
- **Without a program:** click **Start belt**. The treadmill starts at the lowest speed and you control it with the buttons. **Pause belt** and **Stop** stop it.

During a program a manual change applies until the end of the current segment. The next segment sets its own values.

## Creating programs

You edit programs in the **Programs** tab.

- **+ New** creates a program with three segments to edit.
- **Duplicate** copies the selected program.
- **Delete** deletes the program. Click twice, the second click confirms (“Sure?”).
- **Order:** grab the **⠿** handle next to the program name and drag it up or down (with the mouse or a finger). With the keyboard: focus the handle (Tab) and use the ↑ ↓ keys. The Workout tab lists the programs in the same order.

### Segments

Each segment has:

| Field | Description |
|---|---|
| **Name** | Optional, e.g. “Warm-up”. Shown on the workout screen and in the voice announcement. |
| **Time** | Format `m:ss` (e.g. `1:30`), `h:mm:ss` or just the number of minutes (e.g. `5`). |
| **km/h** | Speed with 0.1 km/h precision. |
| **Incline** | **Level 0–15**, as on the treadmill. |

Buttons next to a segment: **↑ ↓** change the order, **⧉** duplicates, **✕** deletes. **+ Add segment** adds a segment at the end with the previous one's speed and incline.

Above the list you see the program chart, the total time and the estimated distance. If a speed or incline is outside the treadmill's range, a warning appears and the value will be limited to the range during the workout.

### Interval generator

A quick way to build an interval workout. Enter the number of repetitions, the time and speed of the fast part, the time and speed of the slow part and the incline level, then click **Add at the end**. Example: 6 × (1:00 at 9 km/h + 2:00 at 5 km/h).

### Sample programs

On first start the app has three programs (named in the app's language):
- **Intervals 25 min**: warm-up, 6 intervals and cool-down,
- **Uphill walk 26 min**: a walk with varying incline,
- **Incline test (6 min)**: walking at 3 km/h on successive incline levels, handy for checking how the treadmill responds.

You can change or delete them freely.

## Where programs are saved

### Automatically in the browser

Every change is saved by itself in the browser's storage. You don't have to click anything.

This storage is separate for each browser, device and site address. Programs disappear if you clear site data or use an incognito window. That's why it's worth making a backup now and then.

### Export and import

In **Programs → Export / import**:
- **Download .json file** saves all programs to a file,
- **Copy JSON** copies them to the clipboard,
- **Choose file** loads programs from a .json file,
- **Import from field (add)** loads programs pasted into the text field.

Import **adds** programs to the existing ones and deletes nothing. That's how you move programs, e.g. from a Mac to an iPhone.

## Workout history

Every workout started from a program that lasted at least a minute is saved in the **History** tab. An entry contains:
- date and time, program name,
- active time (without pauses), distance, average and max. speed,
- calories (if the treadmill reports them) and approximate elevation gain, calculated from the incline level,
- status:
  - **completed**: program to the end,
  - **stopped**: with the Stop button, then you also see the number of completed segments,
  - **interrupted**: e.g. page closed or phone battery died. Progress is saved every 10 seconds and the workout goes into history the next time you open the app.

At the top of the tab there's a summary of the current week, month and all time, plus a distance chart. The **Days**, **Weeks** and **Months** buttons change the grouping:
- **Days**: last 14 days,
- **Weeks**: last 8 weeks (starting on Monday),
- **Months**: last 12 months.

Your choice is remembered. On a computer, hovering over a bar shows the distance, number of workouts and total time in that period.

Delete an entry with the **✕** button (click twice). History is stored in the browser, so it's worth clicking **Download history backup (.json)** now and then. Loading a backup on another device adds only the missing workouts.

## Settings

| Setting | Default | Description |
|---|---|---|
| Delay after belt start | 4 s | Time between the start command and setting the segment speed. After starting, the treadmill counts down 3 s. |
| When the program ends | stop the belt | Or “keep walking slowly”: lowest speed and incline 0. |
| Pause | stop the belt | Or “slow down to the lowest speed”: the belt runs at 1 km/h, the incline stays, resuming without a countdown. |
| Angle at the highest incline level | 6° | Only used to convert levels to %. You can measure it: set level 15 and put your phone on the belt (iPhone: **Measure app → Level**). |
| Big manual speed step | 0.5 km/h | How much the outer buttons change the speed (the small step is always 0.1 km/h). |
| 3-2-1 beep | on | Short beeps before a segment change. |
| Voice announcement | off | Reads out the name and parameters of the new segment in the app's language. |
| Language | automatic | The browser language (Polish, English, German or Spanish; any other → English) or one chosen from the list. The change reloads the app, so it's blocked during a workout. |

**Settings** also has the **Bluetooth log**. Every command sent to the treadmill is listed there with its response (OK, not supported, invalid parameter etc.). It's useful when tracking down problems. The log is kept after reloading and reopening the app (last 500 lines, each start marked with a date). **Clear log** erases it. The log is always in Polish, as it's a diagnostic tool.

## Troubleshooting

**The device list is empty or the treadmill isn't visible.**
Check that the treadmill is on and that the FitShow app (or this app on another device) isn't connected to it. If the treadmill was connected before and disappeared from the list after a longer break (e.g. the laptop went to sleep), reload the app (Cmd+R / Ctrl+R or the **Reload app** button that appears then). Programs, history and the log are kept. On a Mac check that the browser has Bluetooth access: **System Settings → Privacy & Security → Bluetooth**. If that doesn't help, macOS Bluetooth has hung: turn it off and on in Control Center or run `sudo pkill bluetoothd` in Terminal (the service restarts by itself).

**The “Connect to treadmill” button is disabled.**
The browser doesn't support Web Bluetooth. Use Chrome or Edge, and Bluefy on an iPhone.

**The treadmill doesn't go above 6 km/h.**
It's in walking mode. Unfold the handrail and start the program again.

**The treadmill disconnected.**
The program pauses. Click **Reconnect**, then **▶ Resume**. If the treadmill doesn't respond within 10 seconds (e.g. it was turned off), the app gives up and changes the button to **Connect to treadmill**. Then pick the treadmill from the list again.

**The speed doesn't change after the start.**
Increase the delay after belt start in Settings (e.g. to 5–6 s).

**Something else doesn't work.**
Open **Settings → Bluetooth log**, click **Copy log** and attach it to your problem report.

## Safety

- The **■ Stop** button is always visible, but **always attach the treadmill's safety key**. It's the only reliable emergency stop, independent of Bluetooth and the browser.
- The app changes speed and incline automatically. Check the program before the workout, especially fast segments.
- Never leave a running treadmill unattended.

## Technical details

- Plain JavaScript (ES modules), HTML and CSS – no framework and no build step. The page runs from any static server (here: GitHub Pages).
- Communication: **Web Bluetooth** and the **FTMS** standard (service `0x1826`):
  - `0x2ACD` Treadmill Data: speed, distance, incline, calories, heart rate,
  - `0x2AD9` Fitness Machine Control Point: start, stop, speed, incline (the treadmill accepts the “pause” command `08 02`, but the belt keeps running, so pause in the app sends stop `08 01`),
  - `0x2ADA` Fitness Machine Status: reacting to the remote,
  - `0x2AD4` / `0x2AD5`: speed and incline range,
  - `0x2ACC` Fitness Machine Feature: available features.
- The treadmill sends the incline in the FTMS field meant for percent, but in practice these are **levels 0–15**. The app calculates the approximate % from the angle set in Settings.
- `manifest.webmanifest` and `sw.js` make it possible to install the page as an app and use it offline.
- Translations: `js/i18n/` (dictionaries `pl.js`, `en.js`, `de.js`, `es.js` and Help `help-*.js`). The Polish UI texts are in `index.html`, with `data-i18n` attributes on the elements. A unit test makes sure every language has all keys.
- ES modules don't work from a file opened by double-click (`file://`), so the app is served from a server – locally with `npm start`.

## For developers

Architecture, data flow and coding guidelines (in Polish): **[docs/ARCHITEKTURA.md](docs/ARCHITEKTURA.md)**.

### Running locally

Requires Node.js 22+ and Chrome (for the e2e tests).

```bash
npm install          # dev tools: ESLint, Prettier, TypeScript, Playwright
npm start            # server at http://localhost:8080/ (Web Bluetooth works on localhost)
```

### Commands

| Command | What it does |
|---|---|
| `npm test` | unit and e2e tests |
| `npm run test:unit` | unit tests (`node:test`, no browser, < 1 s) |
| `npm run test:e2e` | tests of the whole app in Chrome with a simulated FTMS treadmill |
| `npm run lint` | ESLint |
| `npm run format` | code formatting (Prettier) |
| `npm run typecheck` | type checking from JSDoc comments (TypeScript, no compilation) |
| `npm run version` | updates the file list and version in `sw.js` |
| `npm run check` | all of the above at once – the same as CI runs |

The e2e tests find Chrome via Playwright (`channel: "chrome"`). Point to another browser with the `CHROME_PATH` variable.

### Guidelines

- Before committing: `npm run format && npm run version && npm run check`.
- GitHub Actions runs `npm run check` on every push and pull request.
- Every change on the `main` branch reaches GitHub Pages within about a minute, and installed apps show the update bar.
- New UI text: Polish in `index.html` (with a `data-i18n="html.…"` attribute) or in `js/i18n/pl.js`, and the translation in `en.js`, `de.js` and `es.js`. New language: dictionary `js/i18n/xx.js`, Help `help-xx.js`, an entry in `LANGUAGES` in `js/i18n/i18n.js` and `README.xx.md`.
