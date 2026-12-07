<!-- source-sha256: 3ca944a221a47b1def690e9fc2aefd6f76af83c44c8ae5cd0d753c5520e40173 -->
> Cette page a été traduite automatiquement et peut contenir des erreurs. La page en anglais fait foi : [README.md](README.md).

# aGoldenConverter

Transforme un fichier d'un type en un autre, sur votre propre ordinateur. Pour Windows et Linux.

Sélectionnez (ou déposez) un ou plusieurs fichiers, choisissez ce que chacun doit devenir, et appuyez sur **Convertir**. Les résultats sont enregistrés dans le dossier Fichiers de l'application, C:\Users\<you>\aGolden\aGoldenConverter\Files (ou le dossier que vous choisissez dans les Paramètres). Rien n'est téléchargé nulle part.

| Kind | From | To | Needs |
|---|---|---|---|
| Video | MP4, MKV, WebM, MOV, AVI, WMV, FLV, TS, 3GP… | MP4, MKV, WebM, MOV, AVI, GIF, ou juste le son | ffmpeg |
| Audio | MP3, FLAC, WAV, AAC, M4A, OGG, Opus, WMA, AIFF… | MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF | ffmpeg |
| Images | JPG, PNG, WebP, AVIF, HEIC, GIF, BMP, TIFF, ICO, SVG, PSD… | JPG, PNG, WebP, AVIF, GIF, BMP, TIFF, ICO, PDF | ImageMagick (ffmpeg gère les plus courants sans lui) |
| Documents | DOCX, DOC, ODT, RTF, TXT, Markdown, HTML… | PDF, DOCX, DOC, ODT, RTF, TXT, HTML, Markdown, EPUB, AZW3, MOBI | LibreOffice, pandoc (Kindle : aussi Calibre) |
| PDF | PDF | PDF plus petit, DOCX, ODT, RTF, TXT, images de page, EPUB, AZW3, MOBI | Ghostscript, Calibre, LibreOffice |
| Spreadsheets | XLSX, XLS, ODS, CSV, TSV, JSON | XLSX, XLS, ODS, CSV, TSV, JSON, PDF, HTML | LibreOffice (CSV, TSV et JSON entre eux : rien) |
| Presentations | PPTX, PPT, ODP… | PDF, PPTX, PPT, ODP, images de diapositives | LibreOffice (images de diapositives : aussi Ghostscript) |
| E-books | EPUB, MOBI, AZW3, FB2, LIT, PDB, CBZ… | EPUB, AZW3, MOBI, PDF, DOCX, TXT, FB2, RTF | Calibre |
| Archives | ZIP, 7Z, RAR, TAR, TAR.GZ, GZ, BZ2, XZ, CAB, ISO | ZIP, 7Z, TAR, TAR.GZ | 7-Zip |

L'application n'offre que les conversions qui ont du sens pour chaque fichier. Celui dont l'outil n'est pas installé sur votre ordinateur affiche
"(non installé)".

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 langues : English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 et 繁體中文. Toutes, sauf l'anglais, ont été traduites avec un modèle d'IA local puis vérifiées : quelques lignes peuvent rester en anglais ou sembler un peu rigides. Les corrections sont les bienvenues (ouvrez un problème).

L'application s'ouvre dans la langue de votre appareil si elle l'a, sinon en anglais. **Settings → Language** permet de la modifier à tout moment : un menu que vous pouvez replier, avec une barre de recherche, chaque langue étant écrite dans son propre nom. Chaque texte est dans l'application elle-même (`web/lang/`) : rien n'est traduit en ligne et rien n'est téléchargé.

## Remerciements spéciaux

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): cerveau humain, tests et idées
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cerveau humain, tests et idées
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cerveau humain, tests et idées
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cerveau humain, tests et idées

## Aperçu

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/converter-convert-dark.png"><img src="docs/screenshots/converter-convert-dark.png" width="420" alt="Convert"></a><br><b>Convert</b></td><td align="center" valign="top"><a href="docs/screenshots/converter-settings-dark.png"><img src="docs/screenshots/converter-settings-dark.png" width="420" alt="Settings (everything off, made-up paths)"></a><br><b>Settings (everything off, made-up paths)</b></td></tr>
</table>

<sub>Les captures d'écran sont l'interface propre de l'application, générées à partir de ce code (le petit label *Web* à côté de son nom indique le mode de prévisualisation dans lequel elles ont été prises). Les chemins affichés sont fictifs (`C:\Users\You\…`).</sub>

