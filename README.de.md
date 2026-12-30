# Laufband Weep EA200C

[Polski](README.md) · [English](README.en.md) · **Deutsch** · [Español](README.es.md)

Eine Browser-App, mit der du eigene Trainingsprogramme erstellst und das Laufband **WEEP Easy EA200C** per Bluetooth steuerst. Du kannst beliebig viele Programme speichern (Abschnitte mit Zeit, Geschwindigkeit und Steigung) und sie ohne die FitShow-App starten. Kein Konto, kein Server und kein Abo nötig.

**App:** https://andrzejrutkowski.github.io/weep_ea200c/

Eine Kurzanleitung gibt es auch in der App selbst, im Tab **Hilfe**. Die App ist auf Polnisch, Englisch, Deutsch und Spanisch verfügbar.

Das Laufband hat ein Bluetooth-Modul FitShow FS-BT-D2, das den Standard **FTMS** (Fitness Machine Service) unterstützt. Die App sollte daher auch mit anderen FTMS-kompatiblen Laufbändern funktionieren.

---

## Inhalt

1. [Voraussetzungen](#voraussetzungen)
2. [Installation als App](#installation-als-app)
3. [Erste Verbindung mit dem Laufband](#erste-verbindung-mit-dem-laufband)
4. [Training](#training)
5. [Programme erstellen](#programme-erstellen)
6. [Wo Programme gespeichert werden](#wo-programme-gespeichert-werden)
7. [Trainingsverlauf](#trainingsverlauf)
8. [Einstellungen](#einstellungen)
9. [Fehlerbehebung](#fehlerbehebung)
10. [Sicherheit](#sicherheit)
11. [Technische Details](#technische-details)
12. [Für Entwickler](#für-entwickler)

---

## Voraussetzungen

| Gerät | Browser |
|---|---|
| Mac, Windows, Linux | **Chrome** oder **Edge** |
| iPhone / iPad | **Bluefy** (kostenlos, im App Store) |
| Android | Chrome |

Safari (auf Mac und iPhone) **unterstützt kein Web Bluetooth** und kann sich daher nicht mit dem Laufband verbinden. Der Programmeditor funktioniert in jedem Browser.

## Installation als App

Du kannst die App installieren, damit sie ein eigenes Fenster und Symbol hat, wie ein normales Programm.

- **Chrome:** Öffne die Adresse der App und klicke auf das Installationssymbol rechts in der Adressleiste.
- **Edge:** Menü **⋯ → Apps → Diese Website als App installieren**.
- **iPhone (Bluefy):** Öffne die Adresse der App in Bluefy. Du kannst ein Lesezeichen oder eine Verknüpfung auf dem Home-Bildschirm anlegen.

Nach der Installation öffnet sich die App auch ohne Internet.

### Updates

Die App sucht bei jedem Öffnen, bei der Rückkehr ins Fenster und alle 30 Minuten nach neuen Versionen. Gibt es eine neue Version, lädt sie sie im Hintergrund herunter und zeigt unten eine Leiste **„Eine neue Version der App ist verfügbar“**:
- **Aktualisieren** lädt die App mit der neuen Version neu. Programme, Verlauf und Einstellungen bleiben erhalten.
- **Später** blendet die Leiste bis zum nächsten Öffnen der App aus.

Während eines Trainings wird die Leiste nicht angezeigt, damit das Neuladen die Verbindung zum Laufband nicht unterbricht. Sie erscheint nach dem Programmende.

Die installierte Versionsnummer und die Taste **Nach Updates suchen** findest du unter **Einstellungen → App**.

> Für Entwickler: Führe vor dem Commit `npm run version` aus. Das Skript erhöht die Version in `sw.js`, wenn sich App-Dateien geändert haben (die CI achtet darauf, dass du es nicht vergisst).

## Erste Verbindung mit dem Laufband

1. Schalte das Laufband ein.
2. **Schließe die FitShow-App** auf dem Handy. Das Laufband nimmt nur eine Bluetooth-Verbindung gleichzeitig an.
3. Klicke auf **Mit Laufband verbinden** und wähle aus der Liste das Gerät, dessen Name mit `FS-` beginnt (z. B. `FS-C7F4F0`).
4. Nach dem Verbinden erscheint in der Kopfzeile ein grüner Punkt mit dem Namen des Laufbands.

Unter **Einstellungen → Laufband** siehst du die vom Laufband gelesenen Daten: Modulmodell, Geschwindigkeitsbereich, Steigungsbereich und verfügbare Steuerung.

> **Geh- und Laufmodus.** Das EA200C hat zwei Modi: Gehen (bis 6 km/h) und Laufen (bis 12 km/h). Meldet das Laufband maximal 6 km/h, klappe den Haltebügel aus (Laufmodus). Die App prüft den Geschwindigkeitsbereich vor jedem Programmstart und warnt, wenn das Programm schnellere Abschnitte hat, als das Laufband gerade annimmt.

## Training

### Programm starten

1. Wähle im Tab **Training** ein Programm aus der Liste. Das Diagramm zeigt die Geschwindigkeit (grüne Balken, Skala in km/h links), die Steigung (blaue Linie, von Stufe 0 unten bis zur höchsten oben) und die Zeit auf der waagerechten Achse. Fährst du mit der Maus über einen Abschnitt (am Handy: antippen), erscheint ein Hinweis mit Nummer, Name, Dauer und Position im Programm, Geschwindigkeit, Steigungsstufe mit %, Distanz und während des Trainings auch, ob der Abschnitt erledigt ist, gerade läuft oder noch kommt.
2. Stell dich aufs Laufband und klicke auf **▶ Programm starten**.
3. Das Laufband zählt 3 Sekunden herunter und läuft an. Nach einer kurzen Verzögerung (standardmäßig 4 s) stellt die App Geschwindigkeit und Steigung des ersten Abschnitts ein.
4. Jeder weitere Abschnitt stellt das Laufband automatisch um.

Auf dem Bildschirm siehst du:
- Geschwindigkeit, Steigung (Stufe und ungefähre %), Zeit, Distanz, Kalorien und Puls (wenn das Laufband sie liefert),
- den aktuellen Abschnitt mit Countdown und Fortschrittsbalken,
- den nächsten Abschnitt und die Zeit bis zum Programmende.

### Tasten während eines Programms

| Taste | Funktion |
|---|---|
| **❚❚ Pause** / **▶ Fortsetzen** | Hält die Programmzeit an. Standardmäßig hält sie das Band an: Das Laufband setzt dann die Steigung zurück, daher läuft das Band beim Fortsetzen an und die App stellt Steigung und Geschwindigkeit des Abschnitts wieder ein. Unter **Einstellungen → Pause** kannst du stattdessen das Verlangsamen auf die niedrigste Geschwindigkeit (1 km/h) wählen: Die Steigung bleibt und das Fortsetzen erfolgt sofort. Die Kalorien werden über das ganze Training addiert. |
| **■ Stopp** | Hält das Band sofort an und beendet das Programm. |
| **◀ Vorheriger Abschnitt** | In den ersten 5 s eines Abschnitts zurück zum vorherigen, danach beginnt der aktuelle von vorn. |
| **Nächster Abschnitt ▶** | Überspringt den Rest des aktuellen Abschnitts. |
| **+1 Min. zum Abschnitt** | Verlängert den aktuellen Abschnitt um eine Minute (nur in diesem Training, das gespeicherte Programm ändert sich nicht). |

Pause und Start über die **Fernbedienung des Laufbands** funktionieren auch: Die App erkennt sie und hält die Programmzeit an oder setzt sie fort.

Nach dem Ende erscheint eine Zusammenfassung: Zeit, Distanz und Kalorien.

### Manuelle Steuerung

- **Geschwindigkeit:** Die inneren Tasten **−0,1 / +0,1** ändern sie um 0,1 km/h, die äußeren **−0,5 / +0,5** um einen großen Schritt (standardmäßig 0,5 km/h, änderbar in den Einstellungen).
- **Steigung:** Die Tasten **− / +** ändern sie um eine Stufe.
- **Ohne Programm:** Klicke auf **Band starten**. Das Laufband läuft mit der niedrigsten Geschwindigkeit an, danach steuerst du mit den Tasten. **Band pausieren** und **Stopp** halten es an.

Während eines Programms gilt eine manuelle Änderung bis zum Ende des aktuellen Abschnitts. Der nächste Abschnitt stellt seine eigenen Werte ein.

## Programme erstellen

Programme bearbeitest du im Tab **Programme**.

- **+ Neu** erstellt ein Programm mit drei Abschnitten zum Bearbeiten.
- **Duplizieren** kopiert das gewählte Programm.
- **Löschen** löscht das Programm. Zweimal klicken, der zweite Klick bestätigt („Sicher?“).
- **Reihenfolge:** Greif den Griff **⠿** neben dem Programmnamen und zieh ihn nach oben oder unten (mit der Maus oder dem Finger). Mit der Tastatur: Griff auswählen (Tab) und die Pfeiltasten ↑ ↓ verwenden. In derselben Reihenfolge stehen die Programme im Tab Training.

### Abschnitte

Jeder Abschnitt hat:

| Feld | Beschreibung |
|---|---|
| **Name** | Optional, z. B. „Aufwärmen“. Erscheint auf dem Trainingsbildschirm und in der Sprachansage. |
| **Zeit** | Format `m:ss` (z. B. `1:30`), `h:mm:ss` oder nur die Minutenzahl (z. B. `5`). |
| **km/h** | Geschwindigkeit auf 0,1 km/h genau. |
| **Steigung** | **Stufe 0–15**, wie am Laufband. |

Tasten am Abschnitt: **↑ ↓** ändern die Reihenfolge, **⧉** dupliziert, **✕** löscht. **+ Abschnitt hinzufügen** fügt am Ende einen Abschnitt mit Geschwindigkeit und Steigung des vorherigen hinzu.

Über der Liste siehst du das Programmdiagramm, die Gesamtzeit und die geschätzte Distanz. Liegt eine Geschwindigkeit oder Steigung außerhalb des Bereichs des Laufbands, erscheint eine Warnung und der Wert wird im Training auf den Bereich begrenzt.

### Intervall-Generator

Ein schneller Weg zum Intervalltraining. Gib die Anzahl der Wiederholungen, Zeit und Geschwindigkeit des schnellen Teils, Zeit und Geschwindigkeit des langsamen Teils sowie die Steigungsstufe an und klicke auf **Am Ende hinzufügen**. Beispiel: 6 × (1:00 bei 9 km/h + 2:00 bei 5 km/h).

### Beispielprogramme

Beim ersten Start hat die App drei Programme (benannt in der Sprache der App):
- **Intervalle 25 Min.**: Aufwärmen, 6 Intervalle und Abkühlen,
- **Bergauf gehen 26 Min.**: Gehen mit wechselnder Steigung,
- **Steigungstest (6 Min.)**: Gehen mit 3 km/h auf aufeinanderfolgenden Steigungsstufen, praktisch, um zu prüfen, wie das Laufband reagiert.

Du kannst sie beliebig ändern oder löschen.

## Wo Programme gespeichert werden

### Automatisch im Browser

Jede Änderung wird von selbst im Speicher des Browsers gesichert. Du musst nichts anklicken.

Dieser Speicher ist für jeden Browser, jedes Gerät und jede Seitenadresse getrennt. Die Programme verschwinden, wenn du die Websitedaten löschst oder ein Inkognito-Fenster verwendest. Deshalb lohnt sich ab und zu eine Sicherung.

### Export und Import

Unter **Programme → Export / Import**:
- **.json-Datei herunterladen** speichert alle Programme in einer Datei,
- **JSON kopieren** kopiert sie in die Zwischenablage,
- **Datei auswählen** lädt Programme aus einer .json-Datei,
- **Aus Feld importieren (hinzufügen)** lädt Programme, die ins Textfeld eingefügt wurden.

Der Import **fügt** Programme zu den vorhandenen **hinzu** und löscht nichts. So überträgst du Programme z. B. vom Mac aufs iPhone.

## Trainingsverlauf

Jedes aus einem Programm gestartete Training, das mindestens eine Minute gedauert hat, wird im Tab **Verlauf** gespeichert. Ein Eintrag enthält:
- Datum und Uhrzeit, Programmname,
- aktive Zeit (ohne Pausen), Distanz, Durchschnitts- und Höchstgeschwindigkeit,
- Kalorien (wenn das Laufband sie liefert) und ungefähre Höhenmeter, berechnet aus der Steigungsstufe,
- Status:
  - **abgeschlossen**: Programm bis zum Ende,
  - **gestoppt**: mit der Stopp-Taste, dann siehst du auch die Zahl der erledigten Abschnitte,
  - **unterbrochen**: z. B. Seite geschlossen oder Handy-Akku leer. Der Fortschritt wird alle 10 Sekunden gespeichert und das Training landet beim nächsten Öffnen im Verlauf.

Oben im Tab gibt es eine Übersicht der aktuellen Woche, des Monats und insgesamt sowie ein Distanzdiagramm. Die Tasten **Tage**, **Wochen** und **Monate** ändern die Gruppierung:
- **Tage**: letzte 14 Tage,
- **Wochen**: letzte 8 Wochen (ab Montag),
- **Monate**: letzte 12 Monate.

Die Auswahl wird gespeichert. Am Computer zeigt der Mauszeiger über einem Balken Distanz, Anzahl der Trainings und Gesamtzeit im jeweiligen Zeitraum.

Einen Eintrag löschst du mit **✕** (zweimal klicken). Der Verlauf liegt im Speicher des Browsers, daher lohnt es sich, ab und zu auf **Verlaufssicherung herunterladen (.json)** zu klicken. Das Laden einer Sicherung auf einem anderen Gerät fügt nur fehlende Trainings hinzu.

## Einstellungen

| Einstellung | Standard | Beschreibung |
|---|---|---|
| Verzögerung nach dem Bandstart | 4 s | Zeit zwischen dem Startbefehl und dem Einstellen der Abschnittsgeschwindigkeit. Das Laufband zählt nach dem Start 3 s herunter. |
| Nach Programmende | Band anhalten | Oder „langsam weitergehen“: niedrigste Geschwindigkeit und Steigung 0. |
| Pause | Band anhalten | Oder „auf niedrigste Geschwindigkeit verlangsamen“: Das Band läuft mit 1 km/h, die Steigung bleibt, Fortsetzen ohne Countdown. |
| Winkel bei der höchsten Steigungsstufe | 6° | Dient nur zur Umrechnung der Stufen in %. Du kannst es messen: Stufe 15 einstellen und das Handy aufs Band legen (iPhone: **App Maßband → Wasserwaage**). |
| Großer manueller Geschwindigkeitsschritt | 0,5 km/h | Um wie viel die äußeren Tasten die Geschwindigkeit ändern (der kleine Schritt ist immer 0,1 km/h). |
| 3-2-1-Signalton | an | Kurze Töne vor einem Abschnittswechsel. |
| Sprachansage | aus | Liest Name und Werte des neuen Abschnitts in der Sprache der App vor. |
| Sprache | automatisch | Die Browsersprache (Polnisch, Englisch, Deutsch oder Spanisch; jede andere → Englisch) oder eine aus der Liste gewählte. Die Änderung lädt die App neu und ist deshalb während eines Trainings gesperrt. |

In den **Einstellungen** gibt es außerdem das **Bluetooth-Log**. Dort steht jeder an das Laufband gesendete Befehl mit der Antwort (OK, nicht unterstützt, ungültiger Parameter usw.). Das hilft bei der Fehlersuche. Das Log bleibt nach dem Neuladen und erneuten Öffnen der App erhalten (letzte 500 Zeilen, jeder Start mit Datum markiert). **Log leeren** löscht es. Das Log ist immer auf Polnisch, da es ein Diagnosewerkzeug ist.

## Fehlerbehebung

**Die Geräteliste ist leer oder das Laufband ist nicht zu sehen.**
Prüfe, ob das Laufband eingeschaltet ist und ob die FitShow-App (oder diese App auf einem anderen Gerät) nicht damit verbunden ist. War das Laufband schon verbunden und ist nach einer längeren Pause (z. B. Ruhezustand des Laptops) aus der Liste verschwunden, lade die App neu (Cmd+R / Strg+R oder die Taste **App neu laden**, die dann erscheint). Programme, Verlauf und Log bleiben erhalten. Prüfe am Mac, ob der Browser Bluetooth-Zugriff hat: **Systemeinstellungen → Datenschutz & Sicherheit → Bluetooth**. Hilft das nicht, hängt Bluetooth in macOS: Schalte es im Kontrollzentrum aus und wieder ein oder führe im Terminal `sudo pkill bluetoothd` aus (der Dienst startet von selbst neu).

**Die Taste „Mit Laufband verbinden“ ist inaktiv.**
Der Browser unterstützt kein Web Bluetooth. Verwende Chrome oder Edge, am iPhone Bluefy.

**Das Laufband fährt nicht schneller als 6 km/h.**
Es ist im Gehmodus. Klappe den Haltebügel aus und starte das Programm erneut.

**Die Verbindung zum Laufband wurde getrennt.**
Das Programm geht in Pause. Klicke auf **Erneut verbinden** und dann auf **▶ Fortsetzen**. Antwortet das Laufband nicht innerhalb von 10 Sekunden (z. B. weil es ausgeschaltet war), bricht die App den Versuch ab und ändert die Taste zu **Mit Laufband verbinden**. Wähle das Laufband dann erneut aus der Liste.

**Die Geschwindigkeit ändert sich nach dem Start nicht.**
Erhöhe in den Einstellungen die Verzögerung nach dem Bandstart (z. B. auf 5–6 s).

**Etwas anderes funktioniert nicht.**
Öffne **Einstellungen → Bluetooth-Log**, klicke auf **Log kopieren** und füge es deiner Problemmeldung bei.

## Sicherheit

- Die Taste **■ Stopp** ist immer sichtbar, aber **befestige immer den Sicherheitsschlüssel des Laufbands**. Er ist der einzige zuverlässige Not-Stopp, unabhängig von Bluetooth und Browser.
- Die App ändert Geschwindigkeit und Steigung automatisch. Prüfe das Programm vor dem Training, vor allem schnelle Abschnitte.
- Lass ein laufendes Laufband nie unbeaufsichtigt.

## Technische Details

- Reines JavaScript (ES-Module), HTML und CSS – ohne Framework und ohne Build-Schritt. Die Seite läuft auf jedem statischen Server (hier: GitHub Pages).
- Kommunikation: **Web Bluetooth** und der Standard **FTMS** (Dienst `0x1826`):
  - `0x2ACD` Treadmill Data: Geschwindigkeit, Distanz, Steigung, Kalorien, Puls,
  - `0x2AD9` Fitness Machine Control Point: Start, Stopp, Geschwindigkeit, Steigung (den Befehl „Pause“ `08 02` nimmt das Laufband an, aber das Band läuft weiter, daher sendet die Pause in der App Stopp `08 01`),
  - `0x2ADA` Fitness Machine Status: Reaktion auf die Fernbedienung,
  - `0x2AD4` / `0x2AD5`: Geschwindigkeits- und Steigungsbereich,
  - `0x2ACC` Fitness Machine Feature: verfügbare Funktionen.
- Das Laufband sendet die Steigung im FTMS-Feld für Prozent, in der Praxis sind es aber **Stufen 0–15**. Die ungefähren % berechnet die App aus dem in den Einstellungen angegebenen Winkel.
- `manifest.webmanifest` und `sw.js` ermöglichen es, die Seite als App zu installieren und offline zu nutzen.
- Übersetzungen: `js/i18n/` (Wörterbücher `pl.js`, `en.js`, `de.js`, `es.js` und Hilfe `help-*.js`). Die polnischen Texte der Oberfläche stehen in `index.html`, die Elemente haben `data-i18n`-Attribute. Ein Unit-Test stellt sicher, dass jede Sprache alle Schlüssel hat.
- ES-Module funktionieren nicht aus einer per Doppelklick geöffneten Datei (`file://`), daher wird die App von einem Server ausgeliefert – lokal mit `npm start`.

## Für Entwickler

Architektur, Datenfluss und Richtlinien (auf Polnisch): **[docs/ARCHITEKTURA.md](docs/ARCHITEKTURA.md)**.

### Lokal starten

Erforderlich sind Node.js 22+ und Chrome (für die E2E-Tests).

```bash
npm install          # Entwicklerwerkzeuge: ESLint, Prettier, TypeScript, Playwright
npm start            # Server unter http://localhost:8080/ (Web Bluetooth funktioniert auf localhost)
```

### Befehle

| Befehl | Funktion |
|---|---|
| `npm test` | Unit- und E2E-Tests |
| `npm run test:unit` | Unit-Tests (`node:test`, ohne Browser, < 1 s) |
| `npm run test:e2e` | Tests der ganzen App in Chrome mit simuliertem FTMS-Laufband |
| `npm run lint` | ESLint |
| `npm run format` | Code-Formatierung (Prettier) |
| `npm run typecheck` | Typprüfung anhand von JSDoc-Kommentaren (TypeScript, ohne Kompilieren) |
| `npm run version` | aktualisiert die Dateiliste und Version in `sw.js` |
| `npm run check` | alles oben auf einmal – dasselbe, was die CI ausführt |

Die E2E-Tests finden Chrome über Playwright (`channel: "chrome"`). Einen anderen Browser gibst du mit der Variable `CHROME_PATH` an.

### Richtlinien

- Vor dem Commit: `npm run format && npm run version && npm run check`.
- GitHub Actions führt `npm run check` bei jedem Push und Pull Request aus.
- Jede Änderung im Branch `main` ist nach etwa einer Minute auf GitHub Pages, und installierte Apps zeigen die Update-Leiste.
- Neuer Text in der Oberfläche: Polnisch in `index.html` (mit dem Attribut `data-i18n="html.…"`) oder in `js/i18n/pl.js`, die Übersetzung in `en.js`, `de.js` und `es.js`. Neue Sprache: Wörterbuch `js/i18n/xx.js`, Hilfe `help-xx.js`, ein Eintrag in `LANGUAGES` in `js/i18n/i18n.js` und `README.xx.md`.
