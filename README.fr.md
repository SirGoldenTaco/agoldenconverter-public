<!-- source-sha256: 917d02709084124545f97f16140956c352e169a9227e63de651803649410a14c -->
> Cette page a été traduite automatiquement et peut contenir des erreurs. La page en anglais fait foi : [README.md](README.md).

# aGoldenConverter

Transforme un fichier d'un type en un autre, sur votre propre ordinateur. Pour Windows et Linux.

Sélectionnez (ou déposez) un ou plusieurs fichiers, choisissez ce que chacun doit devenir, puis appuyez sur **Convert**. Les résultats sont placés dans le dossier Files de l'application, C:\Users\<you>\aGolden\aGoldenConverter\Files (ou le dossier de votre choix dans les Paramètres). Rien n'est envoyé nulle part.

L'écran Convert est une liste à côté des options. Chaque fichier est une ligne : son nom, sa taille, ce qu'il devient, comment la conversion sera effectuée (par exemple « qualité 85, jusqu'à 1920 px ») et son état, avec ses boutons (Convert, Cancel, Open, Show in folder, Again) sur cette ligne ; l'espace libre sous la liste est la zone de dépôt. **Presets for all** définit les options en un seul clic (Best match, Discord under 10 MB, E-mail under 25 MB, Small for the web, Keep the quality) ; les options restent ouvertes à droite sous **Fine-tune**, et rien ne démarre tant que vous n'avez pas appuyé sur Convert.

| Type | De | Vers | Nécessite |
|---|---|---|---|
| Vidéo | MP4, MKV, WebM, MOV, AVI, WMV, FLV, TS, 3GP… | MP4, MKV, WebM, MOV, AVI, GIF, ou juste le son | ffmpeg |
| Audio | MP3, FLAC, WAV, AAC, M4A, OGG, Opus, WMA, AIFF… | MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF | ffmpeg |
| Images | JPG, PNG, WebP, AVIF, HEIC, GIF, BMP, TIFF, ICO, SVG, PSD… | JPG, PNG, WebP, AVIF, GIF, BMP, TIFF, ICO, PDF | ImageMagick (ffmpeg gère les formats courants sans lui) |
| Documents | DOCX, DOC, ODT, RTF, TXT, Markdown, HTML… | PDF, DOCX, DOC, ODT, RTF, TXT, HTML, Markdown, EPUB, AZW3, MOBI | LibreOffice, pandoc (Kindle : aussi Calibre) |
| PDF | PDF | PDF plus petit, DOCX, ODT, RTF, TXT, images de pages, EPUB, AZW3, MOBI | Ghostscript, Calibre, LibreOffice |
| Tableurs | XLSX, XLS, ODS, CSV, TSV, JSON | XLSX, XLS, ODS, CSV, TSV, JSON, PDF, HTML | LibreOffice (CSV, TSV et JSON entre eux : rien) |
| Présentations | PPTX, PPT, ODP… | PDF, PPTX, PPT, ODP, images de diapositives | LibreOffice (images de diapositives : aussi Ghostscript) |
| Livres numériques | EPUB, MOBI, AZW3, FB2, LIT, PDB, CBZ… | EPUB, AZW3, MOBI, PDF, DOCX, TXT, FB2, RTF | Calibre |
| Archives | ZIP, 7Z, RAR, TAR, TAR.GZ, GZ, BZ2, XZ, CAB, ISO | ZIP, 7Z, TAR, TAR.GZ | 7-Zip |

L'application ne propose que des conversions qui ont du sens pour chaque fichier. Un fichier dont l'outil n'est pas sur votre ordinateur affiche « (not installed) ».

- **Internet est désactivé au départ.** Paramètres → IA/Internet → **Internet** est désactivé la première fois que vous ouvrez l'application : **Obtenir** (Paramètres → Outils) ne télécharge rien tant que vous ne l'activez pas. Le désactiver à nouveau dresse d'abord la liste de tout ce qu'il arrête. Non arrêté par lui : *Vérifier les mises à jour* (ses propres interrupteurs sous Mises à jour).
- **IA démarre sur Désactivé.** Paramètres → IA/Internet → **Qui répond ✨** démarre sur **Désactivé** : la boîte ✨ est invisible et rien n'est jamais envoyé à une IA. Les choix : **Claude** (votre propre clé API Claude), **OpenRouter** (votre propre clé OpenRouter ; modèles gratuits ou payants), **Autre service** (toute adresse et clé compatibles OpenAI que vous saisissez) et **Sur cet ordinateur (Ollama)** (un modèle sur cet ordinateur : rien n'en sort). Avec Internet désactivé, seul Ollama peut répondre.
- **Sauvegarde (facultatif, désactivé) :** l'icône de sauvegarde à côté de Paramètres. Une copie des paramètres de l'application (vos clés uniquement dans une copie verrouillée par mot de passe) est envoyée aux emplacements que vous choisissez : **un dossier** (les dossiers OneDrive, Google Drive ou Dropbox fonctionnent aussi), **une clé USB** (copiée lorsqu'elle est branchée) ou **WebDAV / Nextcloud** (une adresse que vous saisissez ; uniquement lorsque Internet est activé). **À chaque modification**, **Une fois par jour** ou **Uniquement lorsque j'appuie** ; les 10 dernières copies sont conservées dans chaque emplacement, et chaque copie est également conservée dans `C:\Users\<you>\aGolden\aGoldenConverter\Backups`. **Verrouiller avec un mot de passe** : la copie est chiffrée (AES-256-GCM, avec une clé générée à partir de votre mot de passe par scrypt) ; le mot de passe ne peut pas être récupéré. **Comparer** montre ce qu'une copie modifierait et **Restaurer** la restaure (une copie de l'état actuel est d'abord créée). Chaque copie nomme l'appareil avec une étiquette fictive (comme *PC 4F2A*), jamais le nom de votre PC.
- **Paramètres → Journaux :** l'application conserve une liste courte de ses propres erreurs uniquement sur cet ordinateur (`Settings\logs\errors.txt`, au maximum 512 Ko, un fichier plus ancien conservé ; Réinitialiser le vide). Rien n'est envoyé. **Exporter mes journaux** enregistre une copie après avoir d'abord supprimé les détails personnels (votre nom d'utilisateur, le nom de cet ordinateur, votre dossier personnel, adresses e-mail et internet, clés) et l'affiche avant que vous ne l'enregistriez.
- **Paramètres dans une fenêtre large :** chaque groupe est une carte, en 2 ou 3 colonnes, avec une recherche en haut (elle trouve aussi les correspondances approximatives), et Mises à jour et la Zone de danger en bas. **Emplacement de l'application** montre le .exe (AppImage) avec **Afficher** et **Déplacer…**.
- **Écrans tactiles :** balayez vers la gauche ou la droite pour changer d'onglet. Un aperçu d'image s'ouvre en plus grand lorsque vous l'appuyez.

