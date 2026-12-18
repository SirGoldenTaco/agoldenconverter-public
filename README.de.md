<!-- source-sha256: 917d02709084124545f97f16140956c352e169a9227e63de651803649410a14c -->
> Diese Seite wurde maschinell übersetzt und kann Fehler enthalten. Maßgeblich ist die englische Seite: [README.md](README.md).

# aGoldenConverter

Wandelt eine Datei eines Typs in einen anderen um, auf Ihrem eigenen Computer. Für Windows und Linux.

Wählen Sie (oder ziehen Sie) eine oder mehrere Dateien, legen Sie fest, was aus jeder werden soll, und drücken Sie **Konvertieren**. Die Ergebnisse landen im Ordner „Dateien“ der App, C:\Users\<you>\aGolden\aGoldenConverter\Files (oder im Ordner, den Sie in den Einstellungen wählen). Es wird nichts irgendwo hochgeladen.

Der Bildschirm „Konvertieren“ besteht aus einer Liste neben den Optionen. Jede Datei ist eine Zeile: ihr Name, ihre Größe, was daraus wird, wie es durchgeführt wird (zum Beispiel „Qualität 85, bis zu 1920 px“) und ihr Status, mit ihren Schaltflächen (Konvertieren, Abbrechen, Öffnen, Im Ordner anzeigen, Erneut) in dieser Zeile; der freie Platz unter der Liste ist die Ablagezone. **Voreinstellungen für alle** setzen die Optionen mit einem Druck (Beste Übereinstimmung, Discord unter 10 MB, E-Mail unter 25 MB, Klein für das Web, Qualität beibehalten); die Optionen bleiben rechts unter **Feinabstimmung** offen, und nichts startet, bis Sie auf Konvertieren drücken.

| Art | Von | Nach | Benötigt |
|---|---|---|---|
| Video | MP4, MKV, WebM, MOV, AVI, WMV, FLV, TS, 3GP… | MP4, MKV, WebM, MOV, AVI, GIF, oder nur der Ton | ffmpeg |
| Audio | MP3, FLAC, WAV, AAC, M4A, OGG, Opus, WMA, AIFF… | MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF | ffmpeg |
| Bilder | JPG, PNG, WebP, AVIF, HEIC, GIF, BMP, TIFF, ICO, SVG, PSD… | JPG, PNG, WebP, AVIF, GIF, BMP, TIFF, ICO, PDF | ImageMagick (ffmpeg erledigt die gängigen ohne es) |
| Dokumente | DOCX, DOC, ODT, RTF, TXT, Markdown, HTML… | PDF, DOCX, DOC, ODT, RTF, TXT, HTML, Markdown, EPUB, AZW3, MOBI | LibreOffice, pandoc (Kindle: auch Calibre) |
| PDF | PDF | kleineres PDF, DOCX, ODT, RTF, TXT, Seitenbilder, EPUB, AZW3, MOBI | Ghostscript, Calibre, LibreOffice |
| Tabellenkalkulationen | XLSX, XLS, ODS, CSV, TSV, JSON | XLSX, XLS, ODS, CSV, TSV, JSON, PDF, HTML | LibreOffice (CSV, TSV und JSON untereinander: nichts) |
| Präsentationen | PPTX, PPT, ODP… | PDF, PPTX, PPT, ODP, Folienbilder | LibreOffice (Folienbilder: auch Ghostscript) |
| E-Books | EPUB, MOBI, AZW3, FB2, LIT, PDB, CBZ… | EPUB, AZW3, MOBI, PDF, DOCX, TXT, FB2, RTF | Calibre |
| Archive | ZIP, 7Z, RAR, TAR, TAR.GZ, GZ, BZ2, XZ, CAB, ISO | ZIP, 7Z, TAR, TAR.GZ | 7-Zip |

Die App bietet nur Konvertierungen an, die für jede Datei sinnvoll sind. Eine, deren Tool nicht auf Ihrem Computer ist, zeigt
„(nicht installiert)“ an.

