// Hilfe-Tab auf Deutsch (HTML). Die polnische Fassung steht in index.html.

export default `
    <div class="panel">
      <h2>So funktioniert es</h2>
      <p style="margin-top:0">Du erstellst eigene Programme (Abschnitte mit Zeit, Geschwindigkeit und Steigung), und die Seite verbindet sich per Bluetooth mit dem Laufband und schaltet es selbst zwischen den Abschnitten um. Die Programme werden automatisch in diesem Browser gespeichert.</p>
      <p><b>Browser:</b> Chrome oder Edge am Computer, <b>Bluefy</b> am iPhone. Safari unterstützt kein Bluetooth auf Webseiten.</p>
    </div>

    <details open>
      <summary>1. Verbindung mit dem Laufband</summary>
      <ol>
        <li>Schalte das Laufband ein und <b>schließe die FitShow-App</b> auf dem Handy. Das Laufband nimmt nur eine Verbindung gleichzeitig an.</li>
        <li>Klicke auf <kbd>Mit Laufband verbinden</kbd> und wähle das Gerät, dessen Name mit <b>FS-</b> beginnt.</li>
        <li>Ein grüner Punkt in der Kopfzeile bedeutet, dass die Verbindung steht.</li>
      </ol>
      <p><b>Geh- und Laufmodus:</b> Mit eingeklapptem Haltebügel fährt das Laufband maximal 6 km/h. Um 12 km/h freizuschalten, klappe den Haltebügel aus. Hat ein Programm schnellere Abschnitte, als das Laufband gerade annimmt, erscheint vor dem Start eine Warnung.</p>
    </details>

    <details>
      <summary>2. Training</summary>
      <ol>
        <li>Wähle im Tab <b>Training</b> ein Programm aus der Liste. Fahre mit der Maus über das Diagramm (am Handy: antippen), um die Werte eines Abschnitts zu sehen.</li>
        <li>Stell dich aufs Laufband und klicke auf <kbd>▶ Programm starten</kbd>.</li>
        <li>Das Laufband zählt 3 s herunter und läuft an, kurz danach stellt die Seite Geschwindigkeit und Steigung des ersten Abschnitts ein. Die weiteren Abschnitte wechseln von selbst.</li>
      </ol>
      <table>
        <tr><td><kbd>❚❚ Pause</kbd> / <kbd>▶ Fortsetzen</kbd></td><td>Hält die Programmzeit an und stoppt das Band oder verlangsamt es, falls du das in den Einstellungen wählst, auf die niedrigste Geschwindigkeit. Beim Fortsetzen kommen Steigung und Geschwindigkeit des aktuellen Abschnitts zurück.</td></tr>
        <tr><td><kbd>■ Stopp</kbd></td><td>Hält das Band sofort an und beendet das Programm.</td></tr>
        <tr><td><kbd>◀ Vorheriger Abschnitt</kbd></td><td>In den ersten 5 s zurück zum vorherigen Abschnitt, danach beginnt der aktuelle von vorn.</td></tr>
        <tr><td><kbd>Nächster Abschnitt ▶</kbd></td><td>Überspringt den Rest des aktuellen Abschnitts.</td></tr>
        <tr><td><kbd>+1 Min. zum Abschnitt</kbd></td><td>Verlängert den aktuellen Abschnitt nur in diesem Training.</td></tr>
      </table>
      <p>Pause und Start über die <b>Fernbedienung des Laufbands</b> funktionieren auch: Die Seite hält die Zeit an oder setzt sie fort.</p>
      <p><b>Manuelle Steuerung:</b> Die Geschwindigkeit änderst du um <kbd>0,1</kbd> oder um einen großen Schritt von <kbd>0,5</kbd> (in den Einstellungen änderbar), die Steigung um eine Stufe. Ohne Programm klicke auf <kbd>Band starten</kbd> und steuere mit den Tasten. Während eines Programms gilt eine Änderung bis zum Ende des aktuellen Abschnitts.</p>
    </details>

    <details>
      <summary>3. Programme erstellen</summary>
      <p>Im Tab <b>Programme</b>: <kbd>+ Neu</kbd>, <kbd>Duplizieren</kbd>, <kbd>Löschen</kbd> (zum Bestätigen zweimal klicken).</p>
      <p><b>Reihenfolge der Programme:</b> Greif den Griff <kbd>⠿</kbd> neben dem Namen und zieh das Programm nach oben oder unten. Am Computer kannst du auch auf den Griff klicken und die Pfeiltasten <kbd>↑</kbd> <kbd>↓</kbd> verwenden. In dieser Reihenfolge stehen die Programme auch im Tab Training.</p>
      <table>
        <tr><td>Name</td><td>Optional, z. B. „Aufwärmen“.</td></tr>
        <tr><td>Zeit</td><td><b>m:ss</b> (z. B. 1:30), <b>h:mm:ss</b> oder nur die Minutenzahl (z. B. 5).</td></tr>
        <tr><td>km/h</td><td>Geschwindigkeit in Schritten von 0,1 km/h.</td></tr>
        <tr><td>Steigung</td><td><b>Stufe 0–15</b>, wie am Laufband. Daneben steht der ungefähre Wert in %.</td></tr>
      </table>
      <p>Am Abschnitt: <kbd>↑</kbd> <kbd>↓</kbd> ändern die Reihenfolge, <kbd>⧉</kbd> dupliziert, <kbd>✕</kbd> löscht.</p>
      <p>Der <b>Intervall-Generator</b> fügt z. B. 6 × (1:00 schnell + 2:00 langsam) mit einem Klick hinzu.</p>
      <p>Geschwindigkeit oder Steigung außerhalb des Bereichs des Laufbands werden im Training auf den Bereich begrenzt. Der Editor zeigt dann eine Warnung.</p>
    </details>

    <details>
      <summary>4. Programme speichern und übertragen</summary>
      <ul>
        <li><b>Automatisch:</b> Jede Änderung wird in diesem Browser gespeichert. Ein anderer Browser, ein anderes Gerät oder gelöschte Websitedaten bedeuten eine leere Liste.</li>
        <li><b>Sicherung:</b> <kbd>.json-Datei herunterladen</kbd> oder <kbd>JSON kopieren</kbd> im Tab Programme.</li>
        <li><b>Übertragen:</b> Lade auf dem anderen Gerät die Datei oder füge das JSON ein und klicke auf <kbd>Aus Feld importieren</kbd>. Der Import fügt Programme hinzu und löscht nichts.</li>
      </ul>
    </details>

    <details>
      <summary>5. Trainingsverlauf</summary>
      <ul>
        <li>Jedes Programmtraining ab einer Minute wird im Tab <b>Verlauf</b> gespeichert: Datum, Programm, Zeit, Distanz, Durchschnitts- und Höchstgeschwindigkeit, Kalorien und Höhenmeter.</li>
        <li>Status: <b>abgeschlossen</b> (Programm bis zum Ende), <b>gestoppt</b> (mit der Stopp-Taste) oder <b>unterbrochen</b> (z. B. Seite geschlossen; das Training wird beim nächsten Öffnen wiederhergestellt).</li>
        <li>Oben siehst du die Übersicht für Woche, Monat und gesamt sowie ein Distanzdiagramm. Mit <kbd>Tage</kbd>, <kbd>Wochen</kbd> und <kbd>Monate</kbd> änderst du die Gruppierung (letzte 14 Tage, 8 Wochen oder 12 Monate). Am Computer zeigt der Mauszeiger über einem Balken Distanz, Anzahl der Trainings und Zeit.</li>
        <li>Einen Eintrag löschst du mit <kbd>✕</kbd> (zweimal klicken). Eine Sicherung erstellst du mit <kbd>Verlaufssicherung herunterladen</kbd> und lädst sie auf einem anderen Gerät. Der Import fügt nur fehlende Trainings hinzu.</li>
        <li>Die Höhenmeter werden aus der Steigungsstufe berechnet und sind daher, wie die Umrechnung in %, nur ungefähr.</li>
      </ul>
    </details>

    <details>
      <summary>6. Einstellungen</summary>
      <ul>
        <li><b>Verzögerung nach dem Bandstart</b> (4 s): wie lange die Seite nach dem Startbefehl wartet, bevor sie die Geschwindigkeit einstellt.</li>
        <li><b>Nach Programmende:</b> Band anhalten oder langsam weitergehen.</li>
        <li><b>Pause:</b> Band anhalten oder auf die niedrigste Geschwindigkeit verlangsamen (Steigung bleibt, Fortsetzen sofort).</li>
        <li><b>Winkel bei der höchsten Stufe</b> (6°): dient nur zur Umrechnung der Stufen in %. Mit dem Handy messbar: Stufe 15, Handy aufs Band, App Maßband → Wasserwaage.</li>
        <li><b>Großer manueller Geschwindigkeitsschritt</b> (der kleine Schritt ist immer 0,1 km/h), <b>3-2-1-Signalton</b> und <b>Sprachansage</b> beim Abschnittswechsel.</li>
        <li><b>Sprache:</b> automatisch (Browsersprache) oder aus der Liste gewählt. Die Änderung lädt die App neu.</li>
        <li><b>Updates:</b> Wenn eine neue Version verfügbar ist, erscheint unten eine Leiste mit der Taste <kbd>Aktualisieren</kbd>. Während eines Trainings wartet die Leiste bis zu dessen Ende. Versionsnummer und die Taste <kbd>Nach Updates suchen</kbd> findest du unter Einstellungen → App.</li>
      </ul>
    </details>

    <details>
      <summary>7. Wenn etwas nicht funktioniert</summary>
      <table>
        <tr><td>Laufband nicht sichtbar</td><td>Schließe FitShow. War das Laufband schon verbunden und ist nach einer längeren Pause aus der Liste verschwunden, lade die App neu (<kbd>Cmd+R</kbd> / <kbd>Strg+R</kbd> oder die Taste <kbd>App neu laden</kbd>, die dann erscheint). Prüfe am Mac, ob der Browser Bluetooth-Zugriff hat (Systemeinstellungen → Datenschutz &amp; Sicherheit → Bluetooth). Hilft das nicht, schalte Bluetooth im Kontrollzentrum aus und wieder ein.</td></tr>
        <tr><td>Verbinden-Taste inaktiv</td><td>Dieser Browser unterstützt kein Bluetooth. Verwende Chrome, Edge oder Bluefy.</td></tr>
        <tr><td>Max. 6 km/h</td><td>Das Laufband ist im Gehmodus. Klappe den Haltebügel aus.</td></tr>
        <tr><td>Verbindung getrennt</td><td>Das Programm geht in Pause. Klicke auf <kbd>Erneut verbinden</kbd>, dann auf <kbd>▶ Fortsetzen</kbd>. Antwortet das Laufband nicht innerhalb von 10 s, wechselt die Taste zu <kbd>Mit Laufband verbinden</kbd>. Wähle es dann erneut aus der Liste.</td></tr>
        <tr><td>Geschwindigkeit ändert sich nach dem Start nicht</td><td>Erhöhe die Verzögerung nach dem Bandstart auf 5–6 s.</td></tr>
        <tr><td>Anderes Problem</td><td>Einstellungen → Bluetooth-Log → <kbd>Log kopieren</kbd>. Dort sind alle Befehle und Antworten des Laufbands zu sehen.</td></tr>
      </table>
    </details>

    <div class="warnbox" style="margin-top:12px">
      <b>Sicherheit:</b> Befestige immer den <b>Sicherheitsschlüssel</b> des Laufbands. Er funktioniert unabhängig von Bluetooth und Browser. Sieh dir das Programm vor dem Training an, vor allem schnelle Abschnitte, und lass ein laufendes Laufband nie unbeaufsichtigt.
    </div>
    <p class="hint">Vollständige Anleitung: <a href="https://github.com/AndrzejRutkowski/weep_ea200c/blob/main/README.de.md" style="color:var(--accent2)">README im Repository</a>.</p>
`;
