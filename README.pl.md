<!-- source-sha256: 917d02709084124545f97f16140956c352e169a9227e63de651803649410a14c -->
> Ta strona została przetłumaczona maszynowo i może zawierać błędy. Wersją odniesienia jest strona po angielsku: [README.md](README.md).

# aGoldenConverter

Przekształca plik jednego typu w inny, na Twoim własnym komputerze. Dla Windows i Linux.

Wybierz (lub upuść) jeden lub wiele plików, określ, w co każdy z nich ma się zamienić, i naciśnij **Konwertuj**. Wyniki trafią do
folderu Files aplikacji, C:\Users\<you>\aGolden\aGoldenConverter\Files (lub do folderu, który wybierzesz w Ustawieniach). Nic nie jest nigdzie wysyłane.

Ekran Konwersji to jedna lista obok opcji. Każdy plik to wiersz: jego nazwa, jego rozmiar, w co się zamieni, jak to
zostanie wykonane (na przykład „jakość 85, do 1920 px”) oraz jego status, z przyciskami (Konwertuj, Anuluj, Otwórz, Pokaż w
folderze, Ponownie) na tym wierszu; wolna przestrzeń pod listą to strefa upuszczania. **Predefiniowane ustawienia dla wszystkich** ustawiają opcje jednym
dotknięciem (Najlepsze dopasowanie, Discord poniżej 10 MB, E-mail poniżej 25 MB, Mały do sieci, Zachowaj jakość); opcje pozostają
otwarte po prawej stronie pod **Dopasowanie**, i nic nie zaczyna się, dopóki nie naciśniesz Konwertuj.

| Rodzaj | Z | Do | Wymaga |
|---|---|---|---|
| Wideo | MP4, MKV, WebM, MOV, AVI, WMV, FLV, TS, 3GP… | MP4, MKV, WebM, MOV, AVI, GIF, lub tylko dźwięk | ffmpeg |
| Audio | MP3, FLAC, WAV, AAC, M4A, OGG, Opus, WMA, AIFF… | MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF | ffmpeg |
| Obrazy | JPG, PNG, WebP, AVIF, HEIC, GIF, BMP, TIFF, ICO, SVG, PSD… | JPG, PNG, WebP, AVIF, GIF, BMP, TIFF, ICO, PDF | ImageMagick (ffmpeg obsługuje popularne formaty bez niego) |
| Dokumenty | DOCX, DOC, ODT, RTF, TXT, Markdown, HTML… | PDF, DOCX, DOC, ODT, RTF, TXT, HTML, Markdown, EPUB, AZW3, MOBI | LibreOffice, pandoc (Kindle: również Calibre) |
| PDF | PDF | mniejszy PDF, DOCX, ODT, RTF, TXT, obrazy stron, EPUB, AZW3, MOBI | Ghostscript, Calibre, LibreOffice |
| Arkusze | XLSX, XLS, ODS, CSV, TSV, JSON | XLSX, XLS, ODS, CSV, TSV, JSON, PDF, HTML | LibreOffice (CSV, TSV i JSON między sobą: nic) |
| Prezentacje | PPTX, PPT, ODP… | PDF, PPTX, PPT, ODP, obrazy slajdów | LibreOffice (obrazy slajdów: również Ghostscript) |
| E-booki | EPUB, MOBI, AZW3, FB2, LIT, PDB, CBZ… | EPUB, AZW3, MOBI, PDF, DOCX, TXT, FB2, RTF | Calibre |
| Archiwa | ZIP, 7Z, RAR, TAR, TAR.GZ, GZ, BZ2, XZ, CAB, ISO | ZIP, 7Z, TAR, TAR.GZ | 7-Zip |

Aplikacja oferuje tylko te konwersje, które mają sens dla danego pliku. Ten, którego narzędzie nie jest na Twoim komputerze, pokazuje
„(nie zainstalowane)”.