- **Internet startet aus.** Einstellungen → KI/Internet → **Internet** ist beim ersten Öffnen der App deaktiviert: **Holen** (Einstellungen → Werkzeuge) lädt nichts herunter, bis Sie es aktivieren. Wenn Sie es wieder deaktivieren, wird zunächst alles aufgelistet, was dadurch gestoppt wird. Nicht davon betroffen: *Nach Updates suchen* (eigene Schalter unter Updates).
- **KI startet auf Aus.** Einstellungen → KI/Internet → **Wer antwortet ✨** startet auf **Aus**: Das ✨-Feld ist unsichtbar und es wird nie etwas an eine KI gesendet. Die Optionen: **Claude** (Ihr eigener Claude-API-Schlüssel), **OpenRouter** (Ihr eigener OpenRouter-Schlüssel; kostenlose oder bezahlte Modelle), **Anderer Dienst** (jede OpenAI-kompatible Adresse und jeder Schlüssel, die Sie eingeben) und **Auf diesem PC (Ollama)** (ein Modell auf diesem Computer: nichts verlässt es). Bei deaktiviertem Internet kann nur Ollama antworten.
- **Sicherung (optional, aus):** das Symbol für Speichern neben Einstellungen. Eine Kopie der App-Einstellungen (Ihre Schlüssel nur in einer mit einem Passwort gesicherten Kopie) wird an die von Ihnen gewählten Orte gesendet: **ein Ordner** (Ordner in OneDrive, Google Drive oder Dropbox funktionieren ebenfalls), **ein USB-Stick** (wird kopiert, wenn er eingesteckt ist) oder **WebDAV / Nextcloud** (eine Adresse, die Sie eingeben; nur wenn Internet aktiviert ist). **Bei jeder Änderung**, **Einmal täglich** oder **Nur wenn ich drücke**; die letzten 10 Kopien werden an jedem Ort aufbewahrt, und jede Kopie wird auch in `C:\Users\<you>\aGolden\aGoldenConverter\Backups` aufbewahrt. **Mit Passwort sichern**: Die Kopie wird verschlüsselt (AES-256-GCM, mit einem aus Ihrem Passwort erstellten Schlüssel durch scrypt); das Passwort kann nicht wiederhergestellt werden. **Vergleichen** zeigt an, was eine Kopie ändern würde, und **Zurückholen** stellt sie wieder her (zuvor wird eine Kopie des aktuellen Zustands erstellt). Jede Kopie benennt das Gerät mit einem erfundenen Label (wie *PC 4F2A*), nie mit dem Namen Ihres PCs.
- **Einstellungen → Protokolle:** Die App führt eine kurze Liste ihrer eigenen Fehler nur auf diesem Computer (`Settings\logs\errors.txt`, maximal 512 KB, eine ältere Datei wird aufbewahrt; Zurücksetzen leert sie). Es wird nichts gesendet. **Meine Protokolle exportieren** speichert eine Kopie, aus der zuvor persönliche Details entfernt wurden (Ihr Benutzername, der Name dieses Computers, Ihr Home-Ordner, E-Mail- und Internetadressen, Schlüssel) und zeigt sie an, bevor Sie sie speichern.
- **Einstellungen in einem breiten Fenster:** Jede Gruppe ist eine Karte, in 2 oder 3 Spalten, mit einer Suche oben (sie findet auch ähnliche Treffer), und Updates und die Gefahrenzone unten quer. **Wo die App ist** zeigt die .exe (AppImage) mit **Anzeigen** und **Verschieben…**.
- **Touchscreens:** Wischen Sie nach links oder rechts, um zwischen Tabs zu wechseln. Eine Bildvorschau öffnet sich größer, wenn Sie darauf drücken.

## Sprachen

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 Sprachen: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 und 繁體中文. Alle außer Englisch wurden mit einem lokalen KI-Modell übersetzt und anschließend
geprüft: Einige Zeilen können auf Englisch bleiben oder etwas steif klingen. Korrekturen sind willkommen (Issue eröffnen).

Die App öffnet sich in der Sprache Ihres Geräts, sofern diese verfügbar ist, andernfalls auf Englisch. **Einstellungen → Sprache** kann jederzeit geändert werden: ein einklappbares Menü mit einer Suchbox, wobei jede Sprache in ihrem eigenen Namen geschrieben ist. Jeder Text befindet sich in der App selbst (`web/lang/`): nichts wird online übersetzt und nichts wird heruntergeladen.

## Besonderer Dank

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): menschliches Gehirn, Tests & Ideen
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menschliches Gehirn, Tests & Ideen
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menschliches Gehirn, Tests & Ideen
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menschliches Gehirn, Tests & Ideen

