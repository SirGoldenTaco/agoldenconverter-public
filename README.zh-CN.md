<!-- source-sha256: 3ca944a221a47b1def690e9fc2aefd6f76af83c44c8ae5cd0d753c5520e40173 -->
> 本页面为机器翻译，可能存在错误。以英文页面为准：[README.md](README.md)

# aGoldenConverter

将一种类型的文件转换为另一种类型，在您的计算机上进行。适用于 Windows 和 Linux。

选择（或拖放）一个或多个文件，选择每个文件的转换目标，然后按 **转换**。结果将进入
应用程序的 Files 文件夹，C:\Users\<you>\aGolden\aGoldenConverter\Files（或您在设置中选择的文件夹）。没有任何内容会被上传到任何地方。

| 类型 | 源 | 目标 | 需求 |
|---|---|---|---|
| 视频 | MP4, MKV, WebM, MOV, AVI, WMV, FLV, TS, 3GP… | MP4, MKV, WebM, MOV, AVI, GIF, 或仅音频 | ffmpeg |
| 音频 | MP3, FLAC, WAV, AAC, M4A, OGG, Opus, WMA, AIFF… | MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF | ffmpeg |
| 图片 | JPG, PNG, WebP, AVIF, HEIC, GIF, BMP, TIFF, ICO, SVG, PSD… | JPG, PNG, WebP, AVIF, GIF, BMP, TIFF, ICO, PDF | ImageMagick (ffmpeg 在没有它的情况下处理常见的格式) |
| 文档 | DOCX, DOC, ODT, RTF, TXT, Markdown, HTML… | PDF, DOCX, DOC, ODT, RTF, TXT, HTML, Markdown, EPUB, AZW3, MOBI | LibreOffice, pandoc (Kindle: 还需要 Calibre) |
| PDF | PDF | 更小的 PDF, DOCX, ODT, RTF, TXT, 页面图片, EPUB, AZW3, MOBI | Ghostscript, Calibre, LibreOffice |
| 表格 | XLSX, XLS, ODS, CSV, TSV, JSON | XLSX, XLS, ODS, CSV, TSV, JSON, PDF, HTML | LibreOffice (CSV, TSV 和 JSON 之间: 不需要) |
| 演示文稿 | PPTX, PPT, ODP… | PDF, PPTX, PPT, ODP, 幻灯片图片 | LibreOffice (幻灯片图片: 还需要 Ghostscript) |
| 电子书 | EPUB, MOBI, AZW3, FB2, LIT, PDB, CBZ… | EPUB, AZW3, MOBI, PDF, DOCX, TXT, FB2, RTF | Calibre |
| 压缩包 | ZIP, 7Z, RAR, TAR, TAR.GZ, GZ, BZ2, XZ, CAB, ISO | ZIP, 7Z, TAR, TAR.GZ | 7-Zip |

该应用程序仅提供对每个文件有意义的转换。如果您的计算机上未安装某个工具，则会显示
“(未安装)”。

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 种语言：英语、法语、西班牙语、德语、葡萄牙语（巴西）、意大利语、荷兰语、波兰语、俄语、
乌克兰语、土耳其语、日语、韩语、简体中文和繁體中文。除了英语之外，所有语言都是使用本地 AI 模型翻译的，然后
进行了检查：少数几行可能仍然是英文，或者读起来可能有些生硬。欢迎提交更正（打开 issue）。

该应用会以您设备的语言打开（如果设备有），否则以英文打开。**设置 → 语言** 可以随时更改它：一个可以折叠的菜单，带有搜索框，每种语言都以其自身名称书写。所有文本都包含在应用本身中 (`web/lang/`)：没有任何内容在线翻译，也没有任何内容被下载。

## 特别感谢

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): 人工智能，测试与创意
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人工智能，测试与创意
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人工智能，测试与创意
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人工智能，测试与创意

