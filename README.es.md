<!-- source-sha256: 3ca944a221a47b1def690e9fc2aefd6f76af83c44c8ae5cd0d753c5520e40173 -->
> Esta página se tradujo automáticamente y puede contener errores. La página en inglés es la referencia: [README.md](README.md).

# aGoldenConverter

Convierte un archivo de un tipo a otro, en tu propio ordenador. Para Windows y Linux.

Elige (o arrastra) uno o varios archivos, selecciona a qué debe convertirse cada uno y pulsa **Convertir**. Los resultados se guardan en la carpeta Archivos de la aplicación, C:\Users\<you>\aGolden\aGoldenConverter\Files (o la carpeta que elijas en Configuración). Nada se sube a ninguna parte.

| Tipo | Desde | A | Necesita |
|---|---|---|---|
| Vídeo | MP4, MKV, WebM, MOV, AVI, WMV, FLV, TS, 3GP… | MP4, MKV, WebM, MOV, AVI, GIF, o solo el sonido | ffmpeg |
| Audio | MP3, FLAC, WAV, AAC, M4A, OGG, Opus, WMA, AIFF… | MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF | ffmpeg |
| Imágenes | JPG, PNG, WebP, AVIF, HEIC, GIF, BMP, TIFF, ICO, SVG, PSD… | JPG, PNG, WebP, AVIF, GIF, BMP, TIFF, ICO, PDF | ImageMagick (ffmpeg hace los más comunes sin él) |
| Documentos | DOCX, DOC, ODT, RTF, TXT, Markdown, HTML… | PDF, DOCX, DOC, ODT, RTF, TXT, HTML, Markdown, EPUB, AZW3, MOBI | LibreOffice, pandoc (Kindle: también Calibre) |
| PDF | PDF | PDF más pequeño, DOCX, ODT, RTF, TXT, imágenes de página, EPUB, AZW3, MOBI | Ghostscript, Calibre, LibreOffice |
| Hojas de cálculo | XLSX, XLS, ODS, CSV, TSV, JSON | XLSX, XLS, ODS, CSV, TSV, JSON, PDF, HTML | LibreOffice (CSV, TSV y JSON entre sí: nada) |
| Presentaciones | PPTX, PPT, ODP… | PDF, PPTX, PPT, ODP, imágenes de diapositivas | LibreOffice (imágenes de diapositivas: también Ghostscript) |
| Libros electrónicos | EPUB, MOBI, AZW3, FB2, LIT, PDB, CBZ… | EPUB, AZW3, MOBI, PDF, DOCX, TXT, FB2, RTF | Calibre |
| Archivos | ZIP, 7Z, RAR, TAR, TAR.GZ, GZ, BZ2, XZ, CAB, ISO | ZIP, 7Z, TAR, TAR.GZ | 7-Zip |

La aplicación solo ofrece conversiones que tienen sentido para cada archivo. Uno cuyo programa no esté en tu ordenador muestra "(no instalado)".

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 y 繁體中文. Todos excepto el inglés fueron traducidos con un modelo de IA local y luego
revisados: algunas líneas pueden permanecer en inglés o sonar un poco rígidas. Las correcciones son bienvenidas (abre un issue).

La app se abre en el idioma de tu dispositivo si lo tiene, en inglés en caso contrario. **Settings → Language** lo cambia en
cualquier momento: un menú que puedes plegar, con una caja de búsqueda, cada idioma escrito en su propio nombre. Cada texto está en la propia app
(`web/lang/`): nada se traduce en línea y nada se descarga.

## Agradecimientos especiales

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): cerebro humano, pruebas e ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cerebro humano, pruebas e ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cerebro humano, pruebas e ideas
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cerebro humano, pruebas e ideas

## Vista previa

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/converter-convert-dark.png"><img src="docs/screenshots/converter-convert-dark.png" width="420" alt="Convert"></a><br><b>Convert</b></td><td align="center" valign="top"><a href="docs/screenshots/converter-settings-dark.png"><img src="docs/screenshots/converter-settings-dark.png" width="420" alt="Configuración (todo desactivado, rutas inventadas)"></a><br><b>Configuración (todo desactivado, rutas inventadas)</b></td></tr>
</table>

