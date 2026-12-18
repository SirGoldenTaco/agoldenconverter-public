<!-- source-sha256: 917d02709084124545f97f16140956c352e169a9227e63de651803649410a14c -->
> 本页面为机器翻译，可能存在错误。以英文页面为准：[README.md](README.md)

# aGoldenConverter

将一种类型的文件转换为另一种类型，全部在您的本地计算机上完成。支持 Windows 和 Linux。

选择（或拖放）一个或多个文件，指定每个文件要转换成的格式，然后按 **Convert**。转换结果会保存到
应用程序的 Files 文件夹中，即 C:\Users\<you>\aGolden\aGoldenConverter\Files（或您在设置中选择的文件夹）。所有内容均不会上传到任何地方。

Convert 界面由左侧的列表和右侧的选项组成。每个文件占一行：显示其名称、大小、目标格式、处理方式（例如“质量 85，最大 1920 px”）以及状态，并在该行提供操作按钮（Convert、Cancel、Open、Show in
folder、Again）；列表下方的空白区域即为拖放区。**Presets for all** 可一键设置选项（最佳匹配、Discord 10 MB 以下、电子邮件 25 MB 以下、网络小文件、保持质量）；选项在右侧 **Fine-tune** 下保持展开状态，在您按下 Convert 之前不会开始任何操作。

| 类型 | 源格式 | 目标格式 | 依赖 |
|---|---|---|---|
| 视频 | MP4, MKV, WebM, MOV, AVI, WMV, FLV, TS, 3GP… | MP4, MKV, WebM, MOV, AVI, GIF, 或仅音频 | ffmpeg |
| 音频 | MP3, FLAC, WAV, AAC, M4A, OGG, Opus, WMA, AIFF… | MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF | ffmpeg |
| 图像 | JPG, PNG, WebP, AVIF, HEIC, GIF, BMP, TIFF, ICO, SVG, PSD… | JPG, PNG, WebP, AVIF, GIF, BMP, TIFF, ICO, PDF | ImageMagick (ffmpeg 可在无此依赖的情况下处理常见格式) |
| 文档 | DOCX, DOC, ODT, RTF, TXT, Markdown, HTML… | PDF, DOCX, DOC, ODT, RTF, TXT, HTML, Markdown, EPUB, AZW3, MOBI | LibreOffice, pandoc (Kindle: 还需 Calibre) |
| PDF | PDF | 更小的 PDF, DOCX, ODT, RTF, TXT, 页面图像, EPUB, AZW3, MOBI | Ghostscript, Calibre, LibreOffice |
| 电子表格 | XLSX, XLS, ODS, CSV, TSV, JSON | XLSX, XLS, ODS, CSV, TSV, JSON, PDF, HTML | LibreOffice (CSV, TSV 和 JSON 之间互转：无需额外依赖) |
| 演示文稿 | PPTX, PPT, ODP… | PDF, PPTX, PPT, ODP, 幻灯片图像 | LibreOffice (幻灯片图像：还需 Ghostscript) |
| 电子书 | EPUB, MOBI, AZW3, FB2, LIT, PDB, CBZ… | EPUB, AZW3, MOBI, PDF, DOCX, TXT, FB2, RTF | Calibre |
| 压缩包 | ZIP, 7Z, RAR, TAR, TAR.GZ, GZ, BZ2, XZ, CAB, ISO | ZIP, 7Z, TAR, TAR.GZ | 7-Zip |

该应用仅为每个文件提供有意义的转换选项。如果所需工具未安装在您的计算机上，则会显示
“(not installed)”。

