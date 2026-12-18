<!-- source-sha256: 917d02709084124545f97f16140956c352e169a9227e63de651803649410a14c -->
> Deze pagina is automatisch vertaald en kan fouten bevatten. De Engelse pagina is de referentie: [README.md](README.md).

# aGoldenConverter

Zet een bestand van het ene type om naar een ander, op je eigen computer. Voor Windows en Linux.

Kies (of sleep) één of meerdere bestanden, bepaal wat elk moet worden en druk op **Convert**. De resultaten komen in
de Files-map van de app, C:\Users\<you>\aGolden\aGoldenConverter\Files (of de map die je kiest in Settings). Er wordt niets ergens geüpload.

Het Convert-scherm is één lijst naast de opties. Elk bestand is een regel: de naam, de grootte, wat het wordt, hoe het
zal gebeuren (bijvoorbeeld "kwaliteit 85, tot 1920 px") en de status, met de knoppen (Convert, Cancel, Open, Show in
folder, Again) op die regel; de vrije ruimte onder de lijst is de dropzone. **Presets for all** stelt de opties in met één
druk (Best match, Discord onder 10 MB, E-mail onder 25 MB, Small for the web, Keep the quality); de opties blijven
open aan de rechterkant onder **Fine-tune**, en er begint niets totdat je op Convert drukt.

| Type | Van | Naar | Vereist |
|---|---|---|---|
| Video | MP4, MKV, WebM, MOV, AVI, WMV, FLV, TS, 3GP… | MP4, MKV, WebM, MOV, AVI, GIF, of alleen het geluid | ffmpeg |
| Audio | MP3, FLAC, WAV, AAC, M4A, OGG, Opus, WMA, AIFF… | MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF | ffmpeg |
| Afbeeldingen | JPG, PNG, WebP, AVIF, HEIC, GIF, BMP, TIFF, ICO, SVG, PSD… | JPG, PNG, WebP, AVIF, GIF, BMP, TIFF, ICO, PDF | ImageMagick (ffmpeg doet de gangbare zonder het) |
| Documenten | DOCX, DOC, ODT, RTF, TXT, Markdown, HTML… | PDF, DOCX, DOC, ODT, RTF, TXT, HTML, Markdown, EPUB, AZW3, MOBI | LibreOffice, pandoc (Kindle: ook Calibre) |
| PDF | PDF | kleinere PDF, DOCX, ODT, RTF, TXT, pagina-afbeeldingen, EPUB, AZW3, MOBI | Ghostscript, Calibre, LibreOffice |
| Spreadsheets | XLSX, XLS, ODS, CSV, TSV, JSON | XLSX, XLS, ODS, CSV, TSV, JSON, PDF, HTML | LibreOffice (CSV, TSV en JSON onderling: niets) |
| Presentaties | PPTX, PPT, ODP… | PDF, PPTX, PPT, ODP, slide-afbeeldingen | LibreOffice (slide-afbeeldingen: ook Ghostscript) |
| E-books | EPUB, MOBI, AZW3, FB2, LIT, PDB, CBZ… | EPUB, AZW3, MOBI, PDF, DOCX, TXT, FB2, RTF | Calibre |
| Archieven | ZIP, 7Z, RAR, TAR, TAR.GZ, GZ, BZ2, XZ, CAB, ISO | ZIP, 7Z, TAR, TAR.GZ | 7-Zip |

De app biedt alleen conversies aan die zinvol zijn voor elk bestand. Eén waarvan het hulpmiddel niet op je computer staat, toont
"(not installed)".