<sub>Las capturas de pantalla son la propia interfaz de la app creada a partir de este código (la pequeña etiqueta *Web* junto a su nombre es el modo de vista previa en el que se tomaron). Las rutas mostradas son inventadas (`C:\Users\You\…`).</sub>

## Primer inicio

La primera vez que lo abras (y una vez después de una actualización), un breve **Asistente de configuración inicial** te guiará a través de cada configuración, una pantalla a la vez. Nada cambia a menos que lo modifiques; **Omitir el asistente de configuración inicial** deja todo como está, y Configuración → Asistente de configuración inicial → **Ejecutar el asistente de configuración inicial de nuevo** lo muestra nuevamente. **Preguntar antes de salir** (Configuración, desactivado) hace que el botón de cerrar y salir pregunte primero.

## Las herramientas

**Settings → Tools** muestra cada herramienta gratuita, si se encuentra en tu ordenador y para qué sirve.

- **Windows:** una herramienta que no se encuentra tiene un botón **Obtenerlo**. Solo cuando lo pulsas, y solo después de decirte qué archivo, de qué tamaño y desde dónde, descarga el archivo oficial de esa herramienta: ffmpeg desde [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds), pandoc, 7-Zip, Ghostscript, ImageMagick y Calibre desde sus propias publicaciones en GitHub, y LibreOffice desde el servidor de descargas de The Document Foundation (download.documentfoundation.org). Primero se comprueba el archivo: con el SHA-256 que GitHub da para él o (LibreOffice) con su firma de The Document Foundation. Después se abre su propio instalador (ffmpeg y pandoc, en cambio, se descomprimen en la carpeta compartida de herramientas de aGolden, ver más abajo). Las descargas van a una carpeta .downloads dentro de la carpeta compartida de herramientas de aGolden, que se vacía después de cada una.
- Las herramientas que consigues con **Obtenerlo** se guardan en una sola carpeta, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Las demás apps aGolden usan la misma carpeta, así que una herramienta conseguida en una de ellas la encuentran las otras: consíguela una sola vez. Se busca primero ahí, luego en el archivo que elegiste, las carpetas de instalación habituales y el PATH.
- **Linux:** la lista muestra el comando que instala una herramienta que falta (por ejemplo `sudo apt install libreoffice`).
- Cada herramienta tiene también un botón **Su sitio web**.
- ¿Ya tienes una herramienta en otro lugar? La app también la encuentra en sus carpetas de instalación habituales (la versión más reciente primero), en las carpetas de winget, Chocolatey y Scoop, y en tu PATH. O pulsa **Elegir archivo…** para indicar tu copia (se recuerda solo en este dispositivo; **Olvidar mi elección** lo deshace). Nunca busca en las carpetas propias de otras apps. Un archivo cuya herramienta falta lo dice en su tarjeta (por ejemplo "Needs Calibre: Settings → Tools").

## Install

