<!-- source-sha256: 3ca944a221a47b1def690e9fc2aefd6f76af83c44c8ae5cd0d753c5520e40173 -->
> Bu sayfa makine çevirisidir ve hatalar içerebilir. Esas alınan sayfa İngilizce olandır: [README.md](README.md).

# aGoldenConverter

Bir dosyayı, kendi bilgisayarınızda başka bir türe dönüştürür. Windows ve Linux için.

Bir veya birden çok dosyayı seçin (veya sürükleyip bırakın), her birinin neye dönüşmesini istediğinizi seçin ve **Dönüştür**'e basın. Sonuçlar uygulamanın Dosyalar klasörüne, C:\Users\<you>\aGolden\aGoldenConverter\Files (veya Ayarlar'da seçtiğiniz klasöre) kaydedilir. Hiçbir şey herhangi bir yere yüklenmez.

| Tür | Kaynak | Hedef | Gereksinim |
|---|---|---|---|
| Video | MP4, MKV, WebM, MOV, AVI, WMV, FLV, TS, 3GP… | MP4, MKV, WebM, MOV, AVI, GIF veya sadece ses | ffmpeg |
| Ses | MP3, FLAC, WAV, AAC, M4A, OGG, Opus, WMA, AIFF… | MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF | ffmpeg |
| Resimler | JPG, PNG, WebP, AVIF, HEIC, GIF, BMP, TIFF, ICO, SVG, PSD… | JPG, PNG, WebP, AVIF, GIF, BMP, TIFF, ICO, PDF | ImageMagick (ffmpeg yaygın olanları bunun olmadan yapar) |
| Belgeler | DOCX, DOC, ODT, RTF, TXT, Markdown, HTML… | PDF, DOCX, DOC, ODT, RTF, TXT, HTML, Markdown, EPUB, AZW3, MOBI | LibreOffice, pandoc (Kindle için: ayrıca Calibre) |
| PDF | PDF | daha küçük PDF, DOCX, ODT, RTF, TXT, sayfa resimleri, EPUB, AZW3, MOBI | Ghostscript, Calibre, LibreOffice |
| Tablolar | XLSX, XLS, ODS, CSV, TSV, JSON | XLSX, XLS, ODS, CSV, TSV, JSON, PDF, HTML | LibreOffice (CSV, TSV ve JSON birbirleri arasında: hiçbir şey gerekmez) |
| Sunumlar | PPTX, PPT, ODP… | PDF, PPTX, PPT, ODP, slayt resimleri | LibreOffice (slayt resimleri için: ayrıca Ghostscript) |
| E-kitaplar | EPUB, MOBI, AZW3, FB2, LIT, PDB, CBZ… | EPUB, AZW3, MOBI, PDF, DOCX, TXT, FB2, RTF | Calibre |
| Arşivler | ZIP, 7Z, RAR, TAR, TAR.GZ, GZ, BZ2, XZ, CAB, ISO | ZIP, 7Z, TAR, TAR.GZ | 7-Zip |

Uygulama, her dosya için anlamlı olan dönüşümleri sunar. Aracının bilgisayarınızda yüklü olmadığı bir dosya "(yüklü değil)" olarak gösterilir.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 dil: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 ve 繁體中文. English dışındaki tüm diller yerel bir yapay zeka modeliyle çevrildi ve ardından
kontrol edildi: birkaç satır İngilizce kalabilir veya biraz garip okunabilir. Düzeltmeler bekliyoruz (bir sorun açın).

Uygulama, cihazınızda varsa o dilde açılır, aksi takdirde İngilizce olarak açılır. **Ayarlar → Dil** istediğiniz zaman değiştirmenizi sağlar: bir arama kutusu içeren, katlanabilir bir menü, her dil kendi adıyla yazılmıştır. Tüm metin uygulamanın kendisindedir (`web/lang/`): hiçbir şey çevrimiçi çevrilmez ve hiçbir şey indirilmez.

## Özel Teşekkürler

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): insan beyni, testler ve fikirler
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): insan beyni, testler ve fikirler
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): insan beyni, testler ve fikirler
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): insan beyni, testler ve fikirler

