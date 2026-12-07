<!-- source-sha256: 3ca944a221a47b1def690e9fc2aefd6f76af83c44c8ae5cd0d753c5520e40173 -->
> Questa pagina è stata tradotta automaticamente e può contenere errori. La pagina in inglese è il riferimento: [README.md](README.md).

# aGoldenConverter

Trasforma un file da un tipo in un altro, direttamente sul tuo computer. Per Windows e Linux.

Seleziona (o trascina) uno o più file, scegli in cosa trasformare ciascuno e premi **Converti**. I risultati vengono salvati nella cartella Files dell'app, C:\Users\<you>\aGolden\aGoldenConverter\Files (o nella cartella che scegli nelle Impostazioni). Nulla viene caricato da nessuna parte.

| Tipo | Da | A | Richiede |
|---|---|---|---|
| Video | MP4, MKV, WebM, MOV, AVI, WMV, FLV, TS, 3GP… | MP4, MKV, WebM, MOV, AVI, GIF, o solo l'audio | ffmpeg |
| Audio | MP3, FLAC, WAV, AAC, M4A, OGG, Opus, WMA, AIFF… | MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF | ffmpeg |
| Immagini | JPG, PNG, WebP, AVIF, HEIC, GIF, BMP, TIFF, ICO, SVG, PSD… | JPG, PNG, WebP, AVIF, GIF, BMP, TIFF, ICO, PDF | ImageMagick (ffmpeg gestisce i più comuni senza) |
| Documenti | DOCX, DOC, ODT, RTF, TXT, Markdown, HTML… | PDF, DOCX, DOC, ODT, RTF, TXT, HTML, Markdown, EPUB, AZW3, MOBI | LibreOffice, pandoc (Kindle: anche Calibre) |
| PDF | PDF | PDF più piccolo, DOCX, ODT, RTF, TXT, immagini delle pagine, EPUB, AZW3, MOBI | Ghostscript, Calibre, LibreOffice |
| Fogli di calcolo | XLSX, XLS, ODS, CSV, TSV, JSON | XLSX, XLS, ODS, CSV, TSV, JSON, PDF, HTML | LibreOffice (CSV, TSV e JSON tra loro: niente) |
| Presentazioni | PPTX, PPT, ODP… | PDF, PPTX, PPT, ODP, immagini delle diapositive | LibreOffice (immagini delle diapositive: anche Ghostscript) |
| E-book | EPUB, MOBI, AZW3, FB2, LIT, PDB, CBZ… | EPUB, AZW3, MOBI, PDF, DOCX, TXT, FB2, RTF | Calibre |
| Archivi | ZIP, 7Z, RAR, TAR, TAR.GZ, GZ, BZ2, XZ, CAB, ISO | ZIP, 7Z, TAR, TAR.GZ | 7-Zip |

L'app offre solo le conversioni che hanno senso per ogni file. Se lo strumento necessario non è installato sul tuo computer, viene visualizzato "(non installato)".

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 lingue: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 e 繁體中文. Tutte tranne l'inglese sono state tradotte con un modello AI locale e poi
verificate: alcune righe potrebbero rimanere in inglese o risultare un po' rigide. Benvenuti i suggerimenti (apri una segnalazione).

L'app si apre nella lingua del tuo dispositivo se disponibile, altrimenti in inglese. **Impostazioni → Lingua** la modifica in
qualsiasi momento: un menu che puoi comprimere, con una casella di ricerca, ogni lingua scritta nel suo nome. Ogni testo è all'interno
dell'app stessa (`web/lang/`): nulla viene tradotto online e nulla viene scaricato.

## Ringraziamenti speciali

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): mente umana, test e idee
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): mente umana, test e idee
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): mente umana, test e idee
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): mente umana, test e idee

## Anteprima

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/converter-convert-dark.png"><img src="docs/screenshots/converter-convert-dark.png" width="420" alt="Convert"></a><br><b>Convert</b></td><td align="center" valign="top"><a href="docs/screenshots/converter-settings-dark.png"><img src="docs/screenshots/converter-settings-dark.png" width="420" alt="Impostazioni (tutto disattivato, percorsi inventati)"></a><br><b>Impostazioni (tutto disattivato, percorsi inventati)</b></td></tr>
</table>