- **Internet jest wyłączony na starcie.** Ustawienia → AI/Internet → **Internet** jest wyłączony przy pierwszym otwarciu aplikacji: **Pobierz** (Ustawienia → Narzędzia) nie pobiera niczego, dopóki go nie włączysz. Wyłączenie go ponownie najpierw wyświetla listę wszystkiego, co zostanie zatrzymane. Nie jest zatrzymywane przez to: *Sprawdź aktualizacje* (własne przełączniki w sekcji Aktualizacje).
- **AI startuje na Wyłączone.** Ustawienia → AI/Internet → **Kto odpowiada ✨** startuje na **Wyłączone**: pole ✨ jest niewidoczne i nic nigdy nie jest wysyłane do AI. Opcje: **Claude** (własny klucz API Claude), **OpenRouter** (własny klucz OpenRouter; modele darmowe lub płatne), **Inna usługa** (dowolny adres i klucz zgodne z OpenAI, które wpiszesz) oraz **Na tym PC (Ollama)** (model na tym komputerze: nic z niego nie wychodzi). Przy wyłączonym Internecie odpowiedzieć może tylko Ollama.
- **Kopia zapasowa (opcjonalnie, wyłączona):** ikona zapisu obok Ustawień. Kopia ustawień aplikacji (twoje klucze tylko w kopii zabezpieczonej hasłem) trafia do miejsc, które wybierzesz: **folder** (działają też foldery OneDrive, Google Drive lub Dropbox), **klucz USB** (kopiowane, gdy jest podłączony) lub **WebDAV / Nextcloud** (adres, który wpisujesz; tylko gdy Internet jest włączony). **Przy każdej zmianie**, **Raz dziennie** lub **Tylko gdy naciśniesz**; ostatnie 10 kopii jest przechowywanych w każdym miejscu, a każda kopia jest również przechowywana w `C:\Users\<you>\aGolden\aGoldenConverter\Backups`. **Zabezpiecz hasłem**: kopia jest szyfrowana (AES-256-GCM, z kluczem wygenerowanym z twojego hasła przez scrypt); hasła nie można odzyskać. **Porównaj** pokazuje, co kopia zmieni, a **Przywróć** ją przywraca (najpierw tworzona jest kopia obecnego stanu). Każda kopia oznacza urządzenie wygenerowaną etykietą (np. *PC 4F2A*), nigdy nazwą twojego PC.
- **Ustawienia → Dzienniki:** aplikacja przechowuje krótką listę własnych błędów tylko na tym komputerze (`Settings\logs\errors.txt`, maksymalnie 512 KB, zachowywany jeden starszy plik; Reset puste go). Nic nie jest wysyłane. **Eksportuj moje dzienniki** zapisuje kopię z wcześniej usuniętymi danymi osobowymi (twoja nazwa użytkownika, nazwa tego komputera, twój folder domowy, adresy e-mail i internetowe, klucze) i pokazuje ją przed zapisaniem.
- **Ustawienia w szerokim oknie:** każda grupa to karta, w 2 lub 3 kolumnach, z jednym polem wyszukiwania na górze (znajduje też podobne dopasowania), a Aktualizacje i Strefa niebezpieczna na dole. **Gdzie jest aplikacja** pokazuje .exe (AppImage) z **Pokaż** i **Przenieś…**.
- **Ekrany dotykowe:** przesuwaj w lewo lub w prawo, aby zmieniać zakładki. Podgląd obrazu otwiera się większy, gdy go naciśniesz.

## Języki

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 języków: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Wszystkie oprócz angielskiego zostały przetłumaczone za pomocą lokalnego modelu AI, a następnie
sprawdzone: kilka linii może pozostać po angielsku lub brzmieć nieco sztywno. Poprawki są mile widziane (otwórz problem).

Aplikacja otwiera się w języku urządzenia, jeśli go obsługuje, w przeciwnym razie w języku angielskim. **Ustawienia → Język** umożliwia zmianę w dowolnym momencie: to menu, które można zwijać, z polem wyszukiwania, gdzie każdy język jest zapisany własną nazwą. Wszystkie teksty znajdują się w samej aplikacji (`web/lang/`): nic nie jest tłumaczone online i nic nie jest pobierane.

## Specjalne podziękowania

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): ludzki mózg, testy i pomysły
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): ludzki mózg, testy i pomysły
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): ludzki mózg, testy i pomysły
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): ludzki mózg, testy i pomysły

