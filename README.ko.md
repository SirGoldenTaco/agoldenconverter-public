<!-- source-sha256: 3ca944a221a47b1def690e9fc2aefd6f76af83c44c8ae5cd0d753c5520e40173 -->
> 이 페이지는 기계 번역되었으며 오류가 있을 수 있습니다. 영어 페이지가 기준입니다: [README.md](README.md)

# aGoldenConverter

파일의 형식을 다른 형식으로 변환하는 앱입니다. Windows 및 Linux에서 사용 가능합니다.

파일 하나 또는 여러 개를 선택(또는 드래그 앤 드롭)하고, 각각을 어떤 형식으로 변환할지 선택한 다음 **변환**을 누릅니다. 결과는 앱의 Files 폴더인 C:\Users\<you>\aGolden\aGoldenConverter\Files (또는 설정에서 선택한 폴더)에 저장됩니다. 어떤 내용도 업로드되지 않습니다.

| 종류 | 원본 | 대상 | 필요 |
|---|---|---|---|
| 비디오 | MP4, MKV, WebM, MOV, AVI, WMV, FLV, TS, 3GP… | MP4, MKV, WebM, MOV, AVI, GIF, 또는 오디오만 | ffmpeg |
| 오디오 | MP3, FLAC, WAV, AAC, M4A, OGG, Opus, WMA, AIFF… | MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF | ffmpeg |
| 이미지 | JPG, PNG, WebP, AVIF, HEIC, GIF, BMP, TIFF, ICO, SVG, PSD… | JPG, PNG, WebP, AVIF, GIF, BMP, TIFF, ICO, PDF | ImageMagick (ffmpeg가 일반적인 형식을 처리합니다) |
| 문서 | DOCX, DOC, ODT, RTF, TXT, Markdown, HTML… | PDF, DOCX, DOC, ODT, RTF, TXT, HTML, Markdown, EPUB, AZW3, MOBI | LibreOffice, pandoc (Kindle: Calibre도 필요) |
| PDF | PDF | 더 작은 PDF, DOCX, ODT, RTF, TXT, 페이지 이미지, EPUB, AZW3, MOBI | Ghostscript, Calibre, LibreOffice |
| 스프레드시트 | XLSX, XLS, ODS, CSV, TSV, JSON | XLSX, XLS, ODS, CSV, TSV, JSON, PDF, HTML | LibreOffice (CSV, TSV 및 JSON 간 변환: 필요 없음) |
| 프레젠테이션 | PPTX, PPT, ODP… | PDF, PPTX, PPT, ODP, 슬라이드 이미지 | LibreOffice (슬라이드 이미지: Ghostscript도 필요) |
| 전자책 | EPUB, MOBI, AZW3, FB2, LIT, PDB, CBZ… | EPUB, AZW3, MOBI, PDF, DOCX, TXT, FB2, RTF | Calibre |
| 압축 파일 | ZIP, 7Z, RAR, TAR, TAR.GZ, GZ, BZ2, XZ, CAB, ISO | ZIP, 7Z, TAR, TAR.GZ | 7-Zip |

앱은 각 파일에 대해 의미 있는 변환만 제공합니다. 컴퓨터에 해당 도구가 설치되어 있지 않으면 "(설치되지 않음)"이라고 표시됩니다.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15개 언어: 영어, 프랑스어, 스페인어, 독일어, 포르투갈어 (브라질), 이탈리아어, 네덜란드어, 폴란드어, 러시아어,
우크라이나어, 터키어, 일본어, 한국어, 간체中文 및 번체中文. 영어 외의 모든 언어는 로컬 AI 모델로 번역되었으며 이후 확인되었습니다. 몇몇 문장은 영어로 남아 있거나 약간 어색하게 읽힐 수 있습니다. 수정 사항은 언제든지 환영합니다 (이슈를 열어주세요).

앱은 장치에 해당 언어가 설정되어 있는 경우 해당 언어로 열리고, 그렇지 않은 경우 영어로 열립니다. **설정 → 언어**에서 언제든지 변경할 수 있습니다: 검색 상자가 있는 접을 수 있는 메뉴이며, 각 언어는 해당 언어 이름으로 표시됩니다. 모든 텍스트는 앱 자체에 포함되어 있습니다 (`web/lang/`): 온라인으로 번역되는 내용도 없고 다운로드되는 내용도 없습니다.