- **Internet staat standaard uit.** Instellingen → AI/Internet → **Internet** staat de eerste keer dat je de app opent uit: **Ophalen** (Instellingen → Tools) downloadt niets totdat je het aanzet. Als je het weer uitzet, wordt eerst alles opgesomd dat ermee stopt. Niet gestopt door dit: *Controleer op updates* (de eigen schakelaars onder Updates).
- **AI start op Uit.** Instellingen → AI/Internet → **Wie antwoordt ✨** start op **Uit**: het ✨-vakje is buiten beeld en er wordt nooit iets naar een AI gestuurd. De opties: **Claude** (je eigen Claude API-sleutel), **OpenRouter** (je eigen OpenRouter-sleutel; gratis of betaalde modellen), **Andere dienst** (een willekeurig OpenAI-compatibel adres en sleutel die je intypt) en **Op deze PC (Ollama)** (een model op deze computer: niets verlaat het). Met Internet uit kan alleen Ollama antwoorden.
- **Back-up (optioneel, uit):** het opslagsymbool naast Instellingen. Een kopie van de app-instellingen (je sleutels alleen in een met een wachtwoord vergrendelde kopie) gaat naar de locaties die je kiest: **een map** (OneDrive-, Google Drive- of Dropbox-mappen werken ook), **een USB-stick** (gekopieerd wanneer deze is aangesloten) of **WebDAV / Nextcloud** (een adres dat je intypt; alleen wanneer Internet aan is). **Bij elke wijziging**, **Een keer per dag** of **Alleen wanneer ik druk**; de laatste 10 kopieën worden op elke locatie bewaard, en elke kopie wordt ook bewaard in `C:\Users\<you>\aGolden\aGoldenConverter\Backups`. **Vergrendelen met een wachtwoord**: de kopie wordt versleuteld (AES-256-GCM, met een sleutel gemaakt van je wachtwoord via scrypt); het wachtwoord kan niet worden hersteld. **Vergelijken** toont wat een kopie zou wijzigen en **Terughalen** herstelt het (er wordt eerst een kopie gemaakt van hoe het nu is). Elke kopie noemt het apparaat met een verzinselabel (zoals *PC 4F2A*), nooit de naam van je PC.
- **Instellingen → Logs:** de app bewaart een korte lijst met zijn eigen fouten alleen op deze computer (`Settings\logs\errors.txt`, maximaal 512 KB, één oudere bestand bewaard; Reset leegt dit). Er wordt niets verstuurd. **Mijn logs exporteren** bewaart een kopie waarbij eerst persoonlijke gegevens zijn verwijderd (je gebruikersnaam, de naam van deze computer, je thuismap, e-mail- en internetadressen, sleutels) en toont deze voordat je hem opslaat.
- **Instellingen in een breed venster:** elke groep is een kaart, in 2 of 3 kolommen, met één zoekbalk bovenaan (vindt ook bijna-overeenkomsten), en Updates en het Gevaarzone-gedeelte onderaan. **Waar de app staat** toont de .exe (AppImage) met **Weergeven** en **Verplaatsen…**.
- **Touchscreens:** veeg naar links of rechts om van tab te wisselen. Een afbeeldingsvoorschouw opent groter wanneer je erop drukt.

## Talen

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 talen: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Alle talen behalve Engels zijn vertaald met een lokaal AI-model en vervolgens
gecontroleerd: enkele regels kunnen in het Engels blijven of wat stijf klinken. Correcties zijn welkom (open een issue).

De app opent in de taal van je apparaat als deze beschikbaar is, anders in het Engels. **Instellingen → Taal** wijzigt dit op elk moment: een menu dat je kunt vouwen, met een zoekvak, waarbij elke taal in de eigen naam wordt geschreven. Alle tekst bevindt zich in de app zelf (`web/lang/`): er wordt niets online vertaald en er wordt niets gedownload.

## Speciale dank

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): menselijk brein, testen & ideeën
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menselijk brein, testen & ideeën
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menselijk brein, testen & ideeën
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menselijk brein, testen & ideeën

## Voorbeeld

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/converter-convert-dark.png"><img src="docs/screenshots/converter-convert-dark.png" width="420" alt="Converteer"></a><br><b>Converteer</b></td><td align="center" valign="top"><a href="docs/screenshots/converter-settings-dark.png"><img src="docs/screenshots/converter-settings-dark.png" width="420" alt="Instellingen (alles uit, verzonnen paden)"></a><br><b>Instellingen (alles uit, verzonnen paden)</b></td></tr>
</table>

<sub>De schermafbeeldingen zijn de eigen interface van de app, gemaakt met deze code (het kleine *Web*-label naast de naam is de voorschouwmodus waarin ze zijn gemaakt). De weergegeven paden zijn verzonnen (`C:\Users\You\…`).</sub>

## Eerste start

De eerste keer dat je het opent (en een keer na een update), loopt een korte **Startopstelling** door alle instellingen, één scherm tegelijk. Er verandert niets tenzij jij het wijzigt; **Startopstelling overslaan** laat alles zoals het is, en Instellingen → Startopstelling → **Startopstelling opnieuw uitvoeren** toont het opnieuw. **Vragen bij afsluiten** (Instellingen, uit) zorgt ervoor dat het X-icoon en Afsluiten eerst vragen.

