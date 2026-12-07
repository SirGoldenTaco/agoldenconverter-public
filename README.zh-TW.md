<!-- source-sha256: 3ca944a221a47b1def690e9fc2aefd6f76af83c44c8ae5cd0d753c5520e40173 -->
> 本頁面為機器翻譯，可能有錯誤。以英文頁面為準：[README.md](README.md)

# aGoldenConverter

將一種檔案類型轉換為另一種，在您的電腦上完成。適用於 Windows 和 Linux。

選擇（或拖放）一個或多個檔案，選擇每個檔案應該轉換成什麼，然後按下 **轉換**。結果會儲存在
應用程式的 Files 資料夾中，C:\Users\<you>\aGolden\aGoldenConverter\Files（或您在設定中選擇的資料夾）。任何內容都不會上傳到任何地方。

| 類型 | 從 | 轉換為 | 需求 |
|---|---|---|---|
| 影片 | MP4, MKV, WebM, MOV, AVI, WMV, FLV, TS, 3GP… | MP4, MKV, WebM, MOV, AVI, GIF，或僅音訊 | ffmpeg |
| 音訊 | MP3, FLAC, WAV, AAC, M4A, OGG, Opus, WMA, AIFF… | MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF | ffmpeg |
| 圖片 | JPG, PNG, WebP, AVIF, HEIC, GIF, BMP, TIFF, ICO, SVG, PSD… | JPG, PNG, WebP, AVIF, GIF, BMP, TIFF, ICO, PDF | ImageMagick（ffmpeg 在沒有它的情況下也能處理常見的格式） |
| 文件 | DOCX, DOC, ODT, RTF, TXT, Markdown, HTML… | PDF, DOCX, DOC, ODT, RTF, TXT, HTML, Markdown, EPUB, AZW3, MOBI | LibreOffice, pandoc（Kindle：也需要 Calibre） |
| PDF | PDF | 較小的 PDF, DOCX, ODT, RTF, TXT, 頁面圖片, EPUB, AZW3, MOBI | Ghostscript, Calibre, LibreOffice |
| 試算表 | XLSX, XLS, ODS, CSV, TSV, JSON | XLSX, XLS, ODS, CSV, TSV, JSON, PDF, HTML | LibreOffice（CSV、TSV 和 JSON 互相轉換：無需額外工具） |
| 簡報 | PPTX, PPT, ODP… | PDF, PPTX, PPT, ODP, 投影片圖片 | LibreOffice（投影片圖片：也需要 Ghostscript） |
| 電子書 | EPUB, MOBI, AZW3, FB2, LIT, PDB, CBZ… | EPUB, AZW3, MOBI, PDF, DOCX, TXT, FB2, RTF | Calibre |
| 壓縮檔 | ZIP, 7Z, RAR, TAR, TAR.GZ, GZ, BZ2, XZ, CAB, ISO | ZIP, 7Z, TAR, TAR.GZ | 7-Zip |

該應用程式僅提供對每個檔案有意義的轉換。如果您的電腦上未安裝所需的工具，則會顯示
“(未安裝)”。

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 種語言：English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 和 繁體中文。除了 English 之外，所有語言都是使用本地 AI 模型翻譯，然後進行檢查：可能會有幾行文字仍然是英文，或讀起來略顯生硬。歡迎提供更正（開立 issue）。

應用程式會以您裝置的語言開啟（如果有的話），否則則以英文開啟。**Settings → Language** 可以隨時更改語言：這是一個可以摺疊的選單，包含搜尋框，每種語言都以其自身名稱顯示。所有文字都包含在應用程式本身中 (`web/lang/`)：沒有任何內容是在網路上翻譯或下載的。

## 特別感謝

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): 人腦、測試與想法
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人腦、測試與想法
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人腦、測試與想法
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人腦、測試與想法

## 預覽

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/converter-convert-dark.png"><img src="docs/screenshots/converter-convert-dark.png" width="420" alt="轉換"><a href="docs/screenshots/converter-convert-dark.png">轉換</a></a><br><b>Convert</b></td><td align="center" valign="top"><a href="docs/screenshots/converter-settings-dark.png"><img src="docs/screenshots/converter-settings-dark.png" width="420" alt="設定 (全部關閉，虛構路徑)"><a href="docs/screenshots/converter-settings-dark.png">設定 (全部關閉，虛構路徑)</a></a><br><b>Settings (everything off, made-up paths)</b></td></tr>
</table>

