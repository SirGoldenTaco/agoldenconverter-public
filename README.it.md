<!-- source-sha256: 917d02709084124545f97f16140956c352e169a9227e63de651803649410a14c -->
> Questa pagina è stata tradotta automaticamente e può contenere errori. La pagina in inglese è il riferimento: [README.md](README.md).

# aGoldenConverter

Trasforma un file di un tipo in un altro, sul tuo computer. Per Windows e Linux.

Seleziona (o trascina) uno o più file, scegli in cosa deve diventare ciascuno e premi **Convert**. I risultati vengono salvati nella cartella Files dell'app, C:\Users\<you>\aGolden\aGoldenConverter\Files (o nella cartella che scegli in Impostazioni). Nulla viene caricato da nessuna parte.

La schermata Convert è un elenco accanto alle opzioni. Ogni file è una riga: il suo nome, la sua dimensione, in cosa si trasforma, come verrà fatto (ad esempio "qualità 85, fino a 1920 px") e il suo stato, con i suoi pulsanti (Convert, Cancel, Open, Show in folder, Again) su quella riga; lo spazio libero sotto l'elenco è la zona di rilascio. **Presets for all** imposta le opzioni con un solo tocco (Best match, Discord under 10 MB, E-mail under 25 MB, Small for the web, Keep the quality); le opzioni restano aperte a destra sotto **Fine-tune**, e nulla inizia finché non premi Convert.

| Tipo | Da | A | Richiede |
|---|---|---|---|
| Video | MP4, MKV, WebM, MOV, AVI, WMV, FLV, TS, 3GP… | MP4, MKV, WebM, MOV, AVI, GIF, o solo l'audio | ffmpeg |
| Audio | MP3, FLAC, WAV, AAC, M4A, OGG, Opus, WMA, AIFF… | MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF | ffmpeg |
| Immagini | JPG, PNG, WebP, AVIF, HEIC, GIF, BMP, TIFF, ICO, SVG, PSD… | JPG, PNG, WebP, AVIF, GIF, BMP, TIFF, ICO, PDF | ImageMagick (ffmpeg gestisce quelli comuni senza di esso) |
| Documenti | DOCX, DOC, ODT, RTF, TXT, Markdown, HTML… | PDF, DOCX, DOC, ODT, RTF, TXT, HTML, Markdown, EPUB, AZW3, MOBI | LibreOffice, pandoc (Kindle: anche Calibre) |
| PDF | PDF | PDF più piccolo, DOCX, ODT, RTF, TXT, immagini delle pagine, EPUB, AZW3, MOBI | Ghostscript, Calibre, LibreOffice |
| Fogli di calcolo | XLSX, XLS, ODS, CSV, TSV, JSON | XLSX, XLS, ODS, CSV, TSV, JSON, PDF, HTML | LibreOffice (CSV, TSV e JSON tra loro: niente) |
| Presentazioni | PPTX, PPT, ODP… | PDF, PPTX, PPT, ODP, immagini delle diapositive | LibreOffice (immagini delle diapositive: anche Ghostscript) |
| E-book | EPUB, MOBI, AZW3, FB2, LIT, PDB, CBZ… | EPUB, AZW3, MOBI, PDF, DOCX, TXT, FB2, RTF | Calibre |
| Archivi | ZIP, 7Z, RAR, TAR, TAR.GZ, GZ, BZ2, XZ, CAB, ISO | ZIP, 7Z, TAR, TAR.GZ | 7-Zip |

L'app offre solo conversioni che hanno senso per ogni file. Quelli il cui strumento non è presente sul tuo computer mostrano "(not installed)".

