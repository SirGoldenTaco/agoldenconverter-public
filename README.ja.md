<!-- source-sha256: 917d02709084124545f97f16140956c352e169a9227e63de651803649410a14c -->
> このページは機械翻訳されており、誤りが含まれている可能性があります。英語のページが基準です: [README.md](README.md)

# aGoldenConverter

自分のコンピュータ上で、ファイルの種類を変換します。Windows と Linux 対応。

1 つ以上のファイルを選択 (またはドロップ) し、それぞれの変換先を選択して **Convert** を押します。結果はアプリの Files フォルダ (C:\Users\<you>\aGolden\aGoldenConverter\Files) に保存されます (設定で選択したフォルダの場合もあります)。どこにもアップロードされません。

Convert スクリーンは、オプションの横に 1 つのリストが表示されます。各ファイルは 1 行で表示され、ファイル名、サイズ、変換先、処理方法 (例:「quality 85, up to 1920 px」)、状態、およびその行のボタン (Convert、Cancel、Open、Show in folder、Again) が含まれます。リストの下の空き領域はドロップゾーンです。**Presets for all** を押すと、ワンプレスでオプションを設定できます (Best match、Discord under 10 MB、E-mail under 25 MB、Small for the web、Keep the quality)。オプションは右側の **Fine-tune** の下に開いたまま表示され、Convert を押すまで何も開始されません。

| 種類 | 入力 | 出力 | 必要なツール |
|---|---|---|---|
| 動画 | MP4, MKV, WebM, MOV, AVI, WMV, FLV, TS, 3GP… | MP4, MKV, WebM, MOV, AVI, GIF、または音声のみ | ffmpeg |
| 音声 | MP3, FLAC, WAV, AAC, M4A, OGG, Opus, WMA, AIFF… | MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF | ffmpeg |
| 画像 | JPG, PNG, WebP, AVIF, HEIC, GIF, BMP, TIFF, ICO, SVG, PSD… | JPG, PNG, WebP, AVIF, GIF, BMP, TIFF, ICO, PDF | ImageMagick (ffmpeg が一般的な形式をこれなしで処理) |
| ドキュメント | DOCX, DOC, ODT, RTF, TXT, Markdown, HTML… | PDF, DOCX, DOC, ODT, RTF, TXT, HTML, Markdown, EPUB, AZW3, MOBI | LibreOffice, pandoc (Kindle: Calibre も必要) |
| PDF | PDF | より小さい PDF、DOCX、ODT、RTF、TXT、ページ画像、EPUB、AZW3、MOBI | Ghostscript, Calibre, LibreOffice |
| スプレッドシート | XLSX, XLS, ODS, CSV, TSV, JSON | XLSX, XLS, ODS, CSV, TSV, JSON, PDF, HTML | LibreOffice (CSV、TSV、JSON の相互変換: 不要) |
| プレゼンテーション | PPTX, PPT, ODP… | PDF, PPTX, PPT, ODP、スライド画像 | LibreOffice (スライド画像: Ghostscript も必要) |
| 電子書籍 | EPUB, MOBI, AZW3, FB2, LIT, PDB, CBZ… | EPUB, AZW3, MOBI, PDF, DOCX, TXT, FB2, RTF | Calibre |
| アーカイブ | ZIP, 7Z, RAR, TAR, TAR.GZ, GZ, BZ2, XZ, CAB, ISO | ZIP, 7Z, TAR, TAR.GZ | 7-Zip |

このアプリは、各ファイルに対して意味のある変換のみを提案します。ツールがコンピュータにインストールされていない場合は、「(not installed)」と表示されます。

