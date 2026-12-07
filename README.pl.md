<!-- source-sha256: 3ca944a221a47b1def690e9fc2aefd6f76af83c44c8ae5cd0d753c5520e40173 -->
> Ta strona została przetłumaczona maszynowo i może zawierać błędy. Wersją odniesienia jest strona po angielsku: [README.md](README.md).

# aGoldenConverter

Przekształca plik jednego typu w inny, na Twoim komputerze. Działa na Windows i Linux.

Wybierz (lub przeciągnij) jeden lub wiele plików, wybierz, na co każdy ma zostać przekształcony, i naciśnij **Konwertuj**. Wyniki trafiają do
folderu Files aplikacji, C:\Users\<you>\aGolden\aGoldenConverter\Files (lub folderu, który wybierzesz w Ustawieniach). Nic nie jest nigdzie przesyłane.

| Kind | From | To | Needs |
|---|---|---|---|
| Video | MP4, MKV, WebM, MOV, AVI, WMV, FLV, TS, 3GP… | MP4, MKV, WebM, MOV, AVI, GIF, lub tylko dźwięk | ffmpeg |
| Audio | MP3, FLAC, WAV, AAC, M4A, OGG, Opus, WMA, AIFF… | MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF | ffmpeg |
| Images | JPG, PNG, WebP, AVIF, HEIC, GIF, BMP, TIFF, ICO, SVG, PSD… | JPG, PNG, WebP, AVIF, GIF, BMP, TIFF, ICO, PDF | ImageMagick (ffmpeg radzi sobie z najpopularniejszymi bez niego) |
| Documents | DOCX, DOC, ODT, RTF, TXT, Markdown, HTML… | PDF, DOCX, DOC, ODT, RTF, TXT, HTML, Markdown, EPUB, AZW3, MOBI | LibreOffice, pandoc (Kindle: również Calibre) |
| PDF | PDF | mniejszy PDF, DOCX, ODT, RTF, TXT, obrazy stron, EPUB, AZW3, MOBI | Ghostscript, Calibre, LibreOffice |
| Spreadsheets | XLSX, XLS, ODS, CSV, TSV, JSON | XLSX, XLS, ODS, CSV, TSV, JSON, PDF, HTML | LibreOffice (CSV, TSV i JSON między sobą: nic) |
| Presentations | PPTX, PPT, ODP… | PDF, PPTX, PPT, ODP, obrazy slajdów | LibreOffice (obrazy slajdów: również Ghostscript) |
| E-books | EPUB, MOBI, AZW3, FB2, LIT, PDB, CBZ… | EPUB, AZW3, MOBI, PDF, DOCX, TXT, FB2, RTF | Calibre |
| Archives | ZIP, 7Z, RAR, TAR, TAR.GZ, GZ, BZ2, XZ, CAB, ISO | ZIP, 7Z, TAR, TAR.GZ | 7-Zip |

Aplikacja oferuje tylko konwersje, które mają sens dla danego pliku. Jeśli narzędzie nie jest zainstalowane na Twoim komputerze, wyświetla się napis
"(nie zainstalowano)".

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 języków: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 i 繁體中文. Wszystkie poza angielskim zostały przetłumaczone za pomocą lokalnego modelu AI, a następnie sprawdzone: kilka linii może pozostać w języku angielskim lub brzmieć nieco sztywno. Poprawki mile widziane (utwórz zgłoszenie).

Aplikacja otwiera się w języku urządzenia, jeśli go posiada, w przeciwnym razie w języku angielskim. **Ustawienia → Język** zmienia go w dowolnym momencie: menu, które można zwinąć, z polem wyszukiwania, każdy język zapisany własną nazwą. Każdy tekst znajduje się w samej aplikacji (`web/lang/`): nic nie jest tłumaczone online i nic nie jest pobierane.

## Specjalne podziękowania

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): mózg, testy i pomysły
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): mózg, testy i pomysły
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): mózg, testy i pomysły
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): mózg, testy i pomysły