## Podgląd

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/converter-convert-dark.png"><img src="docs/screenshots/converter-convert-dark.png" width="420" alt="Konwertuj"></a><br><b>Konwertuj</b></td><td align="center" valign="top"><a href="docs/screenshots/converter-settings-dark.png"><img src="docs/screenshots/converter-settings-dark.png" width="420" alt="Ustawienia (wszystko wyłączone, wymyślone ścieżki)"></a><br><b>Ustawienia (wszystko wyłączone, wymyślone ścieżki)</b></td></tr>
</table>

<sub>Zrzuty ekranu przedstawiają interfejs aplikacji stworzony na podstawie tego kodu (mała etykieta *Web* obok nazwy wskazuje tryb podglądu, w którym zostały wykonane). Wyświetlane ścieżki są fikcyjne (`C:\Users\You\…`).</sub>

## Pierwsze uruchomienie

Pierwszy raz, gdy otworzysz aplikację (oraz raz po aktualizacji), krótkie **Uruchom konfigurację startową** przeprowadzi Cię przez wszystkie ustawienia, po jednym ekranie na raz. Nic się nie zmieni, dopóki sam tego nie zmienisz; **Pomiń konfigurację startową** pozostawia wszystko bez zmian, a Ustawienia → Konfiguracja startowa → **Uruchom konfigurację startową ponownie** pokaże ją ponownie. **Pytaj przed zamknięciem** (Ustawienia, wyłączona) sprawia, że przycisk X i opcja Zamknij najpierw o to pytają.

## Narzędzia

**Ustawienia → Narzędzia** zawiera listę każdego darmowego narzędzia, informację, czy zostało znalezione na komputerze, oraz jego przeznaczenie.