- **互联网默认关闭。** 设置 → AI/互联网 → **互联网** 在您首次打开应用时处于关闭状态：**获取**（设置 → 工具）在您开启它之前不会下载任何内容。再次关闭它时，会先列出所有将被停止的项目。不受其影响的是：*检查更新*（其自身在更新部分下的开关）。
- **AI 默认处于关闭状态。** 设置 → AI/互联网 → **谁在回答 ✨** 初始为 **关闭**：✨ 框不可见，且永远不会向 AI 发送任何内容。选项包括：**Claude**（使用您自己的 Claude API 密钥）、**OpenRouter**（使用您自己的 OpenRouter 密钥；免费或付费模型）、**其他服务**（您输入的任何 OpenAI 兼容地址和密钥）以及 **本机（Ollama）**（位于此计算机上的模型：数据不会离开本机）。当互联网关闭时，只有 Ollama 可以回答。
- **备份（可选，默认关闭）：** 设置旁边的保存图标。应用设置的一份副本（您的密钥仅存在于用密码锁定的副本中）会发送到您选择的位置：**一个文件夹**（OneDrive、Google Drive 或 Dropbox 文件夹也可用）、**一个 USB 闪存盘**（插入时复制）或 **WebDAV / Nextcloud**（您输入的地址；仅在互联网开启时可用）。**每次更改**、**每天一次** 或 **仅当我按下时**；每个位置保留最近 10 份副本，并且每份副本也会保存在 `C:\Users\<you>\aGolden\aGoldenConverter\Backups` 中。**用密码锁定**：副本经过加密（AES-256-GCM，密钥由您的密码通过 scrypt 生成）；密码无法恢复。**比较** 显示副本将带来哪些更改，**恢复** 将其还原（会先创建当前状态的一份副本）。每份副本使用一个虚构的标签（如 *PC 4F2A*）来命名设备，绝不使用您的 PC 名称。
- **设置 → 日志：** 应用仅在此计算机上保留一份简短的自身错误列表（`Settings\logs\errors.txt`，最大 512 KB，保留一个较旧的文件；重置会清空它）。不会发送任何内容。**导出我的日志** 会先移除个人详细信息（您的用户名、此计算机的名称、您的主文件夹、电子邮件和互联网地址、密钥）后保存一份副本，并在您保存前显示它。
- **宽窗口下的设置：** 每个组都是一张卡片，分为 2 或 3 列，顶部有一个搜索框（也能找到近似匹配项），底部横跨更新和危险区域。**应用所在位置** 显示 .exe（AppImage），并带有 **显示** 和 **移动…** 按钮。
- **触摸屏：** 向左或向右滑动以切换标签页。按下图片预览时会放大显示。

## 语言

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 种语言：英语、法语、西班牙语、德语、葡萄牙语（巴西）、意大利语、荷兰语、波兰语、俄语、
乌克兰语、土耳其语、日语、韩语、简体中文和繁体中文。除英语外，其余语言均由本地 AI 模型翻译，
随后进行了校对：少数行可能仍保留为英语，或读起来略显生硬。欢迎提出更正（请提交 issue）。

如果设备支持其语言，应用将以该语言打开；否则以英语打开。**设置 → 语言** 可随时更改：这是一个可折叠的菜单，带有搜索框，每种语言均以自身名称显示。所有文本均位于应用内部（`web/lang/`）：没有任何内容在线翻译，也没有任何内容被下载。

## 特别感谢

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): 人类大脑，测试与创意
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人类大脑，测试与创意
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人类大脑，测试与创意
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人类大脑，测试与创意

## 预览

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/converter-convert-dark.png"><img src="docs/screenshots/converter-convert-dark.png" width="420" alt="转换"></a><br><b>转换</b></td><td align="center" valign="top"><a href="docs/screenshots/converter-settings-dark.png"><img src="docs/screenshots/converter-settings-dark.png" width="420" alt="设置（全部关闭，虚构路径）"></a><br><b>设置（全部关闭，虚构路径）</b></td></tr>
</table>

<sub>这些截图是该应用基于此代码生成的自身界面（其名称旁的小 *Web* 标签表示截图时所使用的预览模式）。图中显示的路径为虚构内容（`C:\Users\You\…`）。</sub>

## 首次启动

