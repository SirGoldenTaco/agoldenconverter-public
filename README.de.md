<!-- source-sha256: 3ca944a221a47b1def690e9fc2aefd6f76af83c44c8ae5cd0d753c5520e40173 -->
> Diese Seite wurde maschinell übersetzt und kann Fehler enthalten. Maßgeblich ist die englische Seite: [README.md](README.md).

# aGoldenConverter

Wandelt eine Datei eines Typs in einen anderen um, auf Ihrem eigenen Computer. Für Windows und Linux.

Wählen (oder ziehen) Sie eine oder mehrere Dateien aus, wählen Sie, worin jede konvertiert werden soll, und drücken Sie **Konvertieren**. Die Ergebnisse werden in den
Ordner „Files“ der App gespeichert, C:\Users\<you>\aGolden\aGoldenConverter\Files (oder dem in den Einstellungen gewählten Ordner). Nichts wird irgendwo hochgeladen.

| Art | Von | Nach | Benötigt |
|---|---|---|---|
| Video | MP4, MKV, WebM, MOV, AVI, WMV, FLV, TS, 3GP… | MP4, MKV, WebM, MOV, AVI, GIF, oder nur der Ton | ffmpeg |
| Audio | MP3, FLAC, WAV, AAC, M4A, OGG, Opus, WMA, AIFF… | MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF | ffmpeg |
| Bilder | JPG, PNG, WebP, AVIF, HEIC, GIF, BMP, TIFF, ICO, SVG, PSD… | JPG, PNG, WebP, AVIF, GIF, BMP, TIFF, ICO, PDF | ImageMagick (ffmpeg erledigt die gängigen ohne) |
| Dokumente | DOCX, DOC, ODT, RTF, TXT, Markdown, HTML… | PDF, DOCX, DOC, ODT, RTF, TXT, HTML, Markdown, EPUB, AZW3, MOBI | LibreOffice, pandoc (Kindle: auch Calibre) |
| PDF | PDF | kleinere PDF, DOCX, ODT, RTF, TXT, Seitenbilder, EPUB, AZW3, MOBI | Ghostscript, Calibre, LibreOffice |
| Tabellenkalkulationen | XLSX, XLS, ODS, CSV, TSV, JSON | XLSX, XLS, ODS, CSV, TSV, JSON, PDF, HTML | LibreOffice (CSV, TSV und JSON untereinander: nichts) |
| Präsentationen | PPTX, PPT, ODP… | PDF, PPTX, PPT, ODP, Folienbilder | LibreOffice (Folienbilder: auch Ghostscript) |
| E-Books | EPUB, MOBI, AZW3, FB2, LIT, PDB, CBZ… | EPUB, AZW3, MOBI, PDF, DOCX, TXT, FB2, RTF | Calibre |
| Archive | ZIP, 7Z, RAR, TAR, TAR.GZ, GZ, BZ2, XZ, CAB, ISO | ZIP, 7Z, TAR, TAR.GZ | 7-Zip |

Die App bietet nur Konvertierungen an, die für jede Datei sinnvoll sind. Eine, deren Tool nicht auf Ihrem Computer installiert ist, zeigt
"(nicht installiert)".

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 Sprachen: Englisch, Französisch, Spanisch, Deutsch, Portugiesisch (Brasilien), Italienisch, Niederländisch, Polnisch, Russisch,
Ukrainisch, Türkisch, Japanisch, Koreanisch, Vereinfachtes Chinesisch und Traditionelles Chinesisch. Alle außer Englisch wurden mit einem lokalen KI-Modell übersetzt und dann überprüft: Einige Zeilen können auf Englisch bleiben oder etwas steif klingen. Korrekturen sind willkommen (öffnen Sie ein Issue).

Die App öffnet sich in der Sprache Ihres Geräts, falls verfügbar, andernfalls auf Englisch. **Einstellungen → Sprache** ändert dies jederzeit: ein einklappbares Menü mit einem Suchfeld, in dem jede Sprache in ihrem eigenen Namen angezeigt wird. Jeder Text befindet sich direkt in der App (`web/lang/`): Nichts wird online übersetzt und nichts heruntergeladen.

