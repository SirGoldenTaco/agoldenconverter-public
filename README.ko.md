<!-- source-sha256: 917d02709084124545f97f16140956c352e169a9227e63de651803649410a14c -->
> 이 페이지는 기계 번역되었으며 오류가 있을 수 있습니다. 영어 페이지가 기준입니다: [README.md](README.md)

# aGoldenConverter

한 유형의 파일을 다른 유형으로 변환합니다. 사용자의 컴퓨터에서 직접 작동합니다. Windows와 Linux를 지원합니다.

하나 이상의 파일을 선택(또는 드롭)하고, 각 파일이 어떤 형태로 변환될지 선택한 후 **Convert**을 누르세요. 변환 결과는 앱의 Files 폴더, C:\Users\<you>\aGolden\aGoldenConverter\Files (또는 설정에서 선택한 폴더)에 저장됩니다. 어디에도 업로드되지 않습니다.

Convert 화면은 옵션 옆에 하나의 목록으로 구성됩니다. 각 파일은 한 줄로 표시됩니다: 파일 이름, 크기, 변환 대상, 변환 방식(예: "quality 85, up to 1920 px"), 상태, 그리고 해당 줄에 있는 버튼들(Convert, Cancel, Open, Show in folder, Again)입니다. 목록 아래 빈 공간은 드롭 존입니다. **Presets for all**은 한 번의 클릭으로 옵션을 설정합니다(Best match, Discord under 10 MB, E-mail under 25 MB, Small for the web, Keep the quality). 옵션은 오른쪽의 **Fine-tune** 아래에 열려 있으며, Convert를 누르기 전까지는 아무것도 시작되지 않습니다.

| 유형 | From | To | Needs |
|---|---|---|---|
| Video | MP4, MKV, WebM, MOV, AVI, WMV, FLV, TS, 3GP… | MP4, MKV, WebM, MOV, AVI, GIF, 또는 오디오만 | ffmpeg |
| Audio | MP3, FLAC, WAV, AAC, M4A, OGG, Opus, WMA, AIFF… | MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF | ffmpeg |
| Images | JPG, PNG, WebP, AVIF, HEIC, GIF, BMP, TIFF, ICO, SVG, PSD… | JPG, PNG, WebP, AVIF, GIF, BMP, TIFF, ICO, PDF | ImageMagick (ffmpeg는 이것 없이도 일반적인 형식을 처리합니다) |
| Documents | DOCX, DOC, ODT, RTF, TXT, Markdown, HTML… | PDF, DOCX, DOC, ODT, RTF, TXT, HTML, Markdown, EPUB, AZW3, MOBI | LibreOffice, pandoc (Kindle: Calibre도 필요) |
| PDF | PDF | 더 작은 PDF, DOCX, ODT, RTF, TXT, 페이지 이미지, EPUB, AZW3, MOBI | Ghostscript, Calibre, LibreOffice |
| Spreadsheets | XLSX, XLS, ODS, CSV, TSV, JSON | XLSX, XLS, ODS, CSV, TSV, JSON, PDF, HTML | LibreOffice (CSV, TSV, JSON 상호 변환: 추가 도구 불필요) |
| Presentations | PPTX, PPT, ODP… | PDF, PPTX, PPT, ODP, 슬라이드 이미지 | LibreOffice (슬라이드 이미지: Ghostscript도 필요) |
| E-books | EPUB, MOBI, AZW3, FB2, LIT, PDB, CBZ… | EPUB, AZW3, MOBI, PDF, DOCX, TXT, FB2, RTF | Calibre |
| Archives | ZIP, 7Z, RAR, TAR, TAR.GZ, GZ, BZ2, XZ, CAB, ISO | ZIP, 7Z, TAR, TAR.GZ | 7-Zip |

앱은 각 파일에 대해 의미 있는 변환만 제공합니다. 컴퓨터에 도구가 설치되어 있지 않은 파일은 "(not installed)"라고 표시됩니다.