## Langues

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 langues : English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Toutes sauf l'anglais ont été traduites avec un modèle d'IA local puis
vérifiées : quelques lignes peuvent rester en anglais ou sonner un peu raides. Les corrections sont les bienvenues (ouvrez un issue).

L'application s'ouvre dans la langue de votre appareil si elle est disponible, sinon en anglais. **Paramètres → Langue** permet de la modifier à tout
moment : un menu repliable, avec une boîte de recherche, chaque langue écrite dans sa propre langue. Tout le texte se trouve dans l'application elle-même
(`web/lang/`) : rien n'est traduit en ligne et rien n'est téléchargé.

## Remerciements

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)) : cerveau humain, tests et idées
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)) : cerveau humain, tests et idées
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)) : cerveau humain, tests et idées
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)) : cerveau humain, tests et idées

## Aperçu

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/converter-convert-dark.png"><img src="docs/screenshots/converter-convert-dark.png" width="420" alt="Convertir"></a><br><b>Convertir</b></td><td align="center" valign="top"><a href="docs/screenshots/converter-settings-dark.png"><img src="docs/screenshots/converter-settings-dark.png" width="420" alt="Paramètres (tout désactivé, chemins fictifs)"></a><br><b>Paramètres (tout désactivé, chemins fictifs)</b></td></tr>
</table>

