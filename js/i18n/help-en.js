// Help tab in English (HTML). The Polish version is in index.html.

export default `
    <div class="panel">
      <h2>How it works</h2>
      <p style="margin-top:0">You create your own programs (segments with time, speed and incline), and the page connects to the treadmill over Bluetooth and switches it between segments by itself. Programs are saved automatically in this browser.</p>
      <p><b>Browser:</b> Chrome or Edge on a computer, <b>Bluefy</b> on an iPhone. Safari doesn't support Bluetooth on web pages.</p>
    </div>

    <details open>
      <summary>1. Connecting to the treadmill</summary>
      <ol>
        <li>Turn on the treadmill and <b>close the FitShow app</b> on your phone. The treadmill accepts only one connection at a time.</li>
        <li>Click <kbd>Connect to treadmill</kbd> and pick the device whose name starts with <b>FS-</b>.</li>
        <li>A green dot in the header means the connection works.</li>
      </ol>
      <p><b>Walking and running mode:</b> with the handrail folded the treadmill goes up to 6 km/h. To unlock 12 km/h, unfold the handrail. If a program has faster segments than the treadmill currently accepts, you'll see a warning before the start.</p>
    </details>

    <details>
      <summary>2. Workout</summary>
      <ol>
        <li>In the <b>Workout</b> tab pick a program from the list. Hover over the chart (on a phone: tap it) to see the segment's parameters.</li>
        <li>Step onto the treadmill and click <kbd>▶ Start program</kbd>.</li>
        <li>The treadmill counts down 3 s and starts, and shortly after the page sets the speed and incline of the first segment. The following segments switch by themselves.</li>
      </ol>
      <table>
        <tr><td><kbd>❚❚ Pause</kbd> / <kbd>▶ Resume</kbd></td><td>Pauses the program timer and stops the belt or, if you choose so in Settings, slows it down to the lowest speed. On resume the incline and speed of the current segment come back.</td></tr>
        <tr><td><kbd>■ Stop</kbd></td><td>Stops the belt immediately and ends the program.</td></tr>
        <tr><td><kbd>◀ Previous segment</kbd></td><td>Within the first 5 s goes back to the previous segment, later restarts the current one.</td></tr>
        <tr><td><kbd>Next segment ▶</kbd></td><td>Skips the rest of the current segment.</td></tr>
        <tr><td><kbd>+1 min to segment</kbd></td><td>Extends the current segment for this workout only.</td></tr>
      </table>
      <p>Pause and start from the <b>treadmill's remote</b> work too: the page pauses or resumes the timer.</p>
      <p><b>Manual control:</b> change the speed by <kbd>0.1</kbd> or by a big step of <kbd>0.5</kbd> (adjustable in Settings), and the incline by one level. Without a program click <kbd>Start belt</kbd> and use the buttons. During a program a change applies until the end of the current segment.</p>
    </details>

    <details>
      <summary>3. Creating programs</summary>
      <p>In the <b>Programs</b> tab: <kbd>+ New</kbd>, <kbd>Duplicate</kbd>, <kbd>Delete</kbd> (click twice to confirm).</p>
      <p><b>Program order:</b> grab the <kbd>⠿</kbd> handle next to the name and drag the program up or down. On a computer you can also click the handle and use the <kbd>↑</kbd> <kbd>↓</kbd> keys. The Workout tab lists the programs in the same order.</p>
      <table>
        <tr><td>Name</td><td>Optional, e.g. “Warm-up”.</td></tr>
        <tr><td>Time</td><td><b>m:ss</b> (e.g. 1:30), <b>h:mm:ss</b> or just the number of minutes (e.g. 5).</td></tr>
        <tr><td>km/h</td><td>Speed in steps of 0.1 km/h.</td></tr>
        <tr><td>Incline</td><td><b>Level 0–15</b>, as on the treadmill. The approximate % is shown next to it.</td></tr>
      </table>
      <p>Next to a segment: <kbd>↑</kbd> <kbd>↓</kbd> change the order, <kbd>⧉</kbd> duplicates, <kbd>✕</kbd> deletes.</p>
      <p>The <b>interval generator</b> adds e.g. 6 × (1:00 fast + 2:00 slow) with one click.</p>
      <p>Speed or incline outside the treadmill's range will be limited to the range during the workout. The editor shows a warning in that case.</p>
    </details>

    <details>
      <summary>4. Saving and moving programs</summary>
      <ul>
        <li><b>Automatically:</b> every change is saved in this browser. Another browser, another device or clearing site data means an empty list.</li>
        <li><b>Backup:</b> <kbd>Download .json file</kbd> or <kbd>Copy JSON</kbd> in the Programs tab.</li>
        <li><b>Moving:</b> on the other device load the file or paste the JSON and click <kbd>Import from field</kbd>. Import adds programs and deletes nothing.</li>
      </ul>
    </details>

    <details>
      <summary>5. Workout history</summary>
      <ul>
        <li>Every program workout lasting at least a minute is saved in the <b>History</b> tab: date, program, time, distance, average and max. speed, calories and elevation gain.</li>
        <li>Status: <b>completed</b> (program to the end), <b>stopped</b> (with the Stop button) or <b>interrupted</b> (e.g. page closed; the workout is recovered the next time you open the app).</li>
        <li>At the top you see the summary of the week, the month and all time, plus a distance chart. The <kbd>Days</kbd>, <kbd>Weeks</kbd> and <kbd>Months</kbd> buttons change the grouping (last 14 days, 8 weeks or 12 months). On a computer, hovering over a bar shows the distance, number of workouts and time.</li>
        <li>Delete an entry with the <kbd>✕</kbd> button (click twice). Make a backup with <kbd>Download history backup</kbd> and load it on another device. Import adds only missing workouts.</li>
        <li>Elevation gain is calculated from the incline level, so it's approximate, just like the conversion to %.</li>
      </ul>
    </details>

    <details>
      <summary>6. Settings</summary>
      <ul>
        <li><b>Delay after belt start</b> (4 s): how long the page waits after the start command before setting the speed.</li>
        <li><b>When the program ends:</b> stop the belt or keep walking slowly.</li>
        <li><b>Pause:</b> stop the belt or slow down to the lowest speed (incline stays, resuming is instant).</li>
        <li><b>Angle at the highest level</b> (6°): only used to convert levels to %. Measure it with your phone: level 15, phone on the belt, Measure app → Level.</li>
        <li><b>Big manual speed step</b> (the small step is always 0.1 km/h), <b>3-2-1 beep</b> and <b>voice announcement</b> on segment change.</li>
        <li><b>Language:</b> automatic (browser language) or chosen from the list. The change reloads the app.</li>
        <li><b>Updates:</b> when a new version is available, a bar with an <kbd>Update</kbd> button appears at the bottom of the screen. During a workout the bar waits until it ends. The version number and the <kbd>Check for updates</kbd> button are in Settings → App.</li>
      </ul>
    </details>

    <details>
      <summary>7. When something doesn't work</summary>
      <table>
        <tr><td>Treadmill not visible</td><td>Close FitShow. If the treadmill was connected before and disappeared from the list after a longer break, reload the app (<kbd>Cmd+R</kbd> / <kbd>Ctrl+R</kbd> or the <kbd>Reload app</kbd> button that appears then). On a Mac check that the browser has Bluetooth access (System Settings → Privacy &amp; Security → Bluetooth). If that doesn't help, turn Bluetooth off and on in Control Center.</td></tr>
        <tr><td>Connect button disabled</td><td>This browser doesn't support Bluetooth. Use Chrome, Edge or Bluefy.</td></tr>
        <tr><td>Max. 6 km/h</td><td>The treadmill is in walking mode. Unfold the handrail.</td></tr>
        <tr><td>Disconnection</td><td>The program pauses. Click <kbd>Reconnect</kbd>, then <kbd>▶ Resume</kbd>. If the treadmill doesn't respond within 10 s, the button changes to <kbd>Connect to treadmill</kbd>. Then pick it from the list again.</td></tr>
        <tr><td>Speed doesn't change after the start</td><td>Increase the delay after belt start to 5–6 s.</td></tr>
        <tr><td>Other problem</td><td>Settings → Bluetooth log → <kbd>Copy log</kbd>. It shows every command and every treadmill response.</td></tr>
      </table>
    </details>

    <div class="warnbox" style="margin-top:12px">
      <b>Safety:</b> always attach the treadmill's <b>safety key</b>. It works independently of Bluetooth and the browser. Review the program before the workout, especially fast segments, and never leave a running treadmill unattended.
    </div>
    <p class="hint">Full manual: <a href="https://github.com/AndrzejRutkowski/weep_ea200c/blob/main/README.en.md" style="color:var(--accent2)">README in the repository</a>.</p>
`;
