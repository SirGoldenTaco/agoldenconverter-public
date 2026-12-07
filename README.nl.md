<!-- source-sha256: 3ca944a221a47b1def690e9fc2aefd6f76af83c44c8ae5cd0d753c5520e40173 -->
> Deze pagina is automatisch vertaald en kan fouten bevatten. De Engelse pagina is de referentie: [README.md](README.md).

# aGoldenConverter

Zet een bestand van het ene type om in een ander, op je eigen computer. Voor Windows en Linux.

Selecteer (of sleep) één of meerdere bestanden, kies waarin elk moet worden omgezet en druk op **Converteren**. De resultaten komen in de
app's Files map: C:\Users\<you>\aGolden\aGoldenConverter\Files (of de map die je kiest in Instellingen). Niets wordt ergens geüpload.

| Kind | Van | Naar | Vereist |
|---|---|---|---|
| Video | MP4, MKV, WebM, MOV, AVI, WMV, FLV, TS, 3GP… | MP4, MKV, WebM, MOV, AVI, GIF, of alleen het geluid | ffmpeg |
| Audio | MP3, FLAC, WAV, AAC, M4A, OGG, Opus, WMA, AIFF… | MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF | ffmpeg |
| Afbeeldingen | JPG, PNG, WebP, AVIF, HEIC, GIF, BMP, TIFF, ICO, SVG, PSD… | JPG, PNG, WebP, AVIF, GIF, BMP, TIFF, ICO, PDF | ImageMagick (ffmpeg doet de meest voorkomende zonder) |
| Documenten | DOCX, DOC, ODT, RTF, TXT, Markdown, HTML… | PDF, DOCX, DOC, ODT, RTF, TXT, HTML, Markdown, EPUB, AZW3, MOBI | LibreOffice, pandoc (Kindle: ook Calibre) |
| PDF | PDF | kleinere PDF, DOCX, ODT, RTF, TXT, pagina-afbeeldingen, EPUB, AZW3, MOBI | Ghostscript, Calibre, LibreOffice |
| Rekenbladen | XLSX, XLS, ODS, CSV, TSV, JSON | XLSX, XLS, ODS, CSV, TSV, JSON, PDF, HTML | LibreOffice (CSV, TSV en JSON onderling: niets) |
| Presentaties | PPTX, PPT, ODP… | PDF, PPTX, PPT, ODP, dia-afbeeldingen | LibreOffice (dia-afbeeldingen: ook Ghostscript) |
| E-books | EPUB, MOBI, AZW3, FB2, LIT, PDB, CBZ… | EPUB, AZW3, MOBI, PDF, DOCX, TXT, FB2, RTF | Calibre |
| Archiefbestanden | ZIP, 7Z, RAR, TAR, TAR.GZ, GZ, BZ2, XZ, CAB, ISO | ZIP, 7Z, TAR, TAR.GZ | 7-Zip |

De app biedt alleen conversies aan die logisch zijn voor elk bestand. Als een tool niet op je computer staat, wordt er
"(niet geïnstalleerd)" weergegeven.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 talen: Engels, Frans, Spaans, Duits, Portugees (Brazilië), Italiaans, Nederlands, Pools, Russisch,
Oekraïens, Turks, Japans, Koreaans, Vereenvoudigd Chinees en Traditioneel Chinees. Alle talen behalve Engels zijn vertaald met een lokaal AI-model en vervolgens gecontroleerd: enkele regels kunnen in het Engels blijven staan of een beetje stijf klinken. Correcties zijn welkom (open een issue).

De app opent in de taal van uw apparaat als deze beschikbaar is, anders in het Engels. **Instellingen → Taal** wijzigt dit op elk moment: een menu dat u kunt inklappen, met een zoekvak, waarbij elke taal in zijn eigen naam wordt weergegeven. Alle tekst bevindt zich in de app zelf (`web/lang/`): er wordt niets online vertaald en niets gedownload.

## Speciale dank

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): hersenen, testen & ideeën
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): hersenen, testen & ideeën
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): hersenen, testen & ideeën
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): hersenen, testen & ideeën

## Voorbeeld

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/converter-convert-dark.png"><img src="docs/screenshots/converter-convert-dark.png" width="420" alt="Convert"></a><br><b>Convert</b></td><td align="center" valign="top"><a href="docs/screenshots/converter-settings-dark.png"><img src="docs/screenshots/converter-settings-dark.png" width="420" alt="Instellingen (alles uit, verzonnen paden)"></a><br><b>Instellingen (alles uit, verzonnen paden)</b></td></tr>
</table>