## Podgląd

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/converter-convert-dark.png"><img src="docs/screenshots/converter-convert-dark.png" width="420" alt="Convert"></a><br><b>Konwertuj</b></td><td align="center" valign="top"><a href="docs/screenshots/converter-settings-dark.png"><img src="docs/screenshots/converter-settings-dark.png" width="420" alt="Settings (everything off, made-up paths)"></a><br><b>Ustawienia (wszystko wyłączone, przykładowe ścieżki)</b></td></tr>
</table>

<sub>Zrzuty ekranu przedstawiają interfejs aplikacji wygenerowany z tego kodu (mała etykieta *Web* obok nazwy wskazuje tryb podglądu, w którym zostały wykonane). Ścieżki wyświetlane są fikcyjne (`C:\Users\You\…`).</sub>

## Pierwsze uruchomienie

Za pierwszym uruchomieniem (i raz po aktualizacji) krótki **Start setup** przeprowadzi Cię przez każde ustawienie, ekran po ekranie. Nic się nie zmieni, chyba że sam to zmienisz; **Pomiń start setup** pozostawi wszystko bez zmian, a Ustawienia → Start setup → **Uruchom start setup ponownie** wyświetli go ponownie. **Zapytaj przed zamknięciem** (Ustawienia, wyłączone) spowoduje, że X i Zamknij najpierw poproszą o potwierdzenie.

## Narzędzia

**Settings → Tools** pokazuje każde darmowe narzędzie, czy jest na Twoim komputerze i do czego służy.

- **Windows:** narzędzie, którego nie znaleziono, ma przycisk **Pobierz**. Dopiero gdy go naciśniesz, i dopiero po podaniu, jaki to plik, jak duży i skąd, aplikacja pobiera oficjalny plik tego narzędzia: ffmpeg z [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds), pandoc, 7-Zip, Ghostscript, ImageMagick i Calibre z ich własnych wydań na GitHubie, LibreOffice z serwera pobierania The Document Foundation (download.documentfoundation.org). Plik jest najpierw sprawdzany: z sumą SHA-256, którą GitHub dla niego podaje, albo (LibreOffice) z podpisem The Document Foundation. Potem otwiera się jego własny instalator (ffmpeg i pandoc są zamiast tego rozpakowywane do wspólnego folderu narzędzi aGolden, patrz niżej). Pobrane pliki trafiają do folderu .downloads we wspólnym folderze narzędzi aGolden, opróżnianego po każdym pobraniu.
- Narzędzia pobrane przyciskiem **Pobierz** są trzymane w jednym folderze, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Inne aplikacje aGolden używają tego samego folderu, więc narzędzie pobrane w jednej z nich znajdą też pozostałe: wystarczy pobrać je raz. Najpierw sprawdzany jest ten folder, potem wybrany przez Ciebie plik, zwykłe foldery instalacji i PATH.
- **Linux:** lista pokazuje polecenie, które instaluje brakujące narzędzie (na przykład `sudo apt install libreoffice`).
- Każde narzędzie ma też przycisk **Strona internetowa**.
- Masz już narzędzie gdzie indziej? Aplikacja znajduje je też w zwykłych folderach instalacji (najnowsza wersja najpierw), w folderach winget, Chocolatey i Scoop oraz w Twoim PATH. Możesz też nacisnąć **Wybierz plik…**, aby wskazać swoją kopię (zapamiętywane tylko na tym urządzeniu; **Zapomnij mój wybór** to cofa). Aplikacja nigdy nie zagląda do własnych folderów innych aplikacji. Plik, którego narzędzia brakuje, informuje o tym na swojej karcie (na przykład "Needs Calibre: Settings → Tools").

## Install