- **インターネットはオフから始まります。** 設定 → AI/インターネット → **インターネット** は、アプリを初めて開いたときはオフになっています: **取得する** (設定 → ツール) は、オンにするまで何もダウンロードしません。再度オフにすると、まず停止されるすべてがリスト表示されます。これによって停止されないもの: *更新を確認* (更新の下にある独自のスイッチ)。
- **AIはオフから始まります。** 設定 → AI/インターネット → **誰が応答するか ✨** は **オフ** から始まります: ✨ ボックスは表示されず、AIに何も送信されません。選択肢: **Claude** (ご自身のClaude APIキー)、**OpenRouter** (ご自身のOpenRouterキー; 無料または有料モデル)、**他のサービス** (入力する任意のOpenAI互換アドレスとキー)、**このPC上 (Ollama)** (このコンピュータ上のモデル: 何も外部に送信されません)。インターネットがオフの場合、Ollamaのみが応答できます。
- **バックアップ (任意、オフ):** 設定の横にある保存アイコン。アプリの設定のコピー (パスワードでロックされたコピー内にご自身のキーのみ) が、選択した場所に送信されます: **フォルダ** (OneDrive、Google Drive、Dropboxのフォルダも可)、**USBメモリ** (接続時にコピー)、または **WebDAV / Nextcloud** (入力するアドレス; インターネットがオンの場合のみ)。 **各変更ごと**、**1日1回**、または **押したときのみ**; 各場所で直近10件のコピーが保持され、すべてのコピーは `C:\Users\<you>\aGolden\aGoldenConverter\Backups` にも保持されます。 **パスワードでロック**: コピーは暗号化されます (scryptでパスワードから生成されたキーによるAES-256-GCM); パスワードは復旧できません。 **比較** はコピーが変更する内容を表示し、**復元** はそれを復元します (まず現在の状態のコピーが作成されます)。各コピーは、PC名ではなく、作成されたラベル (例: *PC 4F2A*) でデバイスを識別します。
- **設定 → ログ:** アプリはこのコンピュータ上にのみ、自身のエラーの短いリストを保持します (`Settings\logs\errors.txt`、最大512 KB、古いファイルは1つ保持; リセットで空になります)。何も送信されません。 **ログをエクスポート** は、まず個人情報を削除したコピー (ユーザー名、このコンピュータの名前、ホームフォルダ、メールアドレス、インターネットアドレス、キー) を保存し、保存前に表示します。
- **広いウィンドウでの設定:** すべてのグループはカード形式で、2列または3列に配置され、上部に1つの検索欄があります (近似一致も検出します)、下部には更新と危険ゾーンが横長に表示されます。 **アプリの場所** は .exe (AppImage) を **表示** と **移動...** で表示します。
- **タッチスクリーン:** 左または右にスワイプしてタブを変更します。画像プレビューは押すと大きく開きます。

## 言語

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 言語: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文。英語を除くすべての言語は、ローカルの AI モデルで翻訳された後、確認が行われました: 一部の行は英語のまま残っているか、やや硬い表現になっている可能性があります。修正の提案を歓迎します (issue を作成してください)。

アプリは、デバイスが対応する言語で起動し、対応しない場合は英語で起動します。**設定 → 言語** ではいつでも変更できます: 折りたたみ可能なメニューで、検索ボックスがあり、各言語はそれぞれの固有の表記で表示されます。すべてのテキストはアプリ自体に含まれています (`web/lang/`): オンラインでの翻訳もダウンロードも一切行われません。

## スペシャルサンクス

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): 人間の脳、テストとアイデア
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人間の脳、テストとアイデア
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人間の脳、テストとアイデア
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人間の脳、テストとアイデア

## プレビュー

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/converter-convert-dark.png"><img src="docs/screenshots/converter-convert-dark.png" width="420" alt="変換"></a><br><b>変換</b></td><td align="center" valign="top"><a href="docs/screenshots/converter-settings-dark.png"><img src="docs/screenshots/converter-settings-dark.png" width="420" alt="設定（すべてオフ、架空のパス）"></a><br><b>設定（すべてオフ、架空のパス）</b></td></tr>
</table>

<sub>スクリーンショットは、このコードで作成されたアプリ独自のインターフェースです（名前の横にある小さな *Web* ラベルは、スクリーンショットが撮影されたプレビューモードを示しています）。表示されているパスは架空のものです（`C:\Users\You\…`）。</sub>

## 初回起動

初めて開いたとき（および更新後1回）、短い**セットアップ開始**がすべての設定を1画面ずつ案内します。変更しない限り何も変わりません。**セットアップ開始をスキップ**するとすべてがそのままであり、設定 → セットアップ開始 → **セットアップ開始を再実行**で再度表示できます。**終了前に確認**（設定、オフ）を有効にすると、Xボタンと終了時にまず確認が表示されます。

## ツール

**設定 → ツール** に、各無料ツール、そのツールがコンピューター上で見つかったかどうか、そしてその用途がリストアップされます。

