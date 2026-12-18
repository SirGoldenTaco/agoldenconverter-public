# aGoldenConverter

Turns a file of one type into another, on your own computer. For Windows and Linux.

Pick (or drop) one or many files, choose what each should become, and press **Convert**. The results go into
the app's Files folder, C:\Users\<you>\aGolden\aGoldenConverter\Files (or the folder you choose in Settings). Nothing is uploaded anywhere.

The Convert screen is one list beside the options. Each file is a line: its name, its size, what it becomes, how it
will be done (for example "quality 85, up to 1920 px") and its state, with its buttons (Convert, Cancel, Open, Show in
folder, Again) on that line; the free room under the list is the drop zone. **Presets for all** set the options in one
press (Best match, Discord under 10 MB, E-mail under 25 MB, Small for the web, Keep the quality); the options stay
open on the right under **Fine-tune**, and nothing starts until you press Convert.

| Kind | From | To | Needs |
|---|---|---|---|
| Video | MP4, MKV, WebM, MOV, AVI, WMV, FLV, TS, 3GP… | MP4, MKV, WebM, MOV, AVI, GIF, or just the sound | ffmpeg |
| Audio | MP3, FLAC, WAV, AAC, M4A, OGG, Opus, WMA, AIFF… | MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF | ffmpeg |
| Images | JPG, PNG, WebP, AVIF, HEIC, GIF, BMP, TIFF, ICO, SVG, PSD… | JPG, PNG, WebP, AVIF, GIF, BMP, TIFF, ICO, PDF | ImageMagick (ffmpeg does the common ones without it) |
| Documents | DOCX, DOC, ODT, RTF, TXT, Markdown, HTML… | PDF, DOCX, DOC, ODT, RTF, TXT, HTML, Markdown, EPUB, AZW3, MOBI | LibreOffice, pandoc (Kindle: also Calibre) |
| PDF | PDF | smaller PDF, DOCX, ODT, RTF, TXT, page images, EPUB, AZW3, MOBI | Ghostscript, Calibre, LibreOffice |
| Spreadsheets | XLSX, XLS, ODS, CSV, TSV, JSON | XLSX, XLS, ODS, CSV, TSV, JSON, PDF, HTML | LibreOffice (CSV, TSV and JSON between each other: nothing) |
| Presentations | PPTX, PPT, ODP… | PDF, PPTX, PPT, ODP, slide images | LibreOffice (slide images: also Ghostscript) |
| E-books | EPUB, MOBI, AZW3, FB2, LIT, PDB, CBZ… | EPUB, AZW3, MOBI, PDF, DOCX, TXT, FB2, RTF | Calibre |
| Archives | ZIP, 7Z, RAR, TAR, TAR.GZ, GZ, BZ2, XZ, CAB, ISO | ZIP, 7Z, TAR, TAR.GZ | 7-Zip |

The app only offers conversions that make sense for each file. One whose tool isn't on your computer shows
"(not installed)".

- **Internet starts off.** Settings → AI/Internet → **Internet** is off the first time you open the app: **Get it** (Settings → Tools) doesn't download anything until you turn it on. Turning it off again first lists everything it stops. Not stopped by it: *Check for updates* (its own switches under Updates).
- **AI starts at Off.** Settings → AI/Internet → **Who answers ✨** starts at **Off**: the ✨ box is out of sight and nothing is ever sent to an AI. The choices: **Claude** (your own Claude API key), **OpenRouter** (your own OpenRouter key; free or paid models), **Other service** (any OpenAI-compatible address and key you type) and **On this PC (Ollama)** (a model on this computer: nothing leaves it). With Internet off, only Ollama can answer.
- **Backup (optional, off):** the save icon next to Settings. A copy of the app's settings (your keys only in a copy locked with a password) goes to the places you pick: **a folder** (OneDrive, Google Drive or Dropbox folders work too), **a USB key** (copied when it's plugged in) or **WebDAV / Nextcloud** (an address you type; only while Internet is on). **Each change**, **Once a day** or **Only when I press**; the last 10 copies are kept in each place, and every copy is also kept in `C:\Users\<you>\aGolden\aGoldenConverter\Backups`. **Lock with a password**: the copy is encrypted (AES-256-GCM, with a key made from your password by scrypt); the password can't be recovered. **Compare** shows what a copy would change and **Bring back** restores it (a copy of how things are now is made first). Each copy names the device with a made-up label (like *PC 4F2A*), never your PC's name.
- **Settings → Logs:** the app keeps a short list of its own errors on this computer only (`Settings\logs\errors.txt`, at most 512 KB, one older file kept; Reset empties it). Nothing is sent. **Export my logs** saves a copy with personal details taken out first (your user name, this computer's name, your home folder, e-mail and internet addresses, keys) and shows it before you save it.
- **Settings on a wide window:** every group is a card, in 2 or 3 columns, with one search on top (it also finds near matches), and Updates and the Danger zone across the bottom. **Where the app is** shows the .exe (AppImage) with **Show** and **Move…**.
- **Touch screens:** swipe left or right to change tabs. A picture preview opens bigger when you press it.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 languages: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. All but English were translated with a local AI model and then
checked: a few lines may stay in English or read a little stiffly. Corrections welcome (open an issue).

The app opens in your device's language when it has it, in English otherwise. **Settings → Language** changes it any
time: a menu you can fold, with a search box, each language written in its own name. Every text is in the app itself
(`web/lang/`): nothing is translated online and nothing is downloaded.

## Special thanks

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): human brain, testing & ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): human brain, testing & ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): human brain, testing & ideas
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): human brain, testing & ideas