- **인터넷은 꺼진 상태로 시작됩니다.** 설정 → AI/인터넷 → **인터넷**은 앱을 처음 열 때 꺼져 있습니다: **받기**(설정 → 도구)는 켜기 전까지 아무것도 다운로드하지 않습니다. 다시 끄기 전에 먼저 멈추는 모든 항목을 나열합니다. 이 기능으로 멈추지 않는 항목: *업데이트 확인*(업데이트 아래 자체 스위치).
- **AI는 꺼진 상태로 시작됩니다.** 설정 → AI/인터넷 → **누가 답변할까요 ✨**는 **꺼짐**으로 시작합니다: ✨ 상자가 보이지 않으며 AI에 아무것도 전송되지 않습니다. 선택지: **Claude**(사용자 자신의 Claude API 키), **OpenRouter**(사용자 자신의 OpenRouter 키; 무료 또는 유료 모델), **다른 서비스**(입력하는 OpenAI 호환 주소 및 키) 및 **이 PC에서 (Ollama)**(이 컴퓨터의 모델: 아무것도 외부로 나가지 않음). 인터넷이 꺼져 있으면 Ollama만 답변할 수 있습니다.
- **백업 (선택 사항, 꺼짐):** 설정 옆의 저장 아이콘. 앱 설정의 사본(키만 비밀번호로 잠긴 사본에 포함)을 사용자가 선택한 위치에 저장합니다: **폴더**(OneDrive, Google Drive 또는 Dropbox 폴더도 작동), **USB 키**(연결 시 복사) 또는 **WebDAV / Nextcloud**(입력하는 주소; 인터넷이 켜져 있을 때만). **각 변경 시**, **하루에 한 번** 또는 **누를 때만**; 각 위치에서 최근 10개 사본이 유지되며, 모든 사본은 또한 `C:\Users\<you>\aGolden\aGoldenConverter\Backups`에도 유지됩니다. **비밀번호로 잠금**: 사본이 암호화됩니다(AES-256-GCM, scrypt로 비밀번호에서 생성된 키 사용); 비밀번호는 복구할 수 없습니다. **비교**는 사본이 변경할 내용을 표시하고 **되돌리기**는 복원합니다(현재 상태의 사본이 먼저 생성됨). 각 사본은 만든 라벨(예: *PC 4F2A*)로 장치를 명명하며, 절대 PC 이름을 사용하지 않습니다.
- **설정 → 로그:** 앱은 이 컴퓨터에만 자체 오류의 짧은 목록을 유지합니다(`Settings\logs\errors.txt`, 최대 512 KB, 이전 파일 1개 유지; 초기화 시 비움). 아무것도 전송되지 않습니다. **내 로그 내보내기**는 개인 정보(사용자 이름, 이 컴퓨터 이름, 홈 폴더, 이메일 및 인터넷 주소, 키)를 먼저 제거한 사본을 저장하고 저장 전에 표시합니다.
- **넓은 창에서 설정:** 모든 그룹은 카드이며, 2열 또는 3열로 배치되고 상단에 검색 1개(유사한 항목도 찾음)가 있으며, 업데이트와 위험 구역이 하단에 가로로 배치됩니다. **앱 위치**는 .exe(AppImage)를 **보기** 및 **이동…**과 함께 표시합니다.
- **터치 스크린:** 왼쪽 또는 오른쪽으로 스와이프하여 탭을 변경합니다. 이미지를 누르면 더 크게 미리보기가 열립니다.

## 언어

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15개 언어: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 및 繁體中文. 영어를 제외한 모든 언어는 로컬 AI 모델로 번역된 후
검토되었습니다: 일부 줄은 영어로 남아 있거나 약간 어색하게 읽힐 수 있습니다. 수정 사항 환영합니다 (이슈를 열어 주세요).

앱은 기기의 언어가 지원되는 경우 해당 언어로, 그렇지 않으면 영어로 열립니다. **설정 → 언어**를 통해 언제든지 변경할 수 있습니다: 접을 수 있는 메뉴로, 검색 상자가 있으며 각 언어는 해당 언어의 고유 이름으로 표시됩니다. 모든 텍스트는 앱 자체에 포함되어 있습니다(`web/lang/`): 온라인으로 번역되지 않으며 아무것도 다운로드되지 않습니다.

## 특별 감사

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): 인간 두뇌, 테스트 및 아이디어
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 인간 두뇌, 테스트 및 아이디어
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 인간 두뇌, 테스트 및 아이디어
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 인간 두뇌, 테스트 및 아이디어