- **Windows:** 見つからないツールには、**入手する** ボタンが表示されます。このボタンを押したときのみ、かつどのファイルか、そのサイズ、そしてどこから取得するかが明示された後、そのツールの公式ファイルがダウンロードされます: ffmpeg は [BtbN の FFmpeg ビルド](https://github.com/BtbN/FFmpeg-Builds) から、pandoc、7-Zip、Ghostscript、ImageMagick、Calibre はそれぞれの GitHub リリースから、LibreOffice は The Document Foundation のダウンロードサーバー (download.documentfoundation.org) から。ファイルはまず検証されます: GitHub が提供する SHA-256 と照合するか、(LibreOffice の場合) The Document Foundation による署名と照合します。その後、そのインストーラーが起動します (ffmpeg と pandoc は代わりに共有 aGolden ツールフォルダーに展開されます。以下を参照)。ダウンロードは、共有 aGolden ツールフォルダー内の .downloads フォルダーに保存され、各ダウンロード後に空になります。
- **入手する** で取得したツールは、1 つのフォルダー `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`) に保持されます。他の aGolden アプリも同じフォルダーを使用するため、1 つのアプリで取得したツールは他のアプリでも見つかります: 1 回だけ取得してください。まずこのフォルダーが検索され、次に選択したファイル、通常のインストールフォルダー、そして PATH が検索されます。
- **Linux:** リストには、欠落しているツールをインストールするコマンドが表示されます (例: `sudo apt install libreoffice`)。
- すべてのツールには、**そのウェブサイト** ボタンもあります。
- すでに別の場所にツールがありますか? アプリは、通常のインストールフォルダー (最新バージョン優先)、winget、Chocolatey、Scoop のフォルダー、および PATH 内でもそれを見つけます。または、**ファイルを選択…** を押して、あなたのコピーを指定してください (このデバイスでのみ記憶されます; **選択を忘れる** で取り消せます)。他のアプリ固有のフォルダー内は決して検索しません。ツールが欠落しているファイルは、そのカードにその旨が表示されます (例: "Calibre が必要です: 設定 → ツール")。

## インストール