## Besonderer Dank

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): menschliches Gehirn, Tests & Ideen
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menschliches Gehirn, Tests & Ideen
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menschliches Gehirn, Tests & Ideen
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menschliches Gehirn, Tests & Ideen

## Vorschau

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/converter-convert-dark.png"><img src="docs/screenshots/converter-convert-dark.png" width="420" alt="Konvertieren"></a><br><b>Konvertieren</b></td><td align="center" valign="top"><a href="docs/screenshots/converter-settings-dark.png"><img src="docs/screenshots/converter-settings-dark.png" width="420" alt="Einstellungen (alles deaktiviert, erfundene Pfade)"></a><br><b>Einstellungen (alles deaktiviert, erfundene Pfade)</b></td></tr>
</table>

<sub>Die Screenshots zeigen die eigene Benutzeroberfläche der App, die mit diesem Code erstellt wurde (die kleine *Web*-Beschriftung neben dem Namen kennzeichnet den Vorschaumodus, in dem sie aufgenommen wurden). Die angezeigten Pfade sind erfunden (`C:\Users\You\…`).</sub>

## Erster Start

Wenn Sie die App zum ersten Mal öffnen (und einmal nach einem Update), führt ein kurzer **Ersteinrichtungsprozess** Sie durch jede Einstellung, jeweils auf einem eigenen Bildschirm. Nichts ändert sich, es sei denn, Sie ändern es selbst; **Ersteinrichtung überspringen** lässt alles unverändert, und Einstellungen → Ersteinrichtung → **Ersteinrichtung erneut ausführen** zeigt sie erneut an. **Vor dem Beenden nachfragen** (Einstellungen, deaktiviert) bewirkt, dass das X und Beenden zuerst nachfragen.

## Die Werkzeuge

**Settings → Tools** listet jedes kostenlose Tool auf, ob es auf Ihrem Computer gefunden wurde und wofür es verwendet wird.

- **Windows:** Ein nicht gefundenes Tool hat einen **Herunterladen** Button. Nur wenn Sie darauf drücken und angeben, welche Datei, wie groß sie ist und von wo sie kommt, wird die offizielle Datei dieses Tools heruntergeladen: ffmpeg von
  [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds), pandoc, 7-Zip, Ghostscript, ImageMagick und Calibre
  von ihren jeweiligen GitHub Releases, LibreOffice vom Download-Server der Document Foundation
  (download.documentfoundation.org). Die Datei wird zuerst überprüft: anhand des SHA-256, das GitHub dafür angibt, oder (LibreOffice) anhand ihrer Signatur von der Document Foundation. Anschließend öffnet sich ihr eigenes Installationsprogramm (ffmpeg und pandoc werden stattdessen in den gemeinsamen aGolden Tools-Ordner entpackt, siehe unten). Die Downloads erfolgen in einen .downloads Ordner innerhalb des gemeinsamen aGolden Tools-Ordners, der nach jedem Download geleert wird.