## Preview

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/converter-convert-dark.png"><img src="docs/screenshots/converter-convert-dark.png" width="420" alt="Convert"></a><br><b>Convert</b></td><td align="center" valign="top"><a href="docs/screenshots/converter-settings-dark.png"><img src="docs/screenshots/converter-settings-dark.png" width="420" alt="Settings (everything off, made-up paths)"></a><br><b>Settings (everything off, made-up paths)</b></td></tr>
</table>

<sub>The screenshots are the app's own interface made from this code (the small *Web* label next to its name is the preview mode they were taken in). Paths shown are made up (`C:\Users\You\…`).</sub>

## First start

The first time you open it (and once after an update), a short **Start setup** goes through every setting, one screen at a time. Nothing changes unless you change it; **Skip the start setup** leaves everything as it is, and Settings → Start setup → **Run the start setup again** shows it again. **Ask before quitting** (Settings, off) makes the X and Quit ask first.

## The tools

**Settings → Tools** lists each free tool, whether it's found on your computer, and what it's for.

- **Windows:** a tool that isn't found has a **Get it** button. Only when you press it, and only after saying which
  file, how big, and from where, it downloads that tool's official file: ffmpeg from
  [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds), pandoc, 7-Zip, Ghostscript, ImageMagick and Calibre
  from their own GitHub releases, LibreOffice from The Document Foundation's download server
  (download.documentfoundation.org). The file is checked first: against the SHA-256 GitHub gives for it, or
  (LibreOffice) its signature by The Document Foundation. Then its own installer opens (ffmpeg and pandoc are unpacked
  into the shared aGolden tools folder instead, see below). The downloads go into a .downloads folder inside the shared aGolden tools folder, emptied after each one.
- Tools you get with **Get it** are kept in one folder, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Other aGolden apps use the same folder, so a tool you got in one of them is found by the others: get it once. It is looked in first, then the file you chose, the usual install folders and PATH.
- **Linux:** the list shows the command that installs a missing tool (for example `sudo apt install libreoffice`).
- Every tool also has an **Its website** button.
- Already have a tool somewhere else? The app also finds it in its usual install folders (newest version first), in the folders of winget, Chocolatey and Scoop, and on your PATH. Or press **Choose a file…** to point at your copy (remembered on this device only; **Forget my choice** undoes it). It never looks in other apps' own folders. A file whose tool is missing says so on its card (for example "Needs Calibre: Settings → Tools").

## Install