<sub>Les captures d'écran sont l'interface propre de l'application créée à partir de ce code (le petit libellé *Web* à côté de son nom est le mode d'aperçu dans lequel elles ont été prises). Les chemins affichés sont fictifs (`C:\Users\You\…`).</sub>

## Premier démarrage

La première fois que vous l'ouvrez (et une fois après une mise à jour), une courte **Configuration initiale** parcourt chaque paramètre, un écran à la fois. Rien ne change à moins que vous ne le modifiiez ; **Passer la configuration initiale** laisse tout en l'état, et Paramètres → Configuration initiale → **Relancer la configuration initiale** l'affiche à nouveau. **Demander avant de quitter** (Paramètres, désactivé) fait en sorte que X et Quitter demandent d'abord.

## Les outils

**Paramètres → Outils** répertorie chaque outil gratuit, s'il est trouvé sur votre ordinateur, et à quoi il sert.

- **Windows :** un outil introuvable dispose d'un bouton **Le récupérer**. Ce n'est qu'en le pressant, et seulement après avoir indiqué quel fichier, sa taille et sa source, que le fichier officiel de cet outil est téléchargé : ffmpeg depuis
  [les builds FFmpeg de BtbN](https://github.com/BtbN/FFmpeg-Builds), pandoc, 7-Zip, Ghostscript, ImageMagick et Calibre
  depuis leurs propres publications GitHub, LibreOffice depuis le serveur de téléchargement de The Document Foundation
  (download.documentfoundation.org). Le fichier est d'abord vérifié : par rapport à la SHA-256 fournie par GitHub, ou
  (pour LibreOffice) par sa signature de The Document Foundation. Ensuite, son propre installateur s'ouvre (ffmpeg et pandoc sont plutôt décompressés
  dans le dossier d'outils aGolden partagé, voir ci-dessous). Les téléchargements vont dans un dossier .downloads à l'intérieur du dossier d'outils aGolden partagé, vidé après chacun d'entre eux.
- Les outils obtenus via **Le récupérer** sont conservés dans un seul dossier, `%LOCALAPPDATA%\aGolden tools` (Linux : `~/.local/share/aGolden tools`). D'autres applications aGolden utilisent le même dossier, donc un outil obtenu dans l'une d'elles est trouvé par les autres : obtenez-le une seule fois. Il est recherché en premier, puis le fichier que vous avez choisi, les dossiers d'installation habituels et le PATH.
- **Linux :** la liste affiche la commande qui installe un outil manquant (par exemple `sudo apt install libreoffice`).
- Chaque outil dispose également d'un bouton **Son site web**.
- Avez déjà un outil ailleurs ? L'application le trouve aussi dans ses dossiers d'installation habituels (la version la plus récente en premier), dans les dossiers de winget, Chocolatey et Scoop, et sur votre PATH. Ou appuyez sur **Choisir un fichier…** pour pointer vers votre copie (mémorisée uniquement sur cet appareil ; **Oublier mon choix** l'annule). Il ne cherche jamais dans les dossiers propres aux autres applications. Un fichier dont l'outil est manquant l'indique sur sa carte (par exemple « Besoin de Calibre : Paramètres → Outils »).

## Installation

Téléchargez le dernier fichier depuis [Releases](https://github.com/SirGoldenTaco/agoldenconverter-public/releases) :

- **Windows :** `aGoldenConverter.exe` (rien à installer).
- **Linux :** `aGoldenConverter.AppImage` : autorisez-le à s'exécuter en tant que programme (`chmod +x`), puis lancez-le.

**Rien n'est activé au départ.** Chaque option dans les Paramètres est désactivée par défaut. L'application vérifie les mises à jour uniquement lorsque vous le demandez (Paramètres → Vérifier les mises à jour), ou à chaque ouverture si vous activez cette option. Une nouvelle version trouvée n'est installée que lorsque vous appuyez sur Mettre à jour, sauf si vous activez **Installer immédiatement lorsque j'appuie sur Vérifier les mises à jour** (Paramètres → Mises à jour, désactivé par défaut).

Le .exe et l'AppImage s'exécutent depuis n'importe quel dossier où vous les placez, et vous pouvez les déplacer à tout moment : ce que l'application conserve se trouve dans
son propre dossier (voir [Où elle conserve les données](#where-it-keeps-things)), jamais à côté.

## Ce qu'il envoie sur Internet

Tout seul : rien. **Internet** (Paramètres → AI/Internet) est désactivé par défaut : tant que vous ne l'activez pas, **Get it**, les sauvegardes WebDAV et les options d'IA en ligne ne passent pas par Internet. Rien n'est chargé depuis Internet à l'ouverture (le correcteur orthographique est désactivé). Vos fichiers sont
convertis sur votre ordinateur et ne le quittent jamais.

- **Get it** (Windows, Internet activé, uniquement lorsque vous appuyez dessus et répondez oui) : interroge la page de publication de cet outil (api.github.com, ou
  download.documentfoundation.org pour LibreOffice) pour la dernière version, puis télécharge ce seul fichier.
- **✨ Dites ce que vous voulez** (facultatif, l'IA est désactivée par défaut) : vos mots, ainsi que le nom, la taille, le type et la destination possible de chaque fichier, sont envoyés à l'IA de votre choix : `api.anthropic.com` (Claude, votre clé), `openrouter.ai` (OpenRouter, votre clé), l'adresse
  que vous avez saisie (Autre service, votre clé) ou `127.0.0.1:11434` (Ollama sur cet ordinateur : rien ne le quitte). Jamais
  les fichiers eux-mêmes.
- **Sauvegarde vers WebDAV / Nextcloud** (facultatif, désactivé) : chaque copie est envoyée à l'adresse que vous avez saisie, avec votre nom d'utilisateur et
  votre mot de passe, uniquement lorsque Internet est activé.
- **Vérifier les mises à jour** : interroge la page Releases de ce dépôt pour la dernière version.
- **Son site web** : ouvre le site web de l'outil dans votre navigateur, uniquement lorsque vous cliquez dessus.
- **La carte et la barre aGoldenHub** (Paramètres → aGoldenHub) : la carte affiche l'un des autres applications publiques aGolden, avec un lien vers
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) ; **Afficher la barre aGoldenHub en bas de l'application** (désactivée au départ) ajoute une barre qui les parcourt. Les deux sont
  de simples liens : rien n'est chargé ni envoyé tant que vous ne cliquez pas sur l'un d'eux.

## Où elle range ses fichiers

- **Windows :** tout ce que l'app conserve se trouve dans un seul dossier de votre propre compte Windows, `C:\Users\<you>\aGolden\aGoldenConverter` :
  `Settings` (ses paramètres, les paramètres de LibreOffice pour l'app, l'emplacement des outils que vous avez choisis, vos clés IA si vous en ajoutez, chiffrées, et `logs` avec ses propres erreurs), `Files` (vos fichiers convertis, sauf si vous choisissez un autre dossier) et, si l'app a besoin d'un programme d'assistance, `bin` (vérifié par rapport à son
  SHA-256 avant chaque démarrage ; rien n'est exécuté depuis un dossier temporaire). Seuls votre compte peut y accéder, donc chaque compte
  sur un PC partagé a le sien.
- **Linux :** idem, dans `~/aGolden/aGoldenConverter`.
- **Le .exe (ou AppImage) peut se trouver dans n'importe quel dossier** et vous pouvez le déplacer à tout moment : rien ne dépend de son emplacement. Il ne se
  déplace jamais tout seul.
- **En provenance d'une version antérieure :** ses paramètres sont déplacés ici une fois depuis `%APPDATA%\aGoldenConverter` (Linux `~/.config/aGoldenConverter`) ;
  l'ancien dossier est supprimé uniquement après vérification de la copie. Un dossier de fichiers utilisé par une version antérieure qui contient encore
  des fichiers continue d'être utilisé (rien ne se déplace tout seul).
- **Les clés et mots de passe (vos clés IA, ainsi que les mots de passe WebDAV et de sauvegarde) sont conservés chiffrés :** sur Windows avec la protection intégrée de Windows pour votre compte (DPAPI), sur Linux dans le
  trousseau de clés système (sans trousseau de clés : uniquement pendant l'exécution de l'app, vous devez donc les saisir à nouveau la prochaine fois).
  Une clé conservée en texte brut par une version antérieure est chiffrée lors de sa première lecture.

**Paramètres → Modifier…** permet de choisir un autre dossier ; **Utiliser le dossier par défaut** revient en arrière. Lorsque vous le modifiez, l'app demande si vous souhaitez déplacer ce qui est déjà enregistré : rien n'est déplacé depuis un dossier que vous avez choisi (uniquement depuis son propre dossier Files) ; tout le reste dans ce dossier reste en place, et s'il n'y a rien de propre à l'app, aucune question n'est posée. Paramètres → **Dossier de cette app** → **Ouvrir** montre l'emplacement de l'app elle-même.

## Ce qu'il écrit sur votre ordinateur

Pendant que l'application est en cours d'exécution, elle vérifie environ deux fois par seconde la présence de deux petits fichiers de notes dans son propre dossier `Settings` : `quit.txt`, laissé par [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) avant de mettre à jour, de désinstaller ou de fermer l'application, ou par une seconde copie de cette application lorsque vous choisissez **Force close** (la copie ouverte se ferme alors de manière normale), et `raise.txt`, laissé par aGoldenHub lorsque vous cliquez sur l'application là-bas alors qu'elle est déjà ouverte (elle passe alors au premier plan). L'application supprime la note et ne lit rien dedans ; elle supprime également un fichier résiduel au démarrage. Rien n'est envoyé en ligne.

Les fichiers convertis dans C:\Users\<you>\aGolden\aGoldenConverter\Files (Linux : ~/aGolden/aGoldenConverter/Files ; ou le dossier de votre choix) ; pendant la conversion, un dossier temporaire dédié, supprimé une fois le fichier terminé ; les paramètres de LibreOffice pour l'application, et les outils que vous avez choisis avec Choose a file…, dans son dossier `Settings` ; pandoc, si vous l'obtenez, dans le dossier de l'application ; les téléchargements d'outils dans un dossier .downloads à l'intérieur du dossier d'outils aGolden partagé (vidé après chacun d'eux).

## ffmpeg

L'application utilise **ffmpeg** pour les vidéos, le son et de nombreuses images, mais ne l'inclut pas : vous devez l'obtenir vous-même, auprès de ses créateurs, sous sa propre
licence (la GNU GPL).

- **Windows :** **Paramètres → Outils → L'obtenir**. Uniquement lorsque vous appuyez dessus, et après avoir indiqué quel fichier, sa taille, et d'où
  il provient, il télécharge la dernière version stable de ffmpeg de [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)
  (GitHub ; cette page montre comment chaque version est créée et à partir de quelles sources), la vérifie par rapport à la SHA-256 que GitHub
  fournit pour ce fichier, et décompresse `ffmpeg.exe` et `ffprobe.exe` (avec la licence de la version) dans le dossier de l'application
  elle-même. Rien n'est installé dans Windows. La décompression utilise le `tar.exe` de Windows (dans `System32`) ; si cela échoue, `Expand-Archive` de Windows
  PowerShell est essayé. Les deux font partie de Windows, s'exécutent en arrière-plan, et rien d'autre n'est envoyé sur
  internet. Si aucun des deux ne fonctionne, le message indique ce que chacun a répondu et où le fichier téléchargé est conservé, afin que
  vous puissiez le décompresser vous-même et utiliser **Choisir un fichier…** (ce message est uniquement en anglais pour le moment).
- ffmpeg obtenu via **L'obtenir** est conservé dans un seul dossier, `%LOCALAPPDATA%\aGolden tools` (Linux : `~/.local/share/aGolden tools`). Les autres applications aGolden utilisent le même dossier, donc ffmpeg obtenu dans l'une d'entre elles est trouvé par les autres : obtenez-le une seule fois. Il est recherché en premier, puis le fichier que vous avez choisi, les dossiers d'installation habituels et le PATH.
- **Avez déjà ffmpeg ?** L'application le trouve également dans ses dossiers d'installation habituels, dans les dossiers de winget, Chocolatey et
  Scoop, et sur votre PATH. Ou appuyez sur **Choisir un fichier…** (Paramètres → Outils) pour pointer vers votre copie (mémorisé uniquement sur cet
  appareil ; **Oublier mon choix** l'annule). Il ne cherche jamais dans les dossiers propres aux autres applications.
- **Linux :** installez-le avec le gestionnaire de paquets de votre système (par exemple `sudo apt install ffmpeg`).

Jusqu'à ce que ffmpeg soit présent, l'application l'indique.

Les autres outils (LibreOffice, pandoc, Calibre, Ghostscript, ImageMagick, 7-Zip) ne font pas partie de l'application : vous les installez
vous-même, auprès de leurs propres créateurs, sous leurs propres licences.

## Fenêtres contextuelles et fenêtres de commande

Chaque question et message est une fenêtre contextuelle propre à l'application, avec son propre style. Une fenêtre de commande n'apparaît que dans deux cas, et une fenêtre contextuelle de l'application l'indique d'abord, en précisant ce qu'elle fait : pendant l'installation d'une mise à jour (**Update to v…**, **Force update**, ou **Install right away when I press Check for updates** : l'invite de commandes de Windows attend que l'application se ferme, remplace l'ancien .exe par la nouvelle version, rouvre l'application puis se ferme elle-même), et pour **Reset the app** / **Uninstall** dans la zone Danger (elle termine le travail une fois que l'application est fermée).

**Force close** (proposé lorsque vous ouvrez une deuxième copie alors qu'une est déjà ouverte) : si la copie ouverte s'exécute en tant qu'administrateur et que Windows refuse de la fermer, une fenêtre contextuelle l'indique et demande d'abord. Ce n'est qu'après **Yes** que l'application lance Windows PowerShell une fois, sans fenêtre, pour demander à Windows des droits d'administrateur (Windows affiche sa propre question) et fermer cette copie ; rien d'autre n'est exécuté. **No** laisse tout en l'état.

La question **Quit …?** (affichée lorsque **Ask before quitting** est activé) comporte une case **Don't ask again** : en la cochant et en appuyant sur **Quit**, **Ask before quitting** est désactivé, et les Paramètres le réactivent. Aucune autre fenêtre contextuelle n'a de telle case ; la zone Danger et tout ce qui déplace ou supprime des fichiers demandent à chaque fois.

## Vérifier par vous-même

- **Le code :** tout ce que l'app exécute se trouve dans ce dépôt (`desktop/` et `web/`).
- **Construit par GitHub :** chaque publication est générée par GitHub Actions à partir de ce code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sur les machines de GitHub (Windows et Linux) ; rien n'est téléversé manuellement. Chaque publication indique le commit et fournit un lien vers la build exacte.
- **Attestations signées :** GitHub signe un enregistrement indiquant quelle build a généré chaque fichier. Avec le [GitHub CLI](https://cli.github.com) :

  ```
  gh attestation verify aGoldenConverter.exe -R SirGoldenTaco/agoldenconverter-public
  gh attestation verify aGoldenConverter.AppImage -R SirGoldenTaco/agoldenconverter-public
  ```

- **SHA-256 and VirusTotal :** chaque version répertorie le SHA-256 de chaque fichier et lie à son analyse VirusTotal (environ 70 moteurs antivirus).
- **Aucun serveur de journaux :** l'application n'a pas d'adresse à laquelle envoyer des journaux ou des rapports.
- **Construisez-le vous-même :** forkez le dépôt et exécutez le workflow *Build apps*, ou sur votre PC (Node.js 22) :

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Suppression

> ⚠️ **Réinitialiser l'application** et **Désinstaller** sont irréversibles : ils suppriment ses paramètres, vos clés IA, son journal d'erreurs et les outils que vous lui avez indiqués via Choisir un fichier… **Les fichiers que vous avez enregistrés restent** à moins de cocher la case ci-dessous, et il en va de même pour les copies de Sauvegarde (`Backups`, et les emplacements que vous avez choisis) : supprimez-les vous-même si vous souhaitez les éliminer.

**Depuis l'application :** Paramètres → **Zone de danger** (rouge foncé, repliée jusqu'à ce que vous l'ouvriez). Appuyez sur un bouton 3 fois, puis l'application
demande une dernière fois et indique exactement ce qui est supprimé et ce qui reste ; rien ne se passe à moins que vous ne disiez Oui.

- **Réinitialiser l'application** vide son dossier `Settings` et le rouvre.
- **Désinstaller** supprime ses dossiers `Settings` et `bin`, ses raccourcis et le démarrage avec Windows (Linux : à la connexion), puis vous indique
  où se trouve le .exe (il est également supprimé uniquement s'il se trouve dans le dossier de l'application ; sinon, supprimez-le vous-même).
  **Les fichiers convertis restent**, à moins de cocher **Supprimer également mes fichiers enregistrés (N fichiers, X Mo)** (non coché par défaut). Un dossier que
  vous avez choisi vous-même reste toujours. Le dossier de l'application est supprimé uniquement s'il ne contient plus rien.

**Manuellement :**

**Windows :** Fermez-le (également depuis la zone de notification) et supprimez `aGoldenConverter.exe` où que vous l'ayez placé, puis `C:\Users\<you>\aGolden\aGoldenConverter`
(son dossier `Files` contient ce que vous avez enregistré : conservez-le si vous le souhaitez). Si vous avez activé *Démarrer avec Windows*, désactivez-le d'abord. Les outils obtenus avec *Obtenir* se trouvent dans `%LOCALAPPDATA%\aGolden tools` (d'autres applications aGolden les utilisent également : ne supprimez ce dossier que si aucune application n'en a besoin).

**Linux :** Fermez-le (également depuis la zone de notification) et supprimez `aGoldenConverter.AppImage`, puis `~/aGolden/aGoldenConverter`. Si vous avez activé *Démarrer à la connexion*,
désactivez-le d'abord (ou supprimez son fichier dans `~/.config/autostart`). Une clé conservée dans votre trousseau système y reste jusqu'à ce que vous la supprimiez
avec l'application de trousseau de votre bureau. Les outils se trouvent dans `~/.local/share/aGolden tools`.

## Ce qui a changé

Voir [CHANGELOG.md](CHANGELOG.md).

## Licence

MIT, voir [LICENSE](LICENSE). Les outils gratuits qu'il utilise ont leurs propres licences (voir ci-dessus). Un projet de loisir, fourni en l'état, sans garantie.