## Önizleme

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/converter-convert-dark.png"><img src="docs/screenshots/converter-convert-dark.png" width="420" alt="Dönüştür"></a><br><b>Dönüştür</b></td><td align="center" valign="top"><a href="docs/screenshots/converter-settings-dark.png"><img src="docs/screenshots/converter-settings-dark.png" width="420" alt="Ayarlar (her şey kapalı, uydurma yollar)"></a><br><b>Ayarlar (her şey kapalı, uydurma yollar)</b></td></tr>
</table>

<sub>Ekran görüntüleri, bu koddan oluşturulan uygulamanın kendi arayüzüdür (isminin yanındaki küçük *Web* etiketi, çekildikleri önizleme modunu gösterir). Gösterilen yollar uydurmadır (`C:\Users\You\…`).</sub>

## İlk Başlatma

Uygulamayı ilk açışınızda (ve bir güncellemeden sonra bir kez), kısa bir **Başlangıç Kurulumu** her ayarı tek tek ekranlarda size sunar. Değiştirmediğiniz sürece hiçbir şey değişmez; **Başlangıç Kurulumunu Atla** her şeyi olduğu gibi bırakır ve Ayarlar → Başlangıç Kurulumu → **Başlangıç Kurulumunu Tekrar Çalıştır** tekrar gösterir. **Çıkışta Onay İste** (Ayarlar, kapalı) X ve Çıkış'ın önce onay istemesini sağlar.

## Araçlar

**Settings → Tools** her ücretsiz aracın, bilgisayarınızda bulunup bulunmadığını ve ne için olduğunu listeler.