Download the newest file from [Releases](https://github.com/SirGoldenTaco/agoldenconverter-public/releases):

- **Windows:** `aGoldenConverter.exe` (nothing to install).
- **Linux:** `aGoldenConverter.AppImage`: allow it to run as a program (`chmod +x`), then start it.

**Nothing is switched on at first.** Every switch in Settings starts off. The app checks for updates only when you ask (Settings → Check for updates), or each time it opens if you turn that on. A new version it finds is installed only when you press Update, unless you turn on **Install right away when I press Check for updates** (Settings → Updates, off at first).

The .exe and the AppImage run from any folder you put them in, and you can move them any time: what the app keeps is in
its own folder (see [Where it keeps things](#where-it-keeps-things)), never next to it.

## What it sends over the internet

By itself: nothing. **Internet** (Settings → AI/Internet) starts off: until you turn it on, **Get it**, WebDAV backups and the online AI choices don't go online. Nothing is loaded from the internet when it opens (the spell checker is off). Your files are
converted on your computer and never leave it.

- **Get it** (Windows, Internet on, only when you press it and say yes): asks that tool's release page (api.github.com, or
  download.documentfoundation.org for LibreOffice) for the newest version, then downloads that one file.
- **✨ Say what you want** (optional, AI starts at Off): your words, and each file's name, size, kind and what it can
  become, go to the AI you picked: `api.anthropic.com` (Claude, your key), `openrouter.ai` (OpenRouter, your key), the
  address you typed (Other service, your key) or `127.0.0.1:11434` (Ollama on this computer: nothing leaves it). Never
  the files themselves.
- **Backup to WebDAV / Nextcloud** (optional, off): each copy goes to the address you typed, with your user name and
  password, only while Internet is on.
- **Check for updates:** asks this repository's Releases page for the newest version.
- **Its website:** opens the tool's website in your browser, only when you click it.
- **The aGoldenHub card and bar** (Settings → aGoldenHub): the card shows one of the other public aGolden apps, with a link to
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Show the aGoldenHub bar at the bottom of the app** (off at first) adds a bar that goes through them. Both are
  plain links: nothing is loaded or sent until you click one.

## Where it keeps things

- **Windows:** everything the app keeps is in one folder of your own Windows account, `C:\Users\<you>\aGolden\aGoldenConverter`:
  `Settings` (its settings, LibreOffice's settings for the app, where the tools you chose are, your AI keys if you add any, encrypted, and `logs` with its own errors), `Files` (your converted files, unless you pick another folder) and, if the app needs a helper program, `bin` (checked against its
  SHA-256 before every start; nothing is run from a temporary folder). Only your account can open it, so each account
  on a shared PC has its own.
- **Linux:** the same, in `~/aGolden/aGoldenConverter`.
- **The .exe (or AppImage) can sit in any folder** and you can move it any time: nothing depends on where it is. It never
  moves by itself.
- **Coming from an earlier version:** its settings are moved here once from `%APPDATA%\aGoldenConverter` (Linux `~/.config/aGoldenConverter`);
  the old folder is removed only after the copy is checked. A files folder an earlier version used that still holds
  files keeps being used (nothing moves by itself).
- **Keys and passwords (your AI keys, and the WebDAV and Backup passwords) are kept encrypted:** on Windows with Windows' own protection for your account (DPAPI), on Linux in the
  system keyring (without a keyring: only while the app runs, so you enter it again next time).
  One an earlier version kept in plain text is encrypted the first time it's read.

**Settings → Change…** picks another folder; **Use the default** goes back. When you change it, the app asks whether to move what's already saved: nothing moves from a folder you picked (only from its own Files folder); anything else in that folder stays, and if there's nothing of its own, nothing is asked. Settings → **This app's folder** → **Open** shows where the app itself is.

## What it writes on your computer

While the app runs, it looks about twice a second for two small note files in its own `Settings` folder: `quit.txt`, left by [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) before it updates, uninstalls or closes the app, or by a second copy of this app when you choose its **Force close** (the open copy then quits the normal way), and `raise.txt`, left by aGoldenHub when you click the app there while it is already open (it comes to the front). The app deletes the note and reads nothing from it; it also deletes a leftover one when it starts. Nothing goes online.

The converted files in C:\Users\<you>\aGolden\aGoldenConverter\Files (Linux: ~/aGolden/aGoldenConverter/Files; or your chosen folder); while converting, a temporary folder of its
own, deleted when the file is done; LibreOffice's settings for the app, and the tools you chose with Choose a file…, in its `Settings` folder; pandoc, if you
get it, in the app's folder; tool downloads in a .downloads folder inside the shared aGolden tools folder (emptied after each one).

## ffmpeg

The app uses **ffmpeg** for videos, sound and many pictures, but doesn't come with it: you get it yourself, from its makers, under its own
licence (the GNU GPL).

- **Windows:** **Settings → Tools → Get it**. Only when you press it, and after saying which file, how big, and from
  where, it downloads the newest stable ffmpeg build from [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)
  (GitHub; that page shows how each build is made and from which sources), checks it against the SHA-256 GitHub
  gives for that file, and unpacks `ffmpeg.exe` and `ffprobe.exe` (with the build's licence) into the app's own
  folder. Nothing is installed in Windows. Unpacking uses Windows' own `tar.exe` (in `System32`); if that fails, Windows
  PowerShell's `Expand-Archive` is tried. Both are part of Windows, run hidden, and nothing more is sent over the
  internet. If neither works, the message says what each one answered and where the downloaded file is kept, so you
  can unpack it yourself and use **Choose a file…** (that message is in English only for now).
- ffmpeg from **Get it** is kept in one folder, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Other aGolden apps use the same folder, so ffmpeg you got in one of them is found by the others: get it once. It is looked in first, then the file you chose, the usual install folders and PATH.
- **Already have ffmpeg?** The app also finds it in its usual install folders, in the folders of winget, Chocolatey and
  Scoop, and on your PATH. Or press **Choose a file…** (Settings → Tools) to point at your copy (remembered on this
  device only; **Forget my choice** undoes it). It never looks in other apps' own folders.
- **Linux:** install it with your system's package manager (for example `sudo apt install ffmpeg`).

Until ffmpeg is there, the app says so.

The other tools (LibreOffice, pandoc, Calibre, Ghostscript, ImageMagick, 7-Zip) aren't part of the app: you install
them yourself, from their own makers, under their own licences.

## Pop-ups and command windows

Every question and message is the app's own pop-up, in its own look. A command window shows only in two cases, and an
in-app pop-up says so first, with what it does: while an update installs (**Update to v…**, **Force update**, or
**Install right away when I press Check for updates**: Windows' own command prompt waits for the app to close, puts the
new version in place of the old .exe, opens the app again and closes itself), and for **Reset the app** / **Uninstall**
in the Danger zone (it finishes the job once the app has closed).

**Force close** (offered when you open a second copy while one is already open): if the open copy runs as administrator and Windows refuses to close it, a pop-up says so and asks first. Only after **Yes** does the app start Windows PowerShell once, without a window, to ask Windows for administrator rights (Windows shows its own question) and close that copy; nothing else is run. **No** leaves everything as it is.

The **Quit …?** question (shown when **Ask before quitting** is on) has a **Don't ask again** box: ticking it and pressing **Quit** turns **Ask before quitting** off, and Settings turns it back on. No other pop-up has such a box; the Danger zone and anything that moves or deletes files ask every time.

## Checking it yourself


- **The code:** everything the app runs is in this repo (`desktop/` and `web/`).
- **Built by GitHub:** every release is made by GitHub Actions from this code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), on GitHub's own machines (Windows and Linux); nothing is uploaded by hand. Each release names the commit and links to the exact build.
- **Signed attestations:** GitHub signs a record of which build made each file. With the [GitHub CLI](https://cli.github.com):
  ```
  gh attestation verify aGoldenConverter.exe -R SirGoldenTaco/agoldenconverter-public
  gh attestation verify aGoldenConverter.AppImage -R SirGoldenTaco/agoldenconverter-public
  ```
- **SHA-256 and VirusTotal:** every release lists each file's SHA-256 and links its VirusTotal scan (about 70 antivirus engines).
- **No log server:** the app has no address to send logs or reports to.
- **Build it yourself:** fork the repo and run the *Build apps* workflow, or on your PC (Node.js 22):
  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Removing it

> ⚠️ **Reset the app** and **Uninstall** can't be undone: they delete its settings, your AI keys, its error log and the tools you pointed it to with Choose a file… **Files you saved stay** unless you tick the box below, and so do Backup's copies (`Backups`, and the places you picked): delete them yourself if you want them gone.

**From the app:** Settings → **Danger zone** (dark red, folded until you open it). Press a button 3 times, then the app
asks once more and shows exactly what goes and what stays; nothing happens unless you say Yes.

- **Reset the app** empties its `Settings` folder and opens it again.
- **Uninstall** removes its `Settings` and `bin`, its shortcuts and starting with Windows (Linux: at sign-in), then tells you
  where the .exe is (it is deleted too only when it sits inside the app's folder; otherwise delete it yourself).
  **Converted files stay**, unless you tick **Also delete my saved files (N files, X MB)** (unticked at first). A folder you
  picked yourself always stays. The app's folder goes only if nothing is left in it.

**By hand:**

**Windows:** Close it (also from the tray) and delete `aGoldenConverter.exe` wherever you put it, then `C:\Users\<you>\aGolden\aGoldenConverter`
(its `Files` folder holds what you saved: keep it if you want it). If you turned on *Start with Windows*, turn it off first. Tools you got with *Get it* are in `%LOCALAPPDATA%\aGolden tools` (other aGolden apps use them too: delete it only if none needs them).

**Linux:** Close it (also from the tray) and delete `aGoldenConverter.AppImage`, then `~/aGolden/aGoldenConverter`. If you turned on *Start when I sign in*,
turn it off first (or delete its file in `~/.config/autostart`). A key kept in your system keyring stays there until you remove
it with your desktop's keyring app. Tools are in `~/.local/share/aGolden tools`.

## What changed

See [CHANGELOG.md](CHANGELOG.md).

## Licence

MIT, see [LICENSE](LICENSE). The free tools it uses have their own licences (see above). A hobby project, provided as is, without warranty.