<sub>De screenshots zijn de eigen interface van de app, gemaakt met deze code (het kleine *Web* label naast de naam geeft de preview-modus aan waarin ze zijn gemaakt). De weergegeven paden zijn verzonnen (`C:\Users\You\…`).</sub>

## Eerste start

De eerste keer dat je het opent (en één keer na een update), doorloopt een korte **Start configuratie** elke instelling, één scherm per keer. Er verandert niets tenzij je het verandert; **Sla de start configuratie over** laat alles zoals het is, en Instellingen → Start configuratie → **Voer de start configuratie opnieuw uit** toont het opnieuw. **Vraag voor het afsluiten** (Instellingen, uit) zorgt ervoor dat de X en Afsluiten eerst om bevestiging vragen.

## De hulpprogramma's

**Settings → Tools** toont elke gratis tool, of deze op je computer staat en waarvoor hij dient.

- **Windows:** bij een tool die niet gevonden wordt, staat een **Downloaden** knop. Pas wanneer je erop drukt, en nadat je hebt aangegeven welk bestand, hoe groot en van waar, downloadt het het officiële bestand van die tool: ffmpeg van
  [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds), pandoc, 7-Zip, Ghostscript, ImageMagick en Calibre
  van hun eigen GitHub releases, LibreOffice van de downloadserver van The Document Foundation
  (download.documentfoundation.org). Het bestand wordt eerst gecontroleerd: aan de hand van de SHA-256 die GitHub geeft, of (LibreOffice) de handtekening van The Document Foundation. Vervolgens opent de eigen installer (ffmpeg en pandoc worden in plaats daarvan uitgepakt in de gedeelde aGolden tools map, zie hieronder). De downloads komen in een .downloads map binnen de gedeelde aGolden tools map terecht, die na elke download wordt geleegd.
- Tools die je met **Downloaden** krijgt, worden in één map bewaard, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Andere aGolden apps gebruiken dezelfde map, dus een tool die je in één van hen hebt gedownload, wordt door de anderen gevonden: download het één keer. Er wordt eerst in deze map gekeken, dan in het bestand dat je hebt gekozen, de gebruikelijke installatiemappen en PATH.
- **Linux:** de lijst toont het commando dat een ontbrekende tool installeert (bijvoorbeeld `sudo apt install libreoffice`).
- Elke tool heeft ook een **Naar de website** knop.
- Heb je een tool al ergens anders? De app vindt hem ook in de gebruikelijke installatiemappen (nieuwste versie eerst), in de mappen van winget, Chocolatey en Scoop, en op je PATH. Of druk op **Kies een bestand…** om naar je kopie te wijzen (alleen op dit apparaat onthouden; **Mijn keuze vergeten** maakt dit ongedaan). Hij kijkt nooit in de mappen van andere apps. Een bestand waarvan de tool ontbreekt, geeft dit aan op zijn kaart (bijvoorbeeld "Heeft Calibre nodig: Instellingen → Tools").

## Install