- **Windows:** Bulunmayan bir araç için **İndir** düğmesi bulunur. Yalnızca ona bastığınızda ve dosyanın, boyutunun ve nereden geldiğinin belirtildikten sonra, o aracın resmi dosyasını indirir: ffmpeg,
  [BtbN'nin FFmpeg derlemelerinden](https://github.com/BtbN/FFmpeg-Builds), pandoc, 7-Zip, Ghostscript, ImageMagick ve Calibre'yi kendi GitHub sürümlerinden, LibreOffice'i ise The Document Foundation'ın indirme sunucusundan (download.documentfoundation.org). Dosya önce kontrol edilir: GitHub'ın sağladığı SHA-256'ya karşı veya (LibreOffice) The Document Foundation tarafından imzasına karşı. Ardından kendi kurulum programı açılır (ffmpeg ve pandoc, aşağıya bakın) paylaşılan aGolden araçları klasörüne çıkarılır. İndirmeler, paylaşılan aGolden araçları klasörünün içindeki .downloads klasörüne gider ve her bir indirmeden sonra boşaltılır.
- **İndir** ile elde ettiğiniz araçlar tek bir klasörde saklanır, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Diğer aGolden uygulamaları aynı klasörü kullanır, bu nedenle bir uygulamada elde ettiğiniz bir araç, diğerleri tarafından da bulunur: bir kez indirin. Önce burada, ardından seçtiğiniz dosya, normal kurulum klasörleri ve PATH içinde aranır.
- **Linux:** Liste, eksik bir aracı kurmak için kullanılan komutu gösterir (örneğin `sudo apt install libreoffice`).
- Her araç için ayrıca **Web sitesi** düğmesi bulunur.
- Zaten başka bir yerde bir araca sahip misiniz? Uygulama, onu normal kurulum klasörlerinde, winget, Chocolatey ve Scoop klasörlerinde ve PATH'inizde bulur. Veya kopyanızı belirtmek için **Dosya seç…** düğmesine basın (yalnızca bu cihazda hatırlanır; **Seçimimi unut** geri alır). Başka uygulamaların kendi klasörlerine bakmaz. Aracın eksik olduğu bir dosya, kartında bunu belirtir (örneğin "Calibre gerekiyor: Ayarlar → Araçlar").

## Kurulum

En son dosyayı [Releases](https://github.com/SirGoldenTaco/agoldenconverter-public/releases) adresinden indirin:

- **Windows:** `aGoldenConverter.exe` (kurulum gerektirmez).
- **Linux:** `aGoldenConverter.AppImage`: bir program olarak çalışmasına izin verin (`chmod +x`), ardından başlatın.

**Başlangıçta hiçbir şey etkin değildir.** Ayarlar'daki her anahtar kapalı başlar. Uygulama, yalnızca siz istediğinizde (Ayarlar → Güncellemeleri Kontrol Et) veya siz etkinleştirdiyseniz her açılışında güncelleme kontrolü yapar. Bulduğu yeni bir sürüm, yalnızca Güncelle'ye bastığınızda kurulur, aksi takdirde **Güncellemeleri Kontrol Et'e bastığımda hemen kur** (Ayarlar → Güncellemeler, başlangıçta kapalı) seçeneğini etkinleştirmeniz gerekir.

.exe ve AppImage, koyduğunuz herhangi bir klasörden çalışır ve istediğiniz zaman taşıyabilirsiniz: uygulama sakladıklarını kendi klasöründe tutar (bkz. [Nereye Kaydeder](#where-it-keeps-things)), asla yanında değil.

## İnternet Üzerinden Ne Gönderir

Kendi başına: hiçbir şey. Açıldığında internetten hiçbir şey yüklenmez (yazım denetleyicisi kapalıdır). Dosyalarınız
bilgisayarınızda dönüştürülür ve asla bilgisayarınızdan ayrılmaz.

- **İndir** (Windows, yalnızca siz bastığınızda ve evet dediğinizde): bu aracın sürüm sayfasını (api.github.com veya
  LibreOffice için download.documentfoundation.org) en son sürüm için sorar, ardından o tek dosyayı indirir.
- **✨ İstediğinizi Söyleyin** (isteğe bağlı, kapalı: Ayarlar → Claude, kendi Claude API anahtarınızla): sözleriniz ve her dosyanın
  adı, boyutu, türü ve neye dönüşebileceği, anahtarınızla birlikte Anthropic'in API'sine gider. Asla dosyaların kendisi değil. Bunun için Anthropic'e siz ödeme yaparsınız.
- **AI, siz istediğinizde görünmez.** Ayarlar → **AI özelliklerini göster** kapalı olarak başlar: siz açana kadar, uygulamanın herhangi bir yerinde AI ile ilgili hiçbir şey görünmez, her AI ayarı kapalıdır ve hiçbir şey asla bir AI'ye gönderilmez.
- **Güncellemeleri kontrol et:** bu depodaki Sürümler sayfasını en son sürüm için sorar.
- **Web sitesi:** aracı web sitesini yalnızca tıkladığınızda tarayıcınızda açar.
- **aGoldenHub kartı ve çubuğu** (Ayarlar → aGoldenHub): kart, diğer herkese açık aGolden uygulamalarından birini ve [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) bağlantısını gösterir; **Uygulamanın alt kısmında aGoldenHub çubuğunu göster** (başlangıçta kapalı) bunları geçerek giden bir çubuk ekler. Her ikisi de
  düz bağlantıdır: hiçbir şey yüklenmez veya gönderilmez, tıklayana kadar.

## Verileri Nerede Saklar

- **Windows:** Uygulamanın sakladığı her şey, kendi Windows hesabınızdaki tek bir klasörde bulunur: `C:\Users\<you>\aGolden\aGoldenConverter`:
  `Ayarlar` (ayarları, uygulamanın LibreOffice ayarları, seçtiğiniz araçlar, bir tane eklerseniz Claude API anahtarınız), `Dosyalar` (dönüştürülmüş dosyalarınız, başka bir klasör seçmediğiniz sürece) ve uygulama yardımcı bir programa ihtiyaç duyarsa `bin` (her başlatmada SHA-256 ile kontrol edilir; hiçbir şey geçici bir klasörden çalıştırılmaz). Sadece hesabınız bunu açabilir, böylece paylaşımlı bir bilgisayardaki her hesabın kendi klasörü olur.
- **Linux:** Aynı şekilde, `~/aGolden/aGoldenConverter` içinde.
- **.exe (veya AppImage) herhangi bir klasörde bulunabilir** ve istediğiniz zaman taşıyabilirsiniz: hiçbir şey bulunduğu yere bağlı değildir. Kendisi asla hareket etmez.
- **Daha eski bir sürümden geçiş:** Ayarları bir kez `%APPDATA%\aGoldenConverter` (Linux `~/.config/aGoldenConverter`) konumundan buraya taşınır; eski klasör sadece kopyalama kontrol edildikten sonra kaldırılır. Daha eski bir sürümün hala dosya içerdiği bir dosya klasörü kullanılıyorsa, kullanılmaya devam eder (hiçbir şey kendiliğinden hareket etmez).
- **Anahtarlar (Claude API anahtarınız) şifreli olarak saklanır:** Windows'ta hesabınız için Windows'un kendi korumasıyla (DPAPI), Linux'ta sistem anahtar halkasında (anahtar halkası yoksa: sadece uygulama çalışırken, böylece bir sonraki sefer tekrar girersiniz). Daha eski bir sürümde düz metin olarak saklanan anahtar, ilk okunduğunda şifrelenir.

**Ayarlar → Değiştir…** başka bir klasör seçer; **Varsayılanı Kullan** geri döner. Değiştirdiğinizde, uygulama zaten kaydedilmiş olanları taşımak isteyip istemediğinizi sorar: seçtiğiniz bir klasörden hiçbir şey hareket etmez (sadece kendi Dosyalar klasöründen); o klasördeki diğer her şey kalır ve kendi klasörü yoksa hiçbir şey sorulmaz. Ayarlar → **Bu Uygulamanın Klasörü** → **Aç** uygulamanın kendisinin nerede olduğunu gösterir. 🚀

## Bilgisayarınızda Ne Yazar

Uygulama çalışırken, kendi `Settings` klasöründe saniyede yaklaşık iki kez iki küçük not dosyası arar: `quit.txt`, [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) tarafından uygulama güncellenmeden, kaldırılmadan veya kapatılmadan önce veya uygulamanın ikinci bir kopyası tarafından **Zorla Kapat** seçeneğini seçtiğinizde (açık olan kopya daha sonra normal şekilde kapanır) bırakılan ve `raise.txt`, aGoldenHub tarafından uygulamayı zaten açıkken tıkladığınızda (öne çıkar) bırakılan. Uygulama notu siler ve ondan hiçbir şey okumaz; ayrıca başlatıldığında kalan bir dosyayı da siler. Hiçbir şey çevrimiçi gitmez.

C:\Users\<you>\aGolden\aGoldenConverter\Files (Linux: ~/aGolden/aGoldenConverter/Files; veya seçtiğiniz klasör) içindeki dönüştürülmüş dosyalar; dönüştürürken, dosya bittiğinde silinen kendi geçici klasörü; uygulamanın LibreOffice ayarları ve `Settings` klasöründeki "Dosya Seç…" ile seçtiğiniz araçlar; uygulamadaki klasörde pandoc, eğer edinirseniz; paylaşılan aGolden araçları klasörünün içindeki bir .downloads klasöründe araç indirmeleri (her birinden sonra boşaltılır).

## ffmpeg

Uygulama, videolar, ses ve birçok resim için **ffmpeg** kullanır, ancak kendisiyle birlikte gelmez: onu kendi lisansı (GNU GPL) altında yapımcısından kendiniz edinirsiniz.

- **Windows:** **Ayarlar → Araçlar → Edin**. Yalnızca buna bastığınızda ve dosyanın adını, boyutunu ve nereden indirileceğini belirttikten sonra, en son kararlı ffmpeg sürümünü [BtbN'nin FFmpeg Derlemeleri](https://github.com/BtbN/FFmpeg-Builds) adresinden (GitHub; bu sayfa her derlemenin nasıl yapıldığını ve hangi kaynaklardan geldiğini gösterir) indirir, onu GitHub'ın o dosya için verdiği SHA-256 ile kontrol eder ve `ffmpeg.exe` ve `ffprobe.exe`'yi (derlemenin lisansı ile birlikte) uygulamanın kendi klasörüne çıkarır. Windows'a hiçbir şey kurulmaz. Çıkarma işlemi Windows'un kendi `tar.exe`'sini (System32 içinde) kullanır; bu başarısız olursa, Windows PowerShell'in `Expand-Archive`'i denenir. Her ikisi de Windows'un bir parçasıdır, gizli olarak çalışır ve internet üzerinden başka bir şey gönderilmez. İkisi de işe yaramazsa, mesaj her birinin yanıtını ve indirilen dosyanın nerede saklandığını söyler, böylece kendiniz çıkarabilir ve **Bir dosya seçin…** (bu mesaj şu anda yalnızca İngilizce) kullanabilirsiniz.
- **Edin**'den ffmpeg, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`) klasöründe saklanır. Diğer aGolden uygulamaları aynı klasörü kullanır, bu nedenle birinde edindiğiniz ffmpeg diğerleri tarafından bulunur: yalnızca bir kez edinin. Önce burada, ardından seçtiğiniz dosya, normal kurulum klasörleri ve PATH aranır.
- **Zaten ffmpeg'iniz var mı?** Uygulama, onu normal kurulum klasörlerinde, winget, Chocolatey ve Scoop klasörlerinde ve PATH'inizde de bulur. Veya kopyanızı işaret etmek için **Bir dosya seçin…** (Ayarlar → Araçlar) tuşuna basın (yalnızca bu cihazda hatırlanır; **Seçimimi unut** geri alır). Asla diğer uygulamaların kendi klasörlerine bakmaz.
- **Linux:** onu sistem paket yöneticinizle kurun (örneğin `sudo apt install ffmpeg`).

ffmpeg orada olana kadar uygulama bunu bildirir.

Diğer araçlar (LibreOffice, pandoc, Calibre, Ghostscript, ImageMagick, 7-Zip) uygulamanın bir parçası değildir: onları kendi lisansları altında kendi yapımcılarından kendiniz kurarsınız.

## Açılır Pencereler ve Komut Penceresi

Her soru ve mesaj, uygulamanın kendi görünümünde kendi açılır penceresidir. Bir komut penceresi yalnızca iki durumda görünür ve uygulama içi bir açılır pencere önce bunun ne yapacağını bildirir: bir güncelleme yüklenirken (**v…'ye Güncelle**, **Zorla Güncelle** veya **Güncellemeleri Kontrol Et'e bastığımda hemen yükle**: Windows'un kendi komut istemi, uygulamanın kapanmasını bekler, yeni sürümü eski .exe dosyasının yerine koyar, uygulamayı yeniden açar ve kendisini kapatır) ve Tehlike Bölgesi'ndeki **Uygulamayı Sıfırla** / **Kaldır** seçeneklerinde (işlemi uygulama kapandıktan sonra tamamlar).

**Zorla Kapat** (zaten açık bir tane varken ikinci bir kopya açtığınızda sunulur): açık kopya yönetici olarak çalışıyorsa ve Windows kapatmasına izin vermiyorsa, bir açılır pencere bunu bildirir ve önce sorar. Yalnızca **Evet**'e bastıktan sonra uygulama bir kez Windows PowerShell'i penceresiz başlatır, Windows'tan yönetici hakları ister (Windows kendi sorusunu gösterir) ve o kopyayı kapatır; başka hiçbir şey çalıştırılmaz. **Hayır** her şeyi olduğu gibi bırakır.

**Çıkış Yap…?** sorusu (**Çıkış Yapmadan Önce Sor** açık olduğunda gösterilir) bir **Tekrar Sorma** kutusuna sahiptir: işaretlemek ve **Çıkış Yap**'a basmak **Çıkış Yapmadan Önce Sor**'u kapatır ve Ayarlar tekrar açar. Başka hiçbir açılır pencerede böyle bir kutu yoktur; Tehlike Bölgesi ve dosyaları taşıyan veya silen her şey her seferinde sorar.

## Kendi Kontrolünüz

- **Kod:** Uygulamanın çalıştığı her şey bu depoda (`desktop/` ve `web/`) bulunuyor.
- **GitHub tarafından oluşturuldu:** Her sürüm, bu koddan ([`.github/workflows/build.yml`](.github/workflows/build.yml)), GitHub'ın kendi makinelerinde (Windows ve Linux) GitHub Actions tarafından oluşturulur; hiçbir şey manuel olarak yüklenmez. Her sürüm, commit'i adlandırır ve tam derlemeye bağlantı verir.
- **İmzalı onaylar:** GitHub, her dosyayı oluşturan derlemenin kaydını imzalar. [GitHub CLI](https://cli.github.com) ile:

  ```
  gh attestation verify aGoldenConverter.exe -R SirGoldenTaco/agoldenconverter-public
  gh attestation verify aGoldenConverter.AppImage -R SirGoldenTaco/agoldenconverter-public
  ```

- **SHA-256 ve VirusTotal:** Her sürüm, her dosyanın SHA-256 değerini listeler ve VirusTotal taramasını (yaklaşık 70 antivirüs motoru) bağlantılandırır.
- **Günlük sunucusu yok:** Uygulama, günlük veya rapor göndermek için bir adrese sahip değildir.
- **Kendiniz oluşturun:** Depoyu çatallayın ve *Uygulamaları oluştur* iş akışını çalıştırın veya bilgisayarınızda (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Kaldırma

> ⚠️ **Uygulamayı Sıfırla** ve **Kaldır** geri alınamaz: ayarlarınızı, Claude API anahtarınızı ve Dosya Seç… ile yönlendirdiğiniz araçları silerler. **Kaydettiğiniz dosyalar kalır** ancak aşağıdaki kutuyu işaretlemediğiniz sürece.

**Uygulama içinden:** Ayarlar → **Tehlike Bölgesi** (koyu kırmızı, açılana kadar katlanmış). Bir düğmeye 3 kez basın, ardından uygulama bir kez daha sorar ve nelerin gideceğini, nelerin kalacağını tam olarak gösterir; Evet demediğiniz sürece hiçbir şey olmaz.

- **Uygulamayı Sıfırla** `Settings` klasörünü boşaltır ve yeniden açar.
- **Kaldır** `Settings` ve `bin` klasörlerini, kısayollarınızı ve Windows ile başlangıcı (Linux: oturum açmada) kaldırır, ardından .exe dosyasının nerede olduğunu söyler (o da yalnızca uygulamanın klasörü içindeyse silinir; aksi takdirde kendiniz silin). **Dönüştürülmüş dosyalar kalır**, **Ayrıca kayıtlı dosyalarımı sil (N dosya, X MB)** (başlangıçta işaretli değil) kutusunu işaretlemediğiniz sürece. Kendi seçtiğiniz bir klasör her zaman kalır. Uygulamanın klasörü yalnızca içinde hiçbir şey kalmadığında gider.

**Elle:**

**Windows:** Uygulamayı kapatın (görev çubuğundan da) ve `aGoldenConverter.exe` dosyasını nereye koyduysanız silin, ardından `C:\Users\<you>\aGolden\aGoldenConverter` (içindeki `Files` klasörü kaydettiklerinizi tutar: isterseniz saklayın). *Windows ile Başlat* özelliğini etkinleştirdiyseniz, önce kapatın. *Bunu Edinin* ile elde ettiğiniz araçlar `%LOCALAPPDATA%\aGolden tools` içinde bulunur (diğer aGolden uygulamaları da kullanır: hiçbirinin ihtiyacı yoksa silin).

**Linux:** Uygulamayı kapatın (görev çubuğundan da) ve `aGoldenConverter.AppImage` dosyasını silin, ardından `~/aGolden/aGoldenConverter`. *Oturum Açtığımda Başlat* özelliğini etkinleştirdiyseniz, önce kapatın (veya `~/.config/autostart` içindeki dosyasını silin). Sistem anahtar zincirinizde saklanan bir anahtar orada kalır, masaüstünüzün anahtar zinciri uygulamasıyla silene kadar. Araçlar `~/.local/share/aGolden tools` içinde bulunur.

## Ne değişti

[CHANGELOG.md](CHANGELOG.md) bölümüne bakın.

## Lisans

MIT, [LICENSE](LICENSE) bölümüne bakın. Kullandığı ücretsiz araçların kendi lisansları vardır (yukarıya bakın). Bir hobi projesi, herhangi bir garanti olmaksızın, olduğu gibi sağlanmıştır.
