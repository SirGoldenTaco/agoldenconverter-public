<!-- source-sha256: 3ca944a221a47b1def690e9fc2aefd6f76af83c44c8ae5cd0d753c5520e40173 -->
> このページは機械翻訳されており、誤りが含まれている可能性があります。英語のページが基準です: [README.md](README.md)

# aGoldenConverter

ファイルを別の種類に変換します。WindowsとLinuxに対応。

ファイル（複数可）を選択（またはドラッグ＆ドロップ）し、それぞれを何に変換するかを選択して、**変換**を押します。結果はアプリのFilesフォルダ、C:\Users\<you>\aGolden\aGoldenConverter\Files（または設定で選択したフォルダ）に保存されます。何もアップロードされることはありません。

| 種類 | 入力 | 出力 | 必要なもの |
|---|---|---|---|
| 動画 | MP4, MKV, WebM, MOV, AVI, WMV, FLV, TS, 3GP… | MP4, MKV, WebM, MOV, AVI, GIF, または音声のみ | ffmpeg |
| 音声 | MP3, FLAC, WAV, AAC, M4A, OGG, Opus, WMA, AIFF… | MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF | ffmpeg |
| 画像 | JPG, PNG, WebP, AVIF, HEIC, GIF, BMP, TIFF, ICO, SVG, PSD… | JPG, PNG, WebP, AVIF, GIF, BMP, TIFF, ICO, PDF | ImageMagick (ffmpegで一般的なものは対応) |
| ドキュメント | DOCX, DOC, ODT, RTF, TXT, Markdown, HTML… | PDF, DOCX, DOC, ODT, RTF, TXT, HTML, Markdown, EPUB, AZW3, MOBI | LibreOffice, pandoc (Kindle: Calibreも) |
| PDF | PDF | より小さいPDF, DOCX, ODT, RTF, TXT, ページ画像, EPUB, AZW3, MOBI | Ghostscript, Calibre, LibreOffice |
| 表計算 | XLSX, XLS, ODS, CSV, TSV, JSON | XLSX, XLS, ODS, CSV, TSV, JSON, PDF, HTML | LibreOffice (CSV, TSV, JSON同士の変換は不要) |
| プレゼンテーション | PPTX, PPT, ODP… | PDF, PPTX, PPT, ODP, スライド画像 | LibreOffice (スライド画像: Ghostscriptも) |
| 電子書籍 | EPUB, MOBI, AZW3, FB2, LIT, PDB, CBZ… | EPUB, AZW3, MOBI, PDF, DOCX, TXT, FB2, RTF | Calibre |
| アーカイブ | ZIP, 7Z, RAR, TAR, TAR.GZ, GZ, BZ2, XZ, CAB, ISO | ZIP, 7Z, TAR, TAR.GZ | 7-Zip |

アプリは、各ファイルに対して意味のある変換のみを提供します。ツールがコンピュータにインストールされていない場合は、"(インストールされていません)"と表示されます。

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15言語：English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文、繁體中文。English以外の言語はローカルAIモデルで翻訳され、その後チェックされました。数行は英語のままであったり、少し不自然に読める場合があります。修正は大歓迎です（issueを開いてください）。

アプリは、デバイスに設定されている言語で起動し、設定されていない場合は英語で起動します。**Settings → Language** でいつでも変更できます。検索ボックス付きの折りたたみ可能なメニューで、各言語はそれぞれの言語名で表示されます。すべてのテキストはアプリ自体に保存されています (`web/lang/`)。オンラインで翻訳されることも、ダウンロードされることもありません。

## スペシャルサンクス

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): 人間の脳みそ、テストとアイデア
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人間の脳みそ、テストとアイデア
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人間の脳みそ、テストとアイデア
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人間の脳みそ、テストとアイデア

## プレビュー

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/converter-convert-dark.png"><img src="docs/screenshots/converter-convert-dark.png" width="420" alt="変換"></a><br><b>変換</b></td><td align="center" valign="top"><a href="docs/screenshots/converter-settings-dark.png"><img src="docs/screenshots/converter-settings-dark.png" width="420" alt="設定 (すべてオフ、架空のパス)"></a><br><b>設定 (すべてオフ、架空のパス)</b></td></tr>
</table>