- Tools, die Sie mit **Herunterladen** erhalten, werden in einem Ordner gespeichert: `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Andere aGolden Apps verwenden denselben Ordner, sodass ein Tool, das Sie in einer davon erhalten haben, von den anderen gefunden wird: einmal herunterladen, überall nutzen. Zuerst wird in diesem Ordner gesucht, dann in der von Ihnen gewählten Datei, den üblichen Installationsordnern und in PATH.
- **Linux:** Die Liste zeigt den Befehl, der ein fehlendes Tool installiert (z.B. `sudo apt install libreoffice`).
- Jedes Tool hat auch einen **Zur Webseite** Button.
- Haben Sie ein Tool bereits an einem anderen Ort? Die App findet es auch in den üblichen Installationsordnern (neueste Version zuerst), in den Ordnern von winget, Chocolatey und Scoop sowie in Ihrer PATH-Variable. Oder drücken Sie **Datei auswählen…**, um auf Ihre Kopie zu verweisen (wird nur auf diesem Gerät gespeichert; **Meine Wahl vergessen** macht dies rückgängig). Sie sucht niemals in den eigenen Ordnern anderer Apps. Eine Datei, für die ein Tool fehlt, weist dies auf ihrer Karte aus (z.B. "Benötigt Calibre: Einstellungen → Tools").

## Install

Lade die neueste Datei von [Releases](https://github.com/SirGoldenTaco/agoldenconverter-public/releases) herunter:

- **Windows:** `aGoldenConverter.exe` (keine Installation erforderlich).
- **Linux:** `aGoldenConverter.AppImage`: Erlaube die Ausführung als Programm (`chmod +x`), starte es dann.

**Anfangs ist alles deaktiviert.** Jeder Schalter in den Einstellungen ist standardmäßig ausgeschaltet. Die App sucht nur auf Anfrage (Einstellungen → Nach Updates suchen) oder jedes Mal beim Öffnen, wenn du das aktivierst, nach Updates. Eine neue gefundene Version wird nur installiert, wenn du auf "Update" drückst, es sei denn, du aktivierst **Automatisch installieren, wenn ich nach Updates suche** (Einstellungen → Updates, standardmäßig deaktiviert).

Die .exe- und die AppImage-Datei können von jedem Ordner aus ausgeführt und jederzeit verschoben werden: Die App speichert ihre Daten in ihrem eigenen Ordner (siehe [Where it keeps things](#where-it-keeps-things)), niemals neben der Datei selbst.

## Was es über das Internet sendet

Von selbst: nichts. Beim Öffnen wird nichts aus dem Internet geladen (die Rechtschreibprüfung ist deaktiviert). Ihre Dateien werden
auf Ihrem Computer konvertiert und verlassen diesen nie.

- **Herunterladen** (Windows, nur wenn Sie es drücken und mit Ja bestätigen): fragt die Release-Seite des jeweiligen Tools (api.github.com oder
  download.documentfoundation.org für LibreOffice) nach der neuesten Version und lädt diese eine Datei herunter.
- **✨ Sagen Sie, was Sie möchten** (optional, deaktiviert: Einstellungen → Claude, mit Ihrem eigenen Claude API-Schlüssel): Ihre Worte sowie der Name, die Größe, der Typ und die mögliche Umwandlung jeder Datei werden mit Ihrem Schlüssel an die API von Anthropic gesendet. Niemals die Dateien selbst. Sie zahlen
  Anthropic dafür.
- **KI bleibt unsichtbar, bis Sie sie wünschen.** Einstellungen → **KI-Funktionen anzeigen** startet deaktiviert: bis Sie es einschalten, wird nirgendwo in der App etwas über KI angezeigt, jede KI-Einstellung ist deaktiviert und nichts wird jemals an eine KI gesendet.
- **Auf Updates prüfen:** fragt die Release-Seite dieses Repositorys nach der neuesten Version.
- **Die Website:** öffnet die Website des Tools in Ihrem Browser, nur wenn Sie darauf klicken.
- **Die aGoldenHub-Karte und -Leiste** (Einstellungen → aGoldenHub): die Karte zeigt eine der anderen öffentlichen aGolden-Apps mit einem Link zu
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Die aGoldenHub-Leiste am unteren Rand der App anzeigen** (standardmäßig deaktiviert) fügt eine Leiste hinzu, die durch diese Apps navigiert. Beides sind
  einfache Links: nichts wird geladen oder gesendet, bis Sie auf einen klicken.

## Wo es Dinge speichert

- **Windows:** alles, was die App speichert, befindet sich in einem Ordner Ihres Windows-Kontos, `C:\Users\<you>\aGolden\aGoldenConverter`:
  `Settings` (seine Einstellungen, die Einstellungen von LibreOffice für die App, wo die von Ihnen gewählten Tools sind, Ihr Claude API-Schlüssel, falls Sie einen hinzufügen), `Files` (Ihre konvertierten Dateien, es sei denn, Sie wählen einen anderen Ordner) und, falls die App ein Hilfsprogramm benötigt, `bin` (vor jedem Start anhand seines
  SHA-256 geprüft; nichts wird aus einem temporären Ordner ausgeführt). Nur Ihr Konto kann darauf zugreifen, sodass jedes Konto
  auf einem gemeinsam genutzten PC ein eigenes hat.
- **Linux:** das Gleiche, in `~/aGolden/aGoldenConverter`.
- **Die .exe (oder AppImage) kann in jedem Ordner liegen** und Sie können sie jederzeit verschieben: nichts hängt davon ab, wo sie sich befindet. Sie bewegt sich niemals
  von selbst.
- **Von einer früheren Version:** seine Einstellungen werden einmal von `%APPDATA%\aGoldenConverter` (Linux `~/.config/aGoldenConverter`) hierher verschoben;
  der alte Ordner wird erst nach der Prüfung der Kopie entfernt. Ein Ordner für Dateien, der von einer früheren Version verwendet wurde und noch Dateien enthält, wird weiterhin verwendet (nichts bewegt sich von selbst).
- **Schlüssel (Ihr Claude API-Schlüssel) werden verschlüsselt gespeichert:** unter Windows mit dem eigenen Schutz von Windows für Ihr Konto (DPAPI), unter Linux im
  System-Schlüsselbund (ohne Schlüsselbund: nur während der Ausführung der App, sodass Sie ihn beim nächsten Mal erneut eingeben müssen).
  Ein Schlüssel, der in einer früheren Version im Klartext gespeichert wurde, wird beim ersten Lesen verschlüsselt.

**Einstellungen → Ändern…** wählt einen anderen Ordner aus; **Standard verwenden** kehrt zurück. Wenn Sie ihn ändern, fragt die App, ob die bereits gespeicherten Daten verschoben werden sollen: nichts wird aus einem von Ihnen ausgewählten Ordner verschoben (nur aus ihrem eigenen Ordner „Files“); alles andere in diesem Ordner bleibt erhalten, und wenn sich nichts von ihr darin befindet, wird nichts abgefragt. Einstellungen → **Ordner dieser App** → **Öffnen** zeigt, wo sich die App selbst befindet.

## Was auf Ihrem Computer geschrieben wird

Während die App läuft, sucht sie etwa zweimal pro Sekunde nach zwei kleinen Notizdateien in ihrem eigenen `Settings`-Ordner: `quit.txt`, die von [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) vor dem Aktualisieren, Deinstallieren oder Schließen der App oder von einer zweiten Kopie dieser App hinterlassen wird, wenn Sie dort **Erzwungenes Schließen** wählen (die geöffnete Kopie schließt sich dann auf normalem Weg), und `raise.txt`, die von aGoldenHub hinterlassen wird, wenn Sie dort auf die App klicken, während sie bereits geöffnet ist (sie wird dann in den Vordergrund gebracht). Die App löscht die Notiz und liest nichts daraus; sie löscht auch eine verbleibende Notiz beim Start. Nichts wird online gesendet.

Die konvertierten Dateien in C:\Users\<you>\aGolden\aGoldenConverter\Files (Linux: ~/aGolden/aGoldenConverter/Files; oder Ihrem gewählten Ordner); während der Konvertierung ein temporärer Ordner, der gelöscht wird, sobald die Datei fertig ist; die Einstellungen von LibreOffice für die App und die von Ihnen mit "Datei auswählen…" gewählten Tools in ihrem `Settings`-Ordner; pandoc, falls Sie es installieren, im Ordner der App; Tool-Downloads in einem .downloads-Ordner innerhalb des gemeinsamen aGolden-Tools-Ordners (nach jeder Verwendung geleert).

## ffmpeg

Die App verwendet **ffmpeg** für Videos, Ton und viele Bilder, enthält es aber nicht: Sie besorgen es selbst von den Entwicklern unter dessen eigener
Lizenz (GNU GPL).

- **Windows:** **Einstellungen → Werkzeuge → Besorgen**. Nur wenn Sie darauf drücken und danach Datei, Größe und Quelle angeben, lädt es die neueste stabile ffmpeg-Version von [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)
  (GitHub; diese Seite zeigt, wie jede Version erstellt wird und aus welchen Quellen), überprüft sie anhand des SHA-256, den GitHub für diese Datei angibt, und entpackt `ffmpeg.exe` und `ffprobe.exe` (mit der Lizenz der Version) in den eigenen
  Ordner der App. Nichts wird unter Windows installiert. Zum Entpacken wird Windows' eigenes `tar.exe` (in `System32`) verwendet; falls dies fehlschlägt, wird Windows
  PowerShells `Expand-Archive` versucht. Beide sind Teil von Windows, werden im Hintergrund ausgeführt und es wird nichts weiteres über das
  Internet gesendet. Wenn keines davon funktioniert, wird in der Meldung angezeigt, was jedes Programm geantwortet hat und wo die heruntergeladene Datei gespeichert ist, sodass
  Sie sie selbst entpacken und **Datei auswählen…** verwenden können (diese Meldung ist derzeit nur auf Englisch).
- ffmpeg von **Besorgen** wird in einem Ordner gespeichert, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Andere aGolden-Apps verwenden denselben Ordner, sodass ffmpeg, das Sie in einer davon erhalten haben, von den anderen gefunden wird: Besorgen Sie es einmal. Es wird zuerst dort gesucht, dann in der von Ihnen gewählten Datei, den üblichen Installationsordnern und in PATH.
- **Haben Sie ffmpeg bereits installiert?** Die App findet es auch in den üblichen Installationsordnern, in den Ordnern von winget, Chocolatey und
  Scoop sowie in Ihrem PATH. Oder drücken Sie **Datei auswählen…** (Einstellungen → Werkzeuge), um auf Ihre Kopie zu verweisen (wird nur auf diesem
  Gerät gespeichert; **Meine Auswahl vergessen** hebt dies auf). Es wird niemals in den eigenen Ordnern anderer Apps gesucht.
- **Linux:** Installieren Sie es mit dem Paketmanager Ihres Systems (z. B. `sudo apt install ffmpeg`).

Bis ffmpeg vorhanden ist, teilt die App dies mit.

Die anderen Tools (LibreOffice, pandoc, Calibre, Ghostscript, ImageMagick, 7-Zip) sind nicht Teil der App: Sie installieren
sie selbst von den jeweiligen Entwicklern unter deren jeweiligen Lizenzen.

## Pop-ups und Befehlsfenster

Jede Frage und Nachricht erscheint in einem eigenen Pop-up-Fenster im Look der App. Ein Befehlsfenster wird nur in zwei Fällen angezeigt, und ein Pop-up-Fenster innerhalb der App informiert Sie vorher darüber, was passiert: während einer Aktualisierung (**Update auf v…**, **Erzwinge Update** oder **Jetzt aktualisieren, wenn ich auf Nach Updates suchen drücke** – die eigene Eingabeaufforderung von Windows wartet, bis die App geschlossen ist, ersetzt die alte .exe-Datei durch die neue, öffnet die App erneut und schließt sich selbst) und für **App zurücksetzen** / **Deinstallieren** im Gefahrenbereich (es führt den Vorgang aus, sobald die App geschlossen wurde).

**Erzwungenes Schließen** (angeboten, wenn Sie eine zweite Kopie öffnen, während bereits eine geöffnet ist): Wenn die geöffnete Kopie als Administrator ausgeführt wird und Windows das Schließen verweigert, wird dies in einem Pop-up-Fenster angezeigt und Sie werden zuerst gefragt. Nur nach Bestätigung mit **Ja** startet die App einmalig Windows PowerShell ohne Fenster, um Windows nach Administratorrechten zu fragen (Windows zeigt eine eigene Abfrage an) und schließt diese Kopie; nichts anderes wird ausgeführt. **Nein** belässt alles beim Alten.

Die Frage **Beenden…?** (angezeigt, wenn **Vor dem Beenden fragen** aktiviert ist) enthält ein Kontrollkästchen **Nicht erneut fragen**: Wenn Sie dieses Kästchen aktivieren und auf **Beenden** drücken, wird **Vor dem Beenden fragen** deaktiviert, und die Einstellungen können es wieder aktivieren. Kein anderes Pop-up-Fenster verfügt über ein solches Kästchen; der Gefahrenbereich und alles, was Dateien verschiebt oder löscht, fragt jedes Mal.

## Selbst nachprüfen

- **The code:** alles, was die App ausführt, befindet sich in diesem Repository (`desktop/` und `web/`).
- **Built by GitHub:** jede Version wird von GitHub Actions aus diesem Code ([`.github/workflows/build.yml`](.github/workflows/build.yml)) auf den eigenen Maschinen von GitHub (Windows und Linux) erstellt; nichts wird manuell hochgeladen. Jede Version nennt den Commit und verlinkt zum genauen Build.
- **Signed attestations:** GitHub signiert einen Nachweis, welche Build-Datei erstellt wurde. Mit der [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenConverter.exe -R SirGoldenTaco/agoldenconverter-public
  gh attestation verify aGoldenConverter.AppImage -R SirGoldenTaco/agoldenconverter-public
  ```