## Premier lancement

La première fois que vous l'ouvrez (et une fois après une mise à jour), un bref **Assistant de configuration initiale** vous guide à travers chaque paramètre, écran par écran. Rien ne change à moins que vous ne le modifiiez ; **Ignorer l'assistant de configuration initiale** laisse tout tel quel, et Paramètres → Assistant de configuration initiale → **Relancer l'assistant de configuration initiale** l'affiche à nouveau. **Demander avant de quitter** (Paramètres, désactivé) affiche une demande avant de fermer l'application avec le bouton X.

## Les outils

**Settings → Tools** liste chaque outil gratuit, indique s'il est présent sur votre ordinateur et à quoi il sert.

- **Windows :** un outil introuvable a un bouton **Télécharger**. Seulement quand vous appuyez dessus, et seulement après vous avoir indiqué quel fichier, sa taille et sa provenance, l'app télécharge le fichier officiel de cet outil : ffmpeg depuis [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds), pandoc, 7-Zip, Ghostscript, ImageMagick et Calibre depuis leurs propres publications GitHub, LibreOffice depuis le serveur de téléchargement de The Document Foundation (download.documentfoundation.org). Le fichier est d'abord vérifié : avec le SHA-256 que GitHub donne pour lui, ou (LibreOffice) avec sa signature par The Document Foundation. Ensuite, son propre installateur s'ouvre (ffmpeg et pandoc sont plutôt décompressés dans le dossier partagé des outils aGolden, voir plus bas). Les téléchargements vont dans un dossier .downloads à l'intérieur du dossier partagé des outils aGolden, vidé après chacun.
- Les outils obtenus avec **Télécharger** sont gardés dans un seul dossier, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Les autres apps aGolden utilisent le même dossier : un outil obtenu dans l'une d'elles est trouvé par les autres, il suffit de l'obtenir une fois. L'app cherche d'abord là, puis le fichier que vous avez choisi, les dossiers d'installation habituels et le PATH.
- **Linux :** la liste affiche la commande qui installe un outil manquant (par exemple `sudo apt install libreoffice`).
- Chaque outil a aussi un bouton **Son site web**.
- Vous avez déjà un outil ailleurs ? L'app le trouve aussi dans ses dossiers d'installation habituels (la version la plus récente d'abord), dans les dossiers de winget, Chocolatey et Scoop, et dans votre PATH. Ou appuyez sur **Choisir un fichier…** pour indiquer votre copie (retenu sur cet appareil seulement ; **Oublier mon choix** l'annule). Elle ne regarde jamais dans les dossiers des autres apps. Un fichier dont l'outil manque le dit sur sa carte (par exemple "Needs Calibre: Settings → Tools").

## Install

Téléchargez le dernier fichier depuis [Releases](https://github.com/SirGoldenTaco/agoldenconverter-public/releases) :

- **Windows:** `aGoldenConverter.exe` (aucune installation nécessaire).
- **Linux:** `aGoldenConverter.AppImage` : autorisez son exécution en tant que programme (`chmod +x`), puis lancez-le.

**Rien n'est activé au départ.** Chaque option dans les Paramètres est désactivée. L'application ne vérifie les mises à jour que lorsque vous le demandez (Paramètres → Vérifier les mises à jour), ou à chaque ouverture si vous activez cette option. Une nouvelle version trouvée n'est installée que lorsque vous appuyez sur Mettre à jour, sauf si vous activez **Installer immédiatement lorsque je vérifie les mises à jour** (Paramètres → Mises à jour, désactivé par défaut).

Le fichier .exe et le fichier AppImage s'exécutent depuis n'importe quel dossier où vous les placez, et vous pouvez les déplacer à tout moment : les données de l'application sont stockées dans son propre dossier (voir [Where it keeps things](#where-it-keeps-things)), jamais à côté.

## Ce qu'il envoie sur Internet

Par défaut : rien. Rien n'est chargé depuis Internet à l'ouverture (le correcteur orthographique est désactivé). Vos fichiers sont
convertis sur votre ordinateur et n'en quittent jamais.

- **Obtenir la dernière version** (Windows, uniquement lorsque vous cliquez dessus et confirmez) : demande à la page de publication de l'outil (api.github.com, ou
  download.documentfoundation.org pour LibreOffice) la version la plus récente, puis télécharge ce fichier.