## 미리보기

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/converter-convert-dark.png"><img src="docs/screenshots/converter-convert-dark.png" width="420" alt="변환"></a><br><b>변환</b></td><td align="center" valign="top"><a href="docs/screenshots/converter-settings-dark.png"><img src="docs/screenshots/converter-settings-dark.png" width="420" alt="설정 (모두 꺼짐, 가상의 경로)"></a><br><b>설정 (모두 꺼짐, 가상의 경로)</b></td></tr>
</table>

<sub>스크린샷은 이 코드로 제작된 앱 자체의 인터페이스입니다(이름 옆의 작은 *Web* 라벨은 캡처가 수행된 미리보기 모드입니다). 표시된 경로는 가상의 것입니다(`C:\Users\You\…`).</sub>

## 첫 실행

처음 열 때(그리고 업데이트 후 한 번), 짧은 **시작 설정**이 모든 설정을 한 화면씩 진행합니다. 변경하지 않는 한 아무것도 바뀌지 않으며, **시작 설정 건너뛰기**는 모든 것을 그대로 유지하고, 설정 → 시작 설정 → **시작 설정 다시 실행**을 통해 다시 표시할 수 있습니다. **종료 전 확인** (설정, 꺼짐)은 X와 종료 시 먼저 확인하도록 합니다.

## 도구

**설정 → 도구**에는 각 무료 도구, 컴퓨터에서 해당 도구가 발견되었는지 여부, 그리고 용도가 나열됩니다.