Pobierz najnowszy plik ze strony [Releases](https://github.com/SirGoldenTaco/agoldenconverter-public/releases):

- **Windows:** `aGoldenConverter.exe` (nie wymaga instalacji).
- **Linux:** `aGoldenConverter.AppImage`: zezwól na uruchomienie jako program (`chmod +x`), a następnie uruchom go.

**Na początku nic nie jest włączone.** Każdy przełącznik w Ustawieniach jest domyślnie wyłączony. Aplikacja sprawdza dostępność aktualizacji tylko wtedy, gdy poprosisz (Ustawienia → Sprawdź aktualizacje) lub za każdym razem, gdy się otwiera, jeśli włączysz tę opcję. Nowa wersja, którą znajdzie, jest instalowana tylko po naciśnięciu Aktualizuj, chyba że włączysz **Zainstaluj od razu po naciśnięciu Sprawdź aktualizacje** (Ustawienia → Aktualizacje, domyślnie wyłączone).

Plik .exe i AppImage uruchamiają się z dowolnego folderu, w którym je umieścisz, i możesz je przenosić w dowolnym momencie: aplikacja przechowuje dane w
swoim własnym folderze (zobacz [Where it keeps things](#where-it-keeps-things)), nigdy obok niego.

## Co wysyła przez internet

Samo w sobie: nic. Nic nie jest ładowane z internetu po uruchomieniu (wyłączona jest korekta pisowni). Twoje pliki są
konwertowane na Twoim komputerze i nigdy go nie opuszczają.

- **Pobierz** (Windows, tylko po naciśnięciu i potwierdzeniu): pyta stronę wydań tego narzędzia (api.github.com, lub
  download.documentfoundation.org dla LibreOffice) o najnowszą wersję, a następnie pobiera ten jeden plik.
- **✨ Powiedz, czego chcesz** (opcjonalne, wyłączone: Ustawienia → Claude, z własnym kluczem API Claude): Twoje słowa oraz nazwa, rozmiar, rodzaj każdego pliku i to, na co może się zmienić, są wysyłane do API Anthropic z Twoim kluczem. Nigdy same pliki. Ty płacisz
  Anthropic za to.
- **Sztuczna inteligencja pozostaje niewidoczna, dopóki jej nie włączysz.** Ustawienia → **Pokaż funkcje AI** domyślnie są wyłączone: dopóki jej nie włączysz, nigdzie w aplikacji nie pojawiają się informacje o AI, wszystkie ustawienia AI są wyłączone i nic nie jest wysyłane do AI.
- **Sprawdź aktualizacje:** pyta stronę Wydań tego repozytorium o najnowszą wersję.
- **Strona internetowa:** otwiera stronę internetową narzędzia w Twojej przeglądarce, tylko po kliknięciu.
- **Karta i pasek aGoldenHub** (Ustawienia → aGoldenHub): karta pokazuje jedną z innych publicznych aplikacji aGolden, z linkiem do
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Pokaż pasek aGoldenHub na dole aplikacji** (domyślnie wyłączony) dodaje pasek, który przechodzi przez nie. Obydwa to
  zwykłe linki: nic nie jest ładowane ani wysyłane, dopóki w nie nie klikniesz.

## Gdzie przechowuje dane

- **Windows:** wszystko, co aplikacja przechowuje, znajduje się w jednym folderze w Twoim koncie Windows, `C:\Users\<you>\aGolden\aGoldenConverter`:
  `Settings` (jej ustawienia, ustawienia LibreOffice dla aplikacji, gdzie znajdują się wybrane narzędzia, Twój klucz API Claude, jeśli go dodasz), `Files` (przekonwertowane pliki, chyba że wybierzesz inny folder) i, jeśli aplikacja potrzebuje programu pomocniczego, `bin` (sprawdzany pod kątem
  SHA-256 przed każdym uruchomieniem; nic nie jest uruchamiane z folderu tymczasowego). Tylko Twoje konto może go otworzyć, więc każde konto
  na współdzielonym komputerze ma swój własny.
- **Linux:** to samo, w `~/aGolden/aGoldenConverter`.
- **Plik .exe (lub AppImage) może znajdować się w dowolnym folderze** i możesz go przenieść w dowolnym momencie: nic od tego nie zależy. Nigdy
  nie przesuwa się samodzielnie.
- **Przechodząc z wcześniejszej wersji:** ustawienia są przenoszone tutaj raz z `%APPDATA%\aGoldenConverter` (Linux `~/.config/aGoldenConverter`);
  stary folder jest usuwany dopiero po sprawdzeniu kopiowania. Folder z plikami używany przez wcześniejszą wersję, który nadal zawiera
  pliki, nadal jest używany (nic nie przesuwa się samodzielnie).
- **Klucze (Twój klucz API Claude) są przechowywane w postaci zaszyfrowanej:** w systemie Windows za pomocą wbudowanej ochrony konta Windows (DPAPI), w systemie Linux w
  systemowym keyringu (bez keyringu: tylko podczas działania aplikacji, więc wpisujesz go ponownie następnym razem).
  Klucz z wcześniejszej wersji przechowywany w postaci zwykłego tekstu jest szyfrowany za pierwszym razem, gdy jest odczytywany.

**Ustawienia → Zmień…** wybiera inny folder; **Użyj domyślnego** wraca do poprzedniego. Po zmianie aplikacja pyta, czy przenieść już zapisane dane: nic nie jest przenoszone z folderu, który wybrałeś (tylko z jej własnego folderu Files); wszystko inne w tym folderze pozostaje, a jeśli nie ma tam nic jej własnego, nic nie jest pytane. Ustawienia → **Folder aplikacji** → **Otwórz** pokazuje, gdzie znajduje się sama aplikacja.

## Co zapisuje na twoim komputerze

Podczas działania aplikacja sprawdza około dwa razy na sekundę obecność dwóch małych plików notatek w swoim folderze `Settings`: `quit.txt`, pozostawionego przez [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) przed aktualizacją, odinstalowaniem lub zamknięciem aplikacji, lub przez drugą kopię tej aplikacji, gdy wybierzesz **Force close** (otwarta kopia wtedy zamyka się normalnie), oraz `raise.txt`, pozostawionego przez aGoldenHub, gdy klikniesz aplikację tam, gdy jest już otwarta (przenosi ją na wierzch). Aplikacja usuwa notatkę i nic z niej nie odczytuje; usuwa również pozostałe pliki przy starcie. Nic nie jest wysyłane online.

Skonwertowane pliki w C:\Users\<you>\aGolden\aGoldenConverter\Files (Linux: ~/aGolden/aGoldenConverter/Files; lub wybrany przez Ciebie folder); podczas konwersji, tymczasowy folder, który jest usuwany po zakończeniu procesu; ustawienia LibreOffice dla aplikacji oraz wybrane przez Ciebie narzędzia z opcji Choose a file…, w folderze `Settings`; pandoc, jeśli go zainstalujesz, w folderze aplikacji; pobrane narzędzia w folderze .downloads wewnątrz współdzielonego folderu aGolden tools (czyszczonego po każdym pobraniu).

## ffmpeg

Aplikacja używa **ffmpeg** do obsługi wideo, dźwięku i wielu obrazów, ale nie zawiera go w pakiecie: musisz pobrać go samodzielnie od jego twórców, na zasadach jego licencji (GNU GPL).

- **Windows:** **Ustawienia → Narzędzia → Pobierz**. Tylko po naciśnięciu tego przycisku i podaniu nazwy pliku, jego rozmiaru oraz źródła, pobierana jest najnowsza stabilna wersja ffmpeg z [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds) (GitHub; ta strona pokazuje, jak każda wersja jest tworzona i z jakich źródeł), sprawdzana względem sumy SHA-256 podanej przez GitHub dla tego pliku, a następnie rozpakowywane są `ffmpeg.exe` i `ffprobe.exe` (wraz z licencją wersji) do folderu aplikacji. Nic nie jest instalowane w systemie Windows. Rozpakowywanie odbywa się za pomocą `tar.exe` z `System32`; jeśli to się nie powiedzie, próbowany jest `Expand-Archive` z Windows PowerShell. Oba są częścią Windows, działają w tle i nic więcej nie jest przesyłane przez Internet. Jeśli żadna z tych metod nie zadziała, wyświetlany jest komunikat z informacją o odpowiedzi każdego z nich oraz lokalizacją pobranego pliku, aby można go było rozpakować samodzielnie i użyć **Wybierz plik…** (ten komunikat jest obecnie dostępny tylko w języku angielskim).
- ffmpeg pobrany przez **Pobierz** jest przechowywany w jednym folderze, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Inne aplikacje aGolden używają tego samego folderu, więc ffmpeg pobrany w jednej z nich, będzie widoczny dla pozostałych: pobierz go tylko raz. Najpierw szukane jest w tym folderze, następnie w pliku wybranym przez użytkownika, standardowych folderach instalacyjnych i w zmiennej PATH.
- **Masz już ffmpeg?** Aplikacja znajduje go również w standardowych folderach instalacyjnych, w folderach winget, Chocolatey i Scoop, oraz w zmiennej PATH. Możesz również nacisnąć **Wybierz plik…** (Ustawienia → Narzędzia), aby wskazać swoją kopię (zapamiętywaną tylko na tym urządzeniu; **Zapomnij mój wybór** cofa tę operację). Nigdy nie szuka w folderach innych aplikacji.
- **Linux:** zainstaluj go za pomocą menedżera pakietów swojego systemu (np. `sudo apt install ffmpeg`).

Dopóki ffmpeg nie zostanie zainstalowany, aplikacja o tym informuje.

Pozostałe narzędzia (LibreOffice, pandoc, Calibre, Ghostscript, ImageMagick, 7-Zip) nie są częścią aplikacji: musisz zainstalować je samodzielnie od ich twórców, na zasadach ich licencji.

## Okna wyskakujące i okna poleceń

Każde pytanie i wiadomość to własne okno wyskakujące aplikacji, o unikalnym wyglądzie. Okno poleceń pojawia się tylko w dwóch przypadkach, a o tym informuje najpierw okno wyskakujące w aplikacji, wraz z informacją o tym, co robi: podczas instalacji aktualizacji (**Aktualizacja do v…**, **Wymuś aktualizację** lub **Zainstaluj od razu po naciśnięciu Sprawdź aktualizacje**: własne okno poleceń Windows czeka na zamknięcie aplikacji, umieszcza nową wersję w miejscu starego .exe, otwiera aplikację ponownie i zamyka się), oraz dla **Zresetuj aplikację** / **Odinstaluj** w Strefie Zagrożenia (wykonuje zadanie po zamknięciu aplikacji).

**Wymuś zamknięcie** (oferowane po otwarciu drugiej kopii, gdy jedna już działa): jeśli otwarta kopia działa jako administrator i Windows odmawia jej zamknięcia, pojawia się okno wyskakujące z informacją o tym i prosi o potwierdzenie. Dopiero po naciśnięciu **Tak** aplikacja uruchamia Windows PowerShell raz, bez okna, aby poprosić Windows o uprawnienia administratora (Windows wyświetla własne pytanie) i zamknąć tę kopię; nic innego nie jest uruchamiane. **Nie** pozostawia wszystko bez zmian.

Pytanie **Czy na pewno zamknąć…?** (wyświetlane, gdy włączona jest opcja **Zapytaj przed zamknięciem**) ma pole wyboru **Nie pytaj ponownie**: zaznaczenie go i naciśnięcie **Zamknij** wyłącza opcję **Zapytaj przed zamknięciem**, a Ustawienia pozwalają ją ponownie włączyć. Żadne inne okno wyskakujące nie ma takiego pola wyboru; Strefa Zagrożenia i wszystko, co przenosi lub usuwa pliki, pyta za każdym razem.

## Sprawdzenie samodzielnie

- **Kod:** wszystko, co uruchamia aplikacja, znajduje się w tym repozytorium (`desktop/` i `web/`).
- **Zbudowane przez GitHub:** każda wersja jest tworzona przez GitHub Actions z tego kodu ([`.github/workflows/build.yml`](.github/workflows/build.yml)), na maszynach samego GitHub (Windows i Linux); nic nie jest przesyłane ręcznie. Każda wersja podaje nazwę commita i linkuje do dokładnego procesu budowania.
- **Podpisane potwierdzenia:** GitHub podpisuje zapis, który plik został zbudowany z którego procesu. Za pomocą [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenConverter.exe -R SirGoldenTaco/agoldenconverter-public
  gh attestation verify aGoldenConverter.AppImage -R SirGoldenTaco/agoldenconverter-public
  ```

- **SHA-256 i VirusTotal:** każda wersja zawiera sumę SHA-256 każdego pliku oraz link do skanu VirusTotal (około 70 silników antywirusowych).
- **Brak serwera logów:** aplikacja nie posiada adresu do wysyłania logów ani raportów.
- **Skompiluj samodzielnie:** rozgałęź repozytorium i uruchom workflow *Build apps*, lub na swoim komputerze (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Usuwanie

> ⚠️ **Zresetuj aplikację** i **Odinstaluj** są nieodwracalne: usuwają jej ustawienia, klucz API Claude oraz narzędzia, które wskazałeś za pomocą Wybierz plik… **Zapisane pliki pozostają** chyba że zaznaczysz poniższe pole.

**Z poziomu aplikacji:** Ustawienia → **Strefa zagrożenia** (ciemnoczerwona, zwinięta, dopóki jej nie rozwiniesz). Naciśnij przycisk 3 razy, a następnie aplikacja
zadaje jeszcze jedno pytanie i pokazuje dokładnie, co zostanie usunięte, a co pozostanie; nic się nie dzieje, dopóki nie powiesz Tak.

- **Zresetuj aplikację** opróżnia folder `Settings` i otwiera go ponownie.
- **Odinstaluj** usuwa foldery `Settings` i `bin`, skróty oraz uruchamianie wraz z Windowsem (Linux: przy logowaniu), a następnie informuje
  o lokalizacji pliku .exe (zostanie usunięty tylko wtedy, gdy znajduje się w folderze aplikacji; w przeciwnym razie usuń go samodzielnie).
  **Skonwertowane pliki pozostają**, chyba że zaznaczysz **Usuń również moje zapisane pliki (N plików, X MB)** (domyślnie odznaczone). Folder,
  który wybrałeś samodzielnie, zawsze pozostaje. Folder aplikacji zostanie usunięty tylko wtedy, gdy nic w nim nie zostanie.

**Ręcznie:**

**Windows:** Zamknij aplikację (również z zasobnika systemowego) i usuń `aGoldenConverter.exe` gdziekolwiek go umieściłeś, a następnie `C:\Users\<you>\aGolden\aGoldenConverter`
(folder `Files` zawiera zapisane pliki: zachowaj go, jeśli chcesz). Jeśli włączyłeś *Uruchom z Windowsem*, wyłącz go najpierw. Narzędzia pobrane za pomocą *Pobierz* znajdują się w `%LOCALAPPDATA%\aGolden tools` (inne aplikacje aGolden również z nich korzystają: usuń go tylko wtedy, gdy żadna z nich ich nie potrzebuje).

**Linux:** Zamknij aplikację (również z zasobnika systemowego) i usuń `aGoldenConverter.AppImage`, a następnie `~/aGolden/aGoldenConverter`. Jeśli włączyłeś *Uruchamiaj przy logowaniu*,
wyłącz go najpierw (lub usuń jego plik w `~/.config/autostart`). Klucz przechowywany w menedżerze haseł systemu pozostaje tam, dopóki nie usuniesz
go za pomocą aplikacji do zarządzania hasłami pulpitu. Narzędzia znajdują się w `~/.local/share/aGolden tools`.

## Co się zmieniło

Zobacz [CHANGELOG.md](CHANGELOG.md).

## Licence

MIT, zobacz [LICENSE](LICENSE). Bezpłatne narzędzia, których używa, mają własne licencje (zobacz powyżej). Projekt hobbystyczny, dostarczany w takim stanie, w jakim jest, bez gwarancji.