<sub>Gli screenshot sono l'interfaccia dell'app creata da questo codice (la piccola etichetta *Web* accanto al suo nome indica la modalità di anteprima in cui sono stati scattati). I percorsi mostrati sono inventati (`C:\Users\You\…`).</sub>

## Primo avvio

La prima volta che lo apri (e una volta dopo un aggiornamento), una breve **Configurazione iniziale** ti guida attraverso ogni impostazione, una schermata alla volta. Nulla cambia a meno che tu non lo modifichi; **Salta la configurazione iniziale** lascia tutto invariato e Impostazioni → Configurazione iniziale → **Esegui nuovamente la configurazione iniziale** la mostra di nuovo. **Chiedi prima di uscire** (Impostazioni, disattivato) fa sì che la X e Uscita chiedano conferma prima di chiudere.

## Gli strumenti

**Settings → Tools** elenca ogni strumento gratuito, se si trova sul tuo computer e a cosa serve.

- **Windows:** uno strumento non trovato ha un pulsante **Scaricalo**. Solo premendolo, e solo dopo aver indicato quale
  file, quanto è grande e da dove, scarica il file ufficiale di quello strumento: ffmpeg da
  [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds), pandoc, 7-Zip, Ghostscript, ImageMagick e Calibre
  dai loro rilasci GitHub, LibreOffice dal server di download di The Document Foundation
  (download.documentfoundation.org). Il file viene controllato prima: rispetto all'SHA-256 fornito da GitHub, o
  (LibreOffice) alla sua firma da The Document Foundation. Quindi si apre il suo installer (ffmpeg e pandoc vengono estratti
  nella cartella degli strumenti aGolden condivisa, vedi sotto). I download vanno in una cartella .downloads all'interno della cartella degli strumenti aGolden condivisa, svuotata dopo ogni download.
- Gli strumenti ottenuti con **Scaricalo** vengono conservati in una cartella, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Altre app aGolden usano la stessa cartella, quindi uno strumento ottenuto in una di esse viene trovato anche dalle altre: scaricalo una sola volta. Viene cercato prima qui, poi nel file che hai scelto, nelle cartelle di installazione standard e in PATH.
- **Linux:** l'elenco mostra il comando che installa lo strumento mancante (ad esempio `sudo apt install libreoffice`).
- Ogni strumento ha anche un pulsante **Il suo sito web**.
- Hai già lo strumento da qualche altra parte? L'app lo trova anche nelle sue cartelle di installazione standard (versione più recente per prima), nelle cartelle di winget, Chocolatey e Scoop, e in PATH. Oppure premi **Scegli un file…** per indicare la tua copia (ricordata solo su questo dispositivo; **Dimentica la mia scelta** annulla). Non cerca mai nelle cartelle di altre app. Un file il cui strumento manca lo indica sulla sua scheda (ad esempio "Richiede Calibre: Settings → Tools").

## Installazione

Scarica l'ultimo file da [Releases](https://github.com/SirGoldenTaco/agoldenconverter-public/releases):

- **Windows:** `aGoldenConverter.exe` (non richiede installazione).
- **Linux:** `aGoldenConverter.AppImage`: consenti l'esecuzione come programma (`chmod +x`), quindi avvialo.

**Inizialmente, tutto è disattivato.** Ogni opzione nelle Impostazioni è spenta. L'app controlla gli aggiornamenti solo quando richiesto (Impostazioni → Controlla aggiornamenti), oppure ogni volta che si apre se abiliti questa funzione. Una nuova versione trovata viene installata solo quando premi Aggiorna, a meno che tu non attivi **Installa subito quando premo Controlla aggiornamenti** (Impostazioni → Aggiornamenti, disattivata inizialmente).