## Vorschau

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/converter-convert-dark.png"><img src="docs/screenshots/converter-convert-dark.png" width="420" alt="Konvertieren"></a><br><b>Konvertieren</b></td><td align="center" valign="top"><a href="docs/screenshots/converter-settings-dark.png"><img src="docs/screenshots/converter-settings-dark.png" width="420" alt="Einstellungen (alles deaktiviert, erfundene Pfade)"></a><br><b>Einstellungen (alles deaktiviert, erfundene Pfade)</b></td></tr>
</table>

<sub>Die Screenshots zeigen die eigene Oberfläche der App, erstellt aus diesem Code (das kleine *Web*-Label neben dem Namen ist der Vorschaumodus, in dem sie aufgenommen wurden). Die angezeigten Pfade sind erfunden (`C:\Users\You\…`).</sub>

## Erster Start

Beim ersten Öffnen (und einmal nach einem Update) führt ein kurzes **Starteinstellung** durch jede Einstellung, ein Bildschirm nach dem anderen. Es ändert sich nichts, es sei denn, Sie ändern es; **Starteinstellung überspringen** lässt alles so, wie es ist, und Einstellungen → Starteinstellung → **Starteinstellung erneut ausführen** zeigt sie erneut an. **Vor Beenden fragen** (Einstellungen, aus) sorgt dafür, dass das X und Beenden zuerst fragen.

## Die Werkzeuge

**Einstellungen → Werkzeuge** listet jedes kostenlose Werkzeug auf, ob es auf Ihrem Computer gefunden wurde und wofür es gedacht ist.

