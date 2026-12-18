<!-- source-sha256: 917d02709084124545f97f16140956c352e169a9227e63de651803649410a14c -->
> Bu sayfa makine çevirisidir ve hatalar içerebilir. Esas alınan sayfa İngilizce olandır: [README.md](README.md).

# aGoldenConverter

Bir türdeki dosyayı kendi bilgisayarınızda başka bir türe dönüştürür. Windows ve Linux için.

Bir veya birden fazla dosya seçin (veya sürükleyip bırakın), her birinin neye dönüşeceğini belirleyin ve **Dönüştür** düğmesine basın. Sonuçlar uygulamanın Dosyalar klasörüne, C:\Users\<you>\aGolden\aGoldenConverter\Files (veya Ayarlar'da seçtiğiniz klasöre) kaydedilir. Hiçbir şey hiçbir yere yüklenmez.

Dönüştürme ekranı, seçeneklerin yanında tek bir listedir. Her dosya bir satırdır: adı, boyutu, neye dönüşeceği, nasıl yapılacağı (örneğin "kalite 85, en fazla 1920 px") ve durumu; satırda kendi düğmeleriyle (Dönüştür, İptal, Aç, Klasörde Göster, Tekrar); listenin altındaki boş alan bırakma alanıdır. **Tümü için ön ayarlar** seçenekleri tek basışta ayarlar (En iyi eşleşme, Discord için 10 MB altı, E-posta için 25 MB altı, Web için küçük, Kaliteyi koru); seçenekler sağda **İnce ayar** altında açık kalır ve Dönüştür'e basana kadar hiçbir şey başlamaz.

| Tür | Kaynak | Hedef | Gereksinim |
|---|---|---|---|
| Video | MP4, MKV, WebM, MOV, AVI, WMV, FLV, TS, 3GP… | MP4, MKV, WebM, MOV, AVI, GIF, veya sadece ses | ffmpeg |
| Ses | MP3, FLAC, WAV, AAC, M4A, OGG, Opus, WMA, AIFF… | MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF | ffmpeg |
| Görseller | JPG, PNG, WebP, AVIF, HEIC, GIF, BMP, TIFF, ICO, SVG, PSD… | JPG, PNG, WebP, AVIF, GIF, BMP, TIFF, ICO, PDF | ImageMagick (ffmpeg yaygın olanları olmadan da yapar) |
| Belgeler | DOCX, DOC, ODT, RTF, TXT, Markdown, HTML… | PDF, DOCX, DOC, ODT, RTF, TXT, HTML, Markdown, EPUB, AZW3, MOBI | LibreOffice, pandoc (Kindle: ayrıca Calibre) |
| PDF | PDF | daha küçük PDF, DOCX, ODT, RTF, TXT, sayfa görselleri, EPUB, AZW3, MOBI | Ghostscript, Calibre, LibreOffice |
| Hesap tabloları | XLSX, XLS, ODS, CSV, TSV, JSON | XLSX, XLS, ODS, CSV, TSV, JSON, PDF, HTML | LibreOffice (CSV, TSV ve JSON arası: hiçbir şey) |
| Sunumlar | PPTX, PPT, ODP… | PDF, PPTX, PPT, ODP, slayt görselleri | LibreOffice (slayt görselleri: ayrıca Ghostscript) |
| E-kitaplar | EPUB, MOBI, AZW3, FB2, LIT, PDB, CBZ… | EPUB, AZW3, MOBI, PDF, DOCX, TXT, FB2, RTF | Calibre |
| Arşivler | ZIP, 7Z, RAR, TAR, TAR.GZ, GZ, BZ2, XZ, CAB, ISO | ZIP, 7Z, TAR, TAR.GZ | 7-Zip |

Uygulama, her dosya için mantıklı olan dönüşümleri sunar. Aracı bilgisayarınızda bulunmayan dosyalar "(kurulu değil)" olarak gösterilir.

- **İnternet kapalı başlar.** Ayarlar → Yapay Zeka/İnternet → **İnternet**, uygulamayı ilk açtığınızda kapalıdır: **Al** (Ayarlar → Araçlar) onu açana kadar hiçbir şey indirmez. Tekrar kapatıldığında, durdurduğu her şey önce listelenir. Onunla durdurulmayanlar: *Güncellemeleri kontrol et* (Güncellemeler altındaki kendi anahtarları).
- **Yapay Zeka Kapalı olarak başlar.** Ayarlar → Yapay Zeka/İnternet → **Kim yanıtlıyor ✨**, **Kapalı** olarak başlar: ✨ kutusu görünmez ve hiçbir şey bir yapay zekaya gönderilmez. Seçenekler: **Claude** (kendi Claude API anahtarınız), **OpenRouter** (kendi OpenRouter anahtarınız; ücretsiz veya ücretli modeller), **Diğer hizmet** (girdiğiniz herhangi bir OpenAI uyumlu adres ve anahtar) ve **Bu bilgisayarda (Ollama)** (bu bilgisayarda bir model: hiçbir şey dışarı çıkmaz). İnternet kapalıyken yalnızca Ollama yanıtlayabilir.
- **Yedekleme (isteğe bağlı, kapalı):** Ayarlar'ın yanındaki kayıt simgesi. Uygulamanın ayarlarının bir kopyası (anahtarlarınız yalnızca şifreyle kilitli bir kopyada) seçtiğiniz yerlere gider: **bir klasör** (OneDrive, Google Drive veya Dropbox klasörleri de işe yarar), **bir USB anahtar** (takıldığında kopyalanır) veya **WebDAV / Nextcloud** (girdiğiniz bir adres; yalnızca İnternet açıkken). **Her değişiklikte**, **Günde bir kez** veya **Yalnızca ben bastığımda**; her yere son 10 kopya saklanır ve her kopya ayrıca `C:\Users\<you>\aGolden\aGoldenConverter\Backups` içinde de saklanır. **Şifreyle kilitle**: kopya şifrelenir (AES-256-GCM, şifrenizden scrypt ile oluşturulan bir anahtarla); şifre kurtarılamaz. **Karşılaştır** bir kopyanın neyi değiştireceğini gösterir ve **Geri getir** onu geri yükler (şu anki durumun bir kopyası önce yapılır). Her kopya, cihazı uydurma bir etiketle (örneğin *PC 4F2A*) adlandırır, asla bilgisayarınızın adını kullanmaz.
- **Ayarlar → Kayıtlar:** uygulama, kendi hatalarının kısa bir listesini yalnızca bu bilgisayarda tutar (`Settings\logs\errors.txt`, en fazla 512 KB, bir eski dosya saklanır; Sıfırla onu boşaltır). Hiçbir şey gönderilmez. **Kayıtlarımı dışa aktar** önce kişisel ayrıntıları (kullanıcı adınız, bu bilgisayarın adı, ana dizininiz, e-posta ve internet adresleri, anahtarlar) çıkararak bir kopya kaydeder ve kaydetmeden önce onu gösterir.
- **Geniş pencerede ayarlar:** her grup bir karttır, 2 veya 3 sütunda, üstte tek bir arama (yakın eşleşmeleri de bulur) ve altta boyunca Güncellemeler ve Tehlike bölgesi. **Uygulamanın yeri**, .exe'yi (AppImage) **Göster** ve **Taşı…** ile gösterir.
- **Dokunmatik ekranlar:** sekmeler arasında geçiş yapmak için sola veya sağa kaydırın. Bir resim önizlemesi, üzerine bastığınızda daha büyük açılır.

## Diller

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 dil: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 ve 繁體中文. İngilizce dışındaki tüm diller yerel bir yapay zeka modeliyle çevrildikten sonra
kontrol edildi: birkaç satır İngilizce kalabilir veya biraz sert okunabilir. Düzeltmeler memnuniyetle karşılanır (bir sorun açın).

Uygulama, cihazınızın diline sahipse o dilde, yoksa İngilizce olarak açılır. **Ayarlar → Dil** seçeneği bunu her zaman değiştirir: katlanabilir bir menü, bir arama kutusu ve her dil kendi adıyla yazılmış. Tüm metinler uygulamanın kendisinde (`web/lang/`): çevrimiçi olarak hiçbir şey çevrilmez ve hiçbir şey indirilmez.

## Özel teşekkürler

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): insan beyni, test ve fikirler
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): insan beyni, test ve fikirler
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): insan beyni, test ve fikirler
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): insan beyni, test ve fikirler