Download het nieuwste bestand van [Releases](https://github.com/SirGoldenTaco/agoldenconverter-public/releases):

- **Windows:** `aGoldenConverter.exe` (niets te installeren).
- **Linux:** `aGoldenConverter.AppImage`: sta het toe als een programma uit te voeren (`chmod +x`), en start het dan.

**In eerste instantie is niets ingeschakeld.** Elke schakelaar in Instellingen staat uit. De app controleert alleen op updates wanneer je dit vraagt (Instellingen → Controleer op updates), of elke keer dat het opent als je dat inschakelt. Een nieuwe versie die het vindt, wordt alleen geïnstalleerd wanneer je op Bijwerken drukt, tenzij je **Direct installeren wanneer ik op Controleer op updates druk** inschakelt (Instellingen → Updates, standaard uit).

De .exe en de AppImage draaien vanuit elke map waarin je ze plaatst, en je kunt ze op elk moment verplaatsen: de app bewaart alles in
zijn eigen map (zie [Waar het dingen bewaart](#where-it-keeps-things)), nooit ernaast.

## Wat het via het internet verstuurt

Op zichzelf: niets. Er wordt niets van het internet geladen wanneer het opent (de spellingcontrole staat uit). Je bestanden worden
op je computer omgezet en verlaten deze nooit.

- **Downloaden** (Windows, alleen wanneer je erop drukt en 'ja' zegt): vraagt de releasepagina van dat hulpmiddel (api.github.com, of
  download.documentfoundation.org voor LibreOffice) om de nieuwste versie, en downloadt dat ene bestand.
- **✨ Vertel wat je wilt** (optioneel, uit: Instellingen → Claude, met je eigen Claude API-sleutel): je woorden, en de naam, grootte, soort en mogelijke bestemming van elk bestand, worden met jouw sleutel naar de API van Anthropic gestuurd. Nooit de bestanden zelf. Je betaalt
  Anthropic hiervoor.
- **AI blijft uit het zicht totdat je het wilt.** Instellingen → **Toon AI-functies** staat standaard uit: totdat je het inschakelt, wordt er nergens in de app iets over AI weergegeven, staat elke AI-instelling uit en wordt er nooit iets naar een AI gestuurd.
- **Controleer op updates:** vraagt de Releases-pagina van deze repository om de nieuwste versie.
- **De website:** opent de website van het hulpmiddel in je browser, alleen wanneer je erop klikt.
- **De aGoldenHub-kaart en -balk** (Instellingen → aGoldenHub): de kaart toont een van de andere publieke aGolden-apps, met een link naar
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Toon de aGoldenHub-balk onderin de app** (staat standaard uit) voegt een balk toe die erdoorheen gaat. Beide zijn
  gewone links: er wordt niets geladen of verstuurd totdat je op een ervan klikt.

## Waar het dingen bewaart

- **Windows:** alles wat de app bewaart, staat in één map van je eigen Windows-account, `C:\Users\<you>\aGolden\aGoldenConverter`:
  `Settings` (de instellingen, de instellingen van LibreOffice voor de app, waar de gekozen tools staan, je Claude API-sleutel als je die toevoegt), `Files` (je geconverteerde bestanden, tenzij je een andere map kiest) en, als de app een hulpprogramma nodig heeft, `bin` (voor elke start gecontroleerd aan de hand van de
  SHA-256; er wordt niets uitgevoerd vanuit een tijdelijke map). Alleen je account kan het openen, dus elk account
  op een gedeelde pc heeft zijn eigen map.
- **Linux:** hetzelfde, in `~/aGolden/aGoldenConverter`.
- **Het .exe (of AppImage) kan in elke map staan** en je kunt het op elk moment verplaatsen: er hangt niets af van waar het staat. Het verplaatst zichzelf nooit.
- **Van een eerdere versie:** de instellingen worden één keer hierheen verplaatst vanuit `%APPDATA%\aGoldenConverter` (Linux `~/.config/aGoldenConverter`);
  de oude map wordt pas verwijderd nadat de kopie is gecontroleerd. Een map met bestanden die een eerdere versie gebruikte en die nog bestanden bevat, blijft gebruikt worden (er wordt niets automatisch verplaatst).
- **Sleutels (je Claude API-sleutel) worden versleuteld bewaard:** op Windows met de eigen beveiliging van Windows voor je account (DPAPI), op Linux in de
  systeem keyring (zonder keyring: alleen terwijl de app draait, dus je voert het de volgende keer opnieuw in).
  Een sleutel die in een eerdere versie in platte tekst werd bewaard, wordt de eerste keer dat hij wordt gelezen versleuteld.

**Settings → Wijzigen…** kiest een andere map; **Standaard gebruiken** keert terug. Wanneer je het wijzigt, vraagt de app of de reeds opgeslagen bestanden verplaatst moeten worden: er wordt niets verplaatst vanuit een map die je hebt gekozen (alleen vanuit de eigen Files-map); alles anders in die map blijft staan, en als er niets van de app zelf in staat, wordt er niets gevraagd. Settings → **Map van deze app** → **Openen** toont waar de app zelf staat.

## Wat er op je computer geschreven staat

Terwijl de app draait, zoekt hij ongeveer twee keer per seconde naar twee kleine notitiebestanden in zijn eigen `Settings` map: `quit.txt`, achtergelaten door [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) voordat hij de app bijwerkt, deinstalleert of sluit, of door een tweede kopie van deze app wanneer je **Geforceerd sluiten** kiest (de geopende kopie sluit dan op de normale manier), en `raise.txt`, achtergelaten door aGoldenHub wanneer je daar op de app klikt terwijl deze al open is (hij komt naar voren). De app verwijdert de notitie en leest er niets uit; hij verwijdert ook een achtergebleven bestand bij het opstarten. Er gaat niets online.

De geconverteerde bestanden in C:\Users\<you>\aGolden\aGoldenConverter\Files (Linux: ~/aGolden/aGoldenConverter/Files; of je gekozen map); tijdens het converteren een tijdelijke map van zichzelf, verwijderd wanneer het bestand klaar is; LibreOffice's instellingen voor de app, en de tools die je koos met Kies een bestand…, in zijn `Settings` map; pandoc, als je
het hebt, in de map van de app; tool downloads in een .downloads map binnen de gedeelde aGolden tools map (geleegd na elke download).

## ffmpeg

De app gebruikt **ffmpeg** voor video's, geluid en veel afbeeldingen, maar wordt er niet mee geleverd: je haalt het zelf, van de makers ervan, onder de eigen
licentie (de GNU GPL).

- **Windows:** **Instellingen → Hulpmiddelen → Haal het op**. Pas wanneer je erop drukt, en nadat je het bestand, de grootte en de bron hebt aangegeven, downloadt het de nieuwste stabiele ffmpeg build van [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)
  (GitHub; die pagina laat zien hoe elke build is gemaakt en uit welke bronnen), controleert het aan de hand van de SHA-256 die GitHub voor dat bestand geeft, en pakt `ffmpeg.exe` en `ffprobe.exe` (met de licentie van de build) uit in de eigen
  map van de app. Er wordt niets geïnstalleerd in Windows. Het uitpakken gebruikt Windows' eigen `tar.exe` (in `System32`); als dat mislukt, wordt Windows
  PowerShell's `Expand-Archive` geprobeerd. Beide zijn onderdeel van Windows, worden verborgen uitgevoerd en er wordt niets anders via het
  internet verzonden. Als geen van beide werkt, geeft het bericht aan wat elk antwoordde en waar het gedownloade bestand is opgeslagen, zodat
  je het zelf kunt uitpakken en **Kies een bestand…** (dat bericht is voorlopig alleen in het Engels) kunt gebruiken.
- ffmpeg van **Haal het op** wordt opgeslagen in één map, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Andere aGolden apps gebruiken dezelfde map, dus ffmpeg die je in één van hen hebt opgehaald, wordt door de anderen gevonden: haal het één keer op. Er wordt eerst daar gekeken, dan naar het bestand dat je hebt gekozen, de gebruikelijke installatiemappen en PATH.
- **Heb je ffmpeg al?** De app vindt het ook in de gebruikelijke installatiemappen, in de mappen van winget, Chocolatey en
  Scoop, en op je PATH. Of druk op **Kies een bestand…** (Instellingen → Hulpmiddelen) om naar je kopie te wijzen (alleen op dit
  apparaat onthouden; **Vergeet mijn keuze** heft het op). Het kijkt nooit in de eigen mappen van andere apps.
- **Linux:** installeer het met de pakketbeheerder van je systeem (bijvoorbeeld `sudo apt install ffmpeg`).

Totdat ffmpeg aanwezig is, laat de app dat weten.

De andere tools (LibreOffice, pandoc, Calibre, Ghostscript, ImageMagick, 7-Zip) maken geen deel uit van de app: je installeert
ze zelf, van de makers ervan, onder hun eigen licenties.

## Pop-ups en opdrachtvensters

Elke vraag en bericht is een eigen pop-up van de app, met een eigen uitstraling. Een opdrachtvenster verschijnt slechts in twee gevallen, en een pop-up in de app kondigt dit eerst aan, met wat het doet: tijdens een update (**Update naar v…**, **Geforceerde update**, of **Direct installeren wanneer ik op Controleer op updates druk**): de eigen opdrachtprompt van Windows wacht tot de app sluit, plaatst de nieuwe versie in plaats van de oude .exe, opent de app opnieuw en sluit zichzelf), en voor **App resetten** / **Verwijderen** in de Gevaarzone (het voltooit de taak zodra de app is gesloten).

**Geforceerd sluiten** (aangeboden wanneer je een tweede exemplaar opent terwijl er al één openstaat): als het openstaande exemplaar als administrator draait en Windows weigert het te sluiten, geeft een pop-up dit aan en vraagt het eerst. Pas na **Ja** start de app één keer Windows PowerShell zonder venster, om Windows om beheerdersrechten te vragen (Windows toont zijn eigen vraag) en dat exemplaar te sluiten; er wordt niets anders uitgevoerd. **Nee** laat alles zoals het is.

De vraag **Sluiten…?** (weergegeven wanneer **Vraag voor het sluiten** is ingeschakeld) heeft een vakje **Niet nogmaals vragen**: het aanvinken en drukken op **Sluiten** schakelt **Vraag voor het sluiten** uit, en Instellingen schakelt het weer in. Geen andere pop-up heeft zo'n vakje; de Gevaarzone en alles wat bestanden verplaatst of verwijdert, vragen elke keer.

## Controleren

- **De code:** alles wat de app uitvoert staat in deze repo (`desktop/` en `web/`).
- **Gebouwd door GitHub:** elke release wordt gemaakt door GitHub Actions van deze code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), op de eigen machines van GitHub (Windows en Linux); er wordt niets handmatig geüpload. Elke release noemt de commit en linkt naar de exacte build.
- **Ondertekende verklaringen:** GitHub ondertekent een overzicht van welke build elk bestand heeft gemaakt. Met de [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenConverter.exe -R SirGoldenTaco/agoldenconverter-public
  gh attestation verify aGoldenConverter.AppImage -R SirGoldenTaco/agoldenconverter-public
  ```

- **SHA-256 en VirusTotal:** bij elke release worden de SHA-256-hashes van alle bestanden vermeld en een link naar de VirusTotal-scan (ongeveer 70 antivirusprogramma's).
- **Geen logserver:** de app heeft geen adres waarnaar logs of rapporten worden gestuurd.
- **Zelf bouwen:** fork de repo en voer de *Build apps* workflow uit, of op je PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Removing it

> ⚠️ **Reset de app** en **Verwijderen** kunnen niet ongedaan worden: ze verwijderen de instellingen, je Claude API-sleutel en de tools die je ermee hebt gekoppeld met Kies een bestand… **Bestanden die je hebt opgeslagen blijven behouden** tenzij je de onderstaande optie aanvinkt.

**Vanuit de app:** Instellingen → **Gevaarlijke zone** (donkerrood, ingeklapt totdat je het opent). Druk 3 keer op een knop, dan vraagt de app het nog een keer en laat precies zien wat er gaat en wat er blijft; er gebeurt niets tenzij je Ja zegt.

- **Reset de app** leegt de `Settings` map en opent deze opnieuw.
- **Verwijderen** verwijdert de `Settings` en `bin` mappen, de snelkoppelingen en bij het opstarten van Windows (Linux: bij inloggen), en vertelt je
  waar de .exe zich bevindt (deze wordt ook verwijderd als hij zich in de map van de app bevindt; anders moet je hem zelf verwijderen).
  **Geconverteerde bestanden blijven behouden**, tenzij je **Ook mijn opgeslagen bestanden verwijderen (N bestanden, X MB)** aanvinkt (standaard niet aangevinkt). Een map die je zelf hebt gekozen blijft altijd behouden. De map van de app wordt alleen verwijderd als er niets meer in zit.

**Handmatig:**

**Windows:** Sluit het (ook vanuit het systeemvak) en verwijder `aGoldenConverter.exe` waar je het ook hebt geplaatst, en vervolgens `C:\Users\<you>\aGolden\aGoldenConverter`
(de `Files` map bevat wat je hebt opgeslagen: bewaar deze als je hem wilt behouden). Als je *Starten met Windows* hebt ingeschakeld, schakel het dan eerst uit. Tools die je met *Downloaden* hebt gekregen, staan in `%LOCALAPPDATA%\aGolden tools` (andere aGolden apps gebruiken ze ook: verwijder het alleen als niets het nodig heeft).

**Linux:** Sluit het (ook vanuit het systeemvak) en verwijder `aGoldenConverter.AppImage`, en vervolgens `~/aGolden/aGoldenConverter`. Als je *Starten bij inloggen* hebt ingeschakeld,
schakel het dan eerst uit (of verwijder het bestand in `~/.config/autostart`). Een sleutel die in je systeem keyring is opgeslagen, blijft daar staan totdat je hem verwijdert met de keyring-app van je desktopomgeving. Tools staan in `~/.local/share/aGolden tools`.

## Wat er veranderd is

Bekijk [CHANGELOG.md](CHANGELOG.md).

## Licence

MIT, bekijk [LICENSE](LICENSE). De gratis tools die het gebruikt hebben hun eigen licenties (zie hierboven). Een hobbyproject, aangeboden zoals het is, zonder garantie.
