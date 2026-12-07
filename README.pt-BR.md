<!-- source-sha256: 3ca944a221a47b1def690e9fc2aefd6f76af83c44c8ae5cd0d753c5520e40173 -->
> Esta página foi traduzida automaticamente e pode conter erros. A página em inglês é a referência: [README.md](README.md).

# aGoldenConverter

Transforma um arquivo de um tipo em outro, no seu próprio computador. Para Windows e Linux.

Escolha (ou arraste) um ou muitos arquivos, escolha em que cada um deve se tornar e pressione **Converter**. Os resultados vão para a pasta Files do app, C:\Users\<you>\aGolden\aGoldenConverter\Files (ou a pasta que você escolher em Configurações). Nada é enviado para lugar nenhum.

| Tipo | De | Para | Requer |
|---|---|---|---|
| Vídeo | MP4, MKV, WebM, MOV, AVI, WMV, FLV, TS, 3GP… | MP4, MKV, WebM, MOV, AVI, GIF, ou apenas o áudio | ffmpeg |
| Áudio | MP3, FLAC, WAV, AAC, M4A, OGG, Opus, WMA, AIFF… | MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF | ffmpeg |
| Imagens | JPG, PNG, WebP, AVIF, HEIC, GIF, BMP, TIFF, ICO, SVG, PSD… | JPG, PNG, WebP, AVIF, GIF, BMP, TIFF, ICO, PDF | ImageMagick (ffmpeg faz os mais comuns sem ele) |
| Documentos | DOCX, DOC, ODT, RTF, TXT, Markdown, HTML… | PDF, DOCX, DOC, ODT, RTF, TXT, HTML, Markdown, EPUB, AZW3, MOBI | LibreOffice, pandoc (Kindle: também Calibre) |
| PDF | PDF | PDF menor, DOCX, ODT, RTF, TXT, imagens da página, EPUB, AZW3, MOBI | Ghostscript, Calibre, LibreOffice |
| Planilhas | XLSX, XLS, ODS, CSV, TSV, JSON | XLSX, XLS, ODS, CSV, TSV, JSON, PDF, HTML | LibreOffice (CSV, TSV e JSON entre si: nada) |
| Apresentações | PPTX, PPT, ODP… | PDF, PPTX, PPT, ODP, imagens dos slides | LibreOffice (imagens dos slides: também Ghostscript) |
| E-books | EPUB, MOBI, AZW3, FB2, LIT, PDB, CBZ… | EPUB, AZW3, MOBI, PDF, DOCX, TXT, FB2, RTF | Calibre |
| Arquivos | ZIP, 7Z, RAR, TAR, TAR.GZ, GZ, BZ2, XZ, CAB, ISO | ZIP, 7Z, TAR, TAR.GZ | 7-Zip |

O app oferece apenas conversões que fazem sentido para cada arquivo. Um cujo programa não está no seu computador mostra "(não instalado)".

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 e 繁體中文. Todos exceto o English foram traduzidos com um modelo de IA local e depois
verificados: algumas linhas podem permanecer em English ou soar um pouco rígidas. Correções são bem-vindas (abra uma issue).

O app abre no idioma do seu dispositivo se ele tiver, em English caso contrário. **Configurações → Idioma** o altera a
qualquer momento: um menu que pode ser recolhido, com uma caixa de pesquisa, cada idioma escrito em seu próprio nome. Cada texto está no próprio app (`web/lang/`): nada é traduzido online e nada é baixado.

## Agradecimentos especiais

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): cérebro humano, testes e ideias
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cérebro humano, testes e ideias
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cérebro humano, testes e ideias
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cérebro humano, testes e ideias

## Prévia

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/converter-convert-dark.png"><img src="docs/screenshots/converter-convert-dark.png" width="420" alt="Converter"></a><br><b>Converter</b></td><td align="center" valign="top"><a href="docs/screenshots/converter-settings-dark.png"><img src="docs/screenshots/converter-settings-dark.png" width="420" alt="Configurações (tudo desligado, caminhos fictícios)"></a><br><b>Configurações (tudo desligado, caminhos fictícios)</b></td></tr>
</table>