<sub>螢幕截圖是使用此程式碼製作的應用程式介面 (其名稱旁邊的 *Web* 標籤是截圖時所處的預覽模式)。 顯示的路徑是虛構的 (`C:\Users\You\…`)。</sub>

## 初次啟動

您第一次開啟 (以及更新後的一次)，一個簡短的 **開始設定** 會逐一瀏覽每個設定。除非您更改，否則不會有任何變更；**跳過開始設定** 會保持所有設定不變，而「設定 → 開始設定 → **再次執行開始設定**」會再次顯示它。**退出前詢問** (設定，關閉) 會先提示您再關閉視窗。

## 工具

**Settings → Tools** 列出每個免費工具，無論它是否在您的電腦上找到，以及它的用途。

- **Windows:** 如果未找到工具，則會出現一個 **取得它** 按鈕。只有在按下它之後，並且在說明了檔案名稱、大小和來源之後，才會下載該工具的官方檔案：來自 [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds) 的 ffmpeg、pandoc、7-Zip、Ghostscript、ImageMagick 和 Calibre，來自它們各自的 GitHub 發布版本，LibreOffice 來自 The Document Foundation 的下載伺服器 (download.documentfoundation.org)。檔案會先進行檢查：與 GitHub 提供的 SHA-256 進行比對，或 (LibreOffice) 來自 The Document Foundation 的簽名。然後會開啟它自己的安裝程式 (ffmpeg 和 pandoc 會解壓縮到共享的 aGolden 工具資料夾中，詳見下方)。下載會進入共享 aGolden 工具資料夾內的一個 .downloads 資料夾，每次下載後都會清空。
- 使用 **取得它** 取得的工具會保存在一個資料夾中，`%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`)。其他 aGolden 應用程式使用相同的資料夾，因此您在其中一個應用程式中取得的工具，其他應用程式也可以找到：只需取得一次。它會先在該資料夾中尋找，然後是您選擇的檔案、通常的安裝資料夾和 PATH。
- **Linux:** 清單顯示安裝缺失工具的命令 (例如 `sudo apt install libreoffice`)。
- 每個工具也都有一個 **它的網站** 按鈕。
- 已經在其他地方有工具了嗎？該應用程式也會在它的標準安裝資料夾中找到它 (先搜尋最新版本)，在 winget、Chocolatey 和 Scoop 的資料夾中，以及在您的 PATH 中。或者，按下 **選擇檔案…** 指向您的副本 (僅在此裝置上記憶；**忘記我的選擇** 會撤銷它)。它永遠不會在其他應用程式的資料夾中尋找。如果檔案的工具缺失，其卡片上會說明 (例如 "需要 Calibre：Settings → Tools")。 🚀

## Install