## 预览

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/converter-convert-dark.png"><img src="docs/screenshots/converter-convert-dark.png" width="420" alt="Convert"></a><br><b>Convert</b></td><td align="center" valign="top"><a href="docs/screenshots/converter-settings-dark.png"><img src="docs/screenshots/converter-settings-dark.png" width="420" alt="Settings (everything off, made-up paths)"></a><br><b>Settings (everything off, made-up paths)</b></td></tr>
</table>

<sub>截图是使用此代码生成的应用程序自身的界面（其名称旁边的 *Web* 标签是拍摄这些截图时的预览模式）。显示的路径是虚构的 (`C:\Users\You\…`)。</sub>

## 首次启动

首次打开 (以及更新后的一次)，一个简短的 **开始设置** 会逐屏浏览每个设置。除非您更改它，否则没有任何更改；**跳过开始设置** 会保持所有设置不变，而 设置 → 开始设置 → **重新运行开始设置** 会再次显示它。**退出前询问** (设置，关闭) 会使关闭和退出按钮先询问。

## 工具

**Settings → Tools** 列出了每个免费工具，无论它是否在您的计算机上找到，以及它的用途。

- **Windows:** 如果未找到工具，则会显示一个 **获取它** 按钮。只有在按下它之后，并且在说明了文件、大小和来源之后，它才会下载该工具的官方文件：来自 [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds) 的 ffmpeg，pandoc、7-Zip、Ghostscript、ImageMagick 和 Calibre 来自它们各自的 GitHub 发布页面，LibreOffice 来自 The Document Foundation 的下载服务器 (download.documentfoundation.org)。文件首先会进行检查：与 GitHub 提供的 SHA-256 值进行比对，或者（LibreOffice）由 The Document Foundation 的签名进行验证。然后它会打开自身的安装程序（ffmpeg 和 pandoc 会被解压缩到共享的 aGolden 工具文件夹中，请参阅下文）。下载会进入共享 aGolden 工具文件夹内的 .downloads 文件夹，并在每次下载后清空。
- 通过 **获取它** 获取的工具保存在一个文件夹中，`%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`)。其他 aGolden 应用程序使用相同的文件夹，因此在一个应用程序中获取的工具会被其他应用程序找到：只需获取一次。它首先会查找该文件夹，然后是您选择的文件、常规安装文件夹和 PATH。
- **Linux:** 列表显示安装缺失工具的命令（例如 `sudo apt install libreoffice`）。
- 每个工具还有一个 **它的网站** 按钮。
- 已经有其他地方的工具了吗？该应用程序也会在常规安装文件夹中找到它（首先查找最新版本），在 winget、Chocolatey 和 Scoop 的文件夹中，以及在您的 PATH 中。或者按下 **选择文件…** 按钮指向您的副本（仅在此设备上记住；**忘记我的选择** 会撤销它）。它绝不会在其他应用程序的文件夹中查找。如果某个文件的工具缺失，其卡片上会说明（例如“需要 Calibre：Settings → Tools”）。 🚀

## Install