- **✨ Dites ce que vous voulez** (facultatif, désactivé : Paramètres → Claude, avec votre propre clé API Claude) : vos mots, ainsi que le nom, la taille, le type et la destination possible de chaque fichier, sont envoyés à l'API d'Anthropic avec votre clé. Jamais les fichiers eux-mêmes. Vous payez
  Anthropic pour cela.
- **L'IA reste invisible jusqu'à ce que vous le souhaitiez.** Paramètres → **Afficher les fonctionnalités IA** est désactivé par défaut : tant que vous ne l'activez pas, aucune fonctionnalité IA n'apparaît dans l'application, tous les paramètres IA sont désactivés et rien n'est jamais envoyé à une IA.
- **Vérifier les mises à jour** : demande à la page des publications de ce dépôt la version la plus récente.
- **Son site web** : ouvre le site web de l'outil dans votre navigateur, uniquement lorsque vous cliquez dessus.
- **La carte et la barre aGoldenHub** (Paramètres → aGoldenHub) : la carte affiche l'une des autres applications aGolden publiques, avec un lien vers
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) ; **Afficher la barre aGoldenHub en bas de l'application** (désactivée par défaut) ajoute une barre qui parcourt ces applications. Les deux sont
  de simples liens : rien n'est chargé ou envoyé tant que vous n'en cliquez pas sur un.

## Où il stocke les données

- **Windows:** tout ce que l'application stocke se trouve dans un seul dossier de votre compte Windows, `C:\Users\<you>\aGolden\aGoldenConverter` :
  `Settings` (ses paramètres, les paramètres LibreOffice pour l'application, l'emplacement des outils que vous avez choisis, votre clé API Claude si vous en ajoutez une), `Files` (vos fichiers convertis, sauf si vous choisissez un autre dossier) et, si l'application a besoin d'un programme d'assistance, `bin` (vérifié par son
  SHA-256 avant chaque démarrage ; rien n'est exécuté à partir d'un dossier temporaire). Seul votre compte peut y accéder, de sorte que chaque compte
  sur un PC partagé a le sien.
- **Linux:** c'est la même chose, dans `~/aGolden/aGoldenConverter`.
- **Le .exe (ou AppImage) peut se trouver dans n'importe quel dossier** et vous pouvez le déplacer à tout moment : rien ne dépend de son emplacement. Il ne se déplace jamais
  tout seul.
- **Venant d'une version antérieure:** ses paramètres sont déplacés ici une fois depuis `%APPDATA%\aGoldenConverter` (Linux `~/.config/aGoldenConverter`);
  l'ancien dossier n'est supprimé qu'après vérification de la copie. Un dossier de fichiers qu'une version antérieure utilisait et qui contient encore
  des fichiers continue d'être utilisé (rien ne se déplace tout seul).
- **Les clés (votre clé API Claude) sont stockées de manière chiffrée:** sous Windows avec la protection propre à votre compte (DPAPI), sous Linux dans le
  trousseau système (sans trousseau : uniquement pendant l'exécution de l'application, vous devrez donc la saisir à nouveau la prochaine fois).
  Une clé d'une version antérieure stockée en texte clair est chiffrée la première fois qu'elle est lue.

**Settings → Change…** permet de choisir un autre dossier ; **Use the default** permet de revenir en arrière. Lorsque vous le modifiez, l'application vous demande si vous souhaitez déplacer ce qui est déjà enregistré : rien n'est déplacé à partir d'un dossier que vous avez choisi (uniquement à partir de son propre dossier Files) ; tout le reste dans ce dossier reste en place, et s'il n'y a rien de son propre chef, rien n'est demandé. Settings → **This app's folder** → **Open** affiche l'emplacement de l'application elle-même.

## Ce qui est écrit sur votre ordinateur

Pendant l'exécution de l'application, elle recherche environ deux fois par seconde deux petits fichiers de note dans son propre dossier `Settings` : `quit.txt`, laissé par [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) avant de mettre à jour, désinstaller ou fermer l'application, ou par une seconde copie de cette application lorsque vous choisissez **Forcer la fermeture** (la copie ouverte se ferme alors normalement), et `raise.txt`, laissé par aGoldenHub lorsque vous cliquez sur l'application lorsqu'elle est déjà ouverte (elle se place au premier plan). L'application supprime la note et ne lit rien à partir de celle-ci ; elle supprime également un fichier résiduel au démarrage. Rien n'est envoyé en ligne.