從 [Releases](https://github.com/SirGoldenTaco/agoldenconverter-public/releases) 下載最新檔案：

- **Windows:** `aGoldenConverter.exe` (無需安裝)。
- **Linux:** `aGoldenConverter.AppImage`：允許它作為程式執行（`chmod +x`），然後啟動它。

**一開始沒有任何功能啟用。** 設定中的每個開關預設都是關閉的。應用程式僅在您要求時（設定 → 檢查更新），或如果您開啟該選項，則每次開啟時檢查更新。它找到的新版本僅在您按下「更新」時安裝，除非您開啟 **按下「檢查更新」時立即安裝**（設定 → 更新，預設關閉）。

.exe 和 AppImage 可以從您放置的任何資料夾執行，並且您可以隨時移動它們：應用程式儲存的內容在其自己的資料夾中（請參閱 [Where it keeps things](#where-it-keeps-things)），永遠不會與其放在一起。

## 它透過網路傳送的內容

本身：什麼都不傳送。它開啟時不會從網路載入任何內容（拼寫檢查器已關閉）。您的檔案會在您的電腦上轉換，永遠不會離開您的電腦。

- **取得最新版本**（Windows，僅在您按下並確認時）：會向該工具的發布頁面（api.github.com，或 LibreOffice 的 download.documentfoundation.org）要求最新的版本，然後下載該檔案。
- **✨ 說出您想要的**（可選，預設關閉：設定 → Claude，使用您自己的 Claude API 金鑰）：您的文字，以及每個檔案的名稱、大小、類型和可轉換的格式，會使用您的金鑰傳送到 Anthropic 的 API。永遠不會傳送檔案本身。您需要向 Anthropic 付費。
- **AI 會在您需要時才出現。** 設定 → **顯示 AI 功能** 預設關閉：直到您開啟它，應用程式中任何地方都不會顯示 AI 相關內容，所有 AI 設定都已關閉，且任何內容都不會傳送到 AI。
- **檢查更新：** 向此儲存庫的發布頁面要求最新的版本。
- **其網站：** 在您的瀏覽器中開啟該工具的網站，僅在您點擊時。
- **aGoldenHub 卡片和欄位**（設定 → aGoldenHub）：卡片會顯示其他公開的 aGolden 應用程式，並連結至 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)；**在應用程式底部顯示 aGoldenHub 欄位**（預設關閉）會新增一個瀏覽這些應用程式的欄位。兩者都是純連結：在您點擊其中一個連結之前，不會載入或傳送任何內容。

## 檔案儲存位置

- **Windows:** 應用程式的所有資料都儲存在您 Windows 帳戶中的一個資料夾中，`C:\Users\<you>\aGolden\aGoldenConverter`：
  `Settings`（其設定、LibreOffice 的設定、您選擇的工具、如果您新增的 Claude API 金鑰）、`Files`（您的轉換檔案，除非您選擇另一個資料夾），以及如果應用程式需要輔助程式，`bin`（每次啟動前都會檢查其 SHA-256；不會從臨時資料夾執行任何程式）。只有您的帳戶可以開啟它，因此共享電腦上的每個帳戶都有自己的資料夾。
- **Linux:** 與 Windows 相同，位於 `~/aGolden/aGoldenConverter`。
- **.exe（或 AppImage）可以放在任何資料夾中**，您可以隨時移動它：不取決於它的位置。它永遠不會
  自行移動。
- **從舊版本升級：** 其設定會從 `%APPDATA%\aGoldenConverter`（Linux `~/.config/aGoldenConverter`）移至此處；
  只有在複製檢查完成後才會移除舊資料夾。舊版本使用的仍包含檔案的檔案資料夾會繼續使用（不會自行移動任何檔案）。
- **金鑰（您的 Claude API 金鑰）會加密儲存：** 在 Windows 上使用 Windows 對您帳戶的保護（DPAPI），在 Linux 上則儲存在
  系統金鑰環中（沒有金鑰環：僅在應用程式執行期間，因此下次您需要重新輸入）。
  舊版本以純文字儲存的金鑰會在第一次讀取時加密。

**設定 → 變更…** 可以選擇另一個資料夾；**使用預設值** 會回到預設設定。當您變更時，應用程式會詢問是否要移動已儲存的內容：不會從您選擇的資料夾移動任何內容（僅從其自己的 Files 資料夾移動）；該資料夾中的任何其他內容都會保留，如果沒有自己的內容，則不會詢問任何問題。設定 → **本應用程式的資料夾** → **開啟** 會顯示應用程式本身的位置。

## 它在您的電腦上寫入的內容

在應用程式執行期間，它大約每秒檢查其 `Settings` 資料夾中的兩個小筆記檔案兩次：`quit.txt`，由 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 在更新、解除安裝或關閉應用程式之前留下，或當您選擇其 **強制關閉** 時由此應用程式的第二個副本留下（開啟的副本然後正常退出），以及 `raise.txt`，由 aGoldenHub 在您點擊應用程式時留下，而該應用程式已經開啟（它會移到前景）。該應用程式會刪除筆記且不從中讀取任何內容；它也會在啟動時刪除剩餘的筆記。沒有任何資料會傳送到線上。

轉換後的檔案位於 C:\Users\<you>\aGolden\aGoldenConverter\Files（Linux：~/aGolden/aGoldenConverter/Files；或您選擇的資料夾）；在轉換期間，它會建立一個屬於自己的臨時資料夾，在檔案完成後刪除；LibreOffice 的應用程式設定，以及您使用「選擇檔案…」選擇的工具，位於其 `Settings` 資料夾中；pandoc（如果您取得），位於應用程式資料夾中；工具下載位於共享 aGolden 工具資料夾內的一個 .downloads 資料夾中（每次下載後清空）。

## ffmpeg

這個應用程式使用 **ffmpeg** 來處理影片、聲音和許多圖片，但並未隨附：您需要自行從其原始開發者處取得，並遵循其授權條款（GNU GPL）。

- **Windows：** **設定 → 工具 → 取得**。只有在按下此按鈕後，並且在您指定檔案名稱、大小和來源後，它才會從 [BtbN 的 FFmpeg 建置](https://github.com/BtbN/FFmpeg-Builds) (GitHub；該頁面顯示每個建置是如何製作以及來自哪些來源) 下載最新的穩定 ffmpeg 建置，並使用 GitHub 提供的 SHA-256 檢查碼驗證該檔案，然後將 `ffmpeg.exe` 和 `ffprobe.exe`（連同建置的授權條款）解壓縮到應用程式自己的資料夾中。不會在 Windows 上安裝任何東西。解壓縮使用 Windows 內建的 `tar.exe`（位於 `System32`）；如果失敗，則會嘗試使用 Windows PowerShell 的 `Expand-Archive`。兩者都是 Windows 的一部分，以隱藏方式執行，且不會透過網路傳送任何其他資料。如果兩者都無法運作，訊息會顯示每個程式的回應以及下載檔案的儲存位置，以便您自行解壓縮並使用 **選擇檔案…**（目前此訊息僅為英文）。
- 從 **取得** 取得的 ffmpeg 會儲存在一個資料夾中，即 `%LOCALAPPDATA%\aGolden tools`（Linux：`~/.local/share/aGolden tools`）。其他 aGolden 應用程式使用相同的資料夾，因此您在其中一個應用程式中取得的 ffmpeg 會被其他應用程式找到：只需取得一次即可。它會先搜尋此資料夾，然後搜尋您選擇的檔案、標準安裝資料夾和 PATH。
- **已經有 ffmpeg 了嗎？** 應用程式也會在標準安裝資料夾、winget、Chocolatey 和 Scoop 的資料夾以及您的 PATH 中尋找它。或者，您可以按下 **選擇檔案…**（設定 → 工具）來指向您的副本（僅在此裝置上記憶；**忘記我的選擇** 會取消它）。它永遠不會搜尋其他應用程式的資料夾。
- **Linux：** 使用您的系統套件管理器安裝它（例如 `sudo apt install ffmpeg`）。

在 ffmpeg 出現之前，應用程式會提示您。

其他工具（LibreOffice、pandoc、Calibre、Ghostscript、ImageMagick、7-Zip）並非應用程式的一部分：您需要自行從其原始開發者處安裝它們，並遵循其授權條款。

## 彈出視窗和命令視窗

每個問題和訊息都是應用程式自己的彈出視窗，具有獨特的外觀。 命令視窗僅在兩種情況下顯示，並且應用程式內彈出視窗會先告知其作用：在更新安裝時（**更新至 v…**、**強制更新** 或 **按下「檢查更新」時立即安裝**：Windows 自己的命令提示字元會等待應用程式關閉，將新版本放置在舊 .exe 檔案的位置，重新開啟應用程式並自行關閉），以及在「危險區域」中進行 **重置應用程式** / **解除安裝** 操作（在應用程式關閉後完成任務）。

**強制關閉**（當您開啟第二個副本時，而第一個副本已開啟時提供）：如果開啟的副本以系統管理員身分執行，且 Windows 拒絕關閉它，則會顯示一個彈出視窗並先詢問。 只有在按下 **是** 之後，應用程式才會一次性啟動 Windows PowerShell，且不顯示視窗，以向 Windows 請求系統管理員權限（Windows 會顯示自己的問題）並關閉該副本；不會執行任何其他操作。 **否** 將保持所有內容不變。

**確認退出…?** 提示（當 **退出前詢問** 已開啟時）有一個 **不再詢問** 核取方塊：勾選它並按下 **退出** 會關閉 **退出前詢問**，而「設定」會將其重新開啟。 沒有其他彈出視窗具有此核取方塊；「危險區域」以及任何移動或刪除檔案的操作都會每次詢問。

## 親自驗證

- **程式碼：** 應用程式執行的所有內容都位於此儲存庫中 (`desktop/` 和 `web/`)。
- **由 GitHub 建置：** 每個版本都是由 GitHub Actions 從此程式碼 ([`.github/workflows/build.yml`](.github/workflows/build.yml)) 建置而成，在 GitHub 自己的機器上 (Windows 和 Linux)；沒有任何手動上傳。每個版本都會命名提交並連結到確切的建置。
- **簽署證明：** GitHub 會簽署記錄，指出哪個建置產生了每個檔案。使用 [GitHub CLI](https://cli.github.com)：

  ```
  gh attestation verify aGoldenConverter.exe -R SirGoldenTaco/agoldenconverter-public
  gh attestation verify aGoldenConverter.AppImage -R SirGoldenTaco/agoldenconverter-public
  ```

- **SHA-256 和 VirusTotal：** 每次發布都會列出每個文件的 SHA-256 雜湊值，並鏈接到其 VirusTotal 掃描結果（約 70 種防病毒引擎）。
- **沒有日誌伺服器：** 此應用程式沒有任何地址可以發送日誌或報告。
- **自行構建：** 分支此倉庫並運行 *構建應用程式* 工作流程，或在您的電腦上（Node.js 22）：

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## 移除它

> ⚠️ **重置應用程式** 和 **解除安裝** 無法撤銷：它們會刪除設定、您的 Claude API 金鑰以及您使用「選擇檔案…」指向的工具。**您儲存的檔案會保留**，除非您勾選下方方塊。

**從應用程式中：** 設定 → **危險區域**（深紅色，摺疊直到您展開它）。按下按鈕 3 次，然後應用程式會再次詢問並顯示哪些內容會被刪除以及哪些內容會保留；除非您說「是」，否則不會發生任何情況。

- **重置應用程式** 會清空其 `Settings` 資料夾並重新開啟它。
- **解除安裝** 會移除其 `Settings` 和 `bin`、其捷徑以及與 Windows 一起啟動（Linux：登入時），然後會告訴您
  `.exe` 檔案的位置（只有當它位於應用程式資料夾內時才會被刪除；否則請自行刪除）。
  **轉換後的檔案會保留**，除非您勾選 **同時刪除我儲存的檔案 (N 個檔案，X MB)**（預設未勾選）。您自己選擇的資料夾會一直保留。應用程式的資料夾只有在其中沒有任何內容時才會被刪除。

**手動移除：**

**Windows：** 關閉它（包括從工作列通知區域），然後刪除您放置的 `aGoldenConverter.exe`，以及 `C:\Users\<您>\aGolden\aGoldenConverter`
（其 `Files` 資料夾包含您儲存的內容：如果您想要保留，請保留它）。如果您開啟了 *開機時自動啟動*，請先關閉它。您使用 *取得它* 取得的工具位於 `%LOCALAPPDATA%\aGolden tools`（其他 aGolden 應用程式也使用它們：只有在沒有任何應用程式需要它們時才刪除它）。

**Linux：** 關閉它（包括從工作列通知區域），然後刪除 `aGoldenConverter.AppImage`，以及 `~/aGolden/aGoldenConverter`。如果您開啟了 *登入時自動啟動*，
請先關閉它（或刪除其位於 `~/.config/autostart` 中的檔案）。儲存在系統金鑰圈中的金鑰將保留在那裡，直到您使用桌面金鑰圈應用程式刪除它。工具位於 `~/.local/share/aGolden tools`。

## 變更內容

請參閱 [CHANGELOG.md](CHANGELOG.md)。

## 授權

MIT，請參閱 [LICENSE](LICENSE)。它使用的免費工具具有自己的授權（請參閱上方）。一個愛好專案，按原樣提供，不提供任何保固。