<sub>As capturas de tela são a própria interface do aplicativo gerada a partir deste código (a pequena etiqueta *Web* ao lado do nome indica o modo de visualização em que foram tiradas). Os caminhos exibidos são fictícios (`C:\Users\You\…`).</sub>

## Primeira inicialização

Na primeira vez que você abrir o app (e uma vez após uma atualização), uma breve **Configuração inicial** percorre cada configuração, uma tela por vez. Nada muda a menos que você altere; **Pular a configuração inicial** deixa tudo como está, e Configurações → Configuração inicial → **Executar a configuração inicial novamente** a exibe novamente. **Perguntar antes de sair** (Configurações, desativado) faz com que o X e Sair perguntem primeiro.

## As ferramentas

**Settings → Tools** lista cada ferramenta gratuita, se ela está localizada no seu computador e para que serve.

- **Windows:** uma ferramenta que não é encontrada tem um botão **Obter**. Somente quando você o pressiona, e somente após indicar qual arquivo, seu tamanho e de onde, ele baixa o arquivo oficial dessa ferramenta: ffmpeg de
  [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds), pandoc, 7-Zip, Ghostscript, ImageMagick e Calibre
  de seus próprios lançamentos no GitHub, LibreOffice do servidor de download da The Document Foundation
  (download.documentfoundation.org). O arquivo é verificado primeiro: em relação ao SHA-256 fornecido pelo GitHub para ele, ou
  (LibreOffice) sua assinatura pela The Document Foundation. Em seguida, seu próprio instalador é aberto (ffmpeg e pandoc são extraídos
  para a pasta de ferramentas aGolden compartilhada, veja abaixo). Os downloads vão para uma pasta .downloads dentro da pasta de ferramentas aGolden compartilhada, esvaziada após cada um.
- Ferramentas que você obtém com **Obter** são mantidas em uma pasta, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Outros aplicativos aGolden usam a mesma pasta, então uma ferramenta que você obteve em um deles é encontrada pelos outros: obtenha-a uma vez. É procurado primeiro, depois o arquivo que você escolheu, as pastas de instalação usuais e o PATH.
- **Linux:** a lista mostra o comando que instala uma ferramenta ausente (por exemplo, `sudo apt install libreoffice`).
- Cada ferramenta também tem um botão **Seu site**.
- Já possui uma ferramenta em outro lugar? O aplicativo também a encontra em suas pastas de instalação usuais (versão mais recente primeiro), nas pastas do winget, Chocolatey e Scoop, e no seu PATH. Ou pressione **Escolher arquivo…** para apontar para sua cópia (lembrado apenas neste dispositivo; **Desfazer minha escolha** desfaz isso). Ele nunca procura nas pastas de outros aplicativos. Um arquivo cuja ferramenta está faltando indica isso em seu cartão (por exemplo, "Precisa do Calibre: Settings → Tools").

## Install