Les fichiers convertis dans C:\Users\<you>\aGolden\aGoldenConverter\Files (Linux : ~/aGolden/aGoldenConverter/Files ; ou le dossier que vous avez choisi) ; pendant la conversion, un dossier temporaire propre, supprimé une fois le fichier terminé ; les paramètres de LibreOffice pour l'application, et les outils que vous avez choisis avec Choisir un fichier…, dans son dossier `Settings` ; pandoc, si vous l'obtenez, dans le dossier de l'application ; les téléchargements d'outils dans un dossier .downloads à l'intérieur du dossier d'outils aGolden partagé (vidé après chaque téléchargement).

## ffmpeg

L’app utilise **ffmpeg** pour les vidéos, le son et de nombreuses images, mais ne l’inclut pas : vous devez l’obtenir vous-même, auprès de ses créateurs, sous sa propre licence (la GNU GPL).

- **Windows :** **Paramètres → Outils → Télécharger**. Ce n’est qu’en appuyant sur ce bouton, et après avoir indiqué le fichier, sa taille et sa provenance, qu’il télécharge la dernière version stable de ffmpeg depuis [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds) (GitHub ; cette page montre comment chaque version est créée et à partir de quelles sources), vérifie sa correspondance avec le SHA-256 fourni par GitHub pour ce fichier, et décompresse `ffmpeg.exe` et `ffprobe.exe` (avec la licence de la version) dans le dossier propre à l’app. Rien n’est installé dans Windows. La décompression utilise `tar.exe` de Windows (dans `System32`); si cela échoue, `Expand-Archive` de Windows PowerShell est essayé. Les deux font partie de Windows, s’exécutent en arrière-plan et rien d’autre n’est envoyé sur internet. Si aucun des deux ne fonctionne, le message indique ce que chacun a répondu et où le fichier téléchargé est conservé, afin que vous puissiez le décompresser vous-même et utiliser **Choisir un fichier…** (ce message est pour l’instant uniquement en anglais).
- ffmpeg téléchargé via **Télécharger** est conservé dans un dossier unique, `%LOCALAPPDATA%\aGolden tools` (Linux : `~/.local/share/aGolden tools`). Les autres apps aGolden utilisent le même dossier, de sorte que ffmpeg que vous avez obtenu dans l’une d’entre elles est trouvé par les autres : téléchargez-le une seule fois. Il est recherché en premier dans ce dossier, puis dans le fichier que vous avez choisi, les dossiers d’installation habituels et PATH.
- **Vous avez déjà ffmpeg ?** L’app le trouve également dans ses dossiers d’installation habituels, dans les dossiers de winget, Chocolatey et Scoop, et sur votre PATH. Ou appuyez sur **Choisir un fichier…** (Paramètres → Outils) pour pointer vers votre copie (mémorisé uniquement sur cet appareil ; **Oublier mon choix** annule cela). Il ne recherche jamais dans les dossiers propres à d’autres apps.
- **Linux :** installez-le avec le gestionnaire de paquets de votre système (par exemple `sudo apt install ffmpeg`).

Tant que ffmpeg n’est pas présent, l’app vous le signale.

Les autres outils (LibreOffice, pandoc, Calibre, Ghostscript, ImageMagick, 7-Zip) ne font pas partie de l’app : vous devez les installer vous-même, auprès de leurs créateurs respectifs, sous leurs licences respectives.

## Fenêtres contextuelles et fenêtres de commande

