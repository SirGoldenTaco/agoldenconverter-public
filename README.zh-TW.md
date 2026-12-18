<!-- source-sha256: 917d02709084124545f97f16140956c352e169a9227e63de651803649410a14c -->
> 本頁面為機器翻譯，可能有錯誤。以英文頁面為準：[README.md](README.md)

# aGoldenConverter

將一種類型的檔案轉換為另一種類型，全部在您的電腦上完成。支援 Windows 和 Linux。

選擇（或拖放）一個或多個檔案，指定每個檔案要轉換成的格式，然後按下 **Convert**。轉換結果會儲存在應用程式的 Files 資料夾中，路徑為 C:\Users\<you>\aGolden\aGoldenConverter\Files（或您在設定中選擇的資料夾）。不會將任何內容上傳到任何地方。

Convert 畫面是一側為清單、另一側為選項的佈局。每個檔案佔一行：顯示其名稱、大小、轉換目標、轉換方式（例如「品質 85，最大 1920 px」）以及其狀態，該行還包含相關按鈕（Convert、Cancel、Open、Show in folder、Again）；清單下方的空白區域即為拖放區。**Presets for all** 可一鍵設定選項（最佳匹配、Discord 10 MB 以下、電子郵件 25 MB 以下、網頁用小尺寸、保留品質）；選項會保持開啟狀態並顯示在右側的 **Fine-tune** 下方，在您按下 Convert 之前不會開始任何轉換。

| 類型 | 來源 | 目標 | 需求 |
|---|---|---|---|
| 影片 | MP4, MKV, WebM, MOV, AVI, WMV, FLV, TS, 3GP… | MP4, MKV, WebM, MOV, AVI, GIF, 或僅音訊 | ffmpeg |
| 音訊 | MP3, FLAC, WAV, AAC, M4A, OGG, Opus, WMA, AIFF… | MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF | ffmpeg |
| 圖片 | JPG, PNG, WebP, AVIF, HEIC, GIF, BMP, TIFF, ICO, SVG, PSD… | JPG, PNG, WebP, AVIF, GIF, BMP, TIFF, ICO, PDF | ImageMagick (ffmpeg 可處理常見格式，無需此工具) |
| 文件 | DOCX, DOC, ODT, RTF, TXT, Markdown, HTML… | PDF, DOCX, DOC, ODT, RTF, TXT, HTML, Markdown, EPUB, AZW3, MOBI | LibreOffice, pandoc (Kindle: 另需 Calibre) |
| PDF | PDF | 較小的 PDF, DOCX, ODT, RTF, TXT, 頁面圖片, EPUB, AZW3, MOBI | Ghostscript, Calibre, LibreOffice |
| 試算表 | XLSX, XLS, ODS, CSV, TSV, JSON | XLSX, XLS, ODS, CSV, TSV, JSON, PDF, HTML | LibreOffice (CSV, TSV 和 JSON 之間互轉：無需額外工具) |
| 簡報 | PPTX, PPT, ODP… | PDF, PPTX, PPT, ODP, 投影片圖片 | LibreOffice (投影片圖片: 另需 Ghostscript) |
| 電子書 | EPUB, MOBI, AZW3, FB2, LIT, PDB, CBZ… | EPUB, AZW3, MOBI, PDF, DOCX, TXT, FB2, RTF | Calibre |
| 壓縮檔 | ZIP, 7Z, RAR, TAR, TAR.GZ, GZ, BZ2, XZ, CAB, ISO | ZIP, 7Z, TAR, TAR.GZ | 7-Zip |

應用程式僅提供對每個檔案有意義的轉換選項。如果某個檔案所需的工具未安裝在您的電腦上，會顯示「(not installed)」。