- **Internet è disattivato all'avvio.** Impostazioni → AI/Internet → **Internet** è disattivato la prima volta che apri l'app: **Ottienilo** (Impostazioni → Strumenti) non scarica nulla finché non lo attivi. Se lo disattivi di nuovo, elenca prima tutto ciò che verrà interrotto. Non viene interrotto da questo: *Verifica aggiornamenti* (i suoi interruttori dedicati sotto Aggiornamenti).
- **AI è disattivata all'avvio.** Impostazioni → AI/Internet → **Chi risponde ✨** parte da **Disattivato**: la casella ✨ non è visibile e nulla viene mai inviato a un'AI. Le opzioni: **Claude** (la tua chiave API Claude personale), **OpenRouter** (la tua chiave OpenRouter personale; modelli gratuiti o a pagamento), **Altro servizio** (qualsiasi indirizzo e chiave compatibili con OpenAI che digiti) e **Su questo PC (Ollama)** (un modello su questo computer: nulla ne esce). Con Internet disattivato, solo Ollama può rispondere.
- **Backup (facoltativo, disattivato):** l'icona di salvataggio accanto a Impostazioni. Una copia delle impostazioni dell'app (le tue chiavi solo in una copia bloccata con password) viene inviata alle posizioni che scegli: **una cartella** (funzionano anche cartelle OneDrive, Google Drive o Dropbox), **una chiavetta USB** (copiata quando è collegata) o **WebDAV / Nextcloud** (un indirizzo che digiti; solo mentre Internet è attivo). **Ad ogni modifica**, **Una volta al giorno** o **Solo quando premo**; le ultime 10 copie sono conservate in ciascuna posizione e ogni copia è anche conservata in `C:\Users\<you>\aGolden\aGoldenConverter\Backups`. **Blocca con una password**: la copia viene cifrata (AES-256-GCM, con una chiave generata dalla tua password tramite scrypt); la password non può essere recuperata. **Confronta** mostra cosa modificherebbe una copia e **Ripristina** la ripristina (viene prima creata una copia dello stato attuale). Ogni copia identifica il dispositivo con un'etichetta inventata (come *PC 4F2A*), mai con il nome del tuo PC.
- **Impostazioni → Registri:** l'app mantiene un breve elenco dei propri errori solo su questo computer (`Settings\logs\errors.txt`, massimo 512 KB, un file più vecchio conservato; Reset lo svuota). Nulla viene inviato. **Esporta i miei registri** salva una copia con i dettagli personali rimossi prima (il tuo nome utente, il nome di questo computer, la tua cartella home, indirizzi e-mail e internet, chiavi) e la mostra prima che tu la salvi.
- **Impostazioni in una finestra larga:** ogni gruppo è una scheda, in 2 o 3 colonne, con una ricerca in alto (trova anche corrispondenze approssimative), e Aggiornamenti e la Zona di pericolo in fondo. **Dove si trova l'app** mostra il .exe (AppImage) con **Mostra** e **Sposta…**.
- **Schermi touch:** scorri a sinistra o a destra per cambiare scheda. L'anteprima di un'immagine si apre più grande quando la premi.

## Lingue

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 lingue: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Tutte tranne l'inglese sono state tradotte con un modello AI locale e poi
verificate: alcune righe potrebbero restare in inglese o risultare un po' rigide. Le correzioni sono benvenute (apri un issue).

L'app si apre nella lingua del tuo dispositivo, se disponibile, altrimenti in inglese. **Impostazioni → Lingua** la modifica in qualsiasi momento: un menu che puoi piegare, con una casella di ricerca, ogni lingua scritta con il proprio nome. Tutto il testo è nell'app stessa (`web/lang/`): nulla viene tradotto online e nulla viene scaricato.

## Ringraziamenti speciali

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): cervello umano, test e idee
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cervello umano, test e idee
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cervello umano, test e idee
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cervello umano, test e idee

## Anteprima

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/converter-convert-dark.png"><img src="docs/screenshots/converter-convert-dark.png" width="420" alt="Converti"></a><br><b>Converti</b></td><td align="center" valign="top"><a href="docs/screenshots/converter-settings-dark.png"><img src="docs/screenshots/converter-settings-dark.png" width="420" alt="Impostazioni (tutto disattivato, percorsi inventati)"></a><br><b>Impostazioni (tutto disattivato, percorsi inventati)</b></td></tr>
</table>

<sub>Le screenshot mostrano l'interfaccia dell'app creata da questo codice (la piccola etichetta *Web* accanto al suo nome indica la modalità di anteprima in cui sono state scattate). I percorsi mostrati sono fittizi (`C:\Users\You\…`).</sub>

## Primo avvio

