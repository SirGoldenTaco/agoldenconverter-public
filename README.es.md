<!-- source-sha256: 917d02709084124545f97f16140956c352e169a9227e63de651803649410a14c -->
> Esta página se tradujo automáticamente y puede contener errores. La página en inglés es la referencia: [README.md](README.md).

# aGoldenConverter

Convierte un archivo de un tipo a otro, en tu propio ordenador. Para Windows y Linux.

Selecciona (o arrastra y suelta) uno o varios archivos, elige en qué debe convertirse cada uno y pulsa **Convert**. Los resultados se guardan en la carpeta Files de la aplicación, C:\Users\<you>\aGolden\aGoldenConverter\Files (o la carpeta que elijas en Settings). Nada se sube a ningún lugar.

La pantalla de Convert es una lista junto a las opciones. Cada archivo es una línea: su nombre, su tamaño, en qué se convierte, cómo se hará (por ejemplo "calidad 85, hasta 1920 px") y su estado, con sus botones (Convert, Cancel, Open, Show in folder, Again) en esa línea; el espacio libre bajo la lista es la zona de arrastre. **Presets for all** establece las opciones con una sola pulsación (Best match, Discord under 10 MB, E-mail under 25 MB, Small for the web, Keep the quality); las opciones permanecen abiertas a la derecha bajo **Fine-tune**, y nada comienza hasta que pulses Convert.

| Tipo | Desde | A | Requiere |
|---|---|---|---|
| Vídeo | MP4, MKV, WebM, MOV, AVI, WMV, FLV, TS, 3GP… | MP4, MKV, WebM, MOV, AVI, GIF, o solo el sonido | ffmpeg |
| Audio | MP3, FLAC, WAV, AAC, M4A, OGG, Opus, WMA, AIFF… | MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF | ffmpeg |
| Imágenes | JPG, PNG, WebP, AVIF, HEIC, GIF, BMP, TIFF, ICO, SVG, PSD… | JPG, PNG, WebP, AVIF, GIF, BMP, TIFF, ICO, PDF | ImageMagick (ffmpeg hace las comunes sin él) |
| Documentos | DOCX, DOC, ODT, RTF, TXT, Markdown, HTML… | PDF, DOCX, DOC, ODT, RTF, TXT, HTML, Markdown, EPUB, AZW3, MOBI | LibreOffice, pandoc (Kindle: también Calibre) |
| PDF | PDF | PDF más pequeño, DOCX, ODT, RTF, TXT, imágenes de páginas, EPUB, AZW3, MOBI | Ghostscript, Calibre, LibreOffice |
| Hojas de cálculo | XLSX, XLS, ODS, CSV, TSV, JSON | XLSX, XLS, ODS, CSV, TSV, JSON, PDF, HTML | LibreOffice (CSV, TSV y JSON entre sí: nada) |
| Presentaciones | PPTX, PPT, ODP… | PDF, PPTX, PPT, ODP, imágenes de diapositivas | LibreOffice (imágenes de diapositivas: también Ghostscript) |
| Libros electrónicos | EPUB, MOBI, AZW3, FB2, LIT, PDB, CBZ… | EPUB, AZW3, MOBI, PDF, DOCX, TXT, FB2, RTF | Calibre |
| Archivos | ZIP, 7Z, RAR, TAR, TAR.GZ, GZ, BZ2, XZ, CAB, ISO | ZIP, 7Z, TAR, TAR.GZ | 7-Zip |

La aplicación solo ofrece conversiones que tienen sentido para cada archivo. Aquellos cuya herramienta no esté en tu ordenador muestran "(not installed)".