- **網路功能預設為關閉。** 設定 → AI/網路 → **網路** 在您第一次開啟應用程式時為關閉狀態：**取得**（設定 → 工具）在您開啟它之前不會下載任何內容。再次關閉它時，會先列出所有將被停止的項目。不受此功能影響的項目：*檢查更新*（其自身在更新設定下的開關）。
- **AI 預設為關閉。** 設定 → AI/網路 → **誰來回答 ✨** 預設為 **關閉**：✨ 方塊不可見，且不會有任何內容傳送給 AI。選項包括：**Claude**（使用您自己的 Claude API 金鑰）、**OpenRouter**（使用您自己的 OpenRouter 金鑰；可選擇免費或付費模型）、**其他服務**（輸入任何 OpenAI 相容的位址和金鑰）以及 **本機電腦 (Ollama)**（位於此電腦上的模型：資料不會離開此電腦）。當網路關閉時，只有 Ollama 可以回答。
- **備份（選填，預設關閉）：** 設定旁邊的儲存圖示。應用程式設定的副本（您的金鑰僅存在於以密碼鎖定的副本中）會傳送至您選擇的位置：**資料夾**（OneDrive、Google Drive 或 Dropbox 資料夾也可使用）、**USB 隨身碟**（插入時進行複製）或 **WebDAV / Nextcloud**（輸入位址；僅在網路開啟時可用）。**每次變更**、**每天一次** 或 **僅在我按下時**；每個位置會保留最近 10 份副本，且每份副本也會保留在 `C:\Users\<you>\aGolden\aGoldenConverter\Backups` 中。**以密碼鎖定**：副本會經過加密（AES-256-GCM，使用由您的密碼透過 scrypt 產生的金鑰）；密碼無法恢復。**比較** 會顯示副本將帶來的變更，**還原** 則會恢復該副本（會先建立目前狀態的副本）。每份副本會使用一個隨機生成的標籤（例如 *PC 4F2A*）來標識裝置，絕不使用您的電腦名稱。
- **設定 → 記錄：** 應用程式僅在此電腦上保留一份簡短的自身錯誤清單（`Settings\logs\errors.txt`，最大 512 KB，保留一份較舊的檔案；重設會清空它）。不會傳送任何內容。**匯出我的記錄** 會先移除個人詳細資訊（您的使用者名稱、此電腦的名稱、您的主資料夾、電子郵件和網路位址、金鑰）後儲存副本，並在您儲存前顯示該副本。
- **寬視窗中的設定：** 每個群組都是一張卡片，排列為 2 或 3 欄，頂部有一個搜尋框（也能找到近似匹配），底部橫跨更新和危險區。**應用程式位置** 會顯示 .exe（AppImage），並提供 **顯示** 和 **移動…** 選項。
- **觸控螢幕：** 向左或向右滑動以切換分頁。按下圖片預覽會開啟更大的視圖。

## 語言

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 種語言：English、Français、Español、Deutsch、Português (Brasil)、Italiano、Nederlands、Polski、Русский、Українська、Türkçe、日本語、한국어、简体中文 和 繁體中文。除 English 外的所有語言均使用本地 AI 模型進行翻譯，並經過檢查：少數行可能仍保留為 English，或讀起來略顯生硬。歡迎提出修正建議（開啟一個 issue）。

應用程式會以您裝置的語言開啟（若該語言可用），否則則以英文開啟。**設定 → 語言** 隨時可變更：這是一個可摺疊的選單，內含搜尋框，每種語言皆以其自身名稱顯示。所有文字皆位於應用程式內部（`web/lang/`）：不會進行線上翻譯，也不會下載任何內容。

## 特別感謝

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): 人類大腦、測試與想法
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人類大腦、測試與想法
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人類大腦、測試與想法
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人類大腦、測試與想法

## 預覽

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/converter-convert-dark.png"><img src="docs/screenshots/converter-convert-dark.png" width="420" alt="轉換"></a><br><b>轉換</b></td><td align="center" valign="top"><a href="docs/screenshots/converter-settings-dark.png"><img src="docs/screenshots/converter-settings-dark.png" width="420" alt="設定（全部關閉，虛構路徑）"></a><br><b>設定（全部關閉，虛構路徑）</b></td></tr>
</table>

<sub>以下截圖為使用此程式碼所製作的應用程式自身介面（其名稱旁的小字 *Web* 標籤為拍攝時所使用的預覽模式）。截圖中顯示的路徑為虛構內容（`C:\Users\You\…`）。</sub>

## 首次啟動