La prima volta che lo apri (e una volta dopo un aggiornamento), una breve **Configurazione iniziale** percorre ogni impostazione, uno schermo alla volta. Nulla viene modificato a meno che tu non lo faccia; **Salta la configurazione iniziale** lascia tutto com'è, e Impostazioni → Configurazione iniziale → **Esegui di nuovo la configurazione iniziale** la mostra di nuovo. **Chiedi prima di uscire** (Impostazioni, disattivato) fa sì che X e Esci chiedano prima.

## Gli strumenti

**Impostazioni → Strumenti** elenca ogni strumento gratuito, se viene trovato sul computer e a cosa serve.

- **Windows:** uno strumento non trovato ha un pulsante **Ottienilo**. Solo quando lo si preme, e solo dopo aver specificato quale file, quanto è grande e da dove proviene, scarica il file ufficiale di quello strumento: ffmpeg da
  [build di FFmpeg di BtbN](https://github.com/BtbN/FFmpeg-Builds), pandoc, 7-Zip, Ghostscript, ImageMagick e Calibre
  dalle rispettive release su GitHub, LibreOffice dal server di download di The Document Foundation
  (download.documentfoundation.org). Il file viene prima verificato: confrontandolo con il SHA-256 fornito da GitHub per esso, o
  (per LibreOffice) con la sua firma da parte di The Document Foundation. Quindi si apre il relativo programma di installazione (ffmpeg e pandoc vengono invece estratti
  nella cartella condivisa degli strumenti aGolden, vedi sotto). I download finiscono in una cartella .downloads all'interno della cartella condivisa degli strumenti aGolden, svuotata dopo ogni download.
- Gli strumenti ottenuti con **Ottienilo** vengono mantenuti in un'unica cartella, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Le altre app aGolden usano la stessa cartella, quindi uno strumento ottenuto in una di esse viene trovato dalle altre: ottienilo una volta. Viene cercato prima qui, poi nel file scelto, nelle cartelle di installazione abituali e nel PATH.
- **Linux:** l'elenco mostra il comando che installa uno strumento mancante (ad esempio `sudo apt install libreoffice`).
- Ogni strumento ha anche un pulsante **Il suo sito web**.
- Hai già uno strumento in un'altra posizione? L'app lo trova anche nelle sue cartelle di installazione abituali (prima la versione più recente), nelle cartelle di winget, Chocolatey e Scoop, e nel tuo PATH. Oppure premi **Scegli un file…** per indicare la tua copia (ricordata solo su questo dispositivo; **Dimentica la mia scelta** annulla la scelta). Non cerca mai nelle cartelle proprie di altre app. Un file il cui strumento è mancante lo indica sulla sua scheda (ad esempio "Serve Calibre: Impostazioni → Strumenti").

## Install

Scarica il file più recente da [Releases](https://github.com/SirGoldenTaco/agoldenconverter-public/releases):

- **Windows:** `aGoldenConverter.exe` (niente da installare).
- **Linux:** `aGoldenConverter.AppImage`: consenti l'esecuzione come programma (`chmod +x`), quindi avvialo.

**All'inizio tutto è disattivato.** Ogni interruttore nelle Impostazioni è spento. L'app verifica gli aggiornamenti solo quando lo richiedi (Impostazioni → Verifica aggiornamenti) oppure ogni volta che viene aperta, se attivi questa opzione. Una nuova versione trovata viene installata solo quando premi Aggiorna, a meno che non attivi **Installa subito quando premo Verifica aggiornamenti** (Impostazioni → Aggiornamenti, disattivato all'inizio).

Il file .exe e l'AppImage vengono eseguiti da qualsiasi cartella in cui li metti e puoi spostarli in qualsiasi momento: ciò che l'app conserva si trova nella
sua cartella dedicata (vedi [Dove conserva le cose](#where-it-keeps-things)), mai accanto ad essa.

## Cosa invia su internet

Da solo: nulla. **Internet** (Impostazioni → AI/Internet) è disattivato all'avvio: finché non lo attivi, **Ottienilo**, i backup WebDAV e le opzioni AI online non si connettono a internet. Non viene caricato nulla da internet all'apertura (il correttore ortografico è disattivato). I tuoi file vengono
convertiti sul tuo computer e non ne escono mai.

- **Ottienilo** (Windows, Internet attivo, solo quando lo premi e confermi): interroga la pagina di rilascio di quell'attrezzo (api.github.com, o
  download.documentfoundation.org per LibreOffice) per la versione più recente, quindi scarica quel singolo file.
- **✨ Dì cosa vuoi** (facoltativo, AI impostata su Off): le tue parole, e per ogni file il nome, la dimensione, il tipo e in cosa può
  essere convertito, vengono inviati all'AI che hai scelto: `api.anthropic.com` (Claude, la tua chiave), `openrouter.ai` (OpenRouter, la tua chiave), l'
  indirizzo che hai digitato (Altro servizio, la tua chiave) o `127.0.0.1:11434` (Ollama su questo computer: nulla ne esce). Mai
  i file stessi.
- **Backup su WebDAV / Nextcloud** (facoltativo, disattivato): ogni copia viene inviata all'indirizzo che hai digitato, con il tuo nome utente e
  password, solo mentre Internet è attivo.
- **Verifica aggiornamenti:** interroga la pagina Releases di questo repository per la versione più recente.
- **Il suo sito web:** apre il sito web dell'attrezzo nel tuo browser, solo quando ci clicchi.
- **La scheda e la barra aGoldenHub** (Impostazioni → aGoldenHub): la scheda mostra uno degli altri app aGolden pubblici, con un link a
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostra la barra aGoldenHub in fondo all'app** (disattivata all'inizio) aggiunge una barra che li elenca. Entrambi sono
  semplici link: nulla viene caricato o inviato finché non ne clicchi uno.

## Dove conserva i dati

- **Windows:** tutto ciò che l'app conserva si trova in un'unica cartella del tuo account Windows, `C:\Users\<you>\aGolden\aGoldenConverter`:
  `Settings` (le sue impostazioni, le impostazioni di LibreOffice per l'app, la posizione degli strumenti che hai scelto, le tue chiavi AI se ne aggiungi, cifrate, e `logs` con i suoi errori), `Files` (i tuoi file convertiti, a meno che tu non scelga un'altra cartella) e, se l'app ha bisogno di un programma ausiliario, `bin` (verificato tramite SHA-256 prima di ogni avvio; nulla viene eseguito da una cartella temporanea). Solo il tuo account può aprirla, quindi ogni account
  su un PC condiviso ha la propria.
- **Linux:** lo stesso, in `~/aGolden/aGoldenConverter`.
- **Il .exe (o AppImage) può trovarsi in qualsiasi cartella** e puoi spostarlo in qualsiasi momento: nulla dipende dalla sua posizione. Non si
  sposta mai da solo.
- **Se provieni da una versione precedente:** le sue impostazioni vengono spostate qui una sola volta da `%APPDATA%\aGoldenConverter` (Linux `~/.config/aGoldenConverter`);
  la vecchia cartella viene rimossa solo dopo che la copia è stata verificata. Una cartella file utilizzata da una versione precedente che contiene ancora
  file continua a essere utilizzata (nulla si sposta da solo).
- **Le chiavi e le password (le tue chiavi AI, e le password di WebDAV e Backup) sono conservate cifrate:** su Windows con la protezione nativa di Windows per il tuo account (DPAPI), su Linux nel
  portachiavi di sistema (senza portachiavi: solo mentre l'app è in esecuzione, quindi dovrai reinserirla la prossima volta).
  Una chiave conservata in testo semplice da una versione precedente viene cifrata la prima volta che viene letta.

**Impostazioni → Modifica…** seleziona un'altra cartella; **Usa il predefinito** torna indietro. Quando la modifichi, l'app chiede se spostare ciò che è già salvato: nulla viene spostato da una cartella che hai scelto (solo dalla sua cartella Files); qualsiasi altra cosa in quella cartella resta al suo posto, e se non c'è nulla di suo, non viene posta alcuna domanda. Impostazioni → **Cartella di questa app** → **Apri** mostra dove si trova l'app stessa.

## Cosa scrive sul tuo computer

Mentre l'app è in esecuzione, cerca circa due volte al secondo due piccoli file di nota nella sua cartella `Settings`: `quit.txt`, lasciato da [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) prima di aggiornare, disinstallare o chiudere l'app, oppure da una seconda copia di questa app quando scegli **Force close** (la copia aperta viene quindi chiusa nel modo normale), e `raise.txt`, lasciato da aGoldenHub quando fai clic sull'app lì mentre è già aperta (viene portata in primo piano). L'app elimina la nota e non ne legge il contenuto; elimina anche un file residuo all'avvio. Nessun dato viene inviato online.

I file convertiti in C:\Users\<you>\aGolden\aGoldenConverter\Files (Linux: ~/aGolden/aGoldenConverter/Files; o la cartella da te scelta); durante la conversione, una cartella temporanea dedicata, eliminata quando il file è completato; le impostazioni di LibreOffice per l'app, e gli strumenti scelti con Choose a file…, nella sua cartella `Settings`; pandoc, se lo ottieni, nella cartella dell'app; i download degli strumenti in una cartella .downloads all'interno della cartella condivisa degli strumenti aGolden (svuotata dopo ogni download).

## ffmpeg

L'app utilizza **ffmpeg** per video, audio e molte immagini, ma non lo include: lo ottieni tu stesso, dai suoi sviluppatori, sotto la sua
licenza (GNU GPL).

- **Windows:** **Impostazioni → Strumenti → Ottienilo**. Solo quando lo premi, e dopo aver indicato quale file, quanto è grande e da
  dove, scarica la build stabile più recente di ffmpeg da [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)
  (GitHub; quella pagina mostra come viene creata ogni build e da quali sorgenti), la verifica rispetto al SHA-256 che GitHub
  fornisce per quel file, ed estrae `ffmpeg.exe` e `ffprobe.exe` (con la licenza della build) nella cartella dell'app. Non viene installato nulla in Windows. L'estrazione utilizza il `tar.exe` di Windows (in `System32`); se ciò fallisce, viene provato `Expand-Archive` di Windows
  PowerShell. Entrambi fanno parte di Windows, vengono eseguiti in modo nascosto e non viene inviato nulla oltre
  internet. Se nessuno dei due funziona, il messaggio indica cosa ha risposto ciascuno e dove viene conservato il file scaricato, in modo
  che tu possa estrarlo tu stesso e usare **Scegli un file…** (quel messaggio è attualmente disponibile solo in inglese).
- ffmpeg da **Ottienilo** viene conservato in una cartella, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Le altre app aGolden usano la stessa cartella, quindi ffmpeg ottenuto in una di esse viene trovato dalle altre: ottienilo una volta. Viene cercato per primo, poi il file che hai scelto, le cartelle di installazione abituali e PATH.
- **Hai già ffmpeg?** L'app lo trova anche nelle sue cartelle di installazione abituali, nelle cartelle di winget, Chocolatey e
  Scoop, e nel tuo PATH. Oppure premi **Scegli un file…** (Impostazioni → Strumenti) per indicare la tua copia (ricordata solo su questo
  dispositivo; **Dimentica la mia scelta** annulla la scelta). Non cerca mai nelle cartelle proprie di altre app.
- **Linux:** installalo con il gestore di pacchetti del tuo sistema (ad esempio `sudo apt install ffmpeg`).

Finché ffmpeg non è presente, l'app lo indica.

Gli altri strumenti (LibreOffice, pandoc, Calibre, Ghostscript, ImageMagick, 7-Zip) non fanno parte dell'app: li installi
tu stesso, dai loro sviluppatori, sotto le loro licenze.

## Finestre pop-up e finestre di comando

Ogni domanda e messaggio è una finestra pop-up dell'app, con il suo aspetto. Una finestra di comando viene mostrata solo in due casi, e una finestra pop-up nell'app lo comunica prima, specificando cosa fa: durante l'installazione di un aggiornamento (**Aggiorna a v…**, **Forza aggiornamento** o **Installa subito quando premo Verifica aggiornamenti**: il prompt dei comandi di Windows attende che l'app si chiuda, sostituisce la vecchia .exe con la nuova versione, riapre l'app e si chiude da solo) e per **Reimposta l'app** / **Disinstalla** nella Zona di pericolo (completa l'operazione una volta che l'app si è chiusa).

**Forza chiusura** (proposta quando si apre una seconda copia mentre una è già aperta): se la copia aperta viene eseguita come amministratore e Windows rifiuta di chiuderla, una finestra pop-up lo comunica e chiede prima. Solo dopo **Sì** l'app avvia Windows PowerShell una volta, senza finestra, per richiedere a Windows i diritti di amministratore (Windows mostra la sua domanda) e chiudere quella copia; non viene eseguito nient'altro. **No** lascia tutto com'è.

La domanda **Uscire…?** (mostrata quando **Chiedi prima di uscire** è attivo) ha una casella **Non chiedere più**: spuntandola e premendo **Esci** disattiva **Chiedi prima di uscire**, e Impostazioni lo riattiva. Nessuna altra finestra pop-up ha una casella del genere; la Zona di pericolo e qualsiasi operazione che sposta o elimina file chiede ogni volta.

## Verificalo tu stesso

- **Il codice:** tutto ciò che l'app esegue si trova in questo repository (`desktop/` e `web/`).
- **Creato da GitHub:** ogni rilascio viene eseguito da GitHub Actions a partire da questo codice ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sulle macchine di GitHub (Windows e Linux); nulla viene caricato manualmente. Ogni rilascio indica il commit e collega alla build esatta.
- **Attestazioni firmate:** GitHub firma un registro che indica quale build ha creato ciascun file. Con la [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenConverter.exe -R SirGoldenTaco/agoldenconverter-public
  gh attestation verify aGoldenConverter.AppImage -R SirGoldenTaco/agoldenconverter-public
  ```

- **SHA-256 and VirusTotal:** ogni rilascio elenca l'SHA-256 di ciascun file e collega la sua scansione VirusTotal (circa 70 motori antivirus).
- **Nessun server di log:** l'app non ha un indirizzo a cui inviare log o report.
- **Compilalo tu stesso:** fork del repository ed esegui il workflow *Build apps*, oppure sul tuo PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Rimuoverlo

> ⚠️ **Reset the app** and **Uninstall** non sono reversibili: eliminano le sue impostazioni, le tue chiavi AI, il suo registro degli errori e gli strumenti a cui lo hai puntato con Choose a file… **I file che hai salvato restano** a meno che non spunti la casella qui sotto, e così anche le copie di Backup (`Backups`, e le posizioni che hai scelto): eliminali tu stesso se vuoi che spariscano.

**Dall'app:** Impostazioni → **Danger zone** (rosso scuro, ripiegata finché non la apri). Premi un pulsante 3 volte, poi l'app
chiede una volta in più e mostra esattamente cosa va e cosa resta; non succede nulla a meno che non tu dica Sì.

- **Reset the app** svuota la sua cartella `Settings` e la riapre.
- **Uninstall** rimuove le sue `Settings` e `bin`, i suoi collegamenti e l'avvio con Windows (Linux: all'accesso), poi ti dice
  dove si trova il .exe (viene eliminato anche solo se si trova all'interno della cartella dell'app; altrimenti eliminalo tu stesso).
  **I file convertiti restano**, a meno che non spunti **Also delete my saved files (N files, X MB)** (non spuntato all'inizio). Una cartella che
  hai scelto tu resta sempre. La cartella dell'app viene rimossa solo se non c'è più nulla al suo interno.

**A mano:**

**Windows:** Chiudilo (anche dalla tray) ed elimina `aGoldenConverter.exe` ovunque l'abbia messo, poi `C:\Users\<you>\aGolden\aGoldenConverter`
(la sua cartella `Files` contiene ciò che hai salvato: tienila se la vuoi). Se hai attivato *Start with Windows*, disattivalo prima. Gli strumenti che hai ottenuto con *Get it* sono in `%LOCALAPPDATA%\aGolden tools` (altri app aGolden li usano anche loro: eliminalo solo se nessuno li necessita).

**Linux:** Chiudilo (anche dalla tray) ed elimina `aGoldenConverter.AppImage`, poi `~/aGolden/aGoldenConverter`. Se hai attivato *Start when I sign in*,
disattivalo prima (oppure elimina il suo file in `~/.config/autostart`). Una chiave conservata nel tuo keyring di sistema resta lì finché non la rimuovi
con l'app del keyring del tuo desktop. Gli strumenti sono in `~/.local/share/aGolden tools`.

## Cosa è cambiato

Vedi [CHANGELOG.md](CHANGELOG.md).

## Licenza

MIT, vedi [LICENSE](LICENSE). Gli strumenti gratuiti che utilizza hanno le proprie licenze (vedi sopra). Un progetto hobbistico, fornito così com'è, senza garanzie.