- **Internet empieza desactivado.** Ajustes → IA/Internet → **Internet** está desactivado la primera vez que abres la aplicación: **Consíguelo** (Ajustes → Herramientas) no descarga nada hasta que lo actives. Al desactivarlo de nuevo, primero se lista todo lo que se detiene. No se detiene con él: *Buscar actualizaciones* (sus propios interruptores bajo Actualizaciones).
- **IA empieza en Desactivado.** Ajustes → IA/Internet → **Quién responde ✨** empieza en **Desactivado**: la casilla ✨ queda fuera de vista y nada se envía nunca a una IA. Las opciones: **Claude** (tu propia clave de API de Claude), **OpenRouter** (tu propia clave de OpenRouter; modelos gratuitos o de pago), **Otro servicio** (cualquier dirección y clave compatibles con OpenAI que escribas) y **En este PC (Ollama)** (un modelo en este ordenador: nada sale de él). Con Internet desactivado, solo Ollama puede responder.
- **Copia de seguridad (opcional, desactivada):** el icono de guardado junto a Ajustes. Una copia de los ajustes de la aplicación (tus claves solo en una copia bloqueada con contraseña) se envía a los lugares que elijas: **una carpeta** (también funcionan carpetas de OneDrive, Google Drive o Dropbox), **una memoria USB** (se copia cuando está conectada) o **WebDAV / Nextcloud** (una dirección que escribas; solo mientras Internet está activado). **Cada cambio**, **Una vez al día** o **Solo cuando lo presiono**; se conservan las últimas 10 copias en cada lugar, y cada copia también se conserva en `C:\Users\<you>\aGolden\aGoldenConverter\Backups`. **Bloquear con contraseña**: la copia está cifrada (AES-256-GCM, con una clave generada a partir de tu contraseña mediante scrypt); la contraseña no puede recuperarse. **Comparar** muestra qué cambiaría una copia y **Restaurar** la recupera (primero se crea una copia de cómo están las cosas ahora). Cada copia nombra al dispositivo con una etiqueta inventada (como *PC 4F2A*), nunca con el nombre de tu PC.
- **Ajustes → Registros:** la aplicación mantiene una lista breve de sus propios errores solo en este ordenador (`Settings\logs\errors.txt`, máximo 512 KB, se conserva un archivo anterior; Restablecer lo vacía). Nada se envía. **Exportar mis registros** guarda una copia con los detalles personales eliminados primero (tu nombre de usuario, el nombre de este ordenador, tu carpeta de inicio, direcciones de correo electrónico e internet, claves) y la muestra antes de guardarla.
- **Ajustes en una ventana ancha:** cada grupo es una tarjeta, en 2 o 3 columnas, con una búsqueda en la parte superior (también encuentra coincidencias cercanas), y Actualizaciones y la Zona de peligro en la parte inferior. **Dónde está la aplicación** muestra el .exe (AppImage) con **Mostrar** y **Mover…**.
- **Pantallas táctiles:** desliza a la izquierda o a la derecha para cambiar de pestañas. Una vista previa de imagen se abre más grande cuando la presionas.

## Idiomas

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 y 繁體中文. Todos, excepto el inglés, fueron traducidos con un modelo de IA local y luego
revisados: algunas líneas pueden permanecer en inglés o leerse un poco rígidas. Se aceptan correcciones (abre un issue).

La app se abre en el idioma de tu dispositivo si lo tiene, en inglés en caso contrario. **Ajustes → Idioma** lo cambia en cualquier
momento: un menú que puedes plegar, con un cuadro de búsqueda, cada idioma escrito con su propio nombre. Todo el texto está en la propia app
(`web/lang/`): nada se traduce en línea y nada se descarga.

## Agradecimientos especiales

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): cerebro humano, pruebas e ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cerebro humano, pruebas e ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cerebro humano, pruebas e ideas
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cerebro humano, pruebas e ideas

## Vista previa

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/converter-convert-dark.png"><img src="docs/screenshots/converter-convert-dark.png" width="420" alt="Convertir"></a><br><b>Convertir</b></td><td align="center" valign="top"><a href="docs/screenshots/converter-settings-dark.png"><img src="docs/screenshots/converter-settings-dark.png" width="420" alt="Configuración (todo desactivado, rutas inventadas)"></a><br><b>Configuración (todo desactivado, rutas inventadas)</b></td></tr>
</table>

<sub>Las capturas de pantalla son la propia interfaz de la aplicación creada a partir de este código (la pequeña etiqueta *Web* junto a su nombre es el modo de vista previa en el que se tomaron). Las rutas mostradas son ficticias (`C:\Users\You\…`).</sub>

## Primer inicio

La primera vez que lo abras (y una vez después de una actualización), una breve **Configuración inicial** recorre cada ajuste, una pantalla a la vez. Nada cambia a menos que tú lo cambies; **Omitir la configuración inicial** deja todo tal como está, y Ajustes → Configuración inicial → **Ejecutar la configuración inicial de nuevo** la muestra de nuevo. **Preguntar antes de salir** (Ajustes, desactivado) hace que la X y Salir pregunten primero.