- **Windows:** 발견되지 않은 도구는 **받기** 버튼이 있습니다. 이 버튼을 누르고, 어떤 파일인지, 크기가 얼마인지, 어디서 가져오는지 명시한 후에만 해당 도구의 공식 파일이 다운로드됩니다: ffmpeg는 [BtbN의 FFmpeg 빌드](https://github.com/BtbN/FFmpeg-Builds)에서, pandoc, 7-Zip, Ghostscript, ImageMagick, Calibre는 각자의 GitHub 릴리스에서, LibreOffice는 The Document Foundation의 다운로드 서버(download.documentfoundation.org)에서. 파일은 먼저 검사됩니다: GitHub가 제공하는 SHA-256 값과 대조하거나, (LibreOffice의 경우) The Document Foundation의 서명과 대조합니다. 그런 다음 해당 설치 프로그램이 열립니다(ffmpeg와 pandoc은 대신 공유 aGolden 도구 폴더에 압축 해제되며, 아래 참조). 다운로드된 파일은 공유 aGolden 도구 폴더 안의 .downloads 폴더에 저장되며, 각 다운로드 후 비워집니다.
- **받기**로 가져온 도구는 하나의 폴더, `%LOCALAPPDATA%\aGolden tools`(Linux: `~/.local/share/aGolden tools`)에 보관됩니다. 다른 aGolden 앱들도 동일한 폴더를 사용하므로, 한 앱에서 가져온 도구는 다른 앱에서도 발견됩니다: 한 번만 가져오면 됩니다. 이 폴더가 가장 먼저 검색되고, 그다음 사용자가 선택한 파일, 일반적인 설치 폴더, PATH 순으로 검색됩니다.
- **Linux:** 목록에는 누락된 도구를 설치하는 명령어가 표시됩니다(예: `sudo apt install libreoffice`).
- 모든 도구에는 **웹사이트** 버튼도 있습니다.
- 이미 다른 위치에 도구가 있나요? 앱은 일반적인 설치 폴더(최신 버전 우선), winget, Chocolatey, Scoop 폴더, 그리고 PATH에서도 찾습니다. 또는 **파일 선택…**을 눌러 복사본을 지정하세요(이 장치에만 기억됨; **선택 취소**로 되돌릴 수 있음). 다른 앱 자체의 폴더는 절대 검색하지 않습니다. 도구가 누락된 파일은 카드에 그렇게 표시합니다(예: "Calibre 필요: 설정 → 도구").

## 설치

[Releases](https://github.com/SirGoldenTaco/agoldenconverter-public/releases)에서 최신 파일을 다운로드하세요:

- **Windows:** `aGoldenConverter.exe` (설치 불필요).
- **Linux:** `aGoldenConverter.AppImage`: 프로그램으로 실행할 수 있도록 허용(`chmod +x`)한 후 시작하세요.

**처음에는 아무것도 켜져 있지 않습니다.** 설정의 모든 스위치는 기본적으로 꺼져 있습니다. 앱은 사용자가 요청할 때(설정 → 업데이트 확인)만 업데이트를 확인하거나, 해당 옵션을 켜두면 앱을 열 때마다 확인합니다. 발견된 새 버전은 사용자가 업데이트를 누를 때만 설치되며, **업데이트 확인을 누르면 즉시 설치** 옵션(설정 → 업데이트, 기본적으로 꺼짐)을 켜지 않는 한 예외가 없습니다.

.exe와 AppImage는 어떤 폴더에 두어도 실행할 수 있으며, 언제든 이동할 수 있습니다: 앱이 데이터를 저장하는 위치는
앱 자체의 폴더(위치: [Where it keeps things](#where-it-keeps-things))이며, 실행 파일 옆에 저장되지 않습니다.

## 인터넷으로 전송되는 내용

기본적으로: 아무것도 전송되지 않습니다. **인터넷** (설정 → AI/인터넷)은 기본적으로 꺼져 있습니다: 활성화하기 전까지는 **받기**, WebDAV 백업 및 온라인 AI 옵션이 인터넷으로 전송되지 않습니다. 앱이 열릴 때 인터넷에서 아무것도 로드되지 않습니다(철자 검사기는 꺼져 있음). 사용자의 파일은
사용자의 컴퓨터에서 변환되며 절대 컴퓨터를 떠나지 않습니다.

- **받기** (Windows, 인터넷 켜짐, 버튼을 누르고 확인을 선택한 경우에만): 해당 도구의 릴리스 페이지(api.github.com 또는
  LibreOffice의 경우 download.documentfoundation.org)에 최신 버전을 요청한 후 해당 파일 하나만 다운로드합니다.
- **✨ 원하는 것을 말하기** (선택 사항, AI는 기본적으로 꺼짐): 사용자의 말과 각 파일의 이름, 크기, 종류 및 변환 가능한 대상이 사용자가 선택한 AI로 전송됩니다: `api.anthropic.com` (Claude, 사용자의 키), `openrouter.ai` (OpenRouter, 사용자의 키),
  사용자가 입력한 주소(다른 서비스, 사용자의 키) 또는 `127.0.0.1:11434` (이 컴퓨터의 Ollama: 아무것도 컴퓨터를 떠나지 않음). 파일 자체는 절대 전송되지 않습니다.
- **WebDAV / Nextcloud로 백업** (선택 사항, 꺼짐): 각 복사본이 사용자가 입력한 주소로 전송되며, 사용자의 사용자 이름과
  비밀번호가 함께 전송되고, 인터넷이 켜져 있는 동안에만 전송됩니다.
- **업데이트 확인:** 이 저장소의 릴리스 페이지에 최신 버전을 요청합니다.
- **도구의 웹사이트:** 사용자가 클릭할 때에만 브라우저에서 도구의 웹사이트를 엽니다.
- **aGoldenHub 카드 및 바** (설정 → aGoldenHub): 카드는 다른 공개 aGolden 앱 중 하나를 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 링크와 함께 표시합니다; **앱 하단에 aGoldenHub 바 표시** (처음에는 꺼짐)는 이를 통해 이동할 수 있는 바를 추가합니다. 둘 다
  단순한 링크입니다: 사용자가 하나를 클릭할 때까지 아무것도 로드되거나 전송되지 않습니다.

## 데이터 보관 위치

- **Windows:** 앱이 유지하는 모든 데이터는 Windows 계정 내의 단일 폴더인 `C:\Users\<you>\aGolden\aGoldenConverter`에 저장됩니다:
  `Settings` (앱 설정, 앱용 LibreOffice 설정, 선택한 도구의 위치, 추가한 AI 키(암호화됨), 자체 오류가 포함된 `logs`), `Files` (변환된 파일, 다른 폴더를 선택하지 않는 한), 그리고 앱이 보조 프로그램이 필요한 경우 `bin` (매 시작 전에 SHA-256으로 검증; 임시 폴더에서 실행되지 않음). 계정만 열 수 있으므로 공유 PC의 각 계정은 각각 독립적인 폴더를 가집니다.
- **Linux:** `~/aGolden/aGoldenConverter`에 동일하게 저장됩니다.
- **.exe (또는 AppImage)는 어떤 폴더에나 둘 수 있으며** 언제든 이동할 수 있습니다: 어디에 있는지와 무관합니다. 스스로 이동하지 않습니다.
- **이전 버전에서 넘어온 경우:** 설정은 `%APPDATA%\aGoldenConverter` (Linux `~/.config/aGoldenConverter`)에서 한 번만 이곳으로 이동됩니다;
  복사본이 확인된 후에만 이전 폴더가 삭제됩니다. 이전 버전이 사용하던 파일 폴더에 여전히 파일이 남아 있으면 계속 사용됩니다 (스스로 이동하지 않음).
- **키와 비밀번호 (AI 키, WebDAV 및 백업 비밀번호)는 암호화되어 보관됩니다:** Windows에서는 계정 보호 기능(DPAPI)을 사용하고, Linux에서는
  시스템 키링을 사용합니다 (키링이 없는 경우: 앱 실행 중에만 유지되므로 다음에 다시 입력해야 함).
  이전 버전에서 평문으로 보관했던 키는 처음 읽을 때 암호화됩니다.

**설정 → 변경…**에서 다른 폴더를 선택할 수 있으며, **기본값 사용**으로 되돌릴 수 있습니다. 변경 시 앱은 이미 저장된 내용을 이동할지 묻습니다: 사용자가 선택한 폴더에서는 아무것도 이동되지 않습니다 (자체 Files 폴더에서만 이동); 해당 폴더의 다른 내용은 그대로 유지되며, 자체 내용이 없으면 질문하지 않습니다. 설정 → **이 앱의 폴더** → **열기**를 통해 앱 자체의 위치를 확인할 수 있습니다.

## 컴퓨터에 기록하는 내용

앱이 실행되는 동안, 앱 자체의 `Settings` 폴더 내의 두 개의 작은 메모 파일(`quit.txt`과 `raise.txt`)을 약 2초에 한 번씩 확인합니다. `quit.txt`는 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)가 앱을 업데이트하거나, 제거하거나, 닫기 전에 남기거나, **Force close**를 선택할 때 이 앱의 두 번째 복사본이 남깁니다(열려 있는 복사본은 정상적인 방식으로 종료됩니다). `raise.txt`는 이미 열려 있는 상태에서 aGoldenHub에서 해당 앱을 클릭할 때 aGoldenHub가 남깁니다(앱이 앞으로 옵니다). 앱은 메모를 삭제할 뿐 그 내용에서 아무것도 읽지 않으며, 시작 시에도 남은 메모가 있으면 삭제합니다. 인터넷으로 전송되는 내용은 없습니다.

C:\Users\<you>\aGolden\aGoldenConverter\Files (Linux: ~/aGolden/aGoldenConverter/Files; 또는 사용자가 선택한 폴더)에 변환된 파일; 변환 중에는 파일이 완료되면 삭제되는 자체의 임시 폴더; 앱용 LibreOffice 설정 및 Choose a file…로 선택한 도구들은 `Settings` 폴더에; pandoc은 (설치한 경우) 앱 폴더에; 도구 다운로드 파일은 공유된 aGolden 도구 폴더 안의 .downloads 폴더에 (각 다운로드 후 비워짐).

## ffmpeg

이 앱은 동영상, 소리 및 다양한 이미지 처리에 **ffmpeg**를 사용하지만, 앱에 함께 제공되지 않습니다: 해당 제작사로부터 자체 라이선스(GNU GPL) 하에 직접 받아야 합니다.

- **Windows:** **설정 → 도구 → 받아오기**. 이 버튼을 누르고, 어떤 파일인지, 크기가 얼마인지, 어디서 받을 것인지 확인한 후에만, [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds) (GitHub; 해당 페이지에는 각 빌드가 어떻게 만들어졌는지 및 어떤 소스에서 가져왔는지가 표시됩니다)에서 최신 안정판 ffmpeg 빌드를 다운로드하고, GitHub가 해당 파일에 대해 제공하는 SHA-256 값과 대조하여 확인한 뒤, 빌드 라이선스와 함께 `ffmpeg.exe` 및 `ffprobe.exe`를 앱 자체 폴더에 압축 해제합니다. Windows에 아무것도 설치되지 않습니다. 압축 해제는 Windows 자체의 `tar.exe`(`System32`에 위치)를 사용하며, 실패할 경우 Windows PowerShell의 `Expand-Archive`를 시도합니다. 둘 다 Windows의 일부이며, 숨겨진 상태로 실행되며, 인터넷을 통해 더 이상 아무것도 전송되지 않습니다. 둘 다 작동하지 않으면, 메시지에 각 도구가 어떤 응답을 했는지 및 다운로드된 파일이 어디에 저장되어 있는지 표시되므로, 직접 압축 해제한 후 **파일 선택…**을 사용할 수 있습니다(해당 메시지는 현재 영어로만 제공됩니다).
- **받아오기**를 통해 받은 ffmpeg는 하나의 폴더, `%LOCALAPPDATA%\aGolden tools`(Linux: `~/.local/share/aGolden tools`)에 보관됩니다. 다른 aGolden 앱들도 동일한 폴더를 사용하므로, 그중 하나에서 받은 ffmpeg는 다른 앱에서도 발견됩니다: 한 번만 받으면 됩니다. 이 폴더가 가장 먼저 검색되고, 그 다음에 사용자가 선택한 파일, 일반적인 설치 폴더 및 PATH 순으로 검색됩니다.
- **이미 ffmpeg가 있습니까?** 앱은 일반적인 설치 폴더, winget, Chocolatey 및 Scoop 폴더, 그리고 PATH에서도 ffmpeg를 찾습니다. 또는 **파일 선택…**(설정 → 도구)을 눌러 사용자 복사본을 지정할 수 있습니다(이 장치에서만 기억됨; **선택 내용 잊기**를 통해 취소 가능). 다른 앱 자체의 폴더는 절대 검색하지 않습니다.
- **Linux:** 시스템의 패키지 관리자를 사용하여 설치하십시오(예: `sudo apt install ffmpeg`).

ffmpeg가 준비될 때까지, 앱은 이를 알려줍니다.

다른 도구(LibreOffice, pandoc, Calibre, Ghostscript, ImageMagick, 7-Zip)는 앱의 일부가 아닙니다: 해당 제작사로부터 자체 라이선스 하에 직접 설치해야 합니다.

## 팝업 및 명령 창

모든 질문과 메시지는 앱 자체의 팝업으로, 고유한 스타일로 표시됩니다. 명령 창은 두 가지 경우에만 표시되며, 앱 내 팝업이 먼저 이를 알리고 해당 창이 수행하는 작업을 설명합니다: 업데이트가 설치되는 동안(**업데이트 v…로**, **강제 업데이트**, 또는 **업데이트 확인을 누르면 즉시 설치**: Windows 자체의 명령 프롬프트가 앱이 닫힐 때까지 대기한 후, 새 버전을 기존 .exe 대신 설치하고 앱을 다시 열며 스스로 닫힘)과 위험 구역의 **앱 초기화** / **제거** 시(앱이 닫힌 후 작업을 완료).

**강제 종료**(이미 하나 열려 있는 상태에서 두 번째 사본을 열 때 제공): 열려 있는 사본이 관리자로 실행 중이고 Windows가 종료를 거부하면, 팝업이 이를 알려 먼저 확인을 요청합니다. **예**를 선택한 후에만 앱이 Windows PowerShell을 창 없이 한 번 실행하여 Windows에 관리자 권한을 요청(Windows가 자체 질문을 표시)하고 해당 사본을 종료합니다; 그 외에는 아무것도 실행되지 않습니다. **아니오**를 선택하면 모든 것이 그대로 유지됩니다.

**종료할까요?** 질문(**종료 전 확인**이 켜져 있을 때 표시)에는 **다시 묻지 않기** 상자가 있습니다: 이 상자를 체크하고 **종료**를 누르면 **종료 전 확인**이 꺼지고, 설정에서 다시 켜집니다. 다른 팝업에는 이러한 상자가 없으며, 위험 구역과 파일을 이동하거나 삭제하는 모든 작업은 매번 확인을 요청합니다.

## 직접 확인하기

- **코드:** 앱이 실행되는 모든 것이 이 저장소(`desktop/` 및 `web/`)에 있습니다.
- **GitHub에 의해 빌드됨:** 모든 릴리스는 이 코드([`.github/workflows/build.yml`](.github/workflows/build.yml))를 기반으로 GitHub Actions가 GitHub 자체의 머신(Windows 및 Linux)에서 생성합니다. 수동으로 업로드되는 것은 없습니다. 각 릴리스는 커밋을 명시하고 정확한 빌드로 링크합니다.
- **서명된 증명:** GitHub는 각 파일을 만든 빌드에 대한 기록에 서명합니다. [GitHub CLI](https://cli.github.com)를 사용하여:

  ```
  gh attestation verify aGoldenConverter.exe -R SirGoldenTaco/agoldenconverter-public
  gh attestation verify aGoldenConverter.AppImage -R SirGoldenTaco/agoldenconverter-public
  ```

- **SHA-256 and VirusTotal:** 모든 릴리스에서 각 파일의 SHA-256을 나열하고 VirusTotal 스캔(약 70개의 안티바이러스 엔진)에 대한 링크를 제공합니다.
- **로그 서버 없음:** 앱에는 로그나 보고서를 전송할 주소가 없습니다.
- **직접 빌드하기:** 저장소를 포크하고 *Build apps* 워크플로를 실행하거나, PC에서(Node.js 22) 실행하세요:

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## 제거하기

> ⚠️ **앱 초기화**와 **제거**는 되돌릴 수 없습니다: 설정, AI 키, 오류 로그 및 파일 선택…으로 지정했던 도구가 삭제됩니다. 아래 상자를 체크하지 않는 한 **저장한 파일은 유지**되며, 백업의 사본(`Backups` 및 사용자가 선택한 위치)도 유지됩니다: 원치 않는 경우 직접 삭제해야 합니다.

**앱에서:** 설정 → **위험 구역**(짙은 빨간색, 열기 전까지 접혀 있음). 버튼을 3회 누르면 앱이
한 번 더 확인하고 정확히 무엇이 삭제되고 무엇이 유지되는지 표시합니다; 사용자가 확인하지 않으면 아무 일도 일어나지 않습니다.

- **앱 초기화**는 `Settings` 폴더를 비우고 다시 엽니다.
- **제거**는 `Settings`와 `bin`, 바로가기 및 Windows 시작 시 실행(Linux: 로그인 시)을 제거한 후
  .exe 파일의 위치를 알려줍니다(앱 폴더 안에 있는 경우에만 함께 삭제되며, 그렇지 않으면 직접 삭제해야 합니다).
  **변환된 파일은 유지**되지만, **저장한 파일도 함께 삭제(N개 파일, X MB)**를 체크하면 다릅니다(기본값은 체크 해제). 사용자가 직접
  선택한 폴더는 항상 유지됩니다. 앱 폴더는 안에 아무것도 남지 않은 경우에만 삭제됩니다.

**수동으로:**

**Windows:** 종료(트레이에서도)한 후 `aGoldenConverter.exe`를 배치한 위치에서 삭제하고, `C:\Users\<you>\aGolden\aGoldenConverter`를
삭제합니다(그 안의 `Files` 폴더에는 저장한 내용이 있으므로 유지하려면 남겨두세요). *Windows 시작 시 실행*을 켰다면 먼저 끄세요. *받기*로 받은 도구는 `%LOCALAPPDATA%\aGolden tools`에 있습니다(다른 aGolden 앱들도 이를 사용하므로: 아무 앱도 필요하지 않을 때만 삭제하세요).

**Linux:** 종료(트레이에서도)한 후 `aGoldenConverter.AppImage`를 삭제하고, `~/aGolden/aGoldenConverter`를
삭제합니다. *로그인 시 실행*을 켰다면 먼저 끄세요(또는 `~/.config/autostart`의 파일을 삭제하세요). 시스템 키링에 저장된 키는 데스크톱의 키링 앱으로
제거할 때까지 그대로 유지됩니다. 도구는 `~/.local/share/aGolden tools`에 있습니다.

## 변경 사항

[CHANGELOG.md](CHANGELOG.md)를 참조하세요.

## Licence

MIT, [LICENSE](LICENSE) 참조. 사용하는 무료 도구들은 각각 자체 라이선스가 있습니다(위 참조). 취미 프로젝트이며, 있는 그대로 제공되며 보증이 없습니다.