- **Windows:** przy narzędziu, które nie zostało znalezione, znajduje się przycisk **Pobierz**. Dopiero po jego naciśnięciu i po podaniu, jaki to plik, jaka jest jego wielkość i skąd pochodzi, pobierany jest oficjalny plik tego narzędzia: ffmpeg z
  [buildów FFmpeg od BtbN](https://github.com/BtbN/FFmpeg-Builds), pandoc, 7-Zip, Ghostscript, ImageMagick i Calibre
  z ich własnych wydań na GitHubie, LibreOffice z serwera pobierania The Document Foundation
  (download.documentfoundation.org). Plik jest najpierw sprawdzany: pod kątem zgodności z SHA-256 podanym przez GitHub lub
  (w przypadku LibreOffice) pod kątem jego podpisu od The Document Foundation. Następnie otwiera się jego własny instalator (ffmpeg i pandoc są natomiast
  rozpakowywane do wspólnego folderu narzędzi aGolden, patrz niżej). Pobrania trafiają do folderu .downloads wewnątrz wspólnego folderu narzędzi aGolden, który jest opróżniany po każdym z nich.
- Narzędzia pobrane za pomocą **Pobierz** są przechowywane w jednym folderze, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Inne aplikacje aGolden używają tego samego folderu, więc narzędzie pobrane w jednej z nich jest wykrywane przez pozostałe: pobierz je tylko raz. Najpierw sprawdzany jest ten folder, następnie wybrany plik, standardowe foldery instalacyjne oraz PATH.
- **Linux:** na liście wyświetlane jest polecenie instalujące brakujące narzędzie (na przykład `sudo apt install libreoffice`).
- Każde narzędzie ma również przycisk **Strona internetowa**.
- Masz już narzędzie w innym miejscu? Aplikacja znajdzie je również w standardowych folderach instalacyjnych (najnowsza wersja najpierw), w folderach winget, Chocolatey i Scoop oraz na Twoim PATH. Albo naciśnij **Wybierz plik…**, aby wskazać swoją kopię (zapamiętywana tylko na tym urządzeniu; **Zapomnij mój wybór** cofa tę decyzję). Aplikacja nigdy nie szuka w folderach własnych innych aplikacji. Plik, którego narzędzie jest brakujące, ma to zaznaczone na swojej karcie (na przykład "Wymaga Calibre: Ustawienia → Narzędzia").

## Instalacja

Pobierz najnowszy plik z [Releases](https://github.com/SirGoldenTaco/agoldenconverter-public/releases):

- **Windows:** `aGoldenConverter.exe` (nie wymaga instalacji).
- **Linux:** `aGoldenConverter.AppImage`: zezwól na jego uruchomienie jako programu (`chmod +x`), a następnie go uruchom.

**Na początku nic nie jest włączone.** Każdy przełącznik w Ustawieniach jest domyślnie wyłączony. Aplikacja sprawdza aktualizacje tylko na żądanie (Ustawienia → Sprawdź aktualizacje) lub za każdym razem przy uruchomieniu, jeśli włączysz tę opcję. Znaleźiona nowa wersja jest instalowana dopiero po naciśnięciu przycisku Aktualizuj, chyba że włączysz opcję **Instaluj od razu po naciśnięciu Sprawdź aktualizacje** (Ustawienia → Aktualizacje, domyślnie wyłączona).

Pliki .exe i AppImage działają z dowolnego folderu, w którym je umieścisz, i możesz je przenosić w dowolnym momencie: dane, które aplikacja zapisuje, znajdują się w
jej własnym folderze (patrz [Gdzie przechowuje dane](#where-it-keeps-things)), nigdy obok niego.

## Co wysyła przez internet

Samo w sobie: nic. **Internet** (Ustawienia → AI/Internet) jest domyślnie wyłączony: dopóki go nie włączysz, **Get it**, kopie zapasowe WebDAV i opcje online AI nie łączą się z internetem. Przy uruchomieniu nic nie jest pobierane z internetu (sprawdzanie pisowni jest wyłączone). Twoje pliki są
konwertowane na Twoim komputerze i nigdy z niego nie wychodzą.

- **Get it** (Windows, Internet włączony, tylko gdy naciśniesz i potwierdzisz): pyta stronę wydań tego narzędzia (api.github.com, lub
  download.documentfoundation.org dla LibreOffice) o najnowszą wersję, a następnie pobiera ten jeden plik.
- **✨ Say what you want** (opcjonalnie, AI domyślnie wyłączone): Twoje słowa oraz nazwa, rozmiar, rodzaj i możliwe formaty wyjściowe każdego pliku są wysyłane do wybranego przez Ciebie AI: `api.anthropic.com` (Claude, Twój klucz), `openrouter.ai` (OpenRouter, Twój klucz),
  adres, który wpisałeś (Inna usługa, Twój klucz) lub `127.0.0.1:11434` (Ollama na tym komputerze: nic nie opuszcza komputera). Nigdy
  same pliki.
- **Backup to WebDAV / Nextcloud** (opcjonalnie, wyłączone): każda kopia jest wysyłana na adres, który wpisałeś, z Twoją nazwą użytkownika i
  hasłem, tylko gdy Internet jest włączony.
- **Check for updates:** pyta stronę wydań tego repozytorium o najnowszą wersję.
- **Its website:** otwiera stronę internetową narzędzia w Twojej przeglądarce, tylko gdy na nią klikniesz.
- **Karta i pasek aGoldenHub** (Ustawienia → aGoldenHub): karta wyświetla jedną z innych publicznych aplikacji aGolden, z linkiem do
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Show the aGoldenHub bar at the bottom of the app** (domyślnie wyłączone) dodaje pasek, który przechodzi przez nie. Oba to
  zwykłe linki: nic nie jest pobierane ani wysyłane, dopóki nie klikniesz jednego z nich.

## Gdzie przechowuje dane

- **Windows:** wszystko, co aplikacja przechowuje, znajduje się w jednym folderze Twojego konta Windows, `C:\Users\<you>\aGolden\aGoldenConverter`:
  `Settings` (jej ustawienia, ustawienia LibreOffice dla aplikacji, lokalizacja wybranych narzędzi, Twoje klucze AI, jeśli je dodasz, zaszyfrowane, oraz `logs` z jej własnymi błędami), `Files` (Twoje przekonwertowane pliki, chyba że wybierzesz inny folder) oraz, jeśli aplikacja wymaga programu pomocniczego, `bin` (weryfikowany pod kątem zgodności z
  SHA-256 przed każdym uruchomieniem; nic nie jest uruchamiane z folderu tymczasowego). Tylko Twoje konto może go otworzyć, więc każde konto
  na wspólnym komputerze ma własny.
- **Linux:** to samo, w `~/aGolden/aGoldenConverter`.
- **Plik .exe (lub AppImage) może znajdować się w dowolnym folderze** i możesz go przenosić w dowolnym momencie: nic nie zależy od jego lokalizacji. Nigdy
  nie przenosi się sam.
- **Przechodzenie z wcześniejszej wersji:** jej ustawienia są przenoszone tutaj jednorazowo z `%APPDATA%\aGoldenConverter` (Linux `~/.config/aGoldenConverter`);
  stary folder jest usuwany dopiero po sprawdzeniu kopii. Folder plików używany przez wcześniejszą wersję, który nadal zawiera
  pliki, nadal jest używany (nic nie przenosi się samo).
- **Klucze i hasła (Twoje klucze AI oraz hasła WebDAV i Backup) są przechowywane w formie zaszyfrowanej:** na Windows z własną ochroną systemu dla Twojego konta (DPAPI), na Linux w
  systemowym skrzynce kluczy (bez skrzynki kluczy: tylko podczas działania aplikacji, więc musisz je wprowadzić ponownie przy następnym uruchomieniu).
  Ten, który wcześniejsza wersja przechowywała w postaci jawnej, jest szyfrowany przy pierwszym odczycie.

**Ustawienia → Zmień…** wybiera inny folder; **Użyj domyślnego** wraca do poprzedniego. Gdy go zmienisz, aplikacja zapyta, czy przenieść to, co już jest zapisane: nic nie jest przenoszone z folderu, który wybrałeś (tylko z jej własnego folderu Files); wszystko inne w tym folderze pozostaje, a jeśli nie ma niczego własnego, nie zadaje się pytania. Ustawienia → **Folder tej aplikacji** → **Otwórz** pokazuje, gdzie znajduje się sama aplikacja.

## Co zapisuje na Twoim komputerze

Podczas działania aplikacji co około pół sekundy sprawdza dwa małe pliki notatek w swoim folderze `Settings`: `quit.txt`, pozostawiany przez [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) przed aktualizacją, odinstalowaniem lub zamknięciem aplikacji, lub przez drugą kopię tej aplikacji, gdy wybierzesz **Force close** (otwarta kopia zamyka się wtedy w normalny sposób), oraz `raise.txt`, pozostawiany przez aGoldenHub, gdy klikniesz aplikację tam, gdy jest już otwarta (przechodzi na pierwszy plan). Aplikacja usuwa notatkę i nic z niej nie odczytuje; usuwa również pozostałą notatkę przy starcie. Nic nie jest wysyłane do sieci.

Przekonwertowane pliki w C:\Users\<you>\aGolden\aGoldenConverter\Files (Linux: ~/aGolden/aGoldenConverter/Files; lub wybrany przez Ciebie folder); podczas konwersji tymczasowy folder własny, usuwany po zakończeniu przetwarzania pliku; ustawienia LibreOffice dla aplikacji oraz narzędzia wybrane przez Ciebie za pomocą Choose a file…, w folderze `Settings`; pandoc, jeśli go pobierzesz, w folderze aplikacji; pobrania narzędzi w folderze .downloads wewnątrz wspólnego folderu narzędzi aGolden (opróżniany po każdym pobraniu).

## ffmpeg

Aplikacja używa **ffmpeg** do obsługi wideo, dźwięku i wielu obrazów, ale nie jest dostarczana z tym narzędziem: pobierasz je samodzielnie, od jego twórców, na podstawie jego własnej
licencji (GNU GPL).

- **Windows:** **Ustawienia → Narzędzia → Pobierz**. Tylko po naciśnięciu tego przycisku, a po podaniu nazwy pliku, jego rozmiaru oraz
  źródła pobierania, aplikacja pobiera najnowszy stabilny build ffmpeg z [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)
  (GitHub; ta strona pokazuje, jak każdy build jest tworzony i z jakich źródeł), weryfikuje go pod kątem sumy kontrolnej SHA-256
  podanej przez GitHub dla tego pliku, a następnie rozpakowuje `ffmpeg.exe` i `ffprobe.exe` (wraz z licencją buildu) do własnego
  folderu aplikacji. Nic nie jest instalowane w systemie Windows. Rozpakowywanie wykorzystuje własne `tar.exe` systemu Windows
  (znajdujące się w `System32`); jeśli to nie zadziała, próbowane jest `Expand-Archive` z PowerShell systemu Windows.
  Oba narzędzia są częścią systemu Windows, działają w tle i nic więcej nie jest wysyłane przez
  internet. Jeśli żadne z nich nie zadziała, komunikat wskaże, co odpowiedziało każde z nich oraz gdzie przechowywany jest pobrany plik,
  abyś mógł go rozpakować samodzielnie i użyć opcji **Wybierz plik…** (ten komunikat jest na razie dostępny tylko w języku angielskim).
- ffmpeg pobrane przez opcję **Pobierz** jest przechowywane w jednym folderze, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Inne aplikacje aGolden używają tego samego folderu, więc ffmpeg pobrane w jednej z nich zostanie znalezione przez pozostałe: pobierz je tylko raz. Aplikacja najpierw szuka w tym folderze, następnie w pliku wybranym przez użytkownika, w standardowych folderach instalacyjnych oraz w zmiennej PATH.
- **Masz już ffmpeg?** Aplikacja znajdzie go również w standardowych folderach instalacyjnych, w folderach winget, Chocolatey i
  Scoop oraz w zmiennej PATH. Możesz też nacisnąć **Wybierz plik…** (Ustawienia → Narzędzia), aby wskazać swoją kopię (wybór jest zapamiętywany tylko na tym
  urządzeniu; opcja **Zapomnij mój wybór** cofa go). Aplikacja nigdy nie szuka w folderach własnych innych aplikacji.
- **Linux:** zainstaluj go za pomocą menedżera pakietów swojego systemu (na przykład `sudo apt install ffmpeg`).

Dopóki ffmpeg nie jest dostępne, aplikacja informuje o tym.

Pozostałe narzędzia (LibreOffice, pandoc, Calibre, Ghostscript, ImageMagick, 7-Zip) nie są częścią aplikacji: instalujesz
je samodzielnie, od ich własnych twórców, na podstawie ich własnych licencji.

## Okna wyskakujące i okna poleceń

Każde pytanie i komunikat to własne okno wyskakujące aplikacji, w jej własnym stylu. Okno poleceń pojawia się tylko w dwóch przypadkach, a okno wyskakujące w aplikacji informuje o tym wcześniej, podając, co ono robi: podczas instalowania aktualizacji (**Aktualizuj do v…**, **Wymuś aktualizację** lub **Zainstaluj natychmiast, gdy naciśnięczę Sprawdź aktualizacje**: własny wiersz poleceń systemu Windows czeka na zamknięcie aplikacji, umieszcza nową wersję w miejscu starego pliku .exe, ponownie otwiera aplikację i zamyka się) oraz dla **Resetuj aplikację** / **Odinstaluj** w strefie zagrożenia (kończy pracę po zamknięciu aplikacji).

**Wymuś zamknięcie** (oferowane, gdy otwierasz drugi egzemplarz, podczas gdy jeden jest już otwarty): jeśli otwarty egzemplarz działa jako administrator, a system Windows odmawia jego zamknięcia, okno wyskakujące informuje o tym i najpierw pyta. Dopiero po naciśnięciu **Tak** aplikacja uruchamia Windows PowerShell jeden raz, bez okna, aby poprosić system Windows o uprawnienia administratora (system Windows wyświetla własne pytanie) i zamknąć ten egzemplarz; nic innego nie jest uruchamiane. **Nie** pozostawia wszystko bez zmian.

Pytanie **Wyjść…?** (wyświetlane, gdy **Pytaj przed wyjściem** jest włączone) ma pole **Nie pytaj ponownie**: zaznaczenie go i naciśnięcie **Wyjdź** wyłącza **Pytaj przed wyjściem**, a Ustawienia włączają je ponownie. Żadne inne okno wyskakujące nie ma takiego pola; strefa zagrożenia oraz wszystko, co przenosi lub usuwa pliki, pyta za każdym razem.

## Sprawdź to samodzielnie

- **Kod:** wszystko, co uruchamia aplikacja, znajduje się w tym repozytorium (`desktop/` i `web/`).
- **Budowane przez GitHub:** każda wersja jest tworzona przez GitHub Actions z tego kodu ([`.github/workflows/build.yml`](.github/workflows/build.yml)), na własnych maszynach GitHub (Windows i Linux); nic nie jest przesyłane ręcznie. Każda wersja zawiera nazwę commitu i link do dokładnego buildu.
- **Podpisane poświadczenia:** GitHub podpisuje rekord, który build wygenerował każdy plik. Z użyciem [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenConverter.exe -R SirGoldenTaco/agoldenconverter-public
  gh attestation verify aGoldenConverter.AppImage -R SirGoldenTaco/agoldenconverter-public
  ```

- **SHA-256 and VirusTotal:** każda wersja zawiera listę sum kontrolnych SHA-256 dla każdego pliku oraz link do skanu VirusTotal (około 70 silników antywirusowych).
- **Brak serwera logów:** aplikacja nie posiada adresu, na który wysyłałaby dzienniki lub raporty.
- **Zbuduj samodzielnie:** wykonaj fork repozytorium i uruchom workflow *Build apps*, lub na swoim komputerze (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Usuwanie

> ⚠️ **Resetowanie aplikacji** i **Odinstalowanie** są nieodwracalne: usuwają jej ustawienia, Twoje klucze AI, dziennik błędów oraz narzędzia, do których ją skierowano za pomocą Wybierz plik… **Zapisane pliki pozostają**, chyba że zaznaczysz pole poniżej, tak jak kopie z Backup (`Backups` oraz wybrane przez Ciebie lokalizacje): usuń je samodzielnie, jeśli chcesz, aby zniknęły.

**Z aplikacji:** Ustawienia → **Strefa niebezpieczna** (ciemnoczerwona, zwinięta, dopóki jej nie rozwiniesz). Naciśnij przycisk 3 razy, a następnie aplikacja
zapyta ponownie i pokaże dokładnie, co zostanie usunięte, a co pozostanie; nic się nie stanie, dopóki nie powiesz Tak.

- **Resetowanie aplikacji** opróżnia jej folder `Settings` i otwiera go ponownie.
- **Odinstalowanie** usuwa jej foldery `Settings` i `bin`, jej skróty oraz uruchamianie przy starcie systemu Windows (Linux: przy logowaniu), a następnie informuje,
  gdzie znajduje się plik .exe (jest on usuwany tylko wtedy, gdy znajduje się w folderze aplikacji; w przeciwnym razie usuń go samodzielnie).
  **Przekonwertowane pliki pozostają**, chyba że zaznaczysz **Usuń również moje zapisane pliki (N plików, X MB)** (domyślnie niezaznaczone). Folder,
  który wybrałeś samodzielnie, zawsze pozostaje. Folder aplikacji jest usuwany tylko wtedy, gdy nie ma w nim niczego.

**Ręcznie:**

**Windows:** Zamknij aplikację (także z zasobnika systemowego) i usuń `aGoldenConverter.exe` w miejscu, w którym go umieściłeś, a następnie `C:\Users\<you>\aGolden\aGoldenConverter`
(jego folder `Files` zawiera Twoje zapisane pliki: zachowaj go, jeśli chcesz). Jeśli włączyłeś *Uruchamiaj z Windowsem*, najpierw go wyłącz. Narzędzia pobrane za pomocą *Pobierz* znajdują się w `%LOCALAPPDATA%\aGolden tools` (inne aplikacje aGolden również z nich korzystają: usuń ten folder tylko wtedy, gdy żadna z nich ich nie potrzebuje).

**Linux:** Zamknij aplikację (także z zasobnika systemowego) i usuń `aGoldenConverter.AppImage`, a następnie `~/aGolden/aGoldenConverter`. Jeśli włączyłeś *Uruchamiaj przy logowaniu*,
najpierw go wyłącz (lub usuń jego plik w `~/.config/autostart`). Klucz przechowywany w systemowym skarbonie pozostanie tam, dopóki nie usuniesz
go za pomocą aplikacji do zarządzania skarboną Twojego pulpitu. Narzędzia znajdują się w `~/.local/share/aGolden tools`.

## Co się zmieniło

Zobacz [CHANGELOG.md](CHANGELOG.md).

## Licencja

MIT, patrz [LICENSE](LICENSE). Darmowe narzędzia, których używa, mają własne licencje (patrz wyżej). Projekt hobbystyczny, dostarczany „jaki jest”, bez gwarancji.