## De hulpprogramma's

**Instellingen → Tools** toont elk gratis hulpmiddel, of het op je computer is gevonden, en waar het voor bedoeld is.

- **Windows:** een hulpmiddel dat niet is gevonden, heeft een **Haal het op** knop. Pas als je deze indrukt, en pas nadat is vermeld welk bestand, hoe groot, en van waar, wordt het officiële bestand van dat hulpmiddel gedownload: ffmpeg van
  [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds), pandoc, 7-Zip, Ghostscript, ImageMagick en Calibre
  van hun eigen GitHub-releases, LibreOffice van de downloadserver van The Document Foundation
  (download.documentfoundation.org). Het bestand wordt eerst gecontroleerd: tegen de SHA-256 die GitHub ervoor geeft, of
  (LibreOffice) de handtekening van The Document Foundation. Daarna opent de eigen installatieprogramma (ffmpeg en pandoc worden in plaats daarvan uitgepakt
  in de gedeelde aGolden-toolsmap, zie hieronder). De downloads gaan naar een .downloads-map binnen de gedeelde aGolden-toolsmap, die na elk bestand wordt geleegd.
- Hulpmiddelen die je via **Haal het op** verkrijgt, worden in één map bewaard, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Andere aGolden-apps gebruiken dezelfde map, dus een hulpmiddel dat je in één van hen hebt opgehaald, wordt door de anderen gevonden: haal het één keer op. Eerst wordt in deze map gezocht, daarna in het bestand dat je hebt gekozen, de gebruikelijke installatiemappen en PATH.
- **Linux:** de lijst toont het commando dat een ontbrekend hulpmiddel installeert (bijvoorbeeld `sudo apt install libreoffice`).
- Elk hulpmiddel heeft ook een **Zijn website** knop.
- Heb je al een hulpmiddel ergens anders? De app vindt het ook in de gebruikelijke installatiemappen (nieuwste versie eerst), in de mappen van winget, Chocolatey en Scoop, en op je PATH. Of druk op **Kies een bestand…** om naar je kopie te wijzen (alleen op dit apparaat onthouden; **Vergeet mijn keuze** ongedaan maakt dit). Het zoekt nooit in de eigen mappen van andere apps. Een bestand waarvan het hulpmiddel ontbreekt, zegt dit op zijn kaart (bijvoorbeeld "Calibre nodig: Instellingen → Tools").

## Install