Chaque question et message est une fenêtre contextuelle propre à l'application, avec son propre aspect. Une fenêtre de commande n'apparaît que dans deux cas, et une fenêtre contextuelle intégrée l'indique d'abord, avec ce qu'elle fait : lors de l'installation d'une mise à jour (**Mise à jour vers v…**, **Forcer la mise à jour**, ou **Installer immédiatement lorsque je clique sur Vérifier les mises à jour** : l'invite de commande Windows attend que l'application se ferme, place la nouvelle version à la place de l'ancien .exe, rouvre l'application et se ferme), et pour **Réinitialiser l'application** / **Désinstaller** dans la Zone de danger (elle termine le travail une fois que l'application a fermé).

**Forcer la fermeture** (proposée lorsque vous ouvrez une deuxième copie alors qu'une autre est déjà ouverte) : si la copie ouverte s'exécute en tant qu'administrateur et que Windows refuse de la fermer, une fenêtre contextuelle l'indique et demande confirmation. Ce n'est qu'après avoir cliqué sur **Oui** que l'application démarre Windows PowerShell une seule fois, sans fenêtre, pour demander à Windows les droits d'administrateur (Windows affiche sa propre question) et fermer cette copie ; rien d'autre n'est exécuté. **Non** laisse tout tel quel.

La question **Quitter … ?** (affichée lorsque **Demander avant de quitter** est activée) comporte une case à cocher **Ne plus demander** : la cocher et cliquer sur **Quitter** désactive **Demander avant de quitter**, et les Paramètres permettent de le réactiver. Aucune autre fenêtre contextuelle ne comporte une telle case ; la Zone de danger et tout ce qui déplace ou supprime des fichiers demandent confirmation à chaque fois.

## Vérifier par vous-même

- **Le code :** tout ce sur quoi l'application fonctionne se trouve dans ce dépôt (`desktop/` et `web/`).
- **Construit par GitHub :** chaque version est créée par GitHub Actions à partir de ce code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sur les propres machines de GitHub (Windows et Linux) ; rien n'est téléchargé manuellement. Chaque version indique le commit et renvoie vers la construction exacte.
- **Attestations signées :** GitHub signe un enregistrement de la construction qui a créé chaque fichier. Avec l'[interface de ligne de commande GitHub](https://cli.github.com) :

  ```
  gh attestation verify aGoldenConverter.exe -R SirGoldenTaco/agoldenconverter-public
  gh attestation verify aGoldenConverter.AppImage -R SirGoldenTaco/agoldenconverter-public
  ```

- **SHA-256 et VirusTotal :** chaque version liste le SHA-256 de chaque fichier et renvoie vers l'analyse VirusTotal (environ 70 moteurs antivirus).
- **Pas de serveur de logs :** l'application n'a aucune adresse vers laquelle envoyer des logs ou des rapports.
- **Compilez-la vous-même :** bifurquez le dépôt et exécutez le workflow *Build apps*, ou sur votre PC (Node.js 22) :

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Removing it

> ⚠️ **Réinitialiser l'application** et **Désinstaller** sont irréversibles : ils suppriment ses paramètres, votre clé API Claude et les outils que vous lui avez indiqués avec Choisir un fichier… **Les fichiers que vous avez sauvegardés restent** à moins que vous ne cochiez la case ci-dessous.

**Depuis l'application :** Paramètres → **Zone de danger** (rouge foncé, repliée jusqu'à ce que vous l'ouvriez). Appuyez sur un bouton 3 fois, puis l'application
vous le demande une nouvelle fois et affiche exactement ce qui va disparaître et ce qui va rester ; rien ne se passe tant que vous ne dites pas Oui.

- **Réinitialiser l'application** vide son dossier `Settings` et l'ouvre à nouveau.
- **Désinstaller** supprime ses dossiers `Settings` et `bin`, ses raccourcis et au démarrage de Windows (Linux : à la connexion), puis vous indique
  où se trouve le .exe (il est également supprimé uniquement s'il se trouve dans le dossier de l'application ; sinon, supprimez-le vous-même).
  **Les fichiers convertis restent**, à moins que vous ne cochiez **Supprimer également mes fichiers sauvegardés (N fichiers, X Mo)** (non coché par défaut). Un dossier que vous
  avez choisi vous-même reste toujours. Le dossier de l'application ne disparaît que s'il est vide.

**Manuellement :**

**Windows :** Fermez-le (également depuis la barre d'état système) et supprimez `aGoldenConverter.exe` où vous l'avez placé, puis `C:\Users\<you>\aGolden\aGoldenConverter`
(son dossier `Files` contient ce que vous avez sauvegardé : conservez-le si vous le souhaitez). Si vous avez activé *Démarrer avec Windows*, désactivez-le d'abord. Les outils que vous avez obtenus avec *Obtenir* se trouvent dans `%LOCALAPPDATA%\aGolden tools` (d'autres applications aGolden les utilisent également : ne le supprimez que si aucune n'en a besoin).

**Linux :** Fermez-le (également depuis la barre d'état système) et supprimez `aGoldenConverter.AppImage`, puis `~/aGolden/aGoldenConverter`. Si vous avez activé *Démarrer à la connexion*,
désactivez-le d'abord (ou supprimez son fichier dans `~/.config/autostart`). Une clé conservée dans votre trousseau système y reste jusqu'à ce que vous la supprimiez
avec l'application de trousseau de votre bureau. Les outils se trouvent dans `~/.local/share/aGolden tools`.

## Ce qui a changé

See [CHANGELOG.md](CHANGELOG.md).

## Licence

MIT, see [LICENSE](LICENSE). Les outils gratuits qu'il utilise ont leurs propres licences (voir ci-dessus). Projet personnel, fourni tel quel, sans garantie.