## 특별 감사

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): 인간 두뇌, 테스트 및 아이디어 제공
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 인간 두뇌, 테스트 및 아이디어 제공
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 인간 두뇌, 테스트 및 아이디어 제공
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 인간 두뇌, 테스트 및 아이디어 제공

## 미리보기

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/converter-convert-dark.png"><img src="docs/screenshots/converter-convert-dark.png" width="420" alt="Convert"></a><br><b>Convert</b></td><td align="center" valign="top"><a href="docs/screenshots/converter-settings-dark.png"><img src="docs/screenshots/converter-settings-dark.png" width="420" alt="Settings (everything off, made-up paths)"></a><br><b>Settings (everything off, made-up paths)</b></td></tr>
</table>

<sub>위 스크린샷은 이 코드로 만들어진 앱 자체 인터페이스입니다 (이름 옆의 작은 *Web* 라벨은 스크린샷을 캡처한 미리보기 모드입니다). 표시된 경로는 가짜 경로(`C:\Users\You\…`)입니다.</sub>

## 첫 실행

처음 실행할 때 (그리고 업데이트 후 한 번), 짧은 **시작 설정**이 각 설정을 한 화면씩 안내합니다. 변경하지 않으면 아무것도 바뀌지 않습니다. **시작 설정 건너뛰기**는 모든 설정을 그대로 두고, 설정 → 시작 설정 → **시작 설정 다시 실행**을 통해 다시 표시할 수 있습니다. **종료 전 확인** (설정, 꺼짐)은 X 버튼 및 종료 시 먼저 확인 메시지를 표시합니다.

## 도구

**Settings → Tools**에는 각 무료 도구가 컴퓨터에 있는지, 그리고 무엇에 쓰이는지가 나와 있습니다.

- **Windows:** 찾을 수 없는 도구에는 **다운로드** 버튼이 있습니다. 이 버튼을 누를 때만, 그리고 어떤 파일을 얼마나 큰 크기로 어디에서 받는지 알려 준 뒤에만 해당 도구의 공식 파일을 내려받습니다. ffmpeg는 [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)에서, pandoc, 7-Zip, Ghostscript, ImageMagick, Calibre는 각자의 GitHub 릴리스에서, LibreOffice는 The Document Foundation의 다운로드 서버(download.documentfoundation.org)에서 받습니다. 파일은 먼저 확인합니다. GitHub가 그 파일에 대해 제공하는 SHA-256과 대조하거나, (LibreOffice의 경우) The Document Foundation의 서명을 확인합니다. 그런 다음 도구 자체의 설치 프로그램이 열립니다(ffmpeg와 pandoc은 대신 공유 aGolden 도구 폴더에 압축이 풀립니다. 아래 참조). 내려받은 파일은 공유 aGolden 도구 폴더 안의 .downloads 폴더에 들어가며, 매번 끝난 뒤 비워집니다.
- **다운로드**로 받은 도구는 한 폴더 `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`)에 보관됩니다. 다른 aGolden 앱도 같은 폴더를 쓰므로, 한 앱에서 받은 도구를 다른 앱도 찾습니다. 한 번만 받으면 됩니다. 이 폴더를 가장 먼저 찾고, 그다음 직접 선택한 파일, 일반적인 설치 폴더, PATH 순으로 찾습니다.
- **Linux:** 목록에 빠진 도구를 설치하는 명령이 표시됩니다(예: `sudo apt install libreoffice`).
- 모든 도구에는 **웹사이트 방문** 버튼도 있습니다.
- 도구가 이미 다른 곳에 있나요? 앱은 일반적인 설치 폴더(최신 버전 우선), winget, Chocolatey, Scoop의 폴더, 그리고 PATH에서도 도구를 찾습니다. 또는 **파일 선택…**을 눌러 가지고 있는 사본을 지정하세요(이 기기에만 기억되며, **선택 취소**로 되돌립니다). 다른 앱의 자체 폴더는 절대 들여다보지 않습니다. 도구가 없는 파일은 카드에 그렇게 표시됩니다(예: "Needs Calibre: Settings → Tools").