从 [Releases](https://github.com/SirGoldenTaco/agoldenconverter-public/releases) 下载最新文件：

- **Windows:** `aGoldenConverter.exe`（无需安装）。
- **Linux:** `aGoldenConverter.AppImage`：允许它作为程序运行（`chmod +x`），然后启动它。

**最初没有任何开关启用。** 设置中的每个开关都处于关闭状态。该应用仅在你请求时（设置 → 检查更新），或如果你开启该选项，每次打开时才会检查更新。它找到的新版本仅在你按下“更新”按钮时才会安装，除非你开启 **立即安装当我按下检查更新时**（设置 → 更新，最初处于关闭状态）。

.exe 和 AppImage 可以从你放置它们的任何文件夹运行，并且你可以随时移动它们：应用保存的数据在其自己的文件夹中（参见 [Where it keeps things](#where-it-keeps-things)），绝不会保存在其旁边。

## 它通过互联网发送什么

默认情况下：什么都不发送。它打开时不会从互联网加载任何内容（拼写检查器已关闭）。您的文件
在您的计算机上转换，并且永远不会离开它。

- **获取它** (Windows，仅在您按下并确认时)：向该工具的发布页面（api.github.com，或
  download.documentfoundation.org 用于 LibreOffice）请求最新版本，然后下载该文件。
- **✨ 告诉它您想要什么** (可选，关闭：设置 → Claude，使用您自己的 Claude API 密钥)：您的文字，以及每个文件的
  名称、大小、类型和它可以变成什么，会使用您的密钥发送到 Anthropic 的 API。永远不会发送文件本身。您需要向
  Anthropic 支付费用。
- **人工智能在您需要它的时候才会出现。** 设置 → **显示人工智能功能** 默认关闭：直到您打开它，应用程序中任何地方都不会显示任何关于人工智能的内容，每个人工智能设置都已关闭，并且没有任何内容会发送到人工智能。
- **检查更新：** 向此仓库的发布页面请求最新版本。
- **它的网站：** 在您的浏览器中打开该工具的网站，仅在您点击它时。
- **aGoldenHub 卡片和栏** (设置 → aGoldenHub)：卡片显示其他公共 aGolden 应用程序之一，并链接到
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)；**在应用程序底部显示 aGoldenHub 栏** (默认关闭) 添加一个遍历它们的栏。两者都是
  纯链接：除非您点击其中一个，否则不会加载或发送任何内容。

## 数据存储位置

- **Windows:** 应用的所有数据都保存在您 Windows 账户下的一个文件夹中，`C:\Users\<you>\aGolden\aGoldenConverter`：
  `Settings`（其设置、LibreOffice 的设置、您选择的工具、您添加的 Claude API 密钥），`Files`（您的转换文件，除非您选择另一个文件夹），以及如果应用需要辅助程序，`bin`（每次启动前都会检查其 SHA-256；没有任何程序从临时文件夹运行）。只有您的账户可以打开它，因此共享 PC 上的每个账户都有自己的文件夹。
- **Linux:** 相同，位于 `~/aGolden/aGoldenConverter`。
- **.exe（或 AppImage）可以放在任何文件夹中**，您可以随时移动它：没有任何东西依赖于它的位置。它永远不会
  自行移动。
- **从早期版本迁移:** 其设置将从 `%APPDATA%\aGoldenConverter` (Linux `~/.config/aGoldenConverter`) 迁移到这里；
  只有在复制检查通过后才会删除旧文件夹。早期版本使用的仍然包含文件的文件文件夹将继续使用（没有任何东西自行移动）。
- **密钥（您的 Claude API 密钥）以加密方式保存:** 在 Windows 上使用 Windows 账户自身的保护 (DPAPI)，在 Linux 上使用
  系统密钥环（如果没有密钥环：仅在应用运行时，因此下次您需要重新输入）。
  早期版本中以明文保存的密钥将在首次读取时进行加密。

**设置 → 更改…** 选择另一个文件夹；**使用默认值** 返回。更改后，应用会询问是否要移动已保存的内容：不会从您选择的文件夹移动任何内容（仅从其自身的 Files 文件夹）；该文件夹中的任何其他内容都保持不变，如果它没有自己的内容，则不会询问。设置 → **此应用的文件夹** → **打开** 显示应用本身的位置。

## 它在您的电脑上写入的内容

当应用程序运行时，它大约每两秒钟在其 `Settings` 文件夹中查找两个小提示文件：`quit.txt`，由 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 在更新、卸载或关闭应用程序之前留下，或者当您选择其 **强制关闭** 时，第二个副本留下（打开的副本然后正常退出），以及 `raise.txt`，由 aGoldenHub 在应用程序已经打开时，您单击它时留下（它会显示在最前面）。该应用程序会删除该提示并从中读取任何内容；它也会在启动时删除残留的提示。没有任何内容会上传到网络。

转换后的文件位于 C:\Users\<you>\aGolden\aGoldenConverter\Files（Linux：~/aGolden/aGoldenConverter/Files；或您选择的文件夹）；在转换过程中，它会创建一个自己的临时文件夹，并在文件完成时删除；LibreOffice 的应用程序设置，以及您使用“选择文件…”选择的工具，位于其 `Settings` 文件夹中；pandoc（如果您获取了它），位于应用程序的文件夹中；工具下载位于共享 aGolden 工具文件夹内的 .downloads 文件夹中（每次下载后清空）。

## ffmpeg

该应用使用 **ffmpeg** 处理视频、音频和许多图片，但不自带：你需要自行从其开发者处获取，遵循其许可证（GNU GPL）。

- **Windows:** **设置 → 工具 → 获取它**。只有当你按下此按钮，并指定文件、大小和来源后，它才会从 [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds) (GitHub；该页面显示每个构建是如何制作以及来自哪些来源) 下载最新的稳定 ffmpeg 构建版本，并使用 GitHub 提供的 SHA-256 校验值进行验证，然后将 `ffmpeg.exe` 和 `ffprobe.exe`（连同构建版本的许可证）解压缩到应用的文件夹中。不会在 Windows 上进行任何安装。解压缩使用 Windows 自带的 `tar.exe`（位于 `System32`）；如果失败，则尝试 Windows PowerShell 的 `Expand-Archive`。两者都是 Windows 的一部分，以隐藏方式运行，并且不会通过互联网发送任何其他内容。如果两者都无法工作，消息会显示每个程序返回的内容以及下载文件的保存位置，以便你可以自行解压缩并使用 **选择文件…**（目前该消息仅为英文）。
- 从 **获取它** 获取的 ffmpeg 保存在一个文件夹中，即 `%LOCALAPPDATA%\aGolden tools`（Linux：`~/.local/share/aGolden tools`）。其他 aGolden 应用使用相同的文件夹，因此你在其中一个应用中获取的 ffmpeg 会被其他应用找到：只需获取一次。它首先查找该文件夹，然后查找你选择的文件、常规安装文件夹和 PATH。
- **已经有 ffmpeg 了吗？** 该应用还会查找它在常规安装文件夹中、winget、Chocolatey 和 Scoop 的文件夹中，以及你的 PATH 中。或者按下 **选择文件…**（设置 → 工具）指向你的副本（仅在此设备上记住；**忘记我的选择** 会撤销它）。它绝不会查找其他应用的文件夹。
- **Linux:** 使用你的系统包管理器安装它（例如 `sudo apt install ffmpeg`）。

在 ffmpeg 存在之前，该应用会提示你。

其他工具（LibreOffice、pandoc、Calibre、Ghostscript、ImageMagick、7-Zip）不包含在应用中：你需要自行从其开发者处安装，遵循其许可证。

## 弹出窗口和命令窗口

每一个问题和消息都是应用自己的弹出窗口，具有其独特的外观。命令窗口仅在两种情况下显示，并且应用内的弹出窗口会首先说明其作用：在更新安装时（**更新至 v…**、**强制更新**或**当我按下检查更新时立即安装**：Windows 自己的命令提示符等待应用关闭，将新版本替换旧 .exe 文件，再次打开应用并关闭自身），以及在危险区域中执行 **重置应用** / **卸载** 操作（在应用关闭后完成任务）。

**强制关闭**（当您打开第二个副本而一个已经打开时提供）：如果打开的副本以管理员身份运行，并且 Windows 拒绝关闭它，则会显示一个弹出窗口并首先询问。只有在按下 **是** 之后，应用才会启动 Windows PowerShell 一次，不显示窗口，以向 Windows 请求管理员权限（Windows 会显示其自身的问题）并关闭该副本；不会运行任何其他程序。**否** 将保持所有内容不变。

**退出 …？** 提示（当 **退出前询问** 开启时显示）有一个 **不再询问** 复选框：选中它并按下 **退出** 会关闭 **退出前询问**，而设置可以将其重新开启。没有其他弹出窗口具有这样的复选框；危险区域以及任何移动或删除文件的操作都会每次询问。

## 自行检查

- **代码：** 应用运行的所有内容都位于此仓库中 (`desktop/` 和 `web/`)。
- **由 GitHub 构建：** 每个发布版本都是由 GitHub Actions 从此代码 ([`.github/workflows/build.yml`](.github/workflows/build.yml)) 在 GitHub 自己的机器 (Windows 和 Linux) 上构建的；没有任何文件是手动上传的。每个发布版本都会命名提交并链接到确切的构建。
- **签名证明：** GitHub 签署了记录每个文件是由哪个构建生成的。使用 [GitHub CLI](https://cli.github.com)：

  ```
  gh attestation verify aGoldenConverter.exe -R SirGoldenTaco/agoldenconverter-public
  gh attestation verify aGoldenConverter.AppImage -R SirGoldenTaco/agoldenconverter-public
  ```

- **SHA-256 和 VirusTotal：** 每个版本都列出了每个文件的 SHA-256 值，并链接到其 VirusTotal 扫描结果（约 70 个杀毒引擎）。
- **没有日志服务器：** 该应用没有发送日志或报告的地址。
- **自行构建：** 分叉仓库并运行 *Build apps* 工作流，或在您的电脑上（Node.js 22）：

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## 移除它

> ⚠️ **重置应用** 和 **卸载** 无法撤销：它们会删除其设置、您的 Claude API 密钥以及您通过“选择文件…”指向的工具。**您保存的文件会保留**，除非您勾选下面的复选框。

**从应用内：** 设置 → **危险区域**（深红色，折叠状态，直到您打开它）。按按钮 3 次，然后应用会再次询问并显示将删除和保留的内容；除非您说“是”，否则不会发生任何情况。

- **重置应用** 会清空其 `Settings` 文件夹并重新打开。
- **卸载** 会删除其 `Settings` 和 `bin` 文件夹、快捷方式以及 Windows 启动项（Linux：在登录时），然后会告诉您
  `.exe` 文件在哪里（只有当它位于应用文件夹内时才会被删除；否则您需要自行删除）。
  **转换后的文件会保留**，除非您勾选 **同时删除我保存的文件 (N 个文件，X MB)**（默认未勾选）。您自己选择的文件夹始终会保留。应用文件夹只有在其中没有任何内容时才会删除。

**手动移除：**

**Windows：** 关闭它（包括托盘图标），然后删除您放置的 `aGoldenConverter.exe`，再删除 `C:\Users\<you>\aGolden\aGoldenConverter`
（其 `Files` 文件夹包含您保存的内容：如果您需要，请保留它）。如果您启用了 *开机启动*，请先将其关闭。通过 *获取它* 获取的工具位于 `%LOCALAPPDATA%\aGolden tools`（其他 aGolden 应用也使用它们：只有在没有其他应用需要它们时才删除它）。

**Linux：** 关闭它（包括托盘图标），然后删除 `aGoldenConverter.AppImage`，再删除 `~/aGolden/aGoldenConverter`。如果您启用了 *登录时启动*，
请先将其关闭（或删除其在 `~/.config/autostart` 中的文件）。存储在您的系统密钥环中的密钥会一直保留在那里，直到您使用桌面密钥环应用将其删除。工具位于 `~/.local/share/aGolden tools`。

## 变更记录

请参阅 [CHANGELOG.md](CHANGELOG.md)。

## 许可

MIT，请参阅 [LICENSE](LICENSE)。它使用的免费工具具有各自的许可（见上文）。一个业余项目，按原样提供，不提供任何保证。