## Las herramientas

**Configuración → Herramientas** enumera cada herramienta gratuita, si se encuentra en tu equipo y para qué sirve.

- **Windows:** una herramienta que no se encuentra tiene un botón **Obtenerla**. Solo al presionarlo, y solo después de indicar qué
  archivo, su tamaño y de dónde proviene, descarga el archivo oficial de esa herramienta: ffmpeg de
  [las compilaciones de FFmpeg de BtbN](https://github.com/BtbN/FFmpeg-Builds), pandoc, 7-Zip, Ghostscript, ImageMagick y Calibre
  de sus propias liberaciones en GitHub, LibreOffice del servidor de descargas de The Document Foundation
  (download.documentfoundation.org). El archivo se verifica primero: contra el SHA-256 que GitHub proporciona para él, o
  (LibreOffice) su firma de The Document Foundation. Luego se abre su propio instalador (ffmpeg y pandoc se extraen
  en su lugar en la carpeta compartida de herramientas de aGolden, ver más abajo). Las descargas se guardan en una carpeta .downloads dentro de la carpeta compartida de herramientas de aGolden, que se vacía después de cada una.
- Las herramientas que obtienes con **Obtenerla** se guardan en una sola carpeta, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Otras aplicaciones de aGolden usan la misma carpeta, por lo que una herramienta que obtuviste en una de ellas es encontrada por las otras: obténla una vez. Se busca primero allí, luego en el archivo que elegiste, en las carpetas de instalación habituales y en PATH.
- **Linux:** la lista muestra el comando que instala una herramienta que falta (por ejemplo `sudo apt install libreoffice`).
- Cada herramienta también tiene un botón **Su sitio web**.
- ¿Ya tienes una herramienta en otro lugar? La aplicación también la encuentra en sus carpetas de instalación habituales (la versión más reciente primero), en las carpetas de winget, Chocolatey y Scoop, y en tu PATH. O presiona **Elegir un archivo…** para señalar tu copia (se recuerda solo en este dispositivo; **Olvidar mi elección** lo deshace). Nunca busca en las carpetas propias de otras aplicaciones. Un archivo cuya herramienta falta lo indica en su tarjeta (por ejemplo "Necesita Calibre: Configuración → Herramientas").

## Instalación

Descarga el archivo más reciente desde [Releases](https://github.com/SirGoldenTaco/agoldenconverter-public/releases):

- **Windows:** `aGoldenConverter.exe` (no requiere instalación).
- **Linux:** `aGoldenConverter.AppImage`: permítelo para que se ejecute como programa (`chmod +x`) y luego inícialo.

**Nada está activado inicialmente.** Cada interruptor en Configuración comienza desactivado. La aplicación busca actualizaciones solo cuando lo solicitas (Configuración → Buscar actualizaciones) o cada vez que se abre si activas esa opción. Una nueva versión que encuentre se instala solo cuando presionas Actualizar, a menos que actives **Instalar de inmediato cuando presione Buscar actualizaciones** (Configuración → Actualizaciones, desactivado inicialmente).

El .exe y el AppImage se ejecutan desde cualquier carpeta donde los coloques y puedes moverlos en cualquier momento: lo que la aplicación guarda está en
su propia carpeta (ver [Dónde guarda las cosas](#where-it-keeps-things)), nunca junto a ella.

## Lo que envía por internet

Por sí solo: nada. **Internet** (Ajustes → AI/Internet) empieza desactivado: hasta que lo actives, **Consíguelo**, las copias de seguridad de WebDAV y las opciones de IA en línea no se conectan a internet. No se carga nada de internet al abrirlo (el corrector ortográfico está desactivado). Tus archivos se
convierten en tu ordenador y nunca salen de él.

- **Consíguelo** (Windows, Internet activado, solo cuando lo presionas y dices que sí): consulta la página de versiones de esa herramienta (api.github.com, o
  download.documentfoundation.org para LibreOffice) para obtener la versión más reciente y luego descarga ese único archivo.
- **✨ Di lo que quieres** (opcional, la IA empieza en Off): tus palabras, y el nombre, tamaño, tipo y en qué puede
  convertirse cada archivo, se envían a la IA que elegiste: `api.anthropic.com` (Claude, tu clave), `openrouter.ai` (OpenRouter, tu clave), la
  dirección que escribiste (Otro servicio, tu clave) o `127.0.0.1:11434` (Ollama en este ordenador: nada sale de él). Nunca
  los archivos en sí mismos.
- **Copia de seguridad a WebDAV / Nextcloud** (opcional, desactivado): cada copia se envía a la dirección que escribiste, con tu nombre de usuario y
  contraseña, solo mientras Internet esté activado.
- **Buscar actualizaciones:** consulta la página de Releases de este repositorio para obtener la versión más reciente.
- **Su sitio web:** abre el sitio web de la herramienta en tu navegador, solo cuando haces clic en él.
- **La tarjeta y la barra de aGoldenHub** (Ajustes → aGoldenHub): la tarjeta muestra una de las otras aplicaciones públicas de aGolden, con un enlace a
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostrar la barra de aGoldenHub en la parte inferior de la aplicación** (desactivada al principio) añade una barra que recorre todas ellas. Ambas son
  enlaces simples: no se carga ni se envía nada hasta que hagas clic en uno.

## Dónde guarda las cosas

- **Windows:** todo lo que la app conserva se encuentra en una única carpeta de tu propia cuenta de Windows, `C:\Users\<you>\aGolden\aGoldenConverter`:
  `Settings` (sus ajustes, los ajustes de LibreOffice para la app, la ubicación de las herramientas que hayas elegido, tus claves de IA si añades alguna, cifradas, y `logs` con sus propios errores), `Files` (tus archivos convertidos, a menos que elijas otra carpeta) y, si la app necesita un programa auxiliar, `bin` (verificado contra su
  SHA-256 antes de cada inicio; nada se ejecuta desde una carpeta temporal). Solo tu cuenta puede abrirla, por lo que cada cuenta
  en un PC compartido tiene la suya.
- **Linux:** lo mismo, en `~/aGolden/aGoldenConverter`.
- **El .exe (o AppImage) puede estar en cualquier carpeta** y puedes moverlo cuando quieras: nada depende de su ubicación. Nunca
  se mueve por sí solo.
- **Si vienes de una versión anterior:** sus ajustes se mueven aquí una vez desde `%APPDATA%\aGoldenConverter` (Linux `~/.config/aGoldenConverter`);
  la carpeta antigua se elimina solo después de que se verifique la copia. Una carpeta de archivos que una versión anterior usaba y que aún contiene
  archivos sigue utilizándose (nada se mueve por sí solo).
- **Las claves y contraseñas (tus claves de IA, y las contraseñas de WebDAV y Backup) se conservan cifradas:** en Windows con la protección propia de Windows para tu cuenta (DPAPI), en Linux en el
  almacén de claves del sistema (sin almacén de claves: solo mientras la app está en ejecución, por lo que la introducirás de nuevo la próxima vez).
  Una que una versión anterior conservara en texto plano se cifra la primera vez que se lee.

**Ajustes → Cambiar…** elige otra carpeta; **Usar el predeterminado** vuelve a la original. Cuando lo cambies, la app pregunta si se debe mover lo que ya está guardado: nada se mueve desde una carpeta que hayas elegido (solo desde su propia carpeta Files); cualquier otra cosa en esa carpeta permanece, y si no hay nada propio, no se pregunta nada. Ajustes → **Carpeta de esta app** → **Abrir** muestra dónde está la propia app.

## Qué escribe en tu equipo

Mientras la aplicación está en ejecución, busca aproximadamente dos veces por segundo dos pequeños archivos de notas en su propia carpeta `Settings`: `quit.txt`, dejado por [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de actualizar, desinstalar o cerrar la aplicación, o por una segunda copia de esta aplicación cuando eliges **Forzar cierre** (la copia abierta entonces se cierra de la forma normal), y `raise.txt`, dejado por aGoldenHub cuando haces clic en la aplicación allí mientras ya está abierta (pasa al frente). La aplicación elimina la nota y no lee nada de ella; también elimina una nota residual al iniciar. Nada se envía a internet.

Los archivos convertidos en C:\Users\<you>\aGolden\aGoldenConverter\Files (Linux: ~/aGolden/aGoldenConverter/Files; o la carpeta que elijas); mientras convierte, una carpeta temporal propia, eliminada cuando el archivo termina; la configuración de LibreOffice para la aplicación, y las herramientas que elijas con Elegir archivo…, en su carpeta `Settings`; pandoc, si lo obtienes, en la carpeta de la aplicación; las descargas de herramientas en una carpeta .downloads dentro de la carpeta compartida de herramientas de aGolden (vacía después de cada una).

## ffmpeg

La aplicación utiliza **ffmpeg** para vídeos, sonido y muchas imágenes, pero no lo incluye: lo obtienes tú mismo, de sus creadores, bajo su propia
licencia (la GNU GPL).

- **Windows:** **Configuración → Herramientas → Obtenerlo**. Solo cuando lo presionas, y después de indicar qué archivo, su tamaño y de
  dónde, descarga la compilación estable más reciente de ffmpeg de [compilaciones de FFmpeg de BtbN](https://github.com/BtbN/FFmpeg-Builds)
  (GitHub; esa página muestra cómo se realiza cada compilación y de qué fuentes), la verifica contra el SHA-256 que
  GitHub proporciona para ese archivo y descomprime `ffmpeg.exe` y `ffprobe.exe` (con la licencia de la compilación) en la propia
  carpeta de la aplicación. No se instala nada en Windows. La descompresión utiliza el propio `tar.exe` de Windows
  (en `System32`); si eso falla, se intenta `Expand-Archive` de Windows
  PowerShell. Ambos forman parte de Windows, se ejecutan en segundo plano y no se envía nada más por
  internet. Si ninguno funciona, el mensaje indica qué respondió cada uno y dónde se guarda el archivo descargado, para que
  puedas descomprimirlo tú mismo y usar **Elegir un archivo…** (ese mensaje está solo en inglés por ahora).
- El ffmpeg de **Obtenerlo** se guarda en una carpeta, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Otras aplicaciones aGolden usan la misma carpeta, por lo que el ffmpeg que obtuviste en una de ellas es encontrado por las otras: obténlo una vez. Se busca primero ahí, luego en el archivo que elegiste, en las carpetas de instalación habituales y en PATH.
- **¿Ya tienes ffmpeg?** La aplicación también lo encuentra en sus carpetas de instalación habituales, en las carpetas de winget, Chocolatey y
  Scoop, y en tu PATH. O presiona **Elegir un archivo…** (Configuración → Herramientas) para apuntar a tu copia (recordado solo en este
  dispositivo; **Olvidar mi elección** lo deshace). Nunca busca en las carpetas propias de otras aplicaciones.
- **Linux:** instálalo con el gestor de paquetes de tu sistema (por ejemplo `sudo apt install ffmpeg`).

Hasta que ffmpeg esté ahí, la aplicación lo indica.

Las otras herramientas (LibreOffice, pandoc, Calibre, Ghostscript, ImageMagick, 7-Zip) no forman parte de la aplicación: las instalas
tú mismo, de sus propios creadores, bajo sus propias licencias.

## Ventanas emergentes y ventanas de comandos

Cada pregunta y mensaje es una ventana emergente propia de la aplicación, con su propio aspecto. Una ventana de comandos solo aparece en dos casos, y una ventana emergente dentro de la aplicación lo indica primero, junto con lo que hace: mientras se instala una actualización (**Actualizar a v…**, **Forzar actualización** o **Instalar de inmediato al presionar Buscar actualizaciones**: el propio símbolo del sistema de Windows espera a que la aplicación se cierre, coloca la nueva versión en lugar del antiguo .exe, vuelve a abrir la aplicación y se cierra a sí misma), y para **Restablecer la aplicación** / **Desinstalar** en la Zona de peligro (termina la tarea una vez que la aplicación se ha cerrado).

**Forzar cierre** (se ofrece cuando se abre una segunda copia mientras ya hay una abierta): si la copia abierta se ejecuta como administrador y Windows se niega a cerrarla, una ventana emergente lo indica y pregunta primero. Solo después de **Sí**, la aplicación inicia Windows PowerShell una vez, sin ventana, para solicitar a Windows permisos de administrador (Windows muestra su propia pregunta) y cerrar esa copia; no se ejecuta nada más. **No** deja todo tal como está.

La pregunta **¿Salir …?** (se muestra cuando **Preguntar antes de salir** está activado) tiene una casilla **No volver a preguntar**: marcarla y presionar **Salir** desactiva **Preguntar antes de salir**, y Ajustes lo vuelve a activar. Ninguna otra ventana emergente tiene una casilla así; la Zona de peligro y cualquier cosa que mueva o elimine archivos pregunta cada vez.

## Compruébalo tú mismo

- **El código:** todo lo que ejecuta la app está en este repositorio (`desktop/` y `web/`).
- **Construido por GitHub:** cada versión se genera mediante GitHub Actions a partir de este código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), en las propias máquinas de GitHub (Windows y Linux); nada se sube manualmente. Cada versión indica el commit y enlaza a la compilación exacta.
- **Atestaciones firmadas:** GitHub firma un registro de qué compilación generó cada archivo. Con la [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenConverter.exe -R SirGoldenTaco/agoldenconverter-public
  gh attestation verify aGoldenConverter.AppImage -R SirGoldenTaco/agoldenconverter-public
  ```

- **SHA-256 and VirusTotal:** cada versión incluye el SHA-256 de cada archivo y un enlace a su análisis en VirusTotal (aproximadamente 70 motores antivirus).
- **Sin servidor de registros:** la aplicación no tiene ninguna dirección a la que enviar registros o informes.
- **Compílalo tú mismo:** haz un fork del repositorio y ejecuta el flujo de trabajo *Build apps*, o en tu PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Eliminarlo

> ⚠️ **Reset the app** and **Uninstall** no se pueden deshacer: eliminan su configuración, tus claves de IA, su registro de errores y las herramientas a las que lo dirigiste con Choose a file… **Los archivos que guardaste permanecen** a menos que marques la casilla de abajo, y también permanecen las copias de Backup (`Backups`, y los lugares que elegiste): elimínalos tú mismo si quieres que desaparezcan.

**Desde la app:** Settings → **Danger zone** (rojo oscuro, plegado hasta que lo abras). Presiona un botón 3 veces, luego la app
pregunta una vez más y muestra exactamente lo que se va y lo que se queda; no sucede nada a menos que digas Yes.

- **Reset the app** vacía su carpeta `Settings` y vuelve a abrirla.
- **Uninstall** elimina sus carpetas `Settings` y `bin`, sus accesos directos y el inicio con Windows (Linux: al iniciar sesión), luego te indica
  dónde está el .exe (se elimina también solo cuando está dentro de la carpeta de la app; de lo contrario, elimínalo tú mismo).
  **Los archivos convertidos permanecen**, a menos que marques **Also delete my saved files (N files, X MB)** (desmarcado inicialmente). Una carpeta que
  elegiste tú mismo siempre permanece. La carpeta de la app se elimina solo si no queda nada en ella.

**Manualmente:**

**Windows:** Ciérrala (también desde la bandeja) y elimina `aGoldenConverter.exe` donde lo hayas puesto, luego `C:\Users\<you>\aGolden\aGoldenConverter`
(su carpeta `Files` contiene lo que guardaste: consérvala si la quieres). Si activaste *Start with Windows*, desactívalo primero. Las herramientas que obtuviste con *Get it* están en `%LOCALAPPDATA%\aGolden tools` (otras apps de aGolden las usan también: elimínalas solo si ninguna las necesita).

**Linux:** Ciérrala (también desde la bandeja) y elimina `aGoldenConverter.AppImage`, luego `~/aGolden/aGoldenConverter`. Si activaste *Start when I sign in*,
desactívalo primero (o elimina su archivo en `~/.config/autostart`). Una clave guardada en tu keyring del sistema permanece allí hasta que la elimines
con la app de keyring de tu escritorio. Las herramientas están en `~/.local/share/aGolden tools`.

## Qué ha cambiado

Ver [CHANGELOG.md](CHANGELOG.md).

## Licencia

MIT, ver [LICENSE](LICENSE). Las herramientas gratuitas que utiliza tienen sus propias licencias (ver arriba). Un proyecto de aficionado, proporcionado tal cual, sin garantía.