Baixe o arquivo mais recente em [Releases](https://github.com/SirGoldenTaco/agoldenconverter-public/releases):

- **Windows:** `aGoldenConverter.exe` (não requer instalação).
- **Linux:** `aGoldenConverter.AppImage`: permita que ele seja executado como um programa (`chmod +x`), então inicie-o.

**Nada está ativado inicialmente.** Cada opção em Configurações começa desativada. O aplicativo verifica se há atualizações apenas quando você solicita (Configurações → Verificar atualizações), ou toda vez que ele é aberto se você ativar essa opção. Uma nova versão encontrada é instalada somente quando você pressiona Atualizar, a menos que você ative **Instalar imediatamente quando eu pressionar Verificar atualizações** (Configurações → Atualizações, desativado por padrão).

O .exe e o AppImage são executados de qualquer pasta que você os coloque e podem ser movidos a qualquer momento: o que o aplicativo armazena está em sua própria pasta (veja [Where it keeps things](#where-it-keeps-things)), nunca ao lado dele.

## O que ele envia pela internet

Por si só: nada. Nada é carregado da internet quando ele abre (o corretor ortográfico está desligado). Seus arquivos são
convertidos no seu computador e nunca o deixam.

- **Obter** (Windows, apenas quando você pressiona e diz sim): solicita a página de lançamento dessa ferramenta (api.github.com, ou
  download.documentfoundation.org para LibreOffice) a versão mais recente, então baixa esse único arquivo.
- **✨ Diga o que você quer** (opcional, desligado: Configurações → Claude, com sua própria chave de API Claude): suas palavras, e o nome, tamanho, tipo e o que cada arquivo pode se tornar, são enviados para a API da Anthropic com sua chave. Nunca os arquivos em si. Você paga
  para a Anthropic por isso.
- **A IA permanece fora de vista até que você queira.** Configurações → **Mostrar recursos de IA** começa desligado: até que você o ligue, nada sobre IA aparece em qualquer lugar no aplicativo, todas as configurações de IA estão desligadas e nada é enviado para uma IA.
- **Verificar atualizações:** solicita a página de Lançamentos deste repositório a versão mais recente.
- **Seu site:** abre o site da ferramenta no seu navegador, apenas quando você clica nele.
- **O cartão e a barra aGoldenHub** (Configurações → aGoldenHub): o cartão mostra um dos outros aplicativos públicos aGolden, com um link para
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostrar a barra aGoldenHub na parte inferior do aplicativo** (desligado por padrão) adiciona uma barra que percorre eles. Ambos são
  links simples: nada é carregado ou enviado até que você clique em um.

## Onde ele guarda as coisas

- **Windows:** tudo que o app guarda fica em uma pasta da sua conta Windows, `C:\Users\<you>\aGolden\aGoldenConverter`:
  `Settings` (suas configurações, as configurações do LibreOffice para o app, onde as ferramentas que você escolheu estão, sua chave de API do Claude se você adicionar uma), `Files` (seus arquivos convertidos, a menos que você escolha outra pasta) e, se o app precisar de um programa auxiliar, `bin` (verificado com seu
  SHA-256 antes de cada inicialização; nada é executado de uma pasta temporária). Somente sua conta pode abri-la, então cada conta
  em um PC compartilhado tem a sua própria.
- **Linux:** o mesmo, em `~/aGolden/aGoldenConverter`.
- **O .exe (ou AppImage) pode ficar em qualquer pasta** e você pode movê-lo a qualquer momento: nada depende de onde ele está. Ele nunca
  se move sozinho.
- **Vindo de uma versão anterior:** suas configurações são movidas para cá uma vez de `%APPDATA%\aGoldenConverter` (Linux `~/.config/aGoldenConverter`);
  a pasta antiga é removida somente após a cópia ser verificada. Uma pasta de arquivos que uma versão anterior usava e que ainda contém
  arquivos continua sendo usada (nada se move sozinho).
- **Chaves (sua chave de API do Claude) são mantidas criptografadas:** no Windows com a própria proteção do Windows para sua conta (DPAPI), no Linux no
  keyring do sistema (sem um keyring: apenas enquanto o app está rodando, então você a insere novamente na próxima vez).
  Uma chave de uma versão anterior mantida em texto simples é criptografada na primeira vez que é lida.

**Configurações → Alterar…** escolhe outra pasta; **Usar o padrão** volta atrás. Quando você a altera, o app pergunta se deve mover o que já está salvo: nada é movido de uma pasta que você escolheu (apenas de sua própria pasta Files); qualquer outra coisa nessa pasta permanece, e se não houver nada próprio, nada é perguntado. Configurações → **Pasta deste app** → **Abrir** mostra onde o app está.

## O que é escrito no seu computador

Enquanto o app está rodando, ele verifica cerca de duas vezes por segundo por dois pequenos arquivos de nota em sua própria pasta `Settings`: `quit.txt`, deixado por [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de atualizar, desinstalar ou fechar o app, ou por uma segunda cópia deste app quando você escolhe **Forçar fechamento** (a cópia aberta então fecha da maneira normal), e `raise.txt`, deixado por aGoldenHub quando você clica no app lá enquanto ele já está aberto (ele vem para a frente). O app exclui a nota e não lê nada dela; ele também exclui um arquivo restante quando inicia. Nada é enviado online.

Os arquivos convertidos em C:\Users\<you>\aGolden\aGoldenConverter\Files (Linux: ~/aGolden/aGoldenConverter/Files; ou a pasta que você escolheu); durante a conversão, uma pasta temporária de sua própria criação, excluída quando o arquivo é finalizado; as configurações do LibreOffice para o app, e as ferramentas que você escolheu com Escolher um arquivo…, em sua pasta `Settings`; pandoc, se você o
obter, na pasta do app; downloads de ferramentas em uma pasta .downloads dentro da pasta de ferramentas aGolden compartilhada (esvaziada após cada um).

## ffmpeg

O app usa o **ffmpeg** para vídeos, som e muitas imagens, mas não o inclui: você o obtém por conta própria, de seus criadores, sob sua própria
licença (a GNU GPL).

- **Windows:** **Configurações → Ferramentas → Obter**. Somente quando você pressionar este botão, e após informar o arquivo, tamanho e de
  onde, ele baixa a versão estável mais recente do ffmpeg de [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)
  (GitHub; essa página mostra como cada versão é feita e de quais fontes), verifica se corresponde ao SHA-256 fornecido pelo GitHub
  para aquele arquivo e descompacta `ffmpeg.exe` e `ffprobe.exe` (com a licença da versão) na própria pasta do app. Nada é instalado no Windows. A descompactação usa o `tar.exe` do Windows (em `System32`); se falhar, o `Expand-Archive` do Windows
  PowerShell é tentado. Ambos fazem parte do Windows, são executados ocultos e nada mais é enviado pela
  internet. Se nenhum funcionar, a mensagem informa o que cada um respondeu e onde o arquivo baixado foi salvo, para que
  você possa descompactá-lo manualmente e usar **Escolher arquivo…** (esta mensagem está em inglês apenas por enquanto).
- O ffmpeg obtido em **Obter** é mantido em uma pasta, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Outros apps aGolden usam a mesma pasta, então o ffmpeg que você obteve em um deles é encontrado pelos outros: obtenha-o apenas uma vez. Ele é procurado primeiro, depois o arquivo que você escolheu, as pastas de instalação usuais e o PATH.
- **Já tem o ffmpeg?** O app também o encontra nas pastas de instalação usuais, nas pastas do winget, Chocolatey e
  Scoop, e no seu PATH. Ou pressione **Escolher arquivo…** (Configurações → Ferramentas) para apontar para sua cópia (lembrado apenas neste
  dispositivo; **Esquecer minha escolha** desfaz isso). Ele nunca procura nas pastas de outros apps.
- **Linux:** instale-o com o gerenciador de pacotes do seu sistema (por exemplo, `sudo apt install ffmpeg`).

Até que o ffmpeg esteja presente, o app informa isso.

As outras ferramentas (LibreOffice, pandoc, Calibre, Ghostscript, ImageMagick, 7-Zip) não fazem parte do app: você as instala
por conta própria, de seus criadores, sob suas próprias licenças.

## Pop-ups e janelas de comando

Toda pergunta e mensagem é um pop-up próprio do app, com sua própria aparência. Uma janela de comando aparece apenas em dois casos, e um pop-up dentro do app avisa antes, explicando o que faz: durante a instalação de uma atualização (**Atualizar para v…**, **Forçar atualização** ou **Instalar agora ao pressionar Verificar atualizações**: o prompt de comando do Windows aguarda o fechamento do app, coloca a nova versão no lugar do .exe antigo, abre o app novamente e se fecha), e para **Restaurar o app** / **Desinstalar** na Zona de Perigo (ele finaliza o trabalho assim que o app for fechado).

**Forçar fechamento** (oferecido ao abrir uma segunda cópia enquanto uma já está aberta): se a cópia aberta estiver rodando como administrador e o Windows se recusar a fechá-la, um pop-up informa isso e pergunta primeiro. Somente após **Sim** o app inicia o Windows PowerShell uma vez, sem janela, para pedir ao Windows direitos de administrador (o Windows exibe sua própria pergunta) e fecha essa cópia; nada mais é executado. **Não** deixa tudo como está.

A pergunta **Sair…?** (exibida quando **Perguntar antes de sair** está ativada) tem uma caixa **Não perguntar novamente**: marcar essa caixa e pressionar **Sair** desativa **Perguntar antes de sair**, e as Configurações a reativam. Nenhum outro pop-up tem essa caixa; a Zona de Perigo e qualquer coisa que mova ou exclua arquivos perguntam a cada vez.

## Verificando por si mesmo

- **O código:** tudo que o app executa está neste repositório (`desktop/` e `web/`).
- **Construído pelo GitHub:** cada lançamento é feito pelo GitHub Actions a partir deste código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), nas próprias máquinas do GitHub (Windows e Linux); nada é enviado manualmente. Cada lançamento nomeia o commit e vincula à construção exata.
- **Declarações assinadas:** O GitHub assina um registro de qual construção gerou cada arquivo. Com o [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenConverter.exe -R SirGoldenTaco/agoldenconverter-public
  gh attestation verify aGoldenConverter.AppImage -R SirGoldenTaco/agoldenconverter-public
  ```

- **SHA-256 e VirusTotal:** cada lançamento lista o SHA-256 de cada arquivo e vincula a análise do VirusTotal (aproximadamente 70 mecanismos antivírus).
- **Sem servidor de logs:** o aplicativo não possui endereço para enviar logs ou relatórios.
- **Compile você mesmo:** faça um fork do repositório e execute o workflow *Build apps*, ou no seu PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Removendo

> ⚠️ **Restaurar o app** e **Desinstalar** não podem ser desfeitos: eles excluem suas configurações, sua chave de API Claude e as ferramentas que você apontou para ele com Escolher arquivo… **Arquivos que você salvou permanecem** a menos que você marque a caixa abaixo.

**No app:** Configurações → **Zona de Perigo** (vermelho escuro, recolhido até que você o abra). Pressione um botão 3 vezes, então o app
pergunta mais uma vez e mostra exatamente o que vai e o que permanece; nada acontece a menos que você diga Sim.

- **Restaurar o app** esvazia sua pasta `Settings` e a abre novamente.
- **Desinstalar** remove suas pastas `Settings` e `bin`, seus atalhos e ao iniciar com o Windows (Linux: ao fazer login), então informa
  onde o .exe está (ele também é excluído apenas quando estiver dentro da pasta do app; caso contrário, exclua-o você mesmo).
  **Arquivos convertidos permanecem**, a menos que você marque **Também excluir meus arquivos salvos (N arquivos, X MB)** (desmarcado por padrão). Uma pasta que
  você escolheu permanece sempre. A pasta do app só é excluída se não houver nada nela.

**Manualmente:**

**Windows:** Feche-o (também da bandeja do sistema) e exclua `aGoldenConverter.exe` onde quer que você o tenha colocado, então `C:\Users\<you>\aGolden\aGoldenConverter`
(sua pasta `Files` contém o que você salvou: mantenha-a se quiser). Se você ativou *Iniciar com o Windows*, desative-o primeiro. Ferramentas que você obteve com *Obtenha-o* estão em `%LOCALAPPDATA%\aGolden tools` (outros apps aGolden também os usam: exclua-o apenas se nenhum precisar deles).

**Linux:** Feche-o (também da bandeja do sistema) e exclua `aGoldenConverter.AppImage`, então `~/aGolden/aGoldenConverter`. Se você ativou *Iniciar ao fazer login*,
desative-o primeiro (ou exclua seu arquivo em `~/.config/autostart`). Uma chave mantida no seu gerenciador de chaves do sistema permanece lá até que você a remova
com o app gerenciador de chaves da sua área de trabalho. Ferramentas estão em `~/.local/share/aGolden tools`.

## O que mudou

Veja [CHANGELOG.md](CHANGELOG.md).

## Licença

MIT, veja [LICENSE](LICENSE). As ferramentas gratuitas que ele usa têm suas próprias licenças (veja acima). Um projeto pessoal, fornecido como está, sem garantia.