Descarga el archivo más reciente desde [Releases](https://github.com/SirGoldenTaco/agoldenconverter-public/releases):

- **Windows:** `aGoldenConverter.exe` (no requiere instalación).
- **Linux:** `aGoldenConverter.AppImage`: permite que se ejecute como un programa (`chmod +x`), luego inícialo.

**Nada está activado al principio.** Cada interruptor en Configuración comienza desactivado. La aplicación solo comprueba si hay actualizaciones cuando se lo pides (Configuración → Buscar actualizaciones), o cada vez que se abre si activas esa opción. Una nueva versión que encuentre solo se instala cuando presionas Actualizar, a menos que actives **Instalar inmediatamente cuando presione Buscar actualizaciones** (Configuración → Actualizaciones, desactivado al principio).

El .exe y el AppImage se ejecutan desde cualquier carpeta donde los pongas, y puedes moverlos en cualquier momento: lo que la aplicación guarda está en su propia carpeta (ver [Where it keeps things](#where-it-keeps-things)), nunca junto a ella.

## Lo que envía a través de internet

Por sí solo: nada. Nada se carga de internet cuando se abre (el corrector ortográfico está desactivado). Tus archivos se
convierten en tu computadora y nunca la abandonan.

- **Obtenerlo** (Windows, solo cuando lo presionas y dices que sí): solicita a la página de lanzamientos de esa herramienta (api.github.com, o
  download.documentfoundation.org para LibreOffice) la versión más reciente, y luego descarga ese archivo.
- **✨ Di lo que quieres** (opcional, desactivado: Configuración → Claude, con tu propia clave API de Claude): tus palabras, y el nombre, tamaño, tipo y a qué puede convertirse cada archivo, se envían a la API de Anthropic con tu clave. Nunca los archivos en sí. Tú pagas a
  Anthropic por ello.
- **La IA permanece fuera de la vista hasta que la quieras.** Configuración → **Mostrar funciones de IA** comienza desactivado: hasta que lo actives, nada relacionado con la IA se muestra en ningún lugar de la aplicación, cada configuración de IA está desactivada y nunca se envía nada a una IA.
- **Buscar actualizaciones:** solicita a la página de Lanzamientos de este repositorio la versión más reciente.
- **Su sitio web:** abre el sitio web de la herramienta en tu navegador, solo cuando hagas clic en él.
- **La tarjeta y la barra de aGoldenHub** (Configuración → aGoldenHub): la tarjeta muestra una de las otras aplicaciones públicas de aGolden, con un enlace a
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostrar la barra de aGoldenHub en la parte inferior de la aplicación** (desactivada al principio) agrega una barra que recorre todas ellas. Ambos son
  simples enlaces: nada se carga ni se envía hasta que hagas clic en uno.

## Dónde guarda las cosas

- **Windows:** todo lo que guarda la app está en una carpeta de tu propia cuenta de Windows, `C:\Users\<you>\aGolden\aGoldenConverter`:
  `Settings` (su configuración, la configuración de LibreOffice para la app, dónde están las herramientas que elegiste, tu clave API de Claude si añades una), `Files` (tus archivos convertidos, a menos que elijas otra carpeta) y, si la app necesita un programa auxiliar, `bin` (comprobada con su
  SHA-256 antes de cada inicio; nada se ejecuta desde una carpeta temporal). Solo tu cuenta puede abrirla, así que cada cuenta
  en un PC compartido tiene la suya propia.
- **Linux:** lo mismo, en `~/aGolden/aGoldenConverter`.
- **El .exe (o AppImage) puede estar en cualquier carpeta** y puedes moverlo en cualquier momento: nada depende de dónde esté. Nunca
  se mueve por sí solo.
- **Migrando desde una versión anterior:** su configuración se mueve aquí una vez desde `%APPDATA%\aGoldenConverter` (Linux `~/.config/aGoldenConverter`);
  la carpeta antigua se elimina solo después de que se compruebe la copia. Una carpeta de archivos que usaba una versión anterior y que aún contiene
  archivos sigue siendo utilizada (nada se mueve por sí solo).
- **Las claves (tu clave API de Claude) se guardan encriptadas:** en Windows con la propia protección de Windows para tu cuenta (DPAPI), en Linux en el
  anillo de claves del sistema (sin anillo de claves: solo mientras se ejecuta la app, por lo que tendrás que volver a introducirla la próxima vez).
  Una clave de una versión anterior que se guardaba en texto plano se encripta la primera vez que se lee.

**Settings → Change…** elige otra carpeta; **Use the default** vuelve a la predeterminada. Cuando la cambias, la app pregunta si quieres mover lo que ya está guardado: nada se mueve de una carpeta que hayas elegido (solo de su propia carpeta Files); cualquier otra cosa en esa carpeta permanece, y si no hay nada propio, no se pregunta nada. Settings → **This app's folder** → **Open** muestra dónde está la propia app.

## Lo que escribe en tu computadora

Mientras la app se ejecuta, busca aproximadamente dos veces por segundo dos pequeños archivos de nota en su propia carpeta `Settings`: `quit.txt`, dejado por [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de actualizar, desinstalar o cerrar la app, o por una segunda copia de esta app cuando eliges su **Cerrar forzadamente** (la copia abierta entonces se cierra de forma normal), y `raise.txt`, dejado por aGoldenHub cuando haces clic en la app allí mientras ya está abierta (se abre en primer plano). La app borra la nota y no lee nada de ella; también borra uno sobrante cuando se inicia. Nada se envía en línea.

Los archivos convertidos en C:\Users\<you>\aGolden\aGoldenConverter\Files (Linux: ~/aGolden/aGoldenConverter/Files; o la carpeta que hayas elegido); mientras convierte, una carpeta temporal propia, borrada cuando el archivo está listo; la configuración de LibreOffice para la app, y las herramientas que elegiste con Elegir un archivo…, en su carpeta `Settings`; pandoc, si lo obtienes, en la carpeta de la app; descargas de herramientas en una carpeta .downloads dentro de la carpeta de herramientas aGolden compartida (vaciada después de cada una).

## ffmpeg

La app usa **ffmpeg** para vídeos, sonido y muchas imágenes, pero no lo incluye: lo obtienes tú mismo, de sus creadores, bajo su propia
licencia (la GNU GPL).

- **Windows:** **Configuración → Herramientas → Obtenerlo**. Solo cuando pulses este botón, y después de indicar el archivo, su tamaño y de
  dónde, descarga la última versión estable de ffmpeg desde [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)
  (GitHub; esa página muestra cómo se crea cada versión y de qué fuentes), lo verifica con el SHA-256 que GitHub
  proporciona para ese archivo, y extrae `ffmpeg.exe` y `ffprobe.exe` (con la licencia de la versión) en la propia
  carpeta de la app. Nada se instala en Windows. La extracción usa `tar.exe` de Windows (en `System32`); si falla, se prueba
  `Expand-Archive` de Windows PowerShell. Ambos forman parte de Windows, se ejecutan ocultos y no se envía nada más a
  internet. Si ninguno funciona, el mensaje indica lo que respondió cada uno y dónde se guarda el archivo descargado, para
  que puedas extraerlo tú mismo y usar **Seleccionar archivo…** (ese mensaje está solo en inglés por ahora).
- ffmpeg de **Obtenerlo** se guarda en una carpeta, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Otras apps de aGolden usan la misma carpeta, así que ffmpeg que obtuviste en una de ellas es encontrado por las otras: obténlo una vez. Se busca primero en esta carpeta, luego en el archivo que elegiste, las carpetas de instalación habituales y PATH.
- **¿Ya tienes ffmpeg?** La app también lo encuentra en sus carpetas de instalación habituales, en las carpetas de winget, Chocolatey y
  Scoop, y en tu PATH. O pulsa **Seleccionar archivo…** (Configuración → Herramientas) para apuntar a tu copia (recordado solo en este
  dispositivo; **Olvidar mi elección** lo deshace). Nunca busca en las carpetas propias de otras apps.
- **Linux:** instálalo con el gestor de paquetes de tu sistema (por ejemplo `sudo apt install ffmpeg`).

Hasta que ffmpeg esté ahí, la app te lo indica.

Las otras herramientas (LibreOffice, pandoc, Calibre, Ghostscript, ImageMagick, 7-Zip) no forman parte de la app: las instalas
tú mismo, de sus propios creadores, bajo sus propias licencias.

## Ventanas emergentes y ventanas de comando

Cada pregunta y mensaje es una ventana emergente propia de la app, con su propia apariencia. Una ventana de comando solo aparece en dos casos, y una ventana emergente dentro de la app lo indica primero, junto con lo que hace: durante la instalación de una actualización (**Actualizar a v…**, **Forzar actualización** o **Instalar inmediatamente al pulsar Buscar actualizaciones**: el símbolo del sistema de Windows espera a que la app se cierre, coloca la nueva versión en lugar del .exe antiguo, abre la app de nuevo y se cierra), y para **Restablecer la app** / **Desinstalar** en la Zona de peligro (termina el trabajo una vez que la app se ha cerrado).

**Cerrar forzadamente** (ofrecido al abrir una segunda copia mientras una ya está abierta): si la copia abierta se ejecuta como administrador y Windows se niega a cerrarla, aparece una ventana emergente que lo indica y pregunta primero. Solo después de **Sí** la app inicia Windows PowerShell una vez, sin ventana, para pedir a Windows derechos de administrador (Windows muestra su propia pregunta) y cerrar esa copia; no se ejecuta nada más. **No** deja todo como está.

La pregunta **¿Salir…?** (mostrada cuando **Preguntar antes de salir** está activada) tiene una casilla **No volver a preguntar**: marcarla y pulsar **Salir** desactiva **Preguntar antes de salir**, y Configuración la vuelve a activar. Ninguna otra ventana emergente tiene dicha casilla; la Zona de peligro y cualquier cosa que mueva o elimine archivos pregunta cada vez.

## Comprobarlo por ti mismo

- **El código:** todo el código que ejecuta la app está en este repositorio (`desktop/` y `web/`).
- **Construido por GitHub:** cada lanzamiento se crea con GitHub Actions a partir de este código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), en las propias máquinas de GitHub (Windows y Linux); nada se sube manualmente. Cada lanzamiento nombra el commit y enlaza al build exacto.
- **Atestaciones firmadas:** GitHub firma un registro de qué build creó cada archivo. Con el [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenConverter.exe -R SirGoldenTaco/agoldenconverter-public
  gh attestation verify aGoldenConverter.AppImage -R SirGoldenTaco/agoldenconverter-public
  ```

- **SHA-256 y VirusTotal:** cada lanzamiento lista el SHA-256 de cada archivo y enlaza a su escaneo en VirusTotal (aproximadamente 70 motores antivirus).
- **Sin servidor de registro:** la aplicación no tiene ninguna dirección a la que enviar registros o informes.
- **Compílalo tú mismo:** bifurca el repositorio y ejecuta el flujo de trabajo *Build apps*, o en tu PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Eliminándolo

> ⚠️ **Restablecer la app** y **Desinstalar** no se pueden deshacer: borran su configuración, tu clave API de Claude y las herramientas que le indicaste con Elegir archivo… **Los archivos que guardaste permanecen** a menos que marques la casilla de abajo.

**Desde la app:** Configuración → **Zona de peligro** (rojo oscuro, plegada hasta que la abras). Pulsa un botón 3 veces, luego la app
pregunta una vez más y muestra exactamente qué se va y qué permanece; nada ocurre a menos que digas Sí.

- **Restablecer la app** vacía su carpeta `Settings` y la abre de nuevo.
- **Desinstalar** elimina sus carpetas `Settings` y `bin`, sus accesos directos y al inicio con Windows (Linux: al iniciar sesión), luego te
  indica dónde está el .exe (también se elimina solo si está dentro de la carpeta de la app; de lo contrario, bórralo tú mismo).
  **Los archivos convertidos permanecen**, a menos que marques **También eliminar mis archivos guardados (N archivos, X MB)** (desmarcada por defecto). Una carpeta que
  elegiste tú siempre permanece. La carpeta de la app solo se elimina si no queda nada en ella.

**Manualmente:**

**Windows:** Cierra la app (también desde la bandeja del sistema) y elimina `aGoldenConverter.exe` donde lo hayas puesto, luego `C:\Users\<you>\aGolden\aGoldenConverter`
(su carpeta `Files` contiene lo que guardaste: consérvala si la quieres). Si activaste *Iniciar con Windows*, desactívala primero. Las herramientas que obtuviste con *Obtenerlo* están en `%LOCALAPPDATA%\aGolden tools` (otras apps de aGolden también las usan: elimínala solo si ninguna las necesita).

**Linux:** Cierra la app (también desde la bandeja del sistema) y elimina `aGoldenConverter.AppImage`, luego `~/aGolden/aGoldenConverter`. Si activaste *Iniciar al iniciar sesión*,
desactívala primero (o elimina su archivo en `~/.config/autostart`). Una clave guardada en tu llavero del sistema permanece allí hasta que la elimines
con la app de llavero de tu escritorio. Las herramientas están en `~/.local/share/aGolden tools`.

## Qué ha cambiado

See [CHANGELOG.md](CHANGELOG.md).

## Licencia

MIT, ver [LICENSE](LICENSE). Las herramientas gratuitas que utiliza tienen sus propias licencias (ver arriba). Un proyecto personal, proporcionado tal cual, sin garantía.