[Releases](https://github.com/SirGoldenTaco/agoldenconverter-public/releases) から最新のファイルをダウンロードしてください:

- **Windows:** `aGoldenConverter.exe` (インストール不要)。
- **Linux:** `aGoldenConverter.AppImage`: プログラムとして実行を許可 (`chmod +x`) し、その後起動してください。

**最初はすべてオフになっています。** Settings のすべてのスイッチは初期状態でオフです。アプリは、ユーザーが要求した場合 (Settings → Check for updates) または、その機能をオンにした場合の起動時ごとにのみ、更新を確認します。見つかった新しいバージョンは、ユーザーが Update を押した場合にのみインストールされます。ただし、**Install right away when I press Check for updates** (Settings → Updates、初期状態でオフ) をオンにしている場合は除きます。

.exe と AppImage は、配置した任意のフォルダから実行でき、いつでも移動できます: アプリが保持するデータは、そのフォルダ内 (詳細は [Where it keeps things](#where-it-keeps-things) を参照) にのみ保存され、隣接する場所には保存されません。

## インターネット経由で送信される内容

それ自体では: なし。 **インターネット** (設定 → AI/インターネット) は初期状態でオフです: オンにするまで、 **取得**、WebDAV バックアップ、オンライン AI の選択肢はオンラインに送信されません。アプリを開いた際にインターネットから何も読み込まれません (スペルチェックはオフです)。あなたのファイルは
あなたのコンピューター上で変換され、決して外部に送信されません。

- **取得** (Windows、インターネットオン、押してはいと答えた場合のみ): そのツールのリリースページ (api.github.com、または LibreOffice の場合は
  download.documentfoundation.org) に最新バージョンを問い合わせ、その後その 1 つのファイルをダウンロードします。
- **✨ 望むことを伝える** (任意、AI は初期状態でオフ): あなたの言葉、および各ファイルの名前、サイズ、種類、変換可能な形式が、あなたが選んだ AI に送信されます: `api.anthropic.com` (Claude、あなたのキー)、`openrouter.ai` (OpenRouter、あなたのキー)、
  あなたが入力したアドレス (Other service、あなたのキー)、または `127.0.0.1:11434` (このコンピューター上の Ollama: 何も外部に送信されません)。ファイル自体は決して送信されません。
- **WebDAV / Nextcloud へのバックアップ** (任意、オフ): 各コピーは、ユーザー名とパスワードを添えて、インターネットがオンの間のみ、あなたが入力したアドレスに送信されます。
- **更新の確認:** このリポジトリの Releases ページに最新バージョンを問い合わせます。
- **そのウェブサイト:** あなたがクリックした場合のみ、ブラウザでツールのウェブサイトをオープンします。
- **aGoldenHub カードとバー** (設定 → aGoldenHub): カードは他のパブリックな aGolden アプリの 1 つを表示し、
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) へのリンクを伴います; **アプリの下部に aGoldenHub バーを表示** (初期状態でオフ) を有効にすると、それらを切り替えるバーが追加されます。どちらも
  単なるリンクです: あなたが 1 つをクリックするまで、何も読み込まれたり送信されたりしません。

## データの保存場所

- **Windows:** アプリが保持するすべてのデータは、ご自身の Windows アカウント内の 1 つのフォルダ `C:\Users\<you>\aGolden\aGoldenConverter` に格納されます:
  `Settings`（アプリの設定、アプリ用 LibreOffice の設定、選択したツールの保存場所、追加した AI キー（暗号化済み）、および独自のエラーを含む `logs`）、`Files`（変換されたファイル。別のフォルダを選択していない場合）、そしてアプリがヘルパープログラムを必要とする場合の `bin`（起動のたびに SHA-256 で検証されます。一時フォルダから実行されることはありません）。このフォルダを開けるのはご自身のアカウントのみであるため、共有 PC では各アカウントがそれぞれ独立したフォルダを持ちます。
- **Linux:** `~/aGolden/aGoldenConverter` に同じ構成で保存されます。
- **.exe（または AppImage）は任意のフォルダに配置でき、いつでも移動できます:** 保存場所によって依存関係が生じることはありません。アプリが勝手に移動することはありません。
- **以前のバージョンからの移行:** 設定は `%APPDATA%\aGoldenConverter`（Linux では `~/.config/aGoldenConverter`）から一度だけここへ移動されます。コピーが検証された後にのみ、旧フォルダが削除されます。以前のバージョンで使用していたファイルフォルダにまだファイルが残っている場合は、引き続きそのフォルダが使用されます（データが勝手に移動することはありません）。
- **キーとパスワード（AI キー、および WebDAV とバックアップのパスワード）は暗号化されて保存されます:** Windows ではアカウント用の Windows 独自の保護機能（DPAPI）を使用し、Linux ではシステムキーリングを使用します（キーリングがない場合: アプリ実行中のみ保持されるため、次回起動時に再入力が必要です）。以前のバージョンでプレーンテキストとして保存されていたものは、初めて読み込まれた際に暗号化されます。

**設定 → 変更…** で別のフォルダを選択でき、**デフォルトを使用** で元に戻せます。変更すると、アプリは既に保存されているデータを移動するかどうかを尋ねます。ユーザーが選択したフォルダからデータが移動されることはありません（アプリ独自の Files フォルダからのみ移動されます）。そのフォルダ内の他のデータはそのまま残され、アプリ独自のデータが存在しない場合は確認は行われません。設定 → **このアプリのフォルダ** → **開く** で、アプリ本体の保存場所を確認できます。

## コンピューターに書き込む内容

アプリの実行中、アプリ自身の `Settings` フォルダー内の2つの小さなメモファイル（`quit.txt` と `raise.txt`）を約2秒に1回チェックします。`quit.txt` は、[aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) がアプリの更新、アンインストール、または終了を行う前に、あるいはアプリの**強制終了**を選択した際にアプリの2番目のコピーが作成します（その場合、開かれているコピーは通常の方法で終了します）。`raise.txt` は、アプリが既に開かれている状態で aGoldenHub 内のアプリをクリックした際に aGoldenHub が作成します（アプリが前面に表示されます）。アプリはメモを削除するだけで、その内容を読み取りません。また、起動時に残っているメモがあれば削除します。オンラインに送信されるデータはありません。

C:\Users\<you>\aGolden\aGoldenConverter\Files に変換されたファイル（Linux: ~/aGolden/aGoldenConverter/Files、または選択したフォルダー）。変換中は、ファイルが完了すると削除される独自の一時フォルダー。アプリ用の LibreOffice の設定、および `Settings` フォルダー内の「ファイルを選択…」で選択したツール。アプリのフォルダー内の pandoc（取得した場合）。共有 aGolden ツールフォルダー内の .downloads フォルダーにあるツールのダウンロード（各ダウンロード後に空になります）。

## ffmpeg

このアプリは動画、音声、および多くの画像に対して **ffmpeg** を使用しますが、ffmpeg 自体は同梱されていません。ffmpeg は、その開発元から、独自のライセンス（GNU GPL）の下で、ご自身でご入手ください。

- **Windows:** **設定 → ツール → 取得**。このボタンを押すと、どのファイルか、そのサイズ、そしてどこから取得するかが表示された後、[BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)（GitHub; そのページには各ビルドの作成方法とソースが示されています）から最新の安定版 ffmpeg ビルドをダウンロードし、GitHub がそのファイルに対して提供している SHA-256 と照合して検証し、`ffmpeg.exe` と `ffprobe.exe`（ビルドのライセンス付き）をアプリ自身のフォルダに展開します。Windows に何もインストールされることはありません。展開には Windows 標準の `tar.exe`（`System32` にあるもの）が使用されます。これが失敗した場合、Windows PowerShell の `Expand-Archive` が試行されます。どちらも Windows の一部であり、非表示で実行され、インターネット経由でこれ以上のデータは送信されません。どちらも機能しない場合、メッセージにはそれぞれの応答内容とダウンロードされたファイルの保存場所が表示されるため、ご自身で展開し、**ファイルを選択…** を使用できます（そのメッセージは現在英語のみです）。
- **取得** で入手した ffmpeg は、1 つのフォルダ `%LOCALAPPDATA%\aGolden tools`（Linux: `~/.local/share/aGolden tools`）に保存されます。他の aGolden アプリも同じフォルダを使用するため、1 つのアプリで入手した ffmpeg は他のアプリからも検出されます：1 回だけ入手してください。検索順序は、まずこのフォルダ、次に選択したファイル、通常のインストールフォルダ、そして PATH の順です。
- **すでに ffmpeg を持っている場合？** アプリは、通常のインストールフォルダ、winget、Chocolatey、Scoop のフォルダ、および PATH 上でも ffmpeg を検出します。または、**ファイルを選択…**（設定 → ツール）を押して、ご自身の ffmpeg のコピーを指定してください（この選択は現在のデバイスでのみ記憶されます；**選択を忘れる** で取り消せます）。他のアプリ自身のフォルダ内を検索することはありません。
- **Linux:** システムのパッケージマネージャーでインストールしてください（例: `sudo apt install ffmpeg`）。

ffmpeg が存在するまで、アプリはその旨を通知します。

その他のツール（LibreOffice、pandoc、Calibre、Ghostscript、ImageMagick、7-Zip）はアプリの一部ではありません。それらは、それぞれの開発元から、それぞれのライセンスの下で、ご自身でインストールしてください。

## ポップアップとコマンドウィンドウ

すべての質問やメッセージは、アプリ独自のポップアップとして、独自の見た目に表示されます。コマンドウィンドウが表示されるのは 2 つのケースのみで、アプリ内のポップアップが先にその旨と、何を行うかを伝えます。更新がインストールされている間（**Update to v…**、**Force update**、または **Install right away when I press Check for updates**：Windows 自身のコマンドプロンプトがアプリの終了を待機し、新しいバージョンを古い .exe の代わりに配置し、アプリを再度開いてから自身を閉じます）と、Danger zone の **Reset the app** / **Uninstall** の場合（アプリが閉じた後に処理を完了します）。

**Force close**（すでに 1 つのコピーが開いている状態で 2 つ目のコピーを開いた際に提示されます）：開いているコピーが管理者として実行されており、Windows がその終了を拒否した場合、ポップアップがその旨を伝え、最初に確認を行います。**Yes** を押した後にのみ、アプリは Windows PowerShell を一度だけ、ウィンドウなしで起動し、Windows に管理者権限を要求（Windows が自身の確認画面を表示します）して、そのコピーを閉じます。それ以外の処理は実行されません。**No** を押すと、すべてがそのままであります。

**Quit …?** の質問（**Ask before quitting** がオンになっている場合に表示されます）には **Don't ask again** のチェックボックスがあります：これにチェックを入れて **Quit** を押すと、**Ask before quitting** がオフになり、Settings で再度オンに戻すことができます。他のポップアップにはこのようなボックスはありません。Danger zone や、ファイルを移動または削除するものは、毎回確認を行います。

## 自分で確認する

- **コード:** アプリが実行するすべてのコードはこのリポジトリ内にあります（`desktop/` と `web/`）。
- **GitHub によるビルド:** すべてのリリースは、このコードから GitHub Actions によって作成されます（[` .github/workflows/build.yml`](.github/workflows/build.yml)）、GitHub 自身のマシン（Windows および Linux）上で実行されます。手動でのアップロードは一切ありません。各リリースはコミットを特定し、正確なビルドへのリンクを提供します。
- **署名付きアテストーション:** GitHub は、どのビルドが各ファイルを作成したかの記録に署名します。[GitHub CLI](https://cli.github.com) を使用すると:

  ```
  gh attestation verify aGoldenConverter.exe -R SirGoldenTaco/agoldenconverter-public
  gh attestation verify aGoldenConverter.AppImage -R SirGoldenTaco/agoldenconverter-public
  ```

- **SHA-256 and VirusTotal:** すべてのリリースで、各ファイルの SHA-256 が記載され、VirusTotal スキャンへのリンク（約 70 のアンチウイルスエンジン）が提供されています。
- **ログサーバーなし:** アプリには、ログやレポートを送信する宛先アドレスがありません。
- **自分でビルドする:** リポジトリをフォークして *Build apps* ワークフローを実行するか、PC 上で（Node.js 22）:

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## 削除方法

> ⚠️ **アプリのリセット** と **アンインストール** は元に戻せません。これらは設定、AI キー、エラーログ、および「ファイルを選択…」で指定したツールを削除します。**保存したファイルは**、下のチェックボックスにチェックを入れない限り残ります。バックアップのコピー（`Backups` および選択した場所）も同様です。削除したい場合は、ご自身で削除してください。

**アプリから:** 設定 → **危険な操作**（暗赤色、開くまで折りたたまれています）。ボタンを 3 回押すと、アプリが再度確認し、何が削除され何が残るかを正確に表示します。「はい」と答えるまで何も実行されません。

- **アプリのリセット** は `Settings` フォルダを空にし、再度開きます。
- **アンインストール** は `Settings` と `bin`、ショートカット、および Windows での起動設定（Linux: サインイン時）を削除し、.exe の場所を通知します（.exe はアプリのフォルダ内にある場合のみ削除されます。それ以外の場合はご自身で削除してください）。**変換されたファイルは**、**保存したファイルも削除する（N 件、X MB）** にチェックを入れない限り残ります（最初はチェックが入っていません）。ご自身で選択したフォルダは常に残ります。アプリのフォルダは、中身が何も残っていない場合のみ削除されます。

**手動で:**

**Windows:** アプリを閉じます（トレイからも）。`aGoldenConverter.exe` を配置した場所から削除し、次に `C:\Users\<you>\aGolden\aGoldenConverter` を削除します（その `Files` フォルダには保存したデータが含まれます：残したい場合は保持してください）。*Windows 起動時に実行* をオンにしていた場合は、先にオフにしてください。*取得* で入手したツールは `%LOCALAPPDATA%\aGolden tools` にあります（他の aGolden アプリもこれを使用します：不要な場合のみ削除してください）。

**Linux:** アプリを閉じます（トレイからも）。`aGoldenConverter.AppImage` を削除し、次に `~/aGolden/aGoldenConverter` を削除します。*サインイン時に実行* をオンにしていた場合は、先にオフにしてください（または `~/.config/autostart` 内のファイルを削除してください）。システムキーリングに保存されたキーは、デスクトップのキーリングアプリで削除するまでそこに残ります。ツールは `~/.local/share/aGolden tools` にあります。

## 変更点

[CHANGELOG.md](CHANGELOG.md) を参照してください。

## ライセンス

MIT、詳細は [LICENSE](LICENSE) を参照してください。使用する無料ツールにはそれぞれ独自のライセンスがあります（上記参照）。趣味のプロジェクトであり、無保証で提供されます。