<sub>スクリーンショットは、このコードから生成されたアプリ自身のインターフェースです (名前の横にある小さな *Web* ラベルは、それらを取得したプレビューモードです)。表示されているパスは架空のものです (`C:\Users\You\…`).</sub>

## 初回起動

初めて起動する時 (およびアップデート後に一度)、短い**初期設定**が設定項目を一つずつ画面に表示して進みます。変更しない限り何も変わりません。**初期設定をスキップ**すると、すべてデフォルトのままになり、設定 → 初期設定 → **初期設定を再実行**で再度表示できます。**終了前に確認** (設定、オフ) をオフにすると、Xボタンや終了時に確認ダイアログが表示されます。

## ツール

**Settings → Tools** は、コンピューター上にあるかどうかに関わらず、各無料ツールとその用途をリスト表示します。

- **Windows:** 見つからないツールには **入手する** ボタンがあります。それを押すと、ファイル名、サイズ、場所を確認した後に、そのツールの公式ファイルをダウンロードします。ffmpeg は
  [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds) から、pandoc、7-Zip、Ghostscript、ImageMagick、Calibre はそれぞれの GitHub リリースから、LibreOffice は The Document Foundation のダウンロードサーバー (download.documentfoundation.org) からダウンロードされます。ファイルは最初にチェックされます。GitHub が提供する SHA-256 ハッシュ値、または (LibreOffice の場合) The Document Foundation による署名に対してです。その後、それぞれのインストーラーが開きます (ffmpeg と pandoc は共有の aGolden ツールフォルダに展開されます。下記参照)。ダウンロードは、共有の aGolden ツールフォルダ内の .downloads フォルダに保存され、各ダウンロード後に空になります。
- **入手する** で入手したツールは、1 つのフォルダ `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`) に保存されます。他の aGolden アプリも同じフォルダを使用するため、あるアプリで入手したツールは他のアプリから見つけることができます。一度入手すれば十分です。最初にこのフォルダ、次に選択したファイル、通常のインストールフォルダ、そして PATH が検索されます。
- **Linux:** リストには、不足しているツールをインストールするためのコマンドが表示されます (例: `sudo apt install libreoffice`)。
- 各ツールには **公式サイト** ボタンもあります。
- 既に別の場所にツールをお持ちですか？アプリは、通常のインストールフォルダ、winget、Chocolatey、Scoop のフォルダ、そして PATH 内でもツールを検索します。または、**ファイルを選択…** を押して、ご自身のコピーを指定することもできます (このデバイスでのみ記憶されます。**選択を忘れる** で解除できます)。他のアプリのフォルダは検索しません。ツールのカードにツールが不足している旨が表示されます (例: "Calibre が必要です: Settings → Tools")。

## Install