## Önizleme

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/converter-convert-dark.png"><img src="docs/screenshots/converter-convert-dark.png" width="420" alt="Dönüştür"></a><br><b>Dönüştür</b></td><td align="center" valign="top"><a href="docs/screenshots/converter-settings-dark.png"><img src="docs/screenshots/converter-settings-dark.png" width="420" alt="Ayarlar (hepsi kapalı, uydurma yollar)"></a><br><b>Ayarlar (hepsi kapalı, uydurma yollar)</b></td></tr>
</table>

<sub>Ekran görüntüleri, bu kodla oluşturulan uygulamanın kendi arayüzüdür (adının yanındaki küçük *Web* etiketi, görüntülerin alındığı önizleme modudur). Gösterilen yollar uydurmadır (`C:\Users\You\…`).</sub>

## İlk açılış

İlk açtığınızda (ve bir güncellemeden sonra bir kez), kısa bir **Başlangıç kurulumu** her ayarı tek tek, ekrandan ekrana geçirir. Değiştirmedikçe hiçbir şey değişmez; **Başlangıç kurulumunu atla** her şeyi olduğu gibi bırakır ve Ayarlar → Başlangıç kurulumu → **Başlangıç kurulumunu tekrar çalıştır** bunu tekrar gösterir. **Çıkış yapmadan önce sor** (Ayarlar, kapalı) X ve Çıkış tuşlarının önce sormasını sağlar.

