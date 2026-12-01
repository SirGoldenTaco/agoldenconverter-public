# aGoldenConverter

Turns a file of one type into another, on your own computer. For Windows and Linux.

Pick (or drop) one or many files, choose what each should become, and press **Convert**. The results go into
the app's Files folder, C:\Users\<you>\aGolden\aGoldenConverter\Files (or the folder you choose in Settings). Nothing is uploaded anywhere.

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

## What it sends over the internet

By itself: nothing. Nothing is loaded from the internet when it opens (the spell checker is off). Your files are
converted on your computer and never leave it.

- **Get it** (Windows, only when you press it and say yes): asks that tool's release page (api.github.com, or
  download.documentfoundation.org for LibreOffice) for the newest version, then downloads that one file.
- **✨ Say what you want** (optional, off: Settings → Claude, with your own Claude API key): your words, and each file's
  name, size, kind and what it can become, go to Anthropic's API with your key. Never the files themselves. You pay
  Anthropic for it.
- **Check for updates:** asks this repository's Releases page for the newest version.
- **Its website:** opens the tool's website in your browser, only when you click it.

## Where your files go

Your converted files go in your own Windows account's folder, `C:\Users\<you>\aGolden\aGoldenConverter\Files` (Linux: `~/aGolden/aGoldenConverter/Files`), made when the first one is saved. Only your account can open it, so each account on a shared PC has its own. A folder an earlier version used that still holds files keeps being used (nothing moves by itself). **Settings → Change…** picks another folder; **Use the default** goes back. When you change it, the app asks whether to move what's already saved: nothing moves from a folder you picked (only from its own Files folder); anything else in that folder stays, and if there's nothing of its own, nothing is asked. Settings → **This app's folder** → **Open** shows where the app itself is.

## What it writes on your computer

The converted files in C:\Users\<you>\aGolden\aGoldenConverter\Files (Linux: ~/aGolden/aGoldenConverter/Files; or your chosen folder); while converting, a temporary folder of its
own, deleted when the file is done; LibreOffice's settings for the app, and the tools you chose with Choose a file…, in the app's own settings folder; pandoc, if you
get it, in the app's folder; tool downloads in a .downloads folder inside the shared aGolden tools folder (emptied after each one).

## ffmpeg

The app uses **ffmpeg** for videos, sound and many pictures, but doesn't come with it: you get it yourself, from its makers, under its own
licence (the GNU GPL).

- **Windows:** **Settings → Tools → Get it**. Only when you press it, and after saying which file, how big, and from
  where, it downloads the newest stable ffmpeg build from [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)
  (GitHub; that page shows how each build is made and from which sources), checks it against the SHA-256 GitHub
  gives for that file, and unpacks `ffmpeg.exe` and `ffprobe.exe` (with the build's licence) into the app's own
  folder. Nothing is installed in Windows.
- ffmpeg from **Get it** is kept in one folder, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Other aGolden apps use the same folder, so ffmpeg you got in one of them is found by the others: get it once. It is looked in first, then the file you chose, the usual install folders and PATH.
- **Already have ffmpeg?** The app also finds it in its usual install folders, in the folders of winget, Chocolatey and
  Scoop, and on your PATH. Or press **Choose a file…** (Settings → Tools) to point at your copy (remembered on this
  device only; **Forget my choice** undoes it). It never looks in other apps' own folders.
- **Linux:** install it with your system's package manager (for example `sudo apt install ffmpeg`).

Until ffmpeg is there, the app says so.

The other tools (LibreOffice, pandoc, Calibre, Ghostscript, ImageMagick, 7-Zip) aren't part of the app: you install
them yourself, from their own makers, under their own licences.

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

> ⚠️ **Reset the app** and **Uninstall and delete its settings** can't be undone: they delete its settings and the tools you pointed it to with Choose a file… (converted files stay). Plain **Uninstall** keeps them, so you get them back if you install the app again.

**From the app:** Settings → **Danger zone** (dark red, folded until you open it). Press a button 3 times, then the app asks once more and shows what will be deleted; nothing happens unless you say Yes. **Reset the app** deletes its settings and opens it again; **Uninstall** removes the app's own file (or, in an unzipped copy, only the files on its own list that are still exactly as built: same name, size and SHA-256), its Start menu shortcuts and starting with Windows; **Uninstall and delete its settings** does both. Folders go only if nothing else is left in them. One plain, visible command window does what only works once the app has closed. Files you saved with it always stay.

**By hand:**

**Windows:** Close it (also from the tray) and delete `aGoldenConverter.exe`, then `%APPDATA%\aGoldenConverter` and, if you want, your files in `C:\Users\<you>\aGolden\aGoldenConverter\Files`. Tools you got with *Get it* are in `%LOCALAPPDATA%\aGolden tools` (other aGolden apps use them too: delete it only if none needs them). If you turned on *Start with Windows*, turn it off first.

**Linux:** Close it and delete `aGoldenConverter.AppImage`, then `~/.config/aGoldenConverter` and, if you want, `~/.local/share/aGolden tools`.

## What changed

See [CHANGELOG.md](CHANGELOG.md).

## Licence

MIT, see [LICENSE](LICENSE). The free tools it uses have their own licences (see above). A hobby project, provided as is, without warranty.