[Releases](https://github.com/SirGoldenTaco/agoldenconverter-public/releases) から最新ファイルをダウンロードしてください:

- **Windows:** `aGoldenConverter.exe` (インストール不要です)。
- **Linux:** `aGoldenConverter.AppImage`: 実行可能ファイルとして実行を許可 (`chmod +x`) してから起動してください。

**最初は何も有効になっていません。** 設定のすべてのスイッチはオフの状態です。アプリは、あなたが指示する (設定 → 更新を確認) 場合、またはそれを有効にした場合にのみ、起動するたびに更新を確認します。見つかった新しいバージョンは、**「更新を確認」時にすぐにインストール** (設定 → 更新, 最初はオフ) を有効にしない限り、「更新」ボタンを押したときにのみインストールされます。

.exe と AppImage は、配置したどのフォルダからでも実行でき、いつでも移動できます。アプリが保持するデータは、
独自のフォルダに保存されます ( [保存場所](#where-it-keeps-things) を参照)。アプリの隣には保存されません。

## 何をインターネットに送信するか

単体では：何も送信しません。起動時にインターネットから何も読み込まれません（スペルチェッカーはオフです）。ファイルは
お使いのコンピューターで変換され、決してコンピューターから離れません。

- **入手する** (Windows、クリックして「はい」と答えた場合のみ)：そのツールのリリースページ（api.github.com、または
  LibreOfficeの場合はdownload.documentfoundation.org）に最新バージョンがあるかどうかを問い合わせ、そのファイルをダウンロードします。
- **✨ 伝えたいことを言う** (オプション、オフ：設定 → Claude、ご自身のClaude APIキーを使用)：あなたの言葉と、各ファイルの名前、サイズ、種類、および変換可能な形式が、あなたのキーとともにAnthropicのAPIに送信されます。ファイル自体は決して送信されません。Anthropicに料金を支払います。
- **AIはあなたが望むまで姿を現しません。** 設定 → **AI機能を表示** がオフの状態で起動します：オンに切り替えるまで、アプリ内のどこにもAIに関する表示はなく、すべてのAI設定はオフになっており、何もAIに送信されません。
- **アップデートを確認:** このリポジトリのリリースページに最新バージョンがあるかどうかを問い合わせます。
- **ウェブサイト:** クリックしたときにのみ、ブラウザでこのツールのウェブサイトを開きます。
- **aGoldenHubカードとバー** (設定 → aGoldenHub)：カードには、他の公開されているaGoldenアプリのいずれかが表示され、[aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)へのリンクがあります。**アプリの下部にaGoldenHubバーを表示** (最初はオフ) は、それらを通過するバーを追加します。どちらも
  プレーンなリンクです：クリックするまで何も読み込まれたり送信されたりしません。

## どこに保存するか

- **Windows:** アプリが保存するものはすべて、あなたの Windows アカウントにある 1 つのフォルダ `C:\Users\<you>\aGolden\aGoldenConverter` に保存されます:
  `Settings` (アプリの設定、アプリ用の LibreOffice の設定、選択したツール、Claude API キー (追加した場合))、`Files` (変換されたファイル。別のフォルダを選択しない限り)、そしてアプリがヘルパープログラムを必要とする場合は `bin` (起動するたびに SHA-256 でチェックされます。一時フォルダから実行されることはありません)。 あなたのアカウントのみが開くことができ、共有 PC の各アカウントはそれぞれ独自のフォルダを持ちます。
- **Linux:** 同様に、`~/aGolden/aGoldenConverter` に保存されます。
- **.exe (または AppImage) は任意のフォルダに配置でき、いつでも移動できます:** どこに配置されても依存関係はありません。 アプリ自身で移動することはありません。
- **以前のバージョンからの移行:** 設定は `%APPDATA%\aGoldenConverter` (Linux `~/.config/aGoldenConverter`) から一度ここに移動されます。 古いフォルダはコピーがチェックされた後にのみ削除されます。 以前のバージョンで使用されていたファイルがまだ含まれているファイルフォルダは引き続き使用されます (何も自動的に移動しません)。
- **キー (Claude API キー) は暗号化して保存されます:** Windows では、あなたの Windows アカウントの保護 (DPAPI) を使用し、Linux ではシステムキーリング (キーリングがない場合: アプリが実行されている間のみ、次回は再度入力する必要があります) を使用します。 以前のバージョンでプレーンテキストで保存されていたキーは、最初に読み取るときに暗号化されます。

**設定 → 変更…** で別のフォルダを選択できます。**デフォルトを使用** で元に戻します。 変更すると、アプリはすでに保存されているものを移動するかどうか尋ねます。 自分で選択したフォルダからは何も移動しません (アプリ自身の Files フォルダからのみ)。 そのフォルダ内の他のものはそのまま残り、アプリ自身のファイルがない場合は何も尋ねられません。 設定 → **このアプリのフォルダ** → **開く** でアプリ自身の場所を表示できます。

## コンピューターに書き込まれるもの

アプリが実行中は、約2秒に1回、自身の `Settings` フォルダ内に存在する2つの小さなメモファイル (`quit.txt` と `raise.txt`) を確認します。`quit.txt` は、[aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) がアプリを更新、アンインストール、または閉じる前に残すファイル、またはアプリの **強制終了** を選択した場合の2番目のアプリインスタンスによって残されるファイルです（開いているインスタンスは通常の方法で終了します）。`raise.txt` は、アプリがすでに開いている状態で [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) からアプリをクリックすると、[aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) が残すファイルです（アプリが前面に表示されます）。アプリはメモファイルを削除し、その内容を読み取りません。また、起動時に残っているメモファイルも削除します。オンラインに接続されることはありません。

変換されたファイルは、C:\Users\<you>\aGolden\aGoldenConverter\Files (Linux: ~/aGolden/aGoldenConverter/Files; または選択したフォルダ) に保存されます。変換中は、ファイルが完了すると削除される一時フォルダ、アプリの LibreOffice 設定、および「ファイルを選択…」で選択したツールが `Settings` フォルダに保存されます。pandoc をインストールした場合、アプリのフォルダに保存され、共有 aGolden ツールフォルダ内の .downloads フォルダにツールがダウンロードされます（各ツールのダウンロード後に空になります）。

## ffmpeg

このアプリは、動画、音声、および多くの画像に **ffmpeg** を使用しますが、同梱されていません。ライセンス (GNU GPL) に従って、製作者からご自身で入手する必要があります。

- **Windows:** **設定 → ツール → 入手** を押すと、ファイル名、サイズ、場所を指定した後、[BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds) (GitHub; そのページには、各ビルドがどのように作成され、どのソースから作成されたかが示されています) から最新の安定版 ffmpeg ビルドがダウンロードされます。ダウンロードしたファイルに対して GitHub が提供する SHA-256 ハッシュ値を確認し、`ffmpeg.exe` と `ffprobe.exe` (ビルドのライセンス付き) をアプリ自身のフォルダに展開します。Windows にインストールされることはありません。展開には Windows 自身の `tar.exe` ( `System32` 内) が使用されます。失敗した場合は、Windows PowerShell の `Expand-Archive` が試されます。どちらも Windows の一部であり、非表示で実行され、インターネット経由で追加のデータは送信されません。どちらも動作しない場合は、それぞれの応答とダウンロードしたファイルの保存場所を示すメッセージが表示され、ご自身で展開して **ファイルを選択…** (このメッセージは現時点では英語のみ) を使用できます。
- **入手** からの ffmpeg は、`%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`) の 1 つのフォルダに保存されます。他の aGolden アプリも同じフォルダを使用するため、いずれかのアプリで入手した ffmpeg は、他のアプリから見つけることができます。一度入手すれば十分です。最初にこのフォルダ、次に選択したファイル、通常のインストールフォルダ、そして PATH が検索されます。
- **既に ffmpeg をお持ちですか？** アプリは、通常のインストールフォルダ、winget、Chocolatey、Scoop のフォルダ、および PATH 内でも ffmpeg を検索します。または、**ファイルを選択…** (設定 → ツール) を押して、ご自身のコピーを指定できます (このデバイスでのみ記憶されます。**選択を忘れる** で解除できます)。他のアプリ自身のフォルダは検索しません。
- **Linux:** システムのパッケージマネージャーを使用してインストールしてください (例: `sudo apt install ffmpeg`)。

ffmpeg が存在しない場合、アプリはその旨を通知します。

その他のツール (LibreOffice、pandoc、Calibre、Ghostscript、ImageMagick、7-Zip) はアプリの一部ではありません。それぞれの製作者から、それぞれのライセンスの下でご自身でインストールする必要があります。

## ポップアップとコマンドウィンドウ

すべての質問とメッセージは、アプリ独自のポップアップで、独自の見た目になります。コマンドウィンドウが表示されるのは2つの場合のみで、その前にアプリ内のポップアップで、何をするのかが通知されます。アップデートのインストール時（**バージョン…へのアップデート**、**強制アップデート**、または**アップデート確認時にすぐにインストール**：Windowsのコマンドプロンプトはアプリが閉じるのを待ち、古い.exeを新しいバージョンに置き換え、アプリを再度開き、自身を閉じます）、および「Danger zone（危険地帯）」の**アプリのリセット** / **アンインストール**時（アプリが閉じたら作業を完了します）。

**強制終了**（すでに1つ開いている状態で2つ目のコピーを開いた場合に表示）：開いているコピーが管理者として実行されており、Windowsが閉じない場合、ポップアップでその旨を通知し、最初に確認します。**はい**と答えると、アプリは1回だけウィンドウなしでWindows PowerShellを起動し、Windowsに管理者権限を要求します（Windowsが独自の質問を表示します）そして、そのコピーを閉じます。それ以上の処理は行われません。**いいえ**を選択すると、すべて元の状態のままになります。

**終了しますか？**という質問（**終了前に確認する**がオンになっている場合に表示）には、**今後尋ねない**というチェックボックスがあります。これにチェックを入れて**終了**ボタンを押すと、**終了前に確認する**がオフになり、設定で再度オンにすることができます。他のポップアップにはこのようなチェックボックスはなく、「Danger zone（危険地帯）」やファイル移動/削除を行うものは、毎回確認を求めます。

## 自分で確認する

- **コード:** アプリが実行されるすべてのものがこのリポジトリにあります (`desktop/` および `web/`)。
- **GitHub によってビルド:** すべてのリリースは、このコードから GitHub Actions によって作成されます ([`.github/workflows/build.yml`](.github/workflows/build.yml))。GitHub 自身のマシン (Windows および Linux) 上でビルドされ、手動でアップロードされることはありません。各リリースはコミットを記録し、正確なビルドへのリンクを提供します。
- **署名された証明:** GitHub は、どのビルドが各ファイルを作成したかの記録に署名します。 [GitHub CLI](https://cli.github.com) を使用すると：

  ```
  gh attestation verify aGoldenConverter.exe -R SirGoldenTaco/agoldenconverter-public
  gh attestation verify aGoldenConverter.AppImage -R SirGoldenTaco/agoldenconverter-public
  ```

- **SHA-256 と VirusTotal:** 各リリースには、各ファイルの SHA-256 ハッシュ値と、VirusTotal スキャンへのリンク（約 70 のウイルス対策エンジン）が記載されています。
- **ログサーバーはありません:** このアプリは、ログやレポートを送信する宛先を持っていません。
- **自分でビルドする:** リポジトリをフォークして *Build apps* ワークフローを実行するか、PC 上で (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## 削除方法

> ⚠️ **アプリをリセット** と **アンインストール** は元に戻せません: 設定、Claude APIキー、および「ファイルを選択…」で指定したツールを削除します。**保存したファイルは、** 以下のチェックボックスをオンにしない限り残ります。

**アプリ内から:** 設定 → **危険地帯** (濃い赤色で、開くまで折りたたまれています)。ボタンを3回押し、アプリがもう一度確認し、削除するものと残すものを正確に表示します。はいと答えない限り、何も起こりません。

- **アプリをリセット** は `Settings` フォルダを空にして、再度開きます。
- **アンインストール** は `Settings` と `bin`、ショートカット、およびWindowsの起動時 (Linux: ログイン時) に削除し、.exeファイルの場所を教えてくれます (アプリのフォルダ内にある場合にのみ削除されます。それ以外の場合は自分で削除してください)。
  **変換されたファイルは残ります**。ただし、**保存したファイルも削除する (Nファイル、X MB)** (デフォルトではオフ) にチェックを入れると削除されます。自分で選択したフォルダは常に残ります。アプリのフォルダは、中に何も残っていない場合にのみ削除されます。

**手動で:**

**Windows:** トレイも含めてアプリを閉じ、`aGoldenConverter.exe` を配置した場所から削除し、次に `C:\Users\<you>\aGolden\aGoldenConverter` (その `Files` フォルダには保存したファイルが含まれています: 必要に応じて保持してください) を削除します。*Windows起動時に開始* を有効にした場合は、最初に無効にしてください。*入手* で入手したツールは、`%LOCALAPPDATA%\aGolden tools` にあります (他の aGolden アプリでも使用します: 必要ない場合は削除してください)。

**Linux:** トレイも含めてアプリを閉じ、`aGoldenConverter.AppImage` を削除し、次に `~/aGolden/aGoldenConverter` を削除します。*ログイン時に開始* を有効にした場合は、最初に無効にしてください (または `~/.config/autostart` 内のファイルを削除してください)。システムキーリングに保存されているキーは、デスクトップのキーリングアプリで削除するまでそこに残ります。ツールは `~/.local/share/aGolden tools` にあります。

## 変更点

[CHANGELOG.md](CHANGELOG.md) を参照してください。

## ライセンス

MIT、[LICENSE](LICENSE) を参照してください。無料で使用しているツールにはそれぞれ独自のライセンスがあります (上記参照)。保証なしで現状のまま提供される趣味のプロジェクトです。