- **SHA-256 und VirusTotal:** Bei jeder Veröffentlichung werden die SHA-256-Werte jeder Datei aufgelistet und Links zu den VirusTotal-Scans bereitgestellt (ca. 70 Antiviren-Engines).
- **Kein Log-Server:** Die App hat keine Adresse, an die Protokolle oder Berichte gesendet werden.
- **Selber bauen:** Forken Sie das Repository und führen Sie den Workflow *Apps erstellen* aus oder auf Ihrem PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Removing it

> ⚠️ **Setze die App zurück** und **Deinstallieren** lassen sich nicht rückgängig machen: Sie löschen ihre Einstellungen, Ihren Claude API-Schlüssel und die Tools, auf die Sie sie mit Datei auswählen… verwiesen haben. **Gespeicherte Dateien bleiben** erhalten, es sei denn, Sie aktivieren das Kontrollkästchen unten.

**In der App:** Einstellungen → **Gefahrenzone** (dunkelrot, zusammengeklappt, bis Sie sie öffnen). Drücken Sie dreimal auf eine Schaltfläche, dann fragt die App noch einmal nach und zeigt genau, was gelöscht und was erhalten bleibt; nichts passiert, bis Sie Ja sagen.

- **Setze die App zurück** leert ihren `Settings`-Ordner und öffnet ihn erneut.
- **Deinstallieren** entfernt ihre `Settings`- und `bin`-Ordner, ihre Verknüpfungen und beim Start von Windows (Linux: bei der Anmeldung), und zeigt Ihnen dann,
  wo sich die .exe befindet (sie wird ebenfalls gelöscht, aber nur, wenn sie sich im Ordner der App befindet; andernfalls löschen Sie sie selbst).
  **Konvertierte Dateien bleiben** erhalten, es sei denn, Sie aktivieren **Auch meine gespeicherten Dateien löschen (N Dateien, X MB)** (standardmäßig deaktiviert). Ein Ordner, den Sie selbst ausgewählt haben, bleibt immer erhalten. Der Ordner der App wird nur gelöscht, wenn sich nichts mehr darin befindet.