- **Windows:** Ein Werkzeug, das nicht gefunden wurde, hat eine **Herunterladen**-Schaltfläche. Erst wenn Sie diese drücken und erst nachdem angegeben wurde, welche Datei, wie groß sie ist und woher sie stammt, lädt es die offizielle Datei dieses Werkzeugs herunter: ffmpeg von
  [BtbNs FFmpeg-Builds](https://github.com/BtbN/FFmpeg-Builds), pandoc, 7-Zip, Ghostscript, ImageMagick und Calibre
  aus deren eigenen GitHub-Releases, LibreOffice vom Download-Server der Document Foundation
  (download.documentfoundation.org). Die Datei wird zuerst geprüft: anhand des von GitHub bereitgestellten SHA-256-Werts oder
  (bei LibreOffice) anhand der Signatur der Document Foundation. Danach öffnet sich der eigene Installer (ffmpeg und pandoc werden stattdessen
  in den gemeinsamen aGolden-Werkzeugordner entpackt, siehe unten). Die Downloads landen in einem .downloads-Ordner innerhalb des gemeinsamen aGolden-Werkzeugordners, der nach jedem Download geleert wird.
- Werkzeuge, die Sie über **Herunterladen** beziehen, werden in einem Ordner gespeichert, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Andere aGolden-Apps verwenden denselben Ordner, sodass ein in einer App bezogenes Werkzeug von den anderen gefunden wird: einmal herunterladen. Zuerst wird dort gesucht, dann in der von Ihnen gewählten Datei, den üblichen Installationsordnern und im PATH.
- **Linux:** Die Liste zeigt den Befehl an, der ein fehlendes Werkzeug installiert (z. B. `sudo apt install libreoffice`).
- Jedes Werkzeug hat auch eine **Zur Website**-Schaltfläche.
- Haben Sie ein Werkzeug bereits woanders? Die App findet es auch in den üblichen Installationsordnern (neueste Version zuerst), in den Ordnern von winget, Chocolatey und Scoop sowie in Ihrem PATH. Oder drücken Sie **Datei auswählen…**, um auf Ihre Kopie zu zeigen (nur auf diesem Gerät gespeichert; **Auswahl vergessen** hebt sie auf). Es wird nie in den eigenen Ordnern anderer Apps gesucht. Eine Datei, deren Werkzeug fehlt, weist darauf auf ihrer Karte hin (z. B. „Benötigt Calibre: Einstellungen → Werkzeuge“).

## Installation

Lade die neueste Datei von [Releases](https://github.com/SirGoldenTaco/agoldenconverter-public/releases) herunter:

- **Windows:** `aGoldenConverter.exe` (nichts zu installieren).
- **Linux:** `aGoldenConverter.AppImage`: Erlaube die Ausführung als Programm (`chmod +x`), und starte es dann.

**Anfangs ist nichts aktiviert.** Jeder Schalter in den Einstellungen ist standardmäßig ausgeschaltet. Die App prüft nur dann auf Updates, wenn du es anforderst (Einstellungen → Auf Updates prüfen), oder jedes Mal beim Öffnen, wenn du diese Option aktivierst. Eine gefundene neue Version wird nur installiert, wenn du auf Aktualisieren drückst, es sei denn, du aktivierst **Sofort installieren, wenn ich auf „Auf Updates prüfen“ drücke** (Einstellungen → Updates, standardmäßig deaktiviert).

Die .exe- und die AppImage-Datei können aus jedem beliebigen Ordner ausgeführt werden, in den du sie legst, und du kannst sie jederzeit verschieben: Was die App speichert, befindet sich in
eigenem Ordner (siehe [Wo die App Daten speichert](#where-it-keeps-things)), niemals daneben.

## Was über das Internet gesendet wird

Von sich aus: nichts. **Internet** (Einstellungen → KI/Internet) ist standardmäßig deaktiviert: Solange du es nicht aktivierst, gehen **Holen**, WebDAV-Backups und die Online-KI-Optionen nicht online. Beim Öffnen wird nichts aus dem Internet geladen (der Rechtschreibprüfer ist aus). Deine Dateien werden
auf deinem Computer konvertiert und verlassen ihn nie.

- **Holen** (Windows, Internet aktiv, nur wenn du darauf klickst und zustimmst): fragt die Release-Seite dieses Tools (api.github.com, oder
  download.documentfoundation.org für LibreOffice) nach der neuesten Version ab und lädt dann diese eine Datei herunter.
- **✨ Sag, was du willst** (optional, KI startet auf Aus): Deine Worte sowie der Name, die Größe, der Typ und die möglichen
  Zielformate jeder Datei werden an die von dir gewählte KI gesendet: `api.anthropic.com` (Claude, dein Schlüssel), `openrouter.ai` (OpenRouter, dein Schlüssel), die
  Adresse, die du eingegeben hast (Andere Dienst, dein Schlüssel) oder `127.0.0.1:11434` (Ollama auf diesem Computer: nichts verlässt ihn). Nie
  die Dateien selbst.
- **Backup auf WebDAV / Nextcloud** (optional, aus): Jede Kopie wird an die von dir eingegebene Adresse gesendet, mit deinem Benutzernamen und
  Passwort, nur wenn Internet aktiv ist.
- **Nach Updates suchen:** fragt die Releases-Seite dieses Repositories nach der neuesten Version ab.
- **Die Website:** öffnet die Website des Tools in deinem Browser, nur wenn du darauf klickst.
- **Die aGoldenHub-Karte und -Leiste** (Einstellungen → aGoldenHub): Die Karte zeigt eines der anderen öffentlichen aGolden-Apps, mit einem Link zu
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **aGoldenHub-Leiste am unteren Rand der App anzeigen** (zunächst aus) fügt eine Leiste hinzu, die durch diese Apps blätter. Beide sind
  einfache Links: Es wird nichts geladen oder gesendet, bis du auf einen klickst.

## Wo sie ihre Daten ablegt

- **Windows:** Alles, was die App speichert, befindet sich in einem einzigen Ordner Ihres eigenen Windows-Kontos: `C:\Users\<you>\aGolden\aGoldenConverter`:
  `Settings` (deren Einstellungen, die LibreOffice-Einstellungen für die App, der Speicherort der von Ihnen gewählten Tools, Ihre KI-Schlüssel, falls Sie welche hinzufügen, verschlüsselt, sowie `logs` mit deren eigenen Fehlern), `Files` (Ihre konvertierten Dateien, sofern Sie keinen anderen Ordner auswählen) und, falls die App ein Hilfsprogramm benötigt, `bin` (wird vor jedem Start anhand des
  SHA-256-Hashes überprüft; es wird nichts aus einem temporären Ordner ausgeführt). Nur Ihr Konto kann darauf zugreifen, sodass jedes Konto
  auf einem geteilten PC seine eigenen Daten hat.
- **Linux:** Gleiches Prinzip, unter `~/aGolden/aGoldenConverter`.
- **Die .exe (oder AppImage) kann in jedem beliebigen Ordner abgelegt werden** und jederzeit verschoben werden: nichts hängt davon ab, wo sie sich befindet. Sie wird
  nie von selbst verschoben.
- **Wechsel von einer früheren Version:** Die Einstellungen werden einmalig von `%APPDATA%\aGoldenConverter` (Linux `~/.config/aGoldenConverter`)
  hierher verschoben; der alte Ordner wird erst entfernt, nachdem die Kopie überprüft wurde. Ein Dateien-Ordner, der von einer früheren Version verwendet wurde und noch
  Dateien enthält, wird weiterhin verwendet (nichts wird von selbst verschoben).
- **Schlüssel und Passwörter (Ihre KI-Schlüssel sowie die WebDAV- und Backup-Passwörter) werden verschlüsselt gespeichert:** unter Windows mit dem eigenen Schutzmechanismus für Ihr Konto (DPAPI), unter Linux im
  System-Keyring (ohne Keyring: nur während die App läuft, sodass Sie es beim nächsten Mal erneut eingeben müssen).
  Ein Schlüssel, der von einer früheren Version im Klartext gespeichert wurde, wird beim ersten Lesen verschlüsselt.

**Einstellungen → Ändern…** wählt einen anderen Ordner; **Standard verwenden** kehrt zurück. Wenn Sie dies ändern, fragt die App, ob bereits Gespeichertes verschoben werden soll: nichts wird aus einem von Ihnen gewählten Ordner verschoben (nur aus dem eigenen Files-Ordner); alles andere in diesem Ordner bleibt erhalten, und falls es nichts Eigenes gibt, wird nicht gefragt. Einstellungen → **Ordner dieser App** → **Öffnen** zeigt an, wo sich die App selbst befindet.

## Was es auf Ihrem Computer schreibt

Während die App läuft, sucht sie etwa zweimal pro Sekunde nach zwei kleinen Notizdateien in ihrem eigenen `Settings`-Ordner: `quit.txt`, die von [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) hinterlassen wird, bevor sie die App aktualisiert, deinstalliert oder schließt, oder von einer zweiten Kopie dieser App, wenn Sie deren **Force close** wählen (die offene Kopie wird dann auf die übliche Weise beendet), und `raise.txt`, die von aGoldenHub hinterlassen wird, wenn Sie die App dort anklicken, während sie bereits geöffnet ist (sie kommt dann in den Vordergrund). Die App löscht die Notiz und liest nichts daraus; sie löscht auch eine verbliebene Notiz beim Start. Nichts wird online gesendet.

Die konvertierten Dateien in C:\Users\<you>\aGolden\aGoldenConverter\Files (Linux: ~/aGolden/aGoldenConverter/Files; oder Ihr gewählter Ordner); während der Konvertierung ein temporärer Ordner, der nach Abschluss der Datei gelöscht wird; die Einstellungen von LibreOffice für die App und die mit Choose a file… gewählten Tools in ihrem `Settings`-Ordner; pandoc, falls Sie es beziehen, im Ordner der App; Tool-Downloads in einem .downloads-Ordner innerhalb des gemeinsamen aGolden-Tools-Ordners (nach jedem Download geleert).

## ffmpeg

Die App verwendet **ffmpeg** für Videos, Ton und viele Bilder, ist aber nicht damit ausgeliefert: Du erhältst es selbst, von seinen Machern, unter seiner eigenen
Lizenz (die GNU GPL).

- **Windows:** **Einstellungen → Werkzeuge → Herunterladen**. Erst wenn du darauf klickst und nachdem angegeben wurde, welche Datei, wie groß und von
  wo, lädt es den neuesten stabilen ffmpeg-Build von [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)
  (GitHub; diese Seite zeigt, wie jeder Build erstellt wird und aus welchen Quellen), prüft ihn anhand des von GitHub
  für diese Datei angegebenen SHA-256-Werts und entpackt `ffmpeg.exe` und `ffprobe.exe` (mit der Lizenz des Builds) in den eigenen
  Ordner der App. In Windows wird nichts installiert. Zum Entpacken wird das eigene `tar.exe` von Windows (in `System32`) verwendet; wenn das fehlschlägt, wird
  `Expand-Archive` aus Windows PowerShell versucht. Beide sind Teil von Windows, werden ausgeführt, ohne sichtbar zu sein, und es wird nichts weiter über das
  Internet gesendet. Wenn keines davon funktioniert, teilt die Meldung mit, was jeweils geantwortet hat und wo die heruntergeladene Datei aufbewahrt wird, damit
  du sie selbst entpacken und **Datei auswählen…** verwenden kannst (diese Meldung ist vorerst nur auf Englisch).
- ffmpeg aus **Herunterladen** wird in einem Ordner aufbewahrt, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Andere aGolden-Apps verwenden denselben Ordner, sodass ffmpeg, das du in einer davon erhalten hast, von den anderen gefunden wird: lade es nur einmal herunter. Zuerst wird dort gesucht, dann in der von dir gewählten Datei, den üblichen Installationsordnern und im PATH.
- **Hast du bereits ffmpeg?** Die App findet es auch in seinen üblichen Installationsordnern, in den Ordnern von winget, Chocolatey und
  Scoop sowie in deinem PATH. Oder drücke **Datei auswählen…** (Einstellungen → Werkzeuge), um auf deine Kopie zu zeigen (wird nur auf diesem
  Gerät gemerkt; **Meine Auswahl vergessen** hebt sie auf). Es wird niemals in den eigenen Ordnern anderer Apps gesucht.
- **Linux:** Installiere es mit dem Paketmanager deines Systems (zum Beispiel `sudo apt install ffmpeg`).

Solange ffmpeg nicht vorhanden ist, teilt die App dies mit.

Die anderen Werkzeuge (LibreOffice, pandoc, Calibre, Ghostscript, ImageMagick, 7-Zip) sind nicht Teil der App: Du installierst
sie selbst, von ihren eigenen Machern, unter ihren eigenen Lizenzen.

## Pop-ups und Befehlsfenster

Jede Frage und jede Nachricht ist ein eigenes Pop-up der App mit eigenem Erscheinungsbild. Ein Befehlsfenster wird nur in zwei Fällen angezeigt, und ein Pop-up innerhalb der App gibt dies vorher bekannt und erklärt, was es tut: während eine Aktualisierung installiert wird (**Auf v… aktualisieren**, **Aktualisierung erzwingen** oder **Sofort installieren, wenn ich auf „Nach Updates suchen“ klicke**: Die eigene Eingabeaufforderung von Windows wartet darauf, dass die App geschlossen wird, legt die neue Version anstelle der alten .exe ab, öffnet die App erneut und schließt sich selbst) und für **App zurücksetzen** / **Deinstallieren** im Gefahrenbereich (es führt den Vorgang zu Ende, sobald die App geschlossen wurde).

**Erzwungenes Beenden** (wird angeboten, wenn eine zweite Instanz geöffnet wird, während bereits eine läuft): Falls die laufende Instanz als Administrator ausgeführt wird und Windows das Beenden verweigert, erscheint ein Popup, das dies mitteilt und zunächst fragt. Erst nach **Ja** startet die App Windows PowerShell einmalig, ohne Fenster, um Windows um Administratorrechte zu bitten (Windows zeigt seine eigene Abfrage) und diese Instanz zu beenden; es wird nichts anderes ausgeführt. **Nein** lässt alles unverändert.

Die **Beenden …?**-Frage (wird angezeigt, wenn **Vor dem Beenden fragen** aktiviert ist) enthält ein **Nicht erneut fragen**-Kästchen: Wenn Sie dieses ankreuzen und **Beenden** drücken, wird **Vor dem Beenden fragen** deaktiviert, und die Einstellungen aktivieren es wieder. Kein anderes Popup-Fenster bietet ein solches Kästchen; die Gefahrenzone und alles, was Dateien verschiebt oder löscht, fragt jedes Mal.

## Selbst nachprüfen

- **Der Code:** Alles, was die App ausführt, befindet sich in diesem Repository (`desktop/` und `web/`).
- **Von GitHub erstellt:** Jeder Release wird von GitHub Actions aus diesem Code ([`.github/workflows/build.yml`](.github/workflows/build.yml)) auf den eigenen Maschinen von GitHub (Windows und Linux) erstellt; nichts wird manuell hochgeladen. Jeder Release benennt den Commit und verlinkt auf den exakten Build.
- **Signierte Attestationen:** GitHub signiert einen Nachweis darüber, welcher Build jede Datei erstellt hat. Mit der [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenConverter.exe -R SirGoldenTaco/agoldenconverter-public
  gh attestation verify aGoldenConverter.AppImage -R SirGoldenTaco/agoldenconverter-public
  ```

- **SHA-256 und VirusTotal:** Jede Veröffentlichung listet den SHA-256-Hash jeder Datei auf und verlinkt deren VirusTotal-Scan (ca. 70 Antivirus-Engines).
- **Kein Log-Server:** Die App hat keine Adresse, an die Logs oder Berichte gesendet werden.
- **Selbst kompilieren:** Fork das Repository und führe den *Build apps*-Workflow aus, oder auf deinem PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Entfernen

> ⚠️ **App zurücksetzen** und **Deinstallieren** können nicht rückgängig gemacht werden: Sie löschen die Einstellungen, Ihre AI-Keys, das Fehlerprotokoll und die Tools, die Sie mit „Datei auswählen…" verknüpft haben. **Von Ihnen gespeicherte Dateien bleiben erhalten**, es sei denn, Sie aktivieren das Kästchen unten; ebenso bleiben die Kopien des Backups (`Backups` und die von Ihnen gewählten Speicherorte) erhalten: Löschen Sie diese selbst, wenn Sie sie entfernen möchten.

**Über die App:** Einstellungen → **Gefahrenzone** (dunkelrot, eingeklappt, bis Sie sie öffnen). Drücken Sie eine Schaltfläche 3 Mal, dann fragt die App noch einmal nach und zeigt genau an, was gelöscht und was behalten wird; es passiert nichts, es sei denn, Sie sagen Ja.

- **App zurücksetzen** leert den `Settings`-Ordner und öffnet ihn erneut.
- **Deinstallieren** entfernt `Settings` und `bin`, die Verknüpfungen und das Starten mit Windows (Linux: bei der Anmeldung), und teilt Ihnen dann mit,
  wo sich die .exe befindet (sie wird nur gelöscht, wenn sie sich im App-Ordner befindet; andernfalls löschen Sie sie selbst).
  **Konvertierte Dateien bleiben erhalten**, es sei denn, Sie aktivieren **Auch meine gespeicherten Dateien löschen (N Dateien, X MB)** (standardmäßig deaktiviert). Ein Ordner,
  den Sie selbst ausgewählt haben, bleibt immer erhalten. Der App-Ordner wird nur gelöscht, wenn nichts mehr darin enthalten ist.

**Manuell:**

**Windows:** Schließen Sie die App (auch aus der Systemleiste) und löschen Sie `aGoldenConverter.exe`, wo auch immer Sie sie abgelegt haben, dann `C:\Users\<you>\aGolden\aGoldenConverter`
(der `Files`-Ordner enthält Ihre gespeicherten Dateien: Bewahren Sie ihn auf, wenn Sie ihn behalten möchten). Wenn Sie *Mit Windows starten* aktiviert haben, deaktivieren Sie es zuerst. Tools, die Sie mit *Holen* erhalten haben, befinden sich in `%LOCALAPPDATA%\aGolden tools` (andere aGolden-Apps nutzen sie ebenfalls: Löschen Sie den Ordner nur, wenn keine App sie benötigt).

**Linux:** Schließen Sie die App (auch aus der Systemleiste) und löschen Sie `aGoldenConverter.AppImage`, dann `~/aGolden/aGoldenConverter`. Wenn Sie *Beim Anmelden starten* aktiviert haben,
deaktivieren Sie es zuerst (oder löschen Sie die entsprechende Datei in `~/.config/autostart`). Ein Schlüssel, der in Ihrem System-Schlüsselbund gespeichert ist, bleibt dort, bis Sie ihn
mit der Schlüsselbund-App Ihres Desktops entfernen. Tools befinden sich in `~/.local/share/aGolden tools`.

## Was sich geändert hat

Siehe [CHANGELOG.md](CHANGELOG.md).

## Lizenz

MIT, siehe [LICENSE](LICENSE). Die kostenlosen Tools, die es verwendet, haben eigene Lizenzen (siehe oben). Ein Hobbyprojekt, bereitgestellt wie es ist, ohne Gewährleistung.