Download het nieuwste bestand van [Releases](https://github.com/SirGoldenTaco/agoldenconverter-public/releases):

- **Windows:** `aGoldenConverter.exe` (niets te installeren).
- **Linux:** `aGoldenConverter.AppImage`: geef het toestemming om als programma te draaien (`chmod +x`), en start het daarna.

**Niets is aanvankelijk ingeschakeld.** Elke schakelaar in Instellingen staat standaard uit. De app controleert op updates alleen wanneer je dat vraagt (Instellingen → Controleer op updates), of elke keer bij het openen als je dat inschakelt. Een nieuwe versie die het vindt, wordt alleen geïnstalleerd wanneer je op Update drukt, tenzij je **Installeer direct wanneer ik op Controleer op updates druk** inschakelt (Instellingen → Updates, standaard uit).

Het .exe-bestand en de AppImage draaien vanuit elke map waarin je ze plaatst, en je kunt ze op elk moment verplaatsen: wat de app bewaart, staat in
zijn eigen map (zie [Waar het dingen bewaart](#where-it-keeps-things)), nooit ernaast.

## Wat het via internet verstuurt

Op zichzelf: niets. **Internet** (Instellingen → AI/Internet) staat standaard uit: totdat je het aanzet, gaan **Haal het op**, WebDAV-backups en de online AI-opties niet online. Er wordt niets van internet geladen bij het openen (de spellingscontrole staat uit). Je bestanden worden
op je computer geconverteerd en verlaten deze nooit.

- **Haal het op** (Windows, Internet aan, alleen wanneer je het indrukt en ja zegt): vraagt de releasepagina van dat hulpmiddel (api.github.com, of
  download.documentfoundation.org voor LibreOffice) om de nieuwste versie en downloadt daarna dat ene bestand.
- **✨ Zeg wat je wilt** (optioneel, AI staat standaard op Uit): je woorden, en de naam, grootte, type en mogelijke conversie van elk bestand, gaan naar de AI die je hebt gekozen: `api.anthropic.com` (Claude, je sleutel), `openrouter.ai` (OpenRouter, je sleutel), het
  adres dat je hebt ingevoerd (Andere service, je sleutel) of `127.0.0.1:11434` (Ollama op deze computer: niets verlaat deze). Nooit
  de bestanden zelf.
- **Back-up naar WebDAV / Nextcloud** (optioneel, uit): elke kopie gaat naar het adres dat je hebt ingevoerd, met je gebruikersnaam en
  wachtwoord, alleen terwijl Internet aan staat.
- **Controleer op updates:** vraagt de Releases-pagina van deze repository om de nieuwste versie.
- **De website:** opent de website van het hulpmiddel in je browser, alleen wanneer je erop klikt.
- **De aGoldenHub-kaart en -balk** (Instellingen → aGoldenHub): de kaart toont een van de andere openbare aGolden-apps, met een link naar
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Toon de aGoldenHub-balk onderaan de app** (standaard uit) voegt een balk toe die door deze apps gaat. Beide zijn
  gewone links: er wordt niets geladen of verzonden totdat je erop klikt.

## Waar het zijn gegevens bewaart

- **Windows:** alles wat de app bewaart, staat in één map van je eigen Windows-account, `C:\Users\<you>\aGolden\aGoldenConverter`:
  `Settings` (de instellingen ervan, de instellingen van LibreOffice voor de app, de locatie van de door jou gekozen tools, je AI-sleutels als je er toevoegt, versleuteld, en `logs` met de eigen fouten), `Files` (je geconverteerde bestanden, tenzij je een andere map kiest) en, als de app een hulpprogramma nodig heeft, `bin` (gecontroleerd op basis van de
  SHA-256 vóór elke start; er wordt niets uitgevoerd vanuit een tijdelijke map). Alleen je account kan deze openen, dus elk account
  op een gedeelde PC heeft de zijne.
- **Linux:** hetzelfde, in `~/aGolden/aGoldenConverter`.
- **De .exe (of AppImage) kan in elke map staan** en je kunt deze op elk moment verplaatsen: niets hangt af van de locatie. Hij verplaatst
  zichzelf nooit.
- **Kom je van een eerdere versie:** de instellingen worden één keer hierheen verplaatst vanuit `%APPDATA%\aGoldenConverter` (Linux `~/.config/aGoldenConverter`);
  de oude map wordt alleen verwijderd nadat de kopie is gecontroleerd. Een bestandenmap die een eerdere versie gebruikte en nog steeds
  bestanden bevat, blijft in gebruik (niets verplaatst zichzelf).
- **Sleutels en wachtwoorden (je AI-sleutels, en de WebDAV- en Backup-wachtwoorden) worden versleuteld bewaard:** op Windows met de eigen bescherming van Windows voor je account (DPAPI), op Linux in de
  systeemkeyring (zonder keyring: alleen terwijl de app draait, dus je voert het de volgende keer opnieuw in).
  Een sleutel die een eerdere versie in platte tekst bewaarde, wordt versleuteld de eerste keer dat deze wordt gelezen.

**Instellingen → Wijzig…** kiest een andere map; **Gebruik de standaard** gaat terug. Als je dit wijzigt, vraagt de app of wat al is opgeslagen moet worden verplaatst: er wordt niets verplaatst vanuit een door jou gekozen map (alleen vanuit de eigen Files-map); alles anders in die map blijft staan, en als er niets van de app zelf is, wordt er niets gevraagd. Instellingen → **Map van deze app** → **Openen** toont waar de app zelf staat.

## Wat het op je computer schrijft

Terwijl de app draait, kijkt het ongeveer twee keer per seconde naar twee kleine notitiebestanden in de eigen `Settings`-map: `quit.txt`, achtergelaten door [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) voordat het de app bijwerkt, deinstalleert of sluit, of door een tweede kopie van deze app wanneer je **Force close** kiest (de open kopie sluit dan op de normale manier), en `raise.txt`, achtergelaten door aGoldenHub wanneer je de app daar klikt terwijl deze al open is (die komt dan naar voren). De app verwijdert het notitiebestand en leest er niets uit; het verwijdert ook een overgebleven bestand bij het opstarten. Er gaat niets online.

De geconverteerde bestanden in C:\Users\<you>\aGolden\aGoldenConverter\Files (Linux: ~/aGolden/aGoldenConverter/Files; of de map van jouw keuze); tijdens het converteren een tijdelijke map van zichzelf, verwijderd wanneer het bestand klaar is; de instellingen van LibreOffice voor de app, en de tools die je hebt gekozen met Choose a file…, in de `Settings`-map; pandoc, als je die haalt, in de map van de app; tooldownloads in een .downloads-map binnen de gedeelde aGolden-toolsmap (geleegd na elk bestand).

## ffmpeg

De app gebruikt **ffmpeg** voor video's, geluid en veel afbeeldingen, maar wordt niet meegeleverd: je krijgt het zelf, van de makers, onder hun eigen
licentie (de GNU GPL).

- **Windows:** **Instellingen → Tools → Ophalen**. Alleen wanneer je dit drukt, en nadat is aangegeven welk bestand, hoe groot, en van
  waar, wordt de nieuwste stabiele ffmpeg-build gedownload van [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)
  (GitHub; die pagina toont hoe elke build wordt gemaakt en van welke bronnen), deze wordt gecontroleerd tegen de SHA-256 die GitHub
  voor dat bestand geeft, en `ffmpeg.exe` en `ffprobe.exe` (met de licentie van de build) worden uitgepakt in de eigen
  map van de app. Er wordt niets in Windows geïnstalleerd. Het uitpakken gebruikt de eigen `tar.exe` van Windows (in `System32`); als dat mislukt, wordt
  `Expand-Archive` van Windows PowerShell geprobeerd. Beide maken deel uit van Windows, worden verborgen uitgevoerd en er wordt niets meer over het
  internet verzonden. Als geen van beide werkt, geeft het bericht aan wat elk ervan antwoordde en waar het gedownloade bestand wordt bewaard, zodat je
  het zelf kunt uitpakken en **Kies een bestand…** kunt gebruiken (dat bericht is voorlopig alleen in het Engels).
- ffmpeg van **Ophalen** wordt in één map bewaard, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Andere aGolden-apps gebruiken dezelfde map, dus ffmpeg dat je in één ervan hebt opgehaald, wordt door de anderen gevonden: haal het één keer op. Eerst wordt daar naar gekeken, dan naar het bestand dat je hebt gekozen, de gebruikelijke installatiemappen en PATH.
- **Heb je al ffmpeg?** De app vindt het ook in de gebruikelijke installatiemappen, in de mappen van winget, Chocolatey en
  Scoop, en op je PATH. Of druk op **Kies een bestand…** (Instellingen → Tools) om naar je kopie te wijzen (alleen op dit
  apparaat onthouden; **Vergeet mijn keuze** ongedaan maakt dit). Het kijkt nooit in de eigen mappen van andere apps.
- **Linux:** installeer het met de pakketbeheerder van je systeem (bijvoorbeeld `sudo apt install ffmpeg`).

Tot ffmpeg er is, geeft de app dat aan.

De andere tools (LibreOffice, pandoc, Calibre, Ghostscript, ImageMagick, 7-Zip) maken geen deel uit van de app: je installeert
ze zelf, van hun eigen makers, onder hun eigen licenties.

## Pop-ups en commando-vensters

Elke vraag en bericht is een eigen pop-up van de app, in een eigen stijl. Een commando-venster verschijnt alleen in twee gevallen, en een pop-up in de app geeft dit eerst aan, met wat het doet: terwijl een update wordt geïnstalleerd (**Update naar v…**, **Forceer update**, of **Installeer direct wanneer ik op Controleer op updates druk**: het eigen commando-venster van Windows wacht tot de app is gesloten, plaatst de nieuwe versie ter vervanging van de oude .exe, opent de app opnieuw en sluit zichzelf), en voor **App resetten** / **Verwijderen** in het Gevaarzone (het voltooit het werk zodra de app is gesloten).

**Forceer sluiten** (aangeboden wanneer je een tweede kopie opent terwijl er al één open is): als de open kopie als beheerder draait en Windows het sluiten weigert, zegt een pop-up dit en vraagt het eerst. Pas na **Ja** start de app Windows PowerShell één keer, zonder venster, om Windows om beheerdersrechten te vragen (Windows toont zijn eigen vraag) en die kopie te sluiten; er wordt niets anders uitgevoerd. **Nee** laat alles zoals het is.

De vraag **Afsluiten …?** (getoond wanneer **Vragen vóór afsluiten** aan staat) heeft een **Niet opnieuw vragen**-vakje: dit aanvinken en op **Afsluiten** drukken zet **Vragen vóór afsluiten** uit, en Instellingen zet het weer aan. Geen andere pop-up heeft zo'n vakje; de Gevaarzone en alles wat bestanden verplaatst of verwijdert, vraagt elke keer.

## Zelf controleren

- **De code:** alles wat de app uitvoert, staat in deze repo (`desktop/` en `web/`).
- **Gebouwd door GitHub:** elke release wordt gemaakt door GitHub Actions uit deze code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), op GitHub's eigen machines (Windows en Linux); er wordt niets handmatig geüpload. Elke release noemt de commit en linkt naar de exacte build.
- **Ondertekende attestaties:** GitHub ondertekent een record van welke build elk bestand heeft gemaakt. Met de [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenConverter.exe -R SirGoldenTaco/agoldenconverter-public
  gh attestation verify aGoldenConverter.AppImage -R SirGoldenTaco/agoldenconverter-public
  ```

- **SHA-256 and VirusTotal:** elke release bevat de SHA-256 van elk bestand en een link naar de VirusTotal-scan (ongeveer 70 antivirus-engines).
- **Geen logserver:** de app heeft geen adres waarnaar logs of rapporten worden verzonden.
- **Zelf bouwen:** fork de repo en voer de *Build apps*-workflow uit, of op je PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Verwijderen

> ⚠️ **App resetten** en **Verwijderen** kunnen niet ongedaan worden gemaakt: ze verwijderen de instellingen, je AI-sleutels, het foutlogboek en de tools waarnaar je hebt verwezen met Een bestand kiezen… **Bestanden die je hebt opgeslagen blijven behouden**, tenzij je het vakje hieronder aanvinkt, en ook de kopieën van Backup (`Backups`, en de locaties die je hebt gekozen): verwijder ze zelf als je ze kwijt wilt.

**Via de app:** Instellingen → **Gevarenzone** (donkerrood, ingeklapt totdat je het opent). Druk 3 keer op een knop, waarna de app
nog een keer vraagt en precies toont wat er gaat en wat er blijft; er gebeurt niets tenzij je Ja zegt.

- **App resetten** leegt de `Settings`-map en opent deze opnieuw.
- **Verwijderen** verwijdert de `Settings`- en `bin`-map, de snelkoppelingen en het opstarten met Windows (Linux: bij het aanmelden), en geeft daarna aan
  waar het .exe-bestand zich bevindt (dit wordt alleen ook verwijderd als het zich in de map van de app bevindt; anders verwijder je het zelf).
  **Geconverteerde bestanden blijven behouden**, tenzij je **Verwijder ook mijn opgeslagen bestanden (N bestanden, X MB)** aanvinkt (standaard niet aangevinkt). Een map die
  je zelf hebt gekozen, blijft altijd behouden. De map van de app wordt alleen verwijderd als er niets meer in zit.

**Handmatig:**

**Windows:** Sluit de app (ook vanuit het systeemvak) en verwijder `aGoldenConverter.exe` waar je deze ook hebt geplaatst, daarna `C:\Users\<you>\aGolden\aGoldenConverter`
(de `Files`-map bevat wat je hebt opgeslagen: behoud deze als je het wilt). Als je *Start met Windows* hebt ingeschakeld, schakel dit eerst uit. Tools die je hebt verkregen met *Haal het op* staan in `%LOCALAPPDATA%\aGolden tools` (andere aGolden-apps gebruiken deze ook: verwijder deze map alleen als geen van hen ze nodig heeft).

**Linux:** Sluit de app (ook vanuit het systeemvak) en verwijder `aGoldenConverter.AppImage`, daarna `~/aGolden/aGoldenConverter`. Als je *Start wanneer ik me aanmeld* hebt ingeschakeld,
schakel dit eerst uit (of verwijder het bestand in `~/.config/autostart`). Een sleutel die in je systeemkeyring is opgeslagen, blijft daar totdat je deze verwijdert
met de keyring-app van je desktop. Tools staan in `~/.local/share/aGolden tools`.

## Wat er veranderd is

Zie [CHANGELOG.md](CHANGELOG.md).

## Licentie

MIT, zie [LICENSE](LICENSE). De gratis tools die het gebruikt hebben hun eigen licenties (zie hierboven). Een hobbyproject, verstrekt zoals het is, zonder garantie.