**Manuell:**

**Windows:** Schließen Sie sie (auch aus dem Infobereich) und löschen Sie `aGoldenConverter.exe` dort, wo Sie sie abgelegt haben, dann `C:\Users\<you>\aGolden\aGoldenConverter`
(ihr `Files`-Ordner enthält, was Sie gespeichert haben: behalten Sie ihn, wenn Sie ihn möchten). Wenn Sie *Starten mit Windows* aktiviert haben, deaktivieren Sie es zuerst. Tools, die Sie mit *Holen Sie es sich* erhalten haben, befinden sich in `%LOCALAPPDATA%\aGolden tools` (auch andere aGolden-Apps verwenden sie: löschen Sie sie nur, wenn keine sie benötigt).

**Linux:** Schließen Sie sie (auch aus dem Infobereich) und löschen Sie `aGoldenConverter.AppImage`, dann `~/aGolden/aGoldenConverter`. Wenn Sie *Beim Anmelden starten* aktiviert haben,
deaktivieren Sie es zuerst (oder löschen Sie seine Datei in `~/.config/autostart`). Ein Schlüssel, der in Ihrem System-Schlüsselbund gespeichert ist, bleibt dort, bis Sie ihn mit der Schlüsselbund-App Ihres Desktops entfernen. Tools befinden sich in `~/.local/share/aGolden tools`.

## Was sich geändert hat

Siehe [CHANGELOG.md](CHANGELOG.md).

## Licence

MIT, siehe [LICENSE](LICENSE). Die kostenlosen Tools, die sie verwendet, haben ihre eigenen Lizenzen (siehe oben). Ein Hobbyprojekt, wie es ist, ohne Gewährleistung.