首次打开时（以及更新后一次），简短的**开始设置**会逐一引导你完成每一项设置，每次显示一个屏幕。除非你主动更改，否则不会有任何变化；**跳过开始设置**将保持所有设置不变，而“设置 → 开始设置 → **再次运行开始设置**”可重新显示该向导。**退出前询问**（位于设置中，默认关闭）会在点击 X 或选择退出时先进行确认。

## 工具

**设置 → 工具** 列出了每个免费工具、您的计算机上是否已找到该工具，以及它的用途。

- **Windows：** 未找到的工具会有一个 **获取** 按钮。只有当您按下它，并且在说明文件名称、大小和来源之后，它才会下载该工具的官方文件：ffmpeg 来自
  [BtbN 的 FFmpeg 构建](https://github.com/BtbN/FFmpeg-Builds)，pandoc、7-Zip、Ghostscript、ImageMagick 和 Calibre
  来自它们各自的 GitHub 发布页，LibreOffice 来自 The Document Foundation 的下载服务器
  (download.documentfoundation.org)。文件会先进行检查：与 GitHub 提供的 SHA-256 值进行比对，或
  （对于 LibreOffice）与 The Document Foundation 的签名进行比对。然后其自身的安装程序会打开（ffmpeg 和 pandoc 则会被解压
  到共享的 aGolden 工具文件夹中，见下文）。下载文件会进入共享 aGolden 工具文件夹内的 .downloads 文件夹，并在每次下载完成后清空。
- 通过 **获取** 获得的工具会保存在同一个文件夹中，`%LOCALAPPDATA%\aGolden tools`（Linux：`~/.local/share/aGolden tools`）。其他 aGolden 应用使用相同的文件夹，因此您在其中一个应用中获取的工具会被其他应用找到：只需获取一次。查找顺序首先是该文件夹，然后是您选择的文件、常规安装文件夹和 PATH。
- **Linux：** 列表会显示安装缺失工具的命令（例如 `sudo apt install libreoffice`）。
- 每个工具还有一个 **其网站** 按钮。
- 已经在其他地方拥有某个工具？该应用也会在常规安装文件夹（优先最新版本）、winget、Chocolatey 和 Scoop 的文件夹以及您的 PATH 中找到它。或者按 **选择文件…** 指向您的副本（仅在此设备上记住；**忘记我的选择** 可撤销此操作）。它从不查找其他应用自身的文件夹。如果某个工具缺失，其卡片上会说明这一点（例如“需要 Calibre：设置 → 工具”）。

## 安装

从 [Releases](https://github.com/SirGoldenTaco/agoldenconverter-public/releases) 下载最新文件：

- **Windows：** `aGoldenConverter.exe`（无需安装）。
- **Linux：** `aGoldenConverter.AppImage`：允许其作为程序运行（`chmod +x`），然后启动它。

**初始状态下所有开关均为关闭。** 设置中的每个开关默认都是关闭的。应用仅在你请求时（设置 → 检查更新）或每次打开时（如果你开启了该选项）检查更新。找到的新版本仅在你按下“更新”时才会安装，除非你开启了**当我按下“检查更新”时立即安装**（设置 → 更新，默认关闭）。

.exe 和 AppImage 可以从你放置它们的任何文件夹运行，并且你可以随时移动它们：应用保存的数据位于其自身文件夹中（参见 [数据存储位置](#where-it-keeps-things)），绝不会保存在旁边。

## 它通过互联网发送的内容

默认情况下：不发送任何内容。**互联网**（设置 → AI/互联网）初始状态为关闭：在开启之前，**获取**、WebDAV 备份和在线 AI 选项均不会连接互联网。应用打开时不会从互联网加载任何内容（拼写检查器处于关闭状态）。您的文件在您的计算机上进行转换，且永远不会离开该计算机。

- **获取**（Windows，互联网开启，仅当您按下并确认时）：向该工具的发布页面（api.github.com，或 LibreOffice 的 download.documentfoundation.org）查询最新版本，然后下载该单个文件。
- **✨ 说出您的需求**（可选，AI 初始状态为关闭）：您的文字，以及每个文件的名称、大小、类型及其可转换的目标格式，会发送给您选择的 AI：`api.anthropic.com`（Claude，使用您的密钥）、`openrouter.ai`（OpenRouter，使用您的密钥）、您输入的地址（其他服务，使用您的密钥）或 `127.0.0.1:11434`（本机上的 Ollama：内容不会离开本机）。绝不会发送文件本身。
- **备份到 WebDAV / Nextcloud**（可选，默认关闭）：每个副本都会发送到您输入的地址，附带您的用户名和密码，且仅在互联网开启时进行。
- **检查更新：** 向本仓库的 Releases 页面查询最新版本。
- **其网站：** 仅在您点击时，在您的浏览器中打开该工具的网站。
- **aGoldenHub 卡片和栏**（设置 → aGoldenHub）：卡片展示其他公开的 aGolden 应用之一，并包含指向 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 的链接；**在应用底部显示 aGoldenHub 栏**（初始状态为关闭）会添加一个用于浏览这些应用的栏。两者均为普通链接：在点击之前，不会加载或发送任何内容。

## 数据存放位置

- **Windows：** 该应用保留的所有内容都位于您 Windows 账户下的一个文件夹中：`C:\Users\<you>\aGolden\aGoldenConverter`：
  `Settings`（包含其设置、该应用的 LibreOffice 设置、您选择的工具位置、如果您添加的任何 AI 密钥（已加密）以及包含其自身错误的 `logs`）、`Files`（您转换的文件，除非您选择了其他文件夹）以及，如果该应用需要辅助程序，`bin`（每次启动前都会根据其
  SHA-256 进行校验；不会从临时文件夹运行任何内容）。只有您的账户可以打开它，因此共享电脑上的每个账户都有自己独立的文件夹。
- **Linux：** 相同，位于 `~/aGolden/aGoldenConverter`。
- **.exe（或 AppImage）可以放在任何文件夹中**，并且您可以随时移动它：没有任何内容依赖于它的位置。它永远不会自行移动。
- **来自早期版本：** 其设置会从 `%APPDATA%\aGoldenConverter`（Linux 为 `~/.config/aGoldenConverter`）一次性迁移到这里；
  只有在副本经过校验后，旧文件夹才会被删除。早期版本使用且仍包含文件的文件文件夹将继续被使用（没有任何内容会自行移动）。
- **密钥和密码（您的 AI 密钥，以及 WebDAV 和备份密码）以加密方式保存：** 在 Windows 上使用 Windows 自身针对您账户的保护机制（DPAPI），在 Linux 上使用系统密钥环（如果没有密钥环：仅在应用运行期间保存，因此下次您需要重新输入）。
  早期版本以纯文本保存的密钥在首次读取时会被加密。

**设置 → 更改…** 可选择另一个文件夹；**使用默认** 可返回默认设置。当您更改时，应用会询问是否移动已保存的内容：不会从您选择的文件夹中移动任何内容（仅从其自身的 Files 文件夹中移动）；该文件夹中的其他内容保持不变，如果其中没有属于该应用的内容，则不会询问。设置 → **此应用的文件夹** → **打开** 显示应用本身所在的位置。

## 它在您的电脑上写入的内容

在应用运行期间，它大约每秒两次检查其自身的 `Settings` 文件夹中的两个小型笔记文件：`quit.txt`，由 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 在更新、卸载或关闭应用之前留下，或者当您选择其 **强制关闭** 时由本应用的第二个副本留下（此时已打开的副本将以正常方式退出）；以及 `raise.txt`，由 aGoldenHub 在您点击该应用（当它已打开时）时留下（它会置于前台）。应用会删除该笔记，但不从中读取任何内容；启动时也会删除遗留的笔记。没有任何内容会上传到网络。

位于 C:\Users\<you>\aGolden\aGoldenConverter\Files 中的转换后文件（Linux：~/aGolden/aGoldenConverter/Files；或您选择的文件夹）；转换过程中，一个其自身的临时文件夹，在文件完成后删除；LibreOffice 为该应用设置的配置，以及您通过“选择文件…”选择的工具，位于其 `Settings` 文件夹中；pandoc（如果您获取了它），位于应用文件夹中；工具下载位于共享的 aGolden 工具文件夹内的 .downloads 文件夹中（每次下载后清空）。

## ffmpeg

该应用使用 **ffmpeg** 处理视频、音频和许多图片，但并未附带它：您需要自行从其开发者处获取，并遵循其自身的
许可协议（GNU GPL）。

- **Windows：** **设置 → 工具 → 获取**。只有当您点击它，并在确认文件名称、大小及来源后，它才会从 [BtbN 的 FFmpeg 构建版本](https://github.com/BtbN/FFmpeg-Builds)
  （GitHub；该页面展示了每个构建版本的生成方式及其来源）下载最新的稳定版 ffmpeg 构建版本，将其与 GitHub 为该文件提供的 SHA-256
  校验值进行比对，然后将 `ffmpeg.exe` 和 `ffprobe.exe`（附带该构建版本的许可协议）解压到应用自身的
  文件夹中。不会在 Windows 中安装任何内容。解压过程使用 Windows 自带的 `tar.exe`（位于 `System32`）；如果失败，则会尝试使用 Windows
  PowerShell 的 `Expand-Archive`。两者均为 Windows 的一部分，在后台运行，且不会通过互联网发送任何其他内容。如果两者均无效，消息将显示每个工具返回的内容以及下载文件的保存位置，以便
  您可以自行解压并使用 **选择文件…**（该消息目前仅提供英文版本）。
- 通过 **获取** 获得的 ffmpeg 保存在一个文件夹中，`%LOCALAPPDATA%\aGolden tools`（Linux：`~/.local/share/aGolden tools`）。其他 aGolden 应用使用相同的文件夹，因此您在其中一个应用中获取的 ffmpeg 可被其他应用找到：只需获取一次。查找顺序依次为：该文件夹、您选择的文件、常规安装文件夹以及 PATH。
- **已有 ffmpeg？** 该应用还会在其常规安装文件夹、winget、Chocolatey 和
  Scoop 的文件夹以及您的 PATH 中查找它。或者点击 **选择文件…**（设置 → 工具）以指向您的副本（仅在此设备上记住；**忘记我的选择** 可撤销此操作）。它绝不会在其他应用自身的文件夹中查找。
- **Linux：** 使用您的系统包管理器安装（例如 `sudo apt install ffmpeg`）。

在 ffmpeg 就位之前，应用会提示这一点。

其他工具（LibreOffice、pandoc、Calibre、Ghostscript、ImageMagick、7-Zip）并非应用的一部分：您需要自行从它们各自的开发者处安装，
并遵循它们各自的许可协议。

## 弹窗与命令窗口

每个问题和消息都是应用自身的弹窗，拥有独立的外观。命令窗口仅在两种情况下显示，并且应用内的弹窗会首先说明这一点及其作用：在安装更新时（**更新到 v…**、**强制更新**，或**当我点击“检查更新”时立即安装**：Windows 自身的命令提示符会等待应用关闭，将新版本替换旧的 .exe，重新打开应用并自行关闭），以及在危险区域执行**重置应用** / **卸载**时（在应用关闭后完成操作）。

**强制关闭**（当已有一个实例正在运行时，再次打开第二个副本会提供此选项）：如果正在运行的副本以管理员身份运行且 Windows 拒绝关闭它，弹窗会说明此情况并先行询问。只有在点击**是**之后，应用才会启动一次 Windows PowerShell（无窗口），向 Windows 请求管理员权限（Windows 会显示其自身的询问）并关闭该副本；不会运行任何其他内容。**否**则保持一切不变。

**退出 …？** 询问（在**退出前询问**开启时显示）包含一个**不再询问**复选框：勾选它并点击**退出**会关闭**退出前询问**，而设置会将其重新开启。没有其他弹窗包含此类复选框；危险区域以及任何移动或删除文件的操作每次都会询问。

## 自行验证

- **代码：** 应用运行的所有内容都在本仓库中（`desktop/` 和 `web/`）。
- **由 GitHub 构建：** 每个版本均由 GitHub Actions 基于此代码（[`.github/workflows/build.yml`](.github/workflows/build.yml)）在 GitHub 自己的机器上（Windows 和 Linux）生成；没有任何内容是通过手动上传的。每个版本都会注明提交并链接到确切的构建。
- **签名证明：** GitHub 会对生成每个文件的构建记录进行签名。使用 [GitHub CLI](https://cli.github.com)：

  ```
  gh attestation verify aGoldenConverter.exe -R SirGoldenTaco/agoldenconverter-public
  gh attestation verify aGoldenConverter.AppImage -R SirGoldenTaco/agoldenconverter-public
  ```

- **SHA-256 和 VirusTotal：** 每个版本都会列出每个文件的 SHA-256 值，并链接其 VirusTotal 扫描结果（约 70 个杀毒引擎）。
- **无日志服务器：** 该应用没有用于发送日志或报告的地址。
- **自行构建：** fork 该仓库并运行 *Build apps* 工作流，或在您的 PC 上运行（Node.js 22）：

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## 移除

> ⚠️ **重置应用** 和 **卸载** 均无法撤销：它们会删除其设置、您的 AI 密钥、其错误日志以及您通过“选择文件…”指向的工具。**您保存的文件会保留**，除非您勾选下方的复选框，备份的副本（`Backups`，以及您选择的位置）也会保留：如果您希望它们消失，请自行删除。

**从应用内：** 设置 → **危险区域**（深红色，默认折叠，需展开）。连续按按钮 3 次，然后应用
会再次询问并准确显示哪些内容会被删除、哪些会保留；除非您点击“是”，否则不会发生任何操作。

- **重置应用** 会清空其 `Settings` 文件夹并重新打开它。
- **卸载** 会移除其 `Settings` 和 `bin`、其快捷方式以及随 Windows 启动（Linux：登录时启动），然后告诉您
  .exe 的位置（仅当它位于应用文件夹内时才会被删除；否则请自行删除）。
  **转换后的文件会保留**，除非您勾选 **同时删除我保存的文件（N 个文件，X MB）**（初始状态为未勾选）。您自行选择的文件夹
  始终会保留。仅当应用文件夹内没有任何剩余内容时，该文件夹才会被删除。

**手动操作：**

**Windows：** 关闭它（包括从托盘关闭），然后删除您放置的 `aGoldenConverter.exe`，接着删除 `C:\Users\<you>\aGolden\aGoldenConverter`
（其 `Files` 文件夹包含您保存的内容：如果您想保留，请保留它）。如果您开启了 *随 Windows 启动*，请先将其关闭。通过 *获取* 获得的工具位于 `%LOCALAPPDATA%\aGolden tools`（其他 aGolden 应用也使用它们：仅当没有其他应用需要时才删除）。

**Linux：** 关闭它（包括从托盘关闭），然后删除 `aGoldenConverter.AppImage`，接着删除 `~/aGolden/aGoldenConverter`。如果您开启了 *登录时启动*，
请先将其关闭（或删除 `~/.config/autostart` 中的相应文件）。保存在系统密钥环中的密钥会一直保留，直到您使用桌面的密钥环应用将其移除。工具位于 `~/.local/share/aGolden tools`。

## 更新内容

参见 [CHANGELOG.md](CHANGELOG.md)。

## 许可证

MIT，请参阅 [LICENSE](LICENSE)。其所使用的免费工具拥有各自的许可证（见上文）。这是一个业余项目，按原样提供，不提供任何担保。