Il file .exe e l'AppImage funzionano da qualsiasi cartella in cui li metti e puoi spostarli in qualsiasi momento: i dati dell'app vengono salvati nella sua cartella (vedi [Dove salva i dati](#where-it-keeps-things)), mai accanto ad esso.

## Cosa invia su internet

Di per sé: niente. Non viene caricato nulla da internet all'apertura (il controllo ortografico è disattivato). I tuoi file vengono
convertiti sul tuo computer e non lo lasciano mai.

- **Scaricalo** (Windows, solo quando lo premi e confermi): richiede alla pagina delle release di questo strumento (api.github.com, o
  download.documentfoundation.org per LibreOffice) la versione più recente, quindi scarica quell'unico file.
- **✨ Digli cosa vuoi** (opzionale, disattivato: Impostazioni → Claude, con la tua chiave API Claude): le tue parole, e il nome, la dimensione, il tipo di ogni file e in cosa può trasformarsi, vengono inviati all'API di Anthropic con la tua chiave. Mai i file stessi. Paghi
  Anthropic per questo.
- **L'IA rimane nascosta finché non vuoi tu.** Impostazioni → **Mostra le funzionalità AI** si avvia disattivato: finché non lo attivi, nulla relativo all'IA viene visualizzato in nessuna parte dell'app, ogni impostazione AI è disattivata e nulla viene mai inviato a un'IA.
- **Controlla aggiornamenti:** richiede alla pagina delle Release di questo repository la versione più recente.
- **Il suo sito web:** apre il sito web dello strumento nel tuo browser, solo quando ci clicchi sopra.
- **La card e la barra aGoldenHub** (Impostazioni → aGoldenHub): la card mostra una delle altre app aGolden pubbliche, con un link a
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostra la barra aGoldenHub nella parte inferiore dell'app** (disattivata inizialmente) aggiunge una barra che le attraversa. Entrambi sono
  semplici link: nulla viene caricato o inviato finché non ne clicchi uno.

## Dove salva i dati

- **Windows:** tutto ciò che l'app salva si trova in una cartella del tuo account Windows, `C:\Users\<you>\aGolden\aGoldenConverter`:
  `Settings` (le sue impostazioni, le impostazioni di LibreOffice per l'app, dove sono gli strumenti che hai scelto, la tua chiave API di Claude se ne aggiungi una), `Files` (i tuoi file convertiti, a meno che tu non scelga un'altra cartella) e, se l'app necessita di un programma di supporto, `bin` (verificato con il suo
  SHA-256 prima di ogni avvio; nulla viene eseguito da una cartella temporanea). Solo il tuo account può aprirla, quindi ogni account
  su un PC condiviso ha la propria.
- **Linux:** lo stesso, in `~/aGolden/aGoldenConverter`.
- **L'eseguibile (.exe o AppImage) può essere posizionato in qualsiasi cartella** e puoi spostarlo in qualsiasi momento: nulla dipende da dove si trova. Non si sposta
  mai da solo.
- **Provenendo da una versione precedente:** le sue impostazioni vengono spostate qui una volta da `%APPDATA%\aGoldenConverter` (Linux `~/.config/aGoldenConverter`);
  la vecchia cartella viene rimossa solo dopo che la copia è stata verificata. Una cartella dei file utilizzata da una versione precedente che contiene ancora
  file continua a essere utilizzata (nulla si sposta da solo).
- **Le chiavi (la tua chiave API di Claude) sono salvate in forma crittografata:** su Windows con la protezione integrata di Windows per il tuo account (DPAPI), su Linux nel
  portachiavi di sistema (senza portachiavi: solo durante l'esecuzione dell'app, quindi dovrai reinserirla la prossima volta).
  Una chiave di una versione precedente salvata in chiaro viene crittografata la prima volta che viene letta.

**Impostazioni → Modifica…** seleziona un'altra cartella; **Usa l'impostazione predefinita** torna indietro. Quando la modifichi, l'app chiede se spostare ciò che è già salvato: nulla viene spostato da una cartella che hai scelto (solo dalla sua cartella Files); qualsiasi altra cosa in quella cartella rimane, e se non contiene nulla di suo, non viene chiesto nulla. Impostazioni → **Cartella dell'app** → **Apri** mostra dove si trova l'app stessa.

## Cosa scrive sul tuo computer

Mentre l'app è in esecuzione, controlla circa due volte al secondo la presenza di due piccoli file di notifica nella sua cartella `Settings`: `quit.txt`, lasciato da [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) prima di aggiornare, disinstallare o chiudere l'app, oppure da una seconda copia di questa app quando scegli **Forza chiusura** (la copia aperta si chiude quindi normalmente), e `raise.txt`, lasciato da aGoldenHub quando fai clic sull'app lì mentre è già aperta (la porta in primo piano). L'app elimina la nota e non legge nulla al suo interno; elimina anche un file residuo all'avvio. Nulla viene inviato online.

I file convertiti in C:\Users\<you>\aGolden\aGoldenConverter\Files (Linux: ~/aGolden/aGoldenConverter/Files; o la cartella scelta); durante la conversione, una cartella temporanea di sua proprietà, eliminata al termine del file; le impostazioni di LibreOffice per l'app e gli strumenti scelti con Scegli un file…, nella sua cartella `Settings`; pandoc, se lo ottieni, nella cartella dell'app; i download degli strumenti in una cartella .downloads all'interno della cartella degli strumenti aGolden condivisi (svuotata dopo ogni download).

## ffmpeg

L'app utilizza **ffmpeg** per video, audio e molte immagini, ma non lo include: devi procurartelo tu stesso, dai suoi creatori, sotto la sua licenza (GNU GPL).

- **Windows:** **Impostazioni → Strumenti → Scaricalo**. Solo quando lo premi, e dopo aver indicato il file, le dimensioni e la posizione, scarica l'ultima versione stabile di ffmpeg da [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds) (GitHub; quella pagina mostra come viene creata ogni build e da quali fonti), la verifica rispetto all'SHA-256 fornito da GitHub per quel file e scompatta `ffmpeg.exe` e `ffprobe.exe` (con la licenza della build) nella cartella dell'app. Nulla viene installato in Windows. Lo scompatto utilizza `tar.exe` di Windows (in `System32`); se fallisce, viene provato `Expand-Archive` di Windows PowerShell. Entrambi fanno parte di Windows, vengono eseguiti in modo nascosto e non viene inviato altro tramite internet. Se nessuno dei due funziona, il messaggio indica cosa ha risposto ciascuno e dove è stato salvato il file scaricato, in modo che tu possa scompatarlo tu stesso e utilizzare **Scegli un file…** (quel messaggio è disponibile solo in inglese per ora).
- ffmpeg scaricato da **Scaricalo** viene conservato in una cartella, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Altre app aGolden utilizzano la stessa cartella, quindi ffmpeg che hai ottenuto in una di esse viene trovato dalle altre: scaricalo una sola volta. Viene cercato prima lì, poi nel file che hai scelto, nelle cartelle di installazione standard e in PATH.
- **Hai già ffmpeg?** L'app lo trova anche nelle cartelle di installazione standard, nelle cartelle di winget, Chocolatey e Scoop, e in PATH. Oppure premi **Scegli un file…** (Impostazioni → Strumenti) per indicare la tua copia (ricordata solo su questo dispositivo; **Dimentica la mia scelta** annulla). Non cerca mai nelle cartelle di altre app.
- **Linux:** installalo con il gestore di pacchetti del tuo sistema (ad esempio `sudo apt install ffmpeg`).

Finché ffmpeg non è presente, l'app lo segnala.

Gli altri strumenti (LibreOffice, pandoc, Calibre, Ghostscript, ImageMagick, 7-Zip) non fanno parte dell'app: devi installarli tu stesso, dai loro creatori, sotto le loro licenze.

## Pop-up e finestre di comando

Ogni domanda e messaggio è una pop-up propria dell'app, con il suo aspetto personalizzato. Una finestra di comando appare solo in due casi, e una pop-up interna lo comunica prima, spiegando cosa fa: durante l'installazione di un aggiornamento (**Aggiorna a v…**, **Aggiorna forzatamente**, o **Installa subito quando premo Controlla aggiornamenti**: il prompt dei comandi di Windows attende la chiusura dell'app, sostituisce il vecchio file .exe con la nuova versione, riapre l'app e si chiude), e per **Ripristina l'app** / **Disinstalla** nella Zona Pericolosa (completa l'operazione una volta che l'app è stata chiusa).

**Chiudi forzatamente** (proposto quando si apre una seconda copia mentre una è già aperta): se la copia aperta è in esecuzione come amministratore e Windows rifiuta di chiuderla, una pop-up lo comunica e chiede conferma. Solo dopo aver premuto **Sì** l'app avvia Windows PowerShell una sola volta, senza finestra, per chiedere a Windows i diritti di amministratore (Windows mostra la sua richiesta) e chiudere quella copia; non viene eseguito altro. **No** lascia tutto invariato.

La domanda **Vuoi uscire…?** (visualizzata quando **Chiedi prima di uscire** è attivo) ha una casella **Non chiedere più**: selezionandola e premendo **Esci**, disattiva **Chiedi prima di uscire**, e le Impostazioni lo riattivano. Nessun'altra pop-up ha una casella del genere; la Zona Pericolosa e qualsiasi operazione che sposti o elimini file chiedono conferma ogni volta.

## Verifica manuale

- **Il codice:** tutto il codice che esegue l'app si trova in questo repository (`desktop/` e `web/`).
- **Creato da GitHub:** ogni release è creata da GitHub Actions a partire da questo codice ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sulle macchine di GitHub (Windows e Linux); nulla viene caricato manualmente. Ogni release indica il commit e fornisce un collegamento alla build esatta.
- **Attestazioni firmate:** GitHub firma un record di quale build ha creato ogni file. Con il [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenConverter.exe -R SirGoldenTaco/agoldenconverter-public
  gh attestation verify aGoldenConverter.AppImage -R SirGoldenTaco/agoldenconverter-public
  ```

- **SHA-256 e VirusTotal:** ogni release elenca l'hash SHA-256 di ogni file e fornisce un collegamento alla scansione VirusTotal (circa 70 motori antivirus).
- **Nessun server di log:** l'app non ha indirizzi a cui inviare log o report.
- **Compilalo tu stesso:** clona il repository ed esegui il workflow *Build apps*, oppure sul tuo PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Rimuovendolo

> ⚠️ **Ripristina l'app** e **Disinstalla** non possono essere annullate: cancellano le impostazioni, la tua chiave API di Claude e gli strumenti che hai indicato con Scegli un file… **I file salvati rimangono** a meno che tu non spunti la casella qui sotto.

**Dall'app:** Impostazioni → **Zona pericolosa** (rosso scuro, ripiegata finché non la apri). Premi un pulsante 3 volte, quindi l'app
ti chiede ancora una volta e mostra esattamente cosa va e cosa rimane; nulla accade a meno che tu non dica Sì.

- **Ripristina l'app** svuota la sua cartella `Settings` e la riapre.
- **Disinstalla** rimuove le sue cartelle `Settings` e `bin`, le sue scorciatoie e all'avvio con Windows (Linux: all'accesso), quindi ti
  indica dove si trova il file .exe (viene eliminato solo se si trova all'interno della cartella dell'app; altrimenti cancellalo tu stesso).
  **I file convertiti rimangono**, a meno che tu non spunti **Elimina anche i miei file salvati (N file, X MB)** (deselezionata inizialmente). Una cartella che
  hai scelto tu rimane sempre. La cartella dell'app va solo se non è rimasto nulla al suo interno.

**Manualmente:**

**Windows:** Chiudilo (anche dalla barra di sistema) e cancella `aGoldenConverter.exe` ovunque tu l'abbia messo, quindi `C:\Users\<you>\aGolden\aGoldenConverter`
(la sua cartella `Files` contiene ciò che hai salvato: conservala se la vuoi). Se hai attivato *Avvia con Windows*, disattivala prima. Gli strumenti che hai ottenuto con *Ottienilo* si trovano in `%LOCALAPPDATA%\aGolden tools` (anche altre app aGolden li usano: cancellalo solo se nessuno ne ha bisogno).

**Linux:** Chiudilo (anche dalla barra di sistema) e cancella `aGoldenConverter.AppImage`, quindi `~/aGolden/aGoldenConverter`. Se hai attivato *Avvia quando accedo*,
disattivala prima (o cancella il suo file in `~/.config/autostart`). Una chiave conservata nel tuo portachiavi di sistema rimane lì finché non la rimuovi
con l'app portachiavi del tuo desktop. Gli strumenti si trovano in `~/.local/share/aGolden tools`.

## Cosa è cambiato

See [CHANGELOG.md](CHANGELOG.md).

## Licence

MIT, see [LICENSE](LICENSE). Gli strumenti gratuiti che utilizza hanno le proprie licenze (vedi sopra). Un progetto hobby, fornito così com'è, senza garanzia.