## Araçlar

**Ayarlar → Araçlar**, her ücretsiz aracı, bilgisayarınızda bulunup bulunmadığını ve ne işe yaradığını listeler.

- **Windows:** Bulunamayan bir aracın yanında bir **Al** düğmesi vardır. Sadece bu düğmeye bastığınızda ve hangi dosya, ne kadar büyük ve nereden olduğu belirtildikten sonra, o aracın resmi dosyası indirilir: ffmpeg [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds) adresinden; pandoc, 7-Zip, Ghostscript, ImageMagick ve Calibre kendi GitHub sürümlerinden; LibreOffice ise The Document Foundation'ın indirme sunucusundan (download.documentfoundation.org). Dosya önce kontrol edilir: GitHub'ın bunun için verdiği SHA-256 ile veya (LibreOffice için) The Document Foundation'ın imzasıyla. Ardından kendi kurucusu açılır (ffmpeg ve pandoc bunun yerine paylaşılan aGolden araçlar klasörüne çıkarılır, aşağıya bakın). İndirmeler, paylaşılan aGolden araçlar klasörünün içindeki .downloads klasörüne yapılır ve her indirmeden sonra boşaltılır.
- **Al** ile edindiğiniz araçlar tek bir klasörde tutulur: `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Diğer aGolden uygulamaları aynı klasörü kullanır, bu yüzden bunlardan birinde edindiğiniz araç diğerleri tarafından bulunur: bir kez edin. Önce bu klasöre bakılır, ardından seçtiğiniz dosyaya, olağan kurulum klasörlerine ve PATH'e.
- **Linux:** Liste, eksik bir aracı kuran komutu gösterir (örneğin `sudo apt install libreoffice`).
- Her aracın ayrıca bir **Web sitesi** düğmesi vardır.
- Bir aracın başka bir yerde zaten var mı? Uygulama, onu olağan kurulum klasörlerinde (en yeni sürüm önce), winget, Chocolatey ve Scoop klasörlerinde ve PATH'inizde de bulur. Veya kopyanıza işaret etmek için **Bir dosya seç…** düğmesine basın (sadece bu cihazda hatırlanır; **Seçimi unut** bunu geri alır). Asla diğer uygulamaların kendi klasörlerine bakmaz. Aracı eksik olan bir dosya, kartında bunu belirtir (örneğin "Calibre gerekli: Ayarlar → Araçlar").

## Kurulum

En yeni dosyayı [Sürümler](https://github.com/SirGoldenTaco/agoldenconverter-public/releases) sayfasından indirin:

- **Windows:** `aGoldenConverter.exe` (kurulum gerektirmez).
- **Linux:** `aGoldenConverter.AppImage`: program olarak çalıştırılmasına izin verin (`chmod +x`), ardından başlatın.

**Başlangıçta hiçbir şey etkinleştirilmez.** Ayarlar'daki her anahtar kapalı başlar. Uygulama, güncelleme kontrolünü yalnızca siz istediğinizde (Ayarlar → Güncellemeleri kontrol et) veya bu özelliği açtıysanız her açılışta yapar. Bulduğu yeni sürüm, **Güncellemeleri kontrol et'e bastığımda hemen yükle** seçeneğini (Ayarlar → Güncellemeler, başlangıçta kapalı) açmadığınız sürece, Yükle düğmesine bastığınızda yüklenir.

.exe ve AppImage, koyduğunuz herhangi bir klasörden çalışır ve istediğiniz zaman taşıyabilirsiniz: uygulamanın sakladığı veriler kendi klasöründedir (bkz. [Verileri nerede saklar](#where-it-keeps-things)), asla yanındaki klasörde değil.

## İnternet üzerinden ne gönderir

Kendi başına: hiçbir şey. **İnternet** (Ayarlar → Yapay Zeka/İnternet) varsayılan olarak kapalıdır: açana kadar **Get it**, WebDAV yedekleri ve çevrimiçi yapay zeka seçenekleri internete çıkmaz. Uygulama açıldığında internetten hiçbir şey yüklenmez (yazım denetimi kapalıdır). Dosyalarınız
bilgisayarınızda dönüştürülür ve asla oradan dışarı çıkmaz.

- **Get it** (Windows, İnternet açık, yalnızca siz bastığınızda ve onay verdiğinizde): o aracın sürüm sayfasına (api.github.com, veya
  LibreOffice için download.documentfoundation.org) en yeni sürümü sorar, ardından yalnızca o dosyayı indirir.
- **✨ Ne istediğinizi söyleyin** (isteğe bağlı, yapay zeka Varsayılan olarak Kapalı): kelimeleriniz ve her dosyanın adı, boyutu, türü ve neye
  dönüşebileceği, seçtiğiniz yapay zekaya gider: `api.anthropic.com` (Claude, anahtarınız), `openrouter.ai` (OpenRouter, anahtarınız),
  girdiğiniz adres (Diğer hizmet, anahtarınız) veya `127.0.0.1:11434` (bu bilgisayardaki Ollama: hiçbir şey dışarı çıkmaz). Asla
  dosyaların kendisi değil.
- **WebDAV / Nextcloud'a yedekle** (isteğe bağlı, kapalı): her kopya, girdiğiniz adrese, kullanıcı adınız ve
  şifrenizle, yalnızca İnternet açıkken gönderilir.
- **Güncellemeleri denetle:** bu depoyun Sürümler sayfasına en yeni sürümü sorar.
- **Web sitesi:** yalnızca siz tıkladığınızda aracın web sitesini tarayıcınızda açar.
- **aGoldenHub kartı ve çubuğu** (Ayarlar → aGoldenHub): kart, diğer herkese açık aGolden uygulamalarından birini,
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) bağlantısıyla gösterir; **Uygulamanın alt kısmında aGoldenHub çubuğunu göster** (başlangıçta kapalı) bunlar arasında gezinmenizi sağlayan bir çubuk ekler. İkisi de
  düz bağlantılardır: birine tıklayana kadar hiçbir şey yüklenmez veya gönderilmez.

## Verilerini nerede tutar

- **Windows:** uygulamanın sakladığı her şey, kendi Windows hesabınıza ait tek bir klasörde bulunur: `C:\Users\<you>\aGolden\aGoldenConverter`:
  `Settings` (uygulamanın ayarları, uygulamanın LibreOffice ayarları, seçtiğiniz araçların konumu, eklediğiniz yapay zeka anahtarları (varsa, şifrelenmiş) ve kendi hatalarını içeren `logs`), `Files` (dönüştürdüğünüz dosyalar, başka bir klasör seçmedikçe) ve uygulama yardımcı bir programa ihtiyaç duyuyorsa `bin` (her başlatmadan önce SHA-256 ile kontrol edilir; geçici bir klasörden hiçbir şey çalıştırılmaz). Sadece kendi hesabınız açabilir, bu nedenle paylaşılan bir PC'deki her hesabın kendine ait olanı vardır.
- **Linux:** aynı şekilde, `~/aGolden/aGoldenConverter` içinde.
- **.exe (veya AppImage) herhangi bir klasörde durabilir** ve istediğiniz zaman taşıyabilirsiniz: hiçbir şey konumuna bağlı değildir. Kendi kendine asla taşınmaz.
- **Daha önceki bir sürümden geliyorsanız:** ayarları bir kez `%APPDATA%\aGoldenConverter` (Linux `~/.config/aGoldenConverter`) buraya taşınır;
  eski klasör, kopya kontrol edilmeden kaldırılmaz. Daha önceki bir sürümün kullandığı ve hâlâ dosyalar içeren bir dosya klasörü kullanılmaya devam eder (hiçbir şey kendi kendine taşınmaz).
- **Anahtarlar ve şifreler (yapay zeka anahtarlarınız ve WebDAV ile Yedekleme şifreleri) şifrelenmiş olarak saklanır:** Windows'ta hesabınız için Windows'un kendi koruması (DPAPI) ile, Linux'ta sistem anahtarlığında (anahtarlık yoksa: yalnızca uygulama çalışırken, bu yüzden bir sonraki seferde yeniden girmeniz gerekir).
  Daha önceki bir sürümün düz metin olarak sakladığı bir anahtar, ilk okunduğunda şifrelenir.

**Ayarlar → Değiştir…** başka bir klasör seçer; **Varsayılanı kullan** geri döner. Değiştirdiğinizde, uygulama zaten kaydedilenlerin taşınmasını isteyip istemediğinizi sorar: seçtiğiniz bir klasörden hiçbir şey taşınmaz (yalnızca kendi Files klasöründen); o klasördeki diğer her şey kalır ve kendi dosyaları yoksa hiçbir şey sorulmaz. Ayarlar → **Bu uygulamanın klasörü** → **Aç**, uygulamanın kendisinin nerede olduğunu gösterir.

## Bilgisayarınıza ne yazar

Uygulama çalışırken, kendi `Settings` klasöründe iki küçük not dosyasını yaklaşık iki saniyede bir arar: [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)'ın uygulamayı güncellemesi, kaldırması veya kapatması durumunda bıraktığı `quit.txt` (veya **Force close** seçeneğini seçtiğinizde bu uygulamanın ikinci bir kopyası tarafından bırakılır; açık kopya o zaman normal yoldan kapanır) ve aGoldenHub'ın uygulama zaten açıkken orada uygulamanın üzerine tıkladığınızda bıraktığı `raise.txt` (uygulama öne gelir). Uygulama notu siler ve içinden hiçbir şey okumaz; başlangıçta kalan bir notu da siler. Hiçbir şey çevrimiçi gitmez.

C:\Users\<you>\aGolden\aGoldenConverter\Files içindeki dönüştürülmüş dosyalar (Linux: ~/aGolden/aGoldenConverter/Files; veya seçtiğiniz klasör); dönüştürme sırasında, dosya bittiğinde silinen kendi geçici klasörü; uygulamanın LibreOffice ayarları ve Choose a file… ile seçtiğiniz araçlar, `Settings` klasöründe; pandoc, eğer alırsanız, uygulamanın klasöründe; aGolden ortak araçlar klasörünün içindeki .downloads klasöründeki araç indirmeleri (her birinden sonra boşaltılır).

## ffmpeg

Uygulama, videolar, ses ve birçok resim için **ffmpeg** kullanır ancak bunu birlikte sunmaz: onu kendi üreticilerinden, kendi lisansı altında (GNU GPL) kendiniz edersiniz.

- **Windows:** **Ayarlar → Araçlar → Edin**. Yalnızca buna bastığınızda ve hangi dosya, ne kadar büyük ve nereden olduğunu söyledikten sonra, en yeni kararlı ffmpeg derlemesini [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)
  (GitHub; o sayfa her derlemenin nasıl yapıldığını ve hangi kaynaklardan geldiğini gösterir) adresinden indirir, GitHub'ın o dosya için verdiği SHA-256 ile karşılaştırır ve `ffmpeg.exe` ile `ffprobe.exe`'yi (derlemenin lisansı ile birlikte) uygulamanın kendi klasörüne çıkarır. Windows'a hiçbir şey kurulmaz. Çıkarma işlemi Windows'un kendi `tar.exe`'ini (`System32` içinde) kullanır; eğer bu başarısız olursa, Windows PowerShell'in `Expand-Archive`'i denenir. İkisi de Windows'un bir parçasıdır, gizli çalışır ve internet üzerinden başka hiçbir şey gönderilmez. Hiçbiri çalışmazsa, mesaj her birinin ne yanıt verdiğini ve indirilen dosyanın nerede tutulduğunu belirtir, böylece onu kendiniz çıkarıp **Bir dosya seç…** (o mesaj şu an için yalnızca İngilizce) kullanabilirsiniz.
- **Edin** ile alınan ffmpeg tek bir klasörde tutulur: `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Diğer aGolden uygulamaları aynı klasörü kullanır, bu yüzden birinde edindiğiniz ffmpeg diğerleri tarafından bulunur: bir kez edin. Önce oraya bakılır, ardından seçtiğiniz dosyaya, olağan kurulum klasörlerine ve PATH'e.
- **Zaten ffmpeg'iniz var mı?** Uygulama onu olağan kurulum klasörlerinde, winget, Chocolatey ve Scoop klasörlerinde ve PATH'inizde de bulur. Veya kopyanıza işaret etmek için **Bir dosya seç…**'e (Ayarlar → Araçlar) basın (yalnızca bu cihazda hatırlanır; **Seçimimi unut** bunu geri alır). Asla diğer uygulamaların kendi klasörlerine bakmaz.
- **Linux:** sistem paket yöneticinizle kurun (örneğin `sudo apt install ffmpeg`).