## Install

[Releases](https://github.com/SirGoldenTaco/agoldenconverter-public/releases)에서 최신 파일을 다운로드하세요:

- **Windows:** `aGoldenConverter.exe` (설치 불필요).
- **Linux:** `aGoldenConverter.AppImage`: 실행 파일로 허용 (`chmod +x`)한 다음 실행합니다.

**처음에는 모든 기능이 꺼져 있습니다.** 설정의 모든 스위치는 꺼진 상태로 시작합니다. 앱은 업데이트 확인 요청 시 (설정 → 업데이트 확인) 또는 해당 옵션을 켜면 앱을 열 때마다 업데이트를 확인합니다. 찾은 새 버전은 "업데이트" 버튼을 누르기 전까지 설치되지 않으며, **업데이트 확인 시 즉시 설치** (설정 → 업데이트, 기본적으로 꺼짐) 옵션을 켜면 설치됩니다.

.exe 파일과 AppImage 파일은 어느 폴더에 넣든 실행되고, 언제든지 이동할 수 있습니다. 앱이 데이터를 저장하는 위치는 자체 폴더 ( [Where it keeps things](#where-it-keeps-things) 참조)이며, 앱 파일 옆에 저장되지 않습니다.

## 인터넷으로 전송하는 정보

기본적으로: 아무것도 전송하지 않습니다. 앱을 열 때 인터넷에서 어떤 내용도 로드되지 않습니다 (맞춤법 검사 기능은 꺼져 있습니다). 파일은
컴퓨터에서 변환되며 절대로 컴퓨터를 벗어나지 않습니다.

- **확인하기** (Windows, 사용자가 누르고 '예'를 선택한 경우에만): 해당 도구의 릴리스 페이지 (api.github.com 또는 LibreOffice의 경우 download.documentfoundation.org)에 최신 버전을 요청한 다음 해당 파일 하나를 다운로드합니다.
- **✨ 원하는 대로 말하기** (선택 사항, 기본적으로 꺼짐: 설정 → Claude, 본인의 Claude API 키 필요): 사용자의 말과 각 파일의 이름, 크기, 종류 및 변환 가능한 형태가 사용자의 키와 함께 Anthropic의 API로 전송됩니다. 파일 자체는 절대로 전송되지 않습니다. Anthropic에 비용을 지불합니다.
- **AI는 사용자가 원할 때까지 보이지 않습니다.** 설정 → **AI 기능 표시**를 켜면 앱 내 어디에도 AI 관련 내용이 표시되지 않고, 모든 AI 설정이 꺼져 있으며, AI로 어떤 내용도 전송되지 않습니다.
- **업데이트 확인:** 이 저장소의 릴리스 페이지에 최신 버전이 있는지 확인합니다.
- **웹사이트:** 사용자가 클릭할 때만 브라우저에서 해당 도구의 웹사이트를 엽니다.
- **aGoldenHub 카드 및 막대** (설정 → aGoldenHub): 카드는 다른 공개 aGolden 앱 중 하나를 표시하며 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)로 연결됩니다. **앱 하단에 aGoldenHub 막대 표시** (기본적으로 꺼짐)는 해당 앱들을 탐색할 수 있는 막대를 추가합니다. 둘 다
일반 링크이며, 클릭할 때까지 어떤 내용도 로드되거나 전송되지 않습니다.

## 데이터를 저장하는 위치

- **Windows:** 앱이 저장하는 모든 데이터는 Windows 계정의 한 폴더인 `C:\Users\<you>\aGolden\aGoldenConverter`에 있습니다.
  `Settings` (앱 설정, LibreOffice 설정, 선택한 도구, Claude API 키 (추가한 경우)), `Files` (변환된 파일, 다른 폴더를 선택하지 않은 경우) 및 앱에 보조 프로그램이 필요한 경우 `bin` (시작할 때마다 SHA-256으로 확인; 임시 폴더에서 실행되는 것은 없음)이 있습니다. 계정만 열 수 있으므로 공유 PC의 각 계정은 자체 폴더를 갖습니다.
- **Linux:** 동일하게 `~/aGolden/aGoldenConverter`에 저장됩니다.
- **.exe (또는 AppImage)는 어느 폴더에든 위치할 수 있으며** 언제든지 이동할 수 있습니다. 위치에 의존하는 것은 없습니다. 스스로 이동하지 않습니다.
- **이전 버전에서 전환하는 경우:** 설정이 한 번 `%APPDATA%\aGoldenConverter` (Linux `~/.config/aGoldenConverter`)에서 이곳으로 이동합니다. 이전 폴더는 복사가 확인된 후에만 제거됩니다. 이전 버전에서 사용하던 파일 폴더에 파일이 남아 있는 경우 계속 사용됩니다 (스스로 이동하지 않음).
- **키 (Claude API 키)는 암호화되어 저장됩니다:** Windows에서는 계정에 대한 Windows 자체 보호 (DPAPI)를 사용하고, Linux에서는 시스템 키링 (키링이 없는 경우: 앱이 실행되는 동안만, 따라서 다음에 다시 입력해야 함)을 사용합니다. 이전 버전에서 일반 텍스트로 저장된 키는 처음 읽을 때 암호화됩니다.

**설정 → 변경…**을 통해 다른 폴더를 선택하고, **기본값 사용**으로 되돌릴 수 있습니다. 변경하면 앱에서 이미 저장된 데이터를 이동할지 묻습니다. 사용자가 선택한 폴더의 데이터는 이동되지 않으며 (앱 자체의 파일 폴더에서만 이동), 해당 폴더의 다른 데이터는 그대로 유지됩니다. 해당 폴더에 앱의 데이터가 없으면 아무것도 묻지 않습니다. 설정 → **앱 폴더** → **열기**를 클릭하면 앱 자체의 위치를 확인할 수 있습니다.

## 컴퓨터에 기록되는 내용

앱이 실행되는 동안, 앱은 자체 `Settings` 폴더에서 두 개의 작은 메모 파일을 약 2초마다 확인합니다: [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)가 업데이트, 제거 또는 앱을 닫기 전, 또는 앱의 **강제 종료**를 선택했을 때 (열린 복사본은 정상적으로 종료됨) 남기는 `quit.txt` 파일과, aGoldenHub에서 앱이 이미 열려 있을 때 클릭하여 앱을 전면으로 가져오는 경우 남기는 `raise.txt` 파일입니다. 앱은 메모 파일을 삭제하고 그 안의 내용을 읽지 않습니다. 또한 시작 시 남은 메모 파일도 삭제합니다. 어떠한 정보도 온라인으로 전송되지 않습니다.

C:\Users\<you>\aGolden\aGoldenConverter\Files (Linux: ~/aGolden/aGoldenConverter/Files; 또는 사용자가 선택한 폴더)에 변환된 파일이 저장됩니다. 변환하는 동안 앱 자체의 임시 폴더를 사용하며, 파일 변환이 완료되면 삭제됩니다. LibreOffice의 앱 설정과 "파일 선택…"으로 선택한 도구는 앱의 `Settings` 폴더에 저장됩니다. pandoc을 설치한 경우 앱 폴더에 저장되고, 도구 다운로드는 공유 aGolden 도구 폴더 내의 .downloads 폴더에 저장됩니다 (각 다운로드 후 비워집니다).

## ffmpeg

앱은 비디오, 사운드 및 많은 이미지에 **ffmpeg**를 사용하지만, 함께 제공되지는 않습니다. GNU GPL 라이선스 하에 직접 제작사에서 구해야 합니다.

- **Windows:** **설정 → 도구 → 다운로드**. 이 버튼을 누르고 파일, 크기, 위치를 지정하면 [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds) (GitHub; 해당 페이지에서 각 빌드가 어떻게 만들어지고 어떤 소스를 사용하는지 확인할 수 있음)에서 최신 안정 버전의 ffmpeg를 다운로드하여, GitHub에서 제공하는 SHA-256 체크섬으로 검증한 후 `ffmpeg.exe` 및 `ffprobe.exe` (빌드의 라이선스와 함께)를 앱의 폴더에 압축 해제합니다. Windows에 별도로 설치되지 않습니다. 압축 해제는 Windows의 자체 `tar.exe` ( `System32`에 있음)를 사용하며, 실패할 경우 Windows PowerShell의 `Expand-Archive`를 시도합니다. 둘 다 Windows의 일부이며 숨겨진 상태로 실행되며, 추가적인 데이터가 인터넷으로 전송되지 않습니다. 둘 다 작동하지 않으면 각 프로그램의 응답 메시지와 다운로드된 파일의 위치가 표시되므로 직접 압축을 풀고 **파일 선택…** (이 메시지는 현재 영어로만 제공됨)을 사용할 수 있습니다.
- **다운로드**에서 얻은 ffmpeg는 `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`) 폴더에 저장됩니다. 다른 aGolden 앱도 동일한 폴더를 사용하므로, 다른 앱에서 ffmpeg를 다운로드하면 다른 앱에서도 찾을 수 있습니다. 한 번만 다운로드하면 됩니다. 앱은 먼저 이 폴더, 선택한 파일, 일반 설치 폴더 및 PATH를 순서대로 검색합니다.
- **이미 ffmpeg가 설치되어 있나요?** 앱은 일반 설치 폴더, winget, Chocolatey 및 Scoop 폴더, 그리고 PATH에서도 ffmpeg를 찾습니다. 또는 **파일 선택…** (설정 → 도구)을 눌러 ffmpeg가 설치된 위치를 지정할 수 있습니다 (이 장치에서만 기억되며, **선택 취소**를 누르면 설정이 초기화됩니다). 다른 앱의 폴더는 검색하지 않습니다.
- **Linux:** 시스템 패키지 관리자를 사용하여 설치하십시오 (예: `sudo apt install ffmpeg`).

ffmpeg가 설치되어 있지 않으면 앱에서 알려줍니다.

다른 도구 (LibreOffice, pandoc, Calibre, Ghostscript, ImageMagick, 7-Zip)는 앱의 일부가 아니므로, 제작사에서 직접 다운로드하여 해당 라이선스 하에 설치해야 합니다.

## 팝업 및 명령 창

모든 질문과 메시지는 앱 자체의 팝업으로, 자체적인 모양을 가집니다. 명령 창은 두 가지 경우에만 표시되며, 앱 내 팝업이 먼저 표시되어 수행할 작업을 알려줍니다. 업데이트 설치 시 (**v…으로 업데이트**, **강제 업데이트** 또는 **업데이트 확인 시 즉시 설치**: Windows의 명령 프롬프트는 앱이 닫힐 때까지 기다린 후 이전 .exe 파일을 새 버전으로 대체하고 앱을 다시 열고 자체적으로 닫습니다.) 그리고 위험 구역의 **앱 초기화** / **제거** (앱이 닫힌 후 작업을 완료합니다.) 시에 해당됩니다.

**강제 종료** (이미 실행 중인 앱을 두 번째로 열 때 제공): 실행 중인 앱이 관리자 권한으로 실행되고 Windows에서 종료를 거부하는 경우 팝업이 이를 알리고 먼저 확인합니다. **예**를 클릭한 후에만 앱이 한 번 Windows PowerShell을 창 없이 시작하여 Windows에 관리자 권한을 요청합니다 (Windows는 자체 질문을 표시함). 그리고 해당 앱을 닫습니다. 다른 작업은 수행되지 않습니다. **아니요**를 선택하면 모든 것이 그대로 유지됩니다.

**종료하시겠습니까?** 질문 (종료 전 확인이 켜져 있을 때 표시)에는 **다시 묻지 않기** 확인란이 있습니다. 이 확인란을 선택하고 **종료**를 누르면 **종료 전 확인**이 꺼지고 설정에서 다시 켤 수 있습니다. 다른 팝업에는 이러한 확인란이 없으며, 위험 구역 및 파일 이동 또는 삭제 작업은 매번 확인합니다.

## 직접 확인하기

- **코드:** 앱이 실행되는 모든 것은 이 저장소에 있습니다 (`desktop/` 및 `web/`).
- **GitHub에서 빌드:** 모든 릴리스는 이 코드([`.github/workflows/build.yml`](.github/workflows/build.yml))에서 GitHub Actions에 의해 만들어지며, GitHub 자체의 머신(Windows 및 Linux)에서 이루어집니다. 수동으로 업로드되는 것은 없습니다. 각 릴리스는 커밋 이름을 지정하고 정확한 빌드에 대한 링크를 제공합니다.
- **서명된 증명:** GitHub는 각 파일을 만든 빌드를 기록합니다. [GitHub CLI](https://cli.github.com)를 사용하면:

  ```
  gh attestation verify aGoldenConverter.exe -R SirGoldenTaco/agoldenconverter-public
  gh attestation verify aGoldenConverter.AppImage -R SirGoldenTaco/agoldenconverter-public
  ```

- **SHA-256 및 VirusTotal:** 각 릴리스에는 모든 파일의 SHA-256이 나열되어 있으며, VirusTotal 검사 링크(약 70개의 백신 엔진)가 연결되어 있습니다.
- **로그 서버 없음:** 이 앱은 로그나 보고서를 보낼 주소가 없습니다.
- **직접 빌드:** 저장소를 포크하고 *앱 빌드* 워크플로우를 실행하거나, PC에서 (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## 제거하기

> ⚠️ **앱 초기화** 및 **제거**는 되돌릴 수 없습니다. 설정, Claude API 키, 그리고 “파일 선택…”으로 지정한 도구를 삭제합니다. **저장한 파일은** 아래 확인란을 선택하지 않는 한 유지됩니다.

**앱 내:** 설정 → **위험 구역** (진한 빨간색, 열기 전까지 접혀 있음). 버튼을 3번 누르면 앱이 한 번 더 확인하고 삭제되는 내용과 유지되는 내용을 정확히 보여줍니다. "예"라고 응답해야만 실행됩니다.

- **앱 초기화**는 `Settings` 폴더를 비우고 다시 엽니다.
- **제거**는 `Settings` 및 `bin` 폴더, 바로 가기, 그리고 Windows 시작 시 (Linux: 로그인 시) 실행되던 항목을 제거한 다음, `.exe` 파일의 위치를 알려줍니다 (`.exe` 파일은 앱 폴더 안에 있는 경우에만 삭제됩니다. 그렇지 않은 경우 직접 삭제해야 합니다). **변환된 파일은** 유지되지만, **저장된 파일도 삭제 (N개 파일, X MB)** 확인란을 선택하면 삭제됩니다 (기본적으로 선택 해제됨). 직접 선택한 폴더는 항상 유지됩니다. 앱 폴더는 내용이 아무것도 남지 않은 경우에만 삭제됩니다.

**수동으로:**

**Windows:** 트레이에서도 닫고 `aGoldenConverter.exe` 파일을 어디에 두었든 삭제한 다음, `C:\Users\<you>\aGolden\aGoldenConverter` (저장한 파일은 `Files` 폴더에 있습니다. 유지하고 싶다면 보관하세요)를 삭제합니다. *Windows 시작 시 실행*을 켜둔 경우 먼저 끄세요. *다운로드*로 얻은 도구는 `%LOCALAPPDATA%\aGolden tools`에 있습니다 (다른 aGolden 앱도 사용하므로 필요 없는 경우에만 삭제하세요).

**Linux:** 트레이에서도 닫고 `aGoldenConverter.AppImage` 파일을 삭제한 다음, `~/aGolden/aGoldenConverter`를 삭제합니다. *로그인 시 시작*을 켜둔 경우 먼저 끄세요 (또는 `~/.config/autostart`의 파일을 삭제하세요). 시스템 키링에 저장된 키는 데스크톱 키링 앱으로 삭제할 때까지 유지됩니다. 도구는 `~/.local/share/aGolden tools`에 있습니다.

## 변경 사항

[CHANGELOG.md](CHANGELOG.md)를 참조하세요.

## 라이선스

MIT, [LICENSE](LICENSE) 참조. 무료로 사용하는 도구는 자체 라이선스를 가지고 있습니다 (위 참조). 보증 없이 제공되는 취미 프로젝트입니다.