第一次開啟時（以及更新後一次），簡短的**開始設定**會逐一引導您檢視每個設定項目，一次顯示一個畫面。除非您進行變更，否則不會有任何改變；**略過開始設定**會保持所有設定不變，而「設定 → 開始設定 → **再次執行開始設定**」則會再次顯示該流程。**結束前詢問**（位於設定中，預設為關閉）會讓關閉按鈕（X）和「結束」選項在執行前先進行詢問。

## 工具

**設定 → 工具** 會列出每個免費工具、您的電腦上是否找到該工具，以及其用途。

- **Windows：** 未找到的工具會有一個 **取得** 按鈕。只有當您按下它，並且在說明檔案名稱、大小及來源後，才會下載該工具的官方檔案：ffmpeg 來自 [BtbN 的 FFmpeg 建置](https://github.com/BtbN/FFmpeg-Builds)，pandoc、7-Zip、Ghostscript、ImageMagick 和 Calibre 來自它們各自的 GitHub 發布頁面，LibreOffice 來自 The Document Foundation 的下載伺服器 (download.documentfoundation.org)。檔案會先進行檢查：與 GitHub 提供的 SHA-256 值比對，或（針對 LibreOffice）與 The Document Foundation 的簽名比對。接著會開啟其自身的安裝程式（ffmpeg 和 pandoc 則會解壓縮到共用的 aGolden 工具資料夾中，請見下文）。下載的檔案會放入共用 aGolden 工具資料夾內的 .downloads 資料夾，並在每次下載後清空。
- 透過 **取得** 獲得的工具會儲存在同一個資料夾中，`%LOCALAPPDATA%\aGolden tools`（Linux：`~/.local/share/aGolden tools`）。其他 aGolden 應用程式使用相同的資料夾，因此您在其中一個應用程式中取得的工具，其他應用程式也能找到：只需取得一次。系統會優先在此資料夾中搜尋，然後是您選擇的檔案、標準安裝資料夾以及 PATH。
- **Linux：** 清單會顯示安裝缺失工具的指令（例如 `sudo apt install libreoffice`）。
- 每個工具還有一個 **其網站** 按鈕。
- 已經在其他地方擁有某個工具嗎？應用程式也會在其標準安裝資料夾（優先最新版本）、winget、Chocolatey 和 Scoop 的資料夾，以及您的 PATH 中尋找它。或者按下 **選擇檔案…** 指向您的副本（僅在此裝置上記住；**忘記我的選擇** 可取消此設定）。它絕不會在其他應用程式自身的資料夾中搜尋。如果某個工具缺失，其卡片上會如此顯示（例如「需要 Calibre：設定 → 工具」）。

## 安裝

從 [Releases](https://github.com/SirGoldenTaco/agoldenconverter-public/releases) 下載最新的檔案：

- **Windows：** `aGoldenConverter.exe`（無需安裝）。
- **Linux：** `aGoldenConverter.AppImage`：允許其作為程式執行（`chmod +x`），然後啟動它。

**初始狀態下所有功能均未開啟。** 設定中的每個開關預設皆為關閉。應用程式僅在您要求時（設定 → 檢查更新）才會檢查更新，或者在您開啟該選項後，每次開啟應用程式時都會檢查。找到的新版本僅在您按下「更新」時才會安裝，除非您開啟 **按下「檢查更新」時立即安裝**（設定 → 更新，預設為關閉）。

.exe 和 AppImage 可從您放置它們的任何資料夾執行，且您可以隨時移動它們：應用程式保留的資料位於
其專屬資料夾中（請參閱 [資料存放位置](#where-it-keeps-things)），絕不會存放在其旁邊。

## 它透過網路傳送什麼

預設狀態：無。**網路**（設定 → AI/網路）初始為關閉：在您開啟之前，**取得**、WebDAV 備份以及線上 AI 選項都不會連線到網路。開啟時不會從網路載入任何內容（拼字檢查器為關閉狀態）。您的檔案會在您的電腦上轉換，且絕不會離開您的電腦。

- **取得**（Windows、網路開啟、僅在您按下並確認時）：向該工具的發布頁面（api.github.com，或 LibreOffice 的 download.documentfoundation.org）查詢最新版本，然後下載該單一檔案。
- **✨ 說出您的需求**（選填，AI 初始為關閉）：您的文字，以及每個檔案的名稱、大小、類型和可轉換成的格式，會傳送至您選擇的 AI：`api.anthropic.com`（Claude，使用您的金鑰）、`openrouter.ai`（OpenRouter，使用您的金鑰）、您輸入的地址（其他服務，使用您的金鑰）或 `127.0.0.1:11434`（本機電腦上的 Ollama：無任何內容離開本機）。絕不會傳送檔案本身。
- **備份至 WebDAV / Nextcloud**（選填，關閉）：每個備份副本會傳送至您輸入的地址，並附上您的使用者名稱和密碼，僅在網路開啟時進行。
- **檢查更新：** 向此儲存庫的 Releases 頁面查詢最新版本。
- **其網站：** 僅在您點擊時，才會在您的瀏覽器中開啟該工具的網站。
- **aGoldenHub 卡片與列**（設定 → aGoldenHub）：卡片會顯示其他公開的 aGolden 應用程式之一，並包含指向 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 的連結；**在應用程式底部顯示 aGoldenHub 列**（初始為關閉）會新增一個可瀏覽這些應用程式的列。兩者皆為純連結：在您點擊其中一個之前，不會載入或傳送任何內容。

## 資料存放位置

- **Windows：** 應用程式保留的所有內容都位於您 Windows 帳戶中的單一資料夾內：`C:\Users\<you>\aGolden\aGoldenConverter`：
  `Settings`（其設定、應用程式使用的 LibreOffice 設定、您所選擇的工具位置、如果您新增任何 AI 金鑰則會加密儲存，以及包含其自身錯誤的 `logs`）、`Files`（您轉換後的檔案，除非您選擇其他資料夾），以及如果應用程式需要輔助程式，則為 `bin`（每次啟動前都會針對其
  SHA-256 進行驗證；不會從任何暫存資料夾執行任何內容）。只有您的帳戶可以開啟它，因此共用電腦上的每個帳戶都有各自的資料夾。
- **Linux：** 相同，位於 `~/aGolden/aGoldenConverter`。
- **.exe（或 AppImage）可以放在任何資料夾中**，您可以隨時移動它：沒有任何內容依賴其位置。它從不會自行移動。
- **來自較早版本：** 其設定會從 `%APPDATA%\aGoldenConverter`（Linux 為 `~/.config/aGoldenConverter`）一次性移動到此處；
  只有在複製經過檢查後，才會移除舊資料夾。如果較早版本使用且仍包含檔案的檔案資料夾，將繼續被使用（沒有任何內容會自行移動）。
- **金鑰和密碼（您的 AI 金鑰，以及 WebDAV 和備份密碼）會以加密方式儲存：** 在 Windows 上使用 Windows 自身針對您帳戶的保護機制（DPAPI），在 Linux 上則使用系統金鑰環（若無金鑰環：僅在應用程式運行期間有效，因此下次您需要重新輸入）。
  任何較早版本以純文字儲存的內容，會在首次讀取時進行加密。

**設定 → 變更…** 可選擇另一個資料夾；**使用預設值** 會返回預設設定。當您變更時，應用程式會詢問是否要移動已儲存的內容：不會從您選擇的資料夾移動任何內容（僅從其自身的 Files 資料夾移動）；該資料夾中的其他任何內容都會保留，如果沒有其自身的內容，則不會詢問。設定 → **此應用程式的資料夾** → **開啟** 會顯示應用程式本身的位置。

## 它在您的電腦上寫入的內容

當應用程式執行時，它大約每秒檢查兩次其自身的 `Settings` 資料夾中的兩個小型備註檔案：`quit.txt`，由 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 在更新、解除安裝或關閉應用程式之前留下，或者當您選擇其 **強制關閉** 時由此應用程式的第二個副本留下（已開啟的副本則以正常方式結束），以及 `raise.txt`，由 aGoldenHub 在您點擊該應用程式（當它已開啟時）時留下（它會移至前景）。應用程式會刪除該備註，但不從中讀取任何內容；它也會在啟動時刪除任何殘留的備註。沒有任何內容會上傳到線上。

位於 C:\Users\<you>\aGolden\aGoldenConverter\Files 中的轉換檔案（Linux：~/aGolden/aGoldenConverter/Files；或您選擇的資料夾）；轉換期間，一個專屬的暫存資料夾，在檔案完成時刪除；LibreOffice 為該應用程式設定的設定，以及您透過「選擇檔案…」選擇的工具，位於其 `Settings` 資料夾中；pandoc（如果您取得它），位於應用程式的資料夾中；工具下載位於共用的 aGolden 工具資料夾內的 .downloads 資料夾中（每次下載後清空）。

## ffmpeg

此應用程式使用 **ffmpeg** 處理影片、音訊及許多圖片，但並未隨附：您需自行從其開發者處取得，並遵循其自身的授權條款（GNU GPL）。

- **Windows：** **設定 → 工具 → 取得**。僅當您按下此按鈕，並在確認檔案名稱、大小及來源後，才會從 [BtbN 的 FFmpeg 建置版本](https://github.com/BtbN/FFmpeg-Builds)（GitHub；該頁面顯示每個建置版本的製作方式及來源）下載最新的穩定版 ffmpeg 建置版本，並根據 GitHub 為該檔案提供的 SHA-256 值進行驗證，然後將 `ffmpeg.exe` 和 `ffprobe.exe`（附帶該建置版本的授權條款）解壓縮至應用程式自身的資料夾中。不會在 Windows 中安裝任何內容。解壓縮使用 Windows 自帶的 `tar.exe`（位於 `System32`）；若失敗，則嘗試使用 Windows PowerShell 的 `Expand-Archive`。兩者均為 Windows 的一部分，在背景執行，且不會透過網際網路傳送任何其他內容。若兩者皆無法運作，訊息會說明每個工具的回覆內容以及下載檔案的儲存位置，以便您自行解壓縮並使用 **選擇檔案…**（該訊息目前僅提供英文版本）。
- 透過 **取得** 獲得的 ffmpeg 會儲存在一個資料夾中：`%LOCALAPPDATA%\aGolden tools`（Linux：`~/.local/share/aGolden tools`）。其他 aGolden 應用程式使用相同的資料夾，因此在其中一個應用程式中取得的 ffmpeg 可被其他應用程式找到：只需取得一次。系統會優先在此處查找，然後是您選擇的檔案、常見的安裝資料夾以及 PATH。
- **已有 ffmpeg？** 應用程式也會在其常見的安裝資料夾、winget、Chocolatey 和 Scoop 的資料夾中，以及您的 PATH 上找到它。或者按下 **選擇檔案…**（設定 → 工具）以指向您的副本（僅在此裝置上記住；**忘記我的選擇** 可取消此設定）。它絕不會在其他應用程式自身的資料夾中查找。
- **Linux：** 使用您的系統套件管理器安裝（例如 `sudo apt install ffmpeg`）。

在 ffmpeg 就緒之前，應用程式會如此提示。

其他工具（LibreOffice、pandoc、Calibre、Ghostscript、ImageMagick、7-Zip）並非應用程式的一部分：您需自行從其開發者處安裝，並遵循其自身的授權條款。

## 彈出視窗與命令視窗

每個問題與訊息都是應用程式本身的彈出視窗，並具有其獨特的外觀。命令視窗僅在兩種情況下顯示，且應用程式內的彈出視窗會先說明其用途：當更新正在安裝時（**更新至 v…**、**強制更新**，或**按下「檢查更新」時立即安裝**：Windows 自身的命令提示字元會等待應用程式關閉，將新版本置換舊的 .exe，重新開啟應用程式並自行關閉），以及在危險區域中的**重設應用程式** / **解除安裝**（在應用程式關閉後完成作業）。

**強制關閉**（當已開啟一份副本時再開啟第二份副本時提供）：如果已開啟的副本以管理員身分執行，且 Windows 拒絕關閉它，彈出視窗會說明此情況並先詢問。只有在按下**是**之後，應用程式才會啟動一次 Windows PowerShell（無視窗），向 Windows 請求管理員權限（Windows 會顯示其自身的詢問）並關閉該副本；不會執行任何其他操作。**否**則維持現狀。

**結束 …？** 詢問（在**結束前詢問**開啟時顯示）有一個**不再詢問**核取方塊：勾選它並按下**結束**會關閉**結束前詢問**，而設定會將其重新開啟。其他彈出視窗沒有此類核取方塊；危險區域以及任何移動或刪除檔案的操作都會每次詢問。

## 自行驗證

- **程式碼：** 應用程式執行的所有內容都在此儲存庫中（`desktop/` 和 `web/`）。
- **由 GitHub 建置：** 每個版本皆由 GitHub Actions 根據此程式碼（[`​.github/workflows/build.yml`](.github/workflows/build.yml)）在 GitHub 自己的機器上（Windows 和 Linux）建置而成；沒有手動上傳任何內容。每個版本都會標註 commit 並連結到確切的建置。
- **簽署的證明：** GitHub 會簽署記錄，說明哪個建置產生了每個檔案。使用 [GitHub CLI](https://cli.github.com)：

  ```
  gh attestation verify aGoldenConverter.exe -R SirGoldenTaco/agoldenconverter-public
  gh attestation verify aGoldenConverter.AppImage -R SirGoldenTaco/agoldenconverter-public
  ```

- **SHA-256 與 VirusTotal：** 每個版本都會列出每個檔案的 SHA-256，並連結其 VirusTotal 掃描結果（約 70 個防毒引擎）。
- **無日誌伺服器：** 此應用程式沒有用於傳送日誌或報告的地址。
- **自行建置：** fork 此儲存庫並執行 *Build apps* 工作流程，或在您的電腦上執行（Node.js 22）：

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## 移除

> ⚠️ **重設應用程式** 與 **解除安裝** 無法復原：它們會刪除其設定、您的 AI 金鑰、其錯誤日誌，以及您透過「選擇檔案…」指定的工具。**您儲存的檔案會保留**，除非您勾選下方的方框；備份的副本（`Backups`，以及您選擇的位置）也會保留：如果您希望它們消失，請自行刪除。

**從應用程式：** 設定 → **危險區域**（深紅色，預設摺疊，需展開）。按按鈕 3 次，然後應用程式
會再次詢問並顯示精確說明哪些內容會被移除、哪些會保留；除非您點選「是」，否則不會發生任何動作。

- **重設應用程式** 會清空其 `Settings` 資料夾並重新開啟它。
- **解除安裝** 會移除其 `Settings` 和 `bin`、其捷徑以及隨 Windows 啟動（Linux：登入時啟動），然後告訴您
  .exe 的位置（只有當它位於應用程式資料夾內時才會被刪除；否則請自行刪除）。
  **轉換後的檔案會保留**，除非您勾選 **同時刪除我儲存的檔案（N 個檔案，X MB）**（預設未勾選）。您自行選擇的資料夾
  永遠會保留。只有當應用程式資料夾內沒有剩餘內容時，該資料夾才會被移除。

**手動操作：**

**Windows：** 關閉它（包括從系統匣），並刪除您放置 `aGoldenConverter.exe` 的位置，然後刪除 `C:\Users\<you>\aGolden\aGoldenConverter`
（其 `Files` 資料夾包含您儲存的內容：如果您想保留，請保留它）。如果您開啟了 *隨 Windows 啟動*，請先關閉它。透過 *取得* 獲得的工具位於 `%LOCALAPPDATA%\aGolden tools`（其他 aGolden 應用程式也會使用它們：僅當沒有應用程式需要它們時才刪除）。

**Linux：** 關閉它（包括從系統匣），並刪除 `aGoldenConverter.AppImage`，然後刪除 `~/aGolden/aGoldenConverter`。如果您開啟了 *登入時啟動*，
請先關閉它（或刪除 `~/.config/autostart` 中的相關檔案）。儲存在系統金鑰圈中的金鑰會保留在那裡，直到您使用桌面環境的金鑰圈應用程式將其移除。工具位於 `~/.local/share/aGolden tools`。

## 更新內容

請參閱 [CHANGELOG.md](CHANGELOG.md)。

## 授權

MIT，請參閱 [LICENSE](LICENSE)。其所使用的免費工具各有其授權條款（詳見上方）。此為業餘專案，依現狀提供，不附任何保證。