ffmpeg orada olana kadar, uygulama bunu belirtir.

Diğer araçlar (LibreOffice, pandoc, Calibre, Ghostscript, ImageMagick, 7-Zip) uygulamanın bir parçası değildir: onları kendi üreticilerinden, kendi lisansları altında kendiniz kurarsınız.

## Açılır pencereler ve komut pencereleri

Her soru ve mesaj, uygulamanın kendi açılır penceresidir ve kendine özgü bir görünüme sahiptir. Bir komut penceresi yalnızca iki durumda gösterilir ve uygulama içi bir açılır pencere, ne yaptığını belirterek bunu önceden bildirir: bir güncelleme yüklenirken (**v… sürümüne güncelle**, **Zorla güncelle** veya **Güncellemeleri kontrol ete bastığımda hemen yükle**: Windows'un kendi komut istemcisi uygulamanın kapanmasını bekler, yeni sürümü eski .exe dosyasının yerine koyar, uygulamayı yeniden açar ve kendini kapatır) ve Tehlike bölgesindeki **Uygulamayı sıfırla** / **Kaldır** işlemleri için (işlem, uygulama kapandıktan sonra tamamlanır).

**Zorla kapat** (zaten açık bir kopya varken ikinci bir kopya açıldığında sunulur): Açık kopya yönetici olarak çalışıyorsa ve Windows kapatmayı reddediyorsa, bir açılır pencere bunu bildirir ve önce sorar. Yalnızca **Evet** seçildikten sonra uygulama, Windows PowerShell'i bir kez, pencere olmadan başlatır, Windows'tan yönetici yetkileri ister (Windows kendi sorusunu gösterir) ve o kopyayı kapatır; başka hiçbir şey çalıştırılmaz. **Hayır** seçeneği her şeyi olduğu gibi bırakır.

**Çıkılsın mı?** sorusu (**Çıkıştan önce sor** açıyken gösterilir) bir **Bir daha sorma** kutusu içerir: Bu kutuyu işaretleyip **Çık** düğmesine bastığınızda **Çıkıştan önce sor** kapatılır ve Ayarlar bunu yeniden açar. Başka hiçbir açılır pencerede böyle bir kutu yoktur; Tehlike bölgesi ve dosyaları taşıyan veya silen her şey her seferinde sorar.

## Kendiniz doğrulayın

- **Kod:** Uygulamanın çalıştırdığı her şey bu repoda (`desktop/` ve `web/`).
- **GitHub tarafından derlendi:** Her sürüm, bu koddan ([`.github/workflows/build.yml`](.github/workflows/build.yml)) GitHub Actions tarafından, GitHub'ın kendi makinelerinde (Windows ve Linux) oluşturulur; hiçbir şey elle yüklenmez. Her sürüm, commit'i adlandırır ve tam derlemeye bağlantı verir.
- **İmzalı beyanlar:** GitHub, hangi derlemenin her dosyayı oluşturduğunun kaydını imzalar. [GitHub CLI](https://cli.github.com) ile:

  ```
  gh attestation verify aGoldenConverter.exe -R SirGoldenTaco/agoldenconverter-public
  gh attestation verify aGoldenConverter.AppImage -R SirGoldenTaco/agoldenconverter-public
  ```

- **SHA-256 and VirusTotal:** her sürüm, her dosyanın SHA-256 değerini listeler ve VirusTotal taramasına (yaklaşık 70 antivirüs motoru) bağlantı verir.
- **Günlük sunucusu yok:** uygulamanın, günlükleri veya raporları göndereceği bir adresi yoktur.
- **Kendiniz derleyin:** repoyu forklayın ve *Build apps* iş akışını çalıştırın veya bilgisayarınızda (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Kaldırma

> ⚠️ **Uygulamayı sıfırla** ve **Kaldır** işlemleri geri alınamaz: ayarlarını, yapay zeka anahtarlarınızı, hata günlüğünü ve Dosya seç… ile yönlendirdiğiniz araçları siler. **Kaydettiğiniz dosyalar** aşağıdaki kutuyu işaretlememeniz durumunda kalır; Yedekleme'nin kopyaları da (`Backups` ve seçtiğiniz konumlar) kalır: bunları da istemiyorsanız kendiniz silin.

**Uygulamadan:** Ayarlar → **Tehlike bölgesi** (koyu kırmızı, açana kadar katlı). Bir düğmeye 3 kez basın, ardından uygulama
bir kez daha sorar ve tam olarak neyin gideceğini neyin kalacağını gösterir; Evet demeniz dışında hiçbir şey olmaz.

- **Uygulamayı sıfırla**, `Settings` klasörünü boşaltır ve yeniden açar.
- **Kaldır**, `Settings` ve `bin` klasörlerini, kısayollarını ve Windows ile başlatma özelliğini (Linux: oturum açarken) kaldırır, ardından
  .exe dosyasının nerede olduğunu söyler (yalnızca uygulama klasörünün içindeyse o da silinir; değilse kendiniz silin).
  **Dönüştürülen dosyalar kalır**, **Kaydettiğim dosyaları da sil (N dosya, X MB)** kutusunu işaretlememeniz durumunda (ilk açılışta işaretli değildir). Kendi
  seçtiğiniz bir klasör her zaman kalır. Uygulama klasörü yalnızca içinde hiçbir şey kalmadıysa gider.

**Manuel olarak:**

**Windows:** Kapatın (görev çubuğundan da) ve `aGoldenConverter.exe` dosyasını nereye koyduysanız oradan silin, ardından `C:\Users\<you>\aGolden\aGoldenConverter`
( `Files` klasörü kaydettiğiniz içerikleri barındırır: istiyorsanız koruyun). *Windows ile başlat* özelliğini açtıysanız, önce kapatın. *Al* ile edindiğiniz araçlar `%LOCALAPPDATA%\aGolden tools` konumundadır (diğer aGolden uygulamaları da bunları kullanır: yalnızca hiçbirinin bunlara ihtiyacı yoksa silin).

**Linux:** Kapatın (görev çubuğundan da) ve `aGoldenConverter.AppImage` dosyasını silin, ardından `~/aGolden/aGoldenConverter`. *Oturum açtığımda başlat* özelliğini açtıysanız,
önce kapatın (veya `~/.config/autostart` içindeki dosyasını silin). Sistem anahtarlığınızda saklanan bir anahtar, masaüstünüzün anahtarlık uygulamasıyla
kaldırana kadar orada kalır. Araçlar `~/.local/share/aGolden tools` konumundadır.

## Neler değişti

[CHANGELOG.md](CHANGELOG.md)'ye bakın.

## Lisans

MIT, bkz. [LICENSE](LICENSE). Kullandığı ücretsiz araçların kendi lisansları vardır (bkz. yukarıda). Bir hobi projesidir, olduğu gibi sunulmakta olup garanti verilmemektedir.
