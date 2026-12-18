<!-- source-sha256: 917d02709084124545f97f16140956c352e169a9227e63de651803649410a14c -->
> Esta página foi traduzida automaticamente e pode conter erros. A página em inglês é a referência: [README.md](README.md).

# aGoldenConverter

Transforma um arquivo de um tipo para outro, no seu próprio computador. Para Windows e Linux.

Selecione (ou arraste) um ou vários arquivos, escolha o que cada um deve se tornar e pressione **Convert**. Os resultados vão para a pasta Files do aplicativo, C:\Users\<you>\aGolden\aGoldenConverter\Files (ou a pasta que você escolher em Settings). Nada é enviado para lugar nenhum.

A tela Convert é uma lista ao lado das opções. Cada arquivo é uma linha: seu nome, seu tamanho, o que ele se torna, como será feito (por exemplo "qualidade 85, até 1920 px") e seu estado, com seus botões (Convert, Cancel, Open, Show in folder, Again) nessa linha; o espaço livre abaixo da lista é a zona de arrastar e soltar. **Presets for all** define as opções com um único toque (Best match, Discord under 10 MB, E-mail under 25 MB, Small for the web, Keep the quality); as opções permanecem abertas à direita sob **Fine-tune**, e nada começa até você pressionar Convert.

| Tipo | De | Para | Requer |
|---|---|---|---|
| Vídeo | MP4, MKV, WebM, MOV, AVI, WMV, FLV, TS, 3GP… | MP4, MKV, WebM, MOV, AVI, GIF, ou apenas o som | ffmpeg |
| Áudio | MP3, FLAC, WAV, AAC, M4A, OGG, Opus, WMA, AIFF… | MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF | ffmpeg |
| Imagens | JPG, PNG, WebP, AVIF, HEIC, GIF, BMP, TIFF, ICO, SVG, PSD… | JPG, PNG, WebP, AVIF, GIF, BMP, TIFF, ICO, PDF | ImageMagick (o ffmpeg faz os comuns sem ele) |
| Documentos | DOCX, DOC, ODT, RTF, TXT, Markdown, HTML… | PDF, DOCX, DOC, ODT, RTF, TXT, HTML, Markdown, EPUB, AZW3, MOBI | LibreOffice, pandoc (Kindle: também Calibre) |
| PDF | PDF | PDF menor, DOCX, ODT, RTF, TXT, imagens das páginas, EPUB, AZW3, MOBI | Ghostscript, Calibre, LibreOffice |
| Planilhas | XLSX, XLS, ODS, CSV, TSV, JSON | XLSX, XLS, ODS, CSV, TSV, JSON, PDF, HTML | LibreOffice (CSV, TSV e JSON entre si: nada) |
| Apresentações | PPTX, PPT, ODP… | PDF, PPTX, PPT, ODP, imagens dos slides | LibreOffice (imagens dos slides: também Ghostscript) |
| E-books | EPUB, MOBI, AZW3, FB2, LIT, PDB, CBZ… | EPUB, AZW3, MOBI, PDF, DOCX, TXT, FB2, RTF | Calibre |
| Arquivos | ZIP, 7Z, RAR, TAR, TAR.GZ, GZ, BZ2, XZ, CAB, ISO | ZIP, 7Z, TAR, TAR.GZ | 7-Zip |

O aplicativo oferece apenas conversões que fazem sentido para cada arquivo. Aquele cuja ferramenta não está no seu computador mostra "(not installed)".

- **A Internet começa desligada.** Configurações → IA/Internet → **Internet** está desligada na primeira vez que você abre o app: **Obter** (Configurações → Ferramentas) não baixa nada até você ativá-lo. Ao desligá-lo novamente, ele lista primeiro tudo o que será interrompido. Não interrompido por ele: *Verificar atualizações* (seus próprios controles sob Atualizações).
- **A IA começa em Desligado.** Configurações → IA/Internet → **Quem responde ✨** começa em **Desligado**: a caixa ✨ fica fora de vista e nada é enviado para uma IA. As opções: **Claude** (sua própria chave de API do Claude), **OpenRouter** (sua própria chave do OpenRouter; modelos gratuitos ou pagos), **Outro serviço** (qualquer endereço e chave compatíveis com OpenAI que você digitar) e **Neste PC (Ollama)** (um modelo neste computador: nada sai dele). Com a Internet desligada, apenas o Ollama pode responder.
- **Backup (opcional, desligado):** o ícone de salvar ao lado de Configurações. Uma cópia das configurações do app (suas chaves apenas em uma cópia bloqueada com senha) vai para os locais que você escolher: **uma pasta** (pastas do OneDrive, Google Drive ou Dropbox também funcionam), **uma chave USB** (copiada quando estiver conectada) ou **WebDAV / Nextcloud** (um endereço que você digita; apenas enquanto a Internet estiver ligada). **A cada alteração**, **Uma vez por dia** ou **Apenas quando eu pressionar**; as últimas 10 cópias são mantidas em cada local, e cada cópia também é mantida em `C:\Users\<you>\aGolden\aGoldenConverter\Backups`. **Bloquear com senha**: a cópia é criptografada (AES-256-GCM, com uma chave gerada a partir da sua senha por scrypt); a senha não pode ser recuperada. **Comparar** mostra o que uma cópia alteraria e **Restaurar** a recupera (uma cópia de como as coisas estão agora é feita primeiro). Cada cópia nomeia o dispositivo com um rótulo fictício (como *PC 4F2A*), nunca o nome do seu PC.
- **Configurações → Logs:** o app mantém uma lista curta de seus próprios erros apenas neste computador (`Settings\logs\errors.txt`, no máximo 512 KB, um arquivo mais antigo mantido; Reset o esvazia). Nada é enviado. **Exportar meus logs** salva uma cópia com detalhes pessoais removidos primeiro (seu nome de usuário, o nome deste computador, sua pasta inicial, endereços de e-mail e internet, chaves) e a exibe antes de você salvá-la.
- **Configurações em uma janela larga:** cada grupo é um cartão, em 2 ou 3 colunas, com uma busca no topo (ela também encontra correspondências próximas), e Atualizações e a Zona de Perigo na parte inferior. **Onde o app está** mostra o .exe (AppImage) com **Mostrar** e **Mover…**.
- **Telas de toque:** deslize para a esquerda ou para a direita para mudar de abas. Uma pré-visualização de imagem abre maior quando você a pressiona.

## Idiomas

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Todos, exceto o English, foram traduzidos com um modelo de IA local e, em seguida,
verificados: algumas linhas podem permanecer em English ou soar um pouco rígidas. Correções são bem-vindas (abra uma issue).

O app abre no idioma do seu dispositivo, se disponível; caso contrário, abre em inglês. **Configurações → Idioma** permite alterá-lo a qualquer momento: um menu que pode ser recolhido, com uma caixa de pesquisa, cada idioma escrito em seu próprio nome. Todo o texto está no próprio app (`web/lang/`): nada é traduzido online e nada é baixado.

## Agradecimentos especiais

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): cérebro humano, testes e ideias
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cérebro humano, testes e ideias
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cérebro humano, testes e ideias
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cérebro humano, testes e ideias

## Prévia

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/converter-convert-dark.png"><img src="docs/screenshots/converter-convert-dark.png" width="420" alt="Converter"></a><br><b>Converter</b></td><td align="center" valign="top"><a href="docs/screenshots/converter-settings-dark.png"><img src="docs/screenshots/converter-settings-dark.png" width="420" alt="Configurações (tudo desligado, caminhos fictícios)"></a><br><b>Configurações (tudo desligado, caminhos fictícios)</b></td></tr>
</table>

<sub>As capturas de tela são da própria interface do aplicativo, gerada a partir deste código (o pequeno rótulo *Web* ao lado do nome é o modo de pré-visualização em que foram capturadas). Os caminhos exibidos são fictícios (`C:\Users\You\…`).</sub>

## Primeiro início

Na primeira vez que você abrir (e uma vez após uma atualização), um breve **Iniciar configuração** percorre cada configuração, uma tela de cada vez. Nada muda a menos que você mude; **Pular a configuração inicial** deixa tudo como está, e Configurações → Configuração inicial → **Executar a configuração inicial novamente** exibe novamente. **Perguntar antes de sair** (Configurações, desativado) faz com que o X e Sair perguntem primeiro.

## As ferramentas

**Configurações → Ferramentas** lista cada ferramenta gratuita, se ela foi encontrada no seu computador e para que serve.

- **Windows:** uma ferramenta que não foi encontrada tem um botão **Obter**. Somente quando você o pressiona, e somente após indicar qual
  arquivo, qual o tamanho e de onde, ele baixa o arquivo oficial dessa ferramenta: ffmpeg dos
  [builds do FFmpeg do BtbN](https://github.com/BtbN/FFmpeg-Builds), pandoc, 7-Zip, Ghostscript, ImageMagick e Calibre
  dos seus próprios lançamentos no GitHub, LibreOffice do servidor de download da The Document Foundation
  (download.documentfoundation.org). O arquivo é verificado primeiro: contra o SHA-256 que o GitHub fornece para ele, ou
  (LibreOffice) sua assinatura pela The Document Foundation. Em seguida, seu próprio instalador abre (ffmpeg e pandoc são extraídos
  para a pasta compartilhada de ferramentas do aGolden, em vez disso, veja abaixo). Os downloads vão para uma pasta .downloads dentro da pasta compartilhada de ferramentas do aGolden, esvaziada após cada um.
- As ferramentas que você obtém com **Obter** são mantidas em uma pasta, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Outros aplicativos aGolden usam a mesma pasta, então uma ferramenta que você obteve em um deles é encontrada pelos outros: obtenha-a uma vez. Ela é procurada primeiro, depois o arquivo que você escolheu, as pastas de instalação habituais e o PATH.
- **Linux:** a lista mostra o comando que instala uma ferramenta ausente (por exemplo `sudo apt install libreoffice`).
- Cada ferramenta também tem um botão **Site da ferramenta**.
- Já tem uma ferramenta em outro lugar? O aplicativo também a encontra em suas pastas de instalação habituais (versão mais recente primeiro), nas pastas do winget, Chocolatey e Scoop, e no seu PATH. Ou pressione **Escolher um arquivo…** para apontar para sua cópia (lembrado apenas neste dispositivo; **Esquecer minha escolha** desfaz isso). Ele nunca procura nas pastas próprias de outros aplicativos. Um arquivo cuja ferramenta está ausente diz isso em seu cartão (por exemplo "Requer Calibre: Configurações → Ferramentas").

## Instalação

Baixe o arquivo mais recente de [Releases](https://github.com/SirGoldenTaco/agoldenconverter-public/releases):

- **Windows:** `aGoldenConverter.exe` (nada para instalar).
- **Linux:** `aGoldenConverter.AppImage`: permita que ele seja executado como um programa (`chmod +x`), depois inicie-o.

**Nada é ativado no início.** Todos os interruptores em Configurações começam desligados. O aplicativo verifica atualizações apenas quando você solicita (Configurações → Verificar atualizações), ou sempre que for aberto, se você ativar essa opção. Uma nova versão encontrada é instalada apenas quando você pressiona Atualizar, a menos que você ative **Instalar imediatamente quando eu pressionar Verificar atualizações** (Configurações → Atualizações, desligado no início).

O .exe e o AppImage são executados a partir de qualquer pasta em que você os colocar, e você pode movê-los a qualquer momento: o que o aplicativo mantém está
em sua própria pasta (veja [Onde ele guarda as coisas](#where-it-keeps-things)), nunca ao lado dela.

## O que ele envia pela internet

Por si só: nada. **Internet** (Configurações → AI/Internet) começa desligado: até você ativá-lo, **Obter**, os backups WebDAV e as opções de IA online não acessam a internet. Nada é carregado da internet ao abrir (o verificador ortográfico está desligado). Seus arquivos são
convertidos no seu computador e nunca saem dele.

- **Obter** (Windows, Internet ligada, apenas quando você pressiona e diz sim): consulta a página de lançamentos daquela ferramenta (api.github.com, ou
  download.documentfoundation.org para LibreOffice) pela versão mais recente e, em seguida, baixa aquele arquivo.
- **✨ Diga o que você quer** (opcional, IA começa em Desligado): suas palavras, e o nome, tamanho, tipo e o que cada arquivo pode
  se tornar, são enviados para a IA que você escolheu: `api.anthropic.com` (Claude, sua chave), `openrouter.ai` (OpenRouter, sua chave), o
  endereço que você digitou (Outro serviço, sua chave) ou `127.0.0.1:11434` (Ollama neste computador: nada sai dele). Nunca
  os próprios arquivos.
- **Backup para WebDAV / Nextcloud** (opcional, desligado): cada cópia vai para o endereço que você digitou, com seu nome de usuário e
  senha, apenas enquanto a Internet estiver ligada.
- **Verificar atualizações:** consulta a página de Lançamentos deste repositório pela versão mais recente.
- **O site dele:** abre o site da ferramenta no seu navegador, apenas quando você clica nele.
- **O cartão e a barra do aGoldenHub** (Configurações → aGoldenHub): o cartão mostra um dos outros aplicativos públicos aGolden, com um link para
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostrar a barra do aGoldenHub na parte inferior do aplicativo** (desligada inicialmente) adiciona uma barra que percorre eles. Ambos são
  links simples: nada é carregado ou enviado até você clicar em um.

## Onde ele guarda as coisas

- **Windows:** tudo que o app mantém está em uma única pasta da sua conta do Windows, `C:\Users\<you>\aGolden\aGoldenConverter`:
  `Settings` (as configurações dele, as configurações do LibreOffice para o app, onde estão as ferramentas que você escolheu, suas chaves de IA, se você adicionar alguma, criptografadas, e `logs` com seus próprios erros), `Files` (seus arquivos convertidos, a menos que você escolha outra pasta) e, se o app precisar de um programa auxiliar, `bin` (verificado contra seu
  SHA-256 antes de cada inicialização; nada é executado a partir de uma pasta temporária). Apenas a sua conta pode abri-la, então cada conta
  em um PC compartilhado tem a sua própria.
- **Linux:** o mesmo, em `~/aGolden/aGoldenConverter`.
- **O .exe (ou AppImage) pode ficar em qualquer pasta** e você pode movê-lo a qualquer momento: nada depende de onde ele está. Ele nunca
  se move sozinho.
- **Vindo de uma versão anterior:** suas configurações são movidas para cá uma vez a partir de `%APPDATA%\aGoldenConverter` (Linux `~/.config/aGoldenConverter`);
  a pasta antiga é removida apenas após a cópia ser verificada. Uma pasta de arquivos usada por uma versão anterior que ainda contém
  arquivos continua sendo usada (nada se move sozinho).
- **Chaves e senhas (suas chaves de IA, e as senhas do WebDAV e do Backup) são mantidas criptografadas:** no Windows com a própria proteção do Windows para a sua conta (DPAPI), no Linux no
  cofre de chaves do sistema (sem um cofre de chaves: apenas enquanto o app está em execução, então você insere novamente na próxima vez).
  Uma que uma versão anterior mantinha em texto simples é criptografada na primeira vez que é lida.

**Configurações → Alterar…** escolhe outra pasta; **Usar o padrão** volta. Quando você altera, o app pergunta se deseja mover o que já está salvo: nada é movido de uma pasta que você escolheu (apenas da própria pasta Files dele); qualquer outra coisa nessa pasta permanece, e se não houver nada dele, nada é perguntado. Configurações → **Pasta deste app** → **Abrir** mostra onde o próprio app está.

## O que ele grava no seu computador

Enquanto o app está em execução, ele verifica, aproximadamente duas vezes por segundo, dois pequenos arquivos de nota na própria pasta `Settings`: `quit.txt`, deixado pelo [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de atualizar, desinstalar ou fechar o app, ou por uma segunda cópia deste app quando você escolhe **Forçar fechamento** (a cópia aberta então sai da maneira normal), e `raise.txt`, deixado pelo aGoldenHub quando você clica no app lá enquanto ele já está aberto (ele vem para a frente). O app exclui a nota e não lê nada dela; ele também exclui uma nota remanescente quando inicia. Nada vai para a internet.

Os arquivos convertidos em C:\Users\<you>\aGolden\aGoldenConverter\Files (Linux: ~/aGolden/aGoldenConverter/Files; ou a pasta que você escolheu); durante a conversão, uma pasta temporária própria, excluída quando o arquivo é concluído; as configurações do LibreOffice para o app, e as ferramentas que você escolheu com Escolher um arquivo…, na pasta `Settings`; pandoc, se você obtê-lo, na pasta do app; downloads de ferramentas em uma pasta .downloads dentro da pasta compartilhada de ferramentas aGolden (esvaziada após cada um).

## ffmpeg

O aplicativo usa **ffmpeg** para vídeos, som e muitas imagens, mas não vem com ele: você o obtém por conta própria, dos seus criadores, sob a sua própria
licença (a GNU GPL).

- **Windows:** **Configurações → Ferramentas → Obter**. Somente quando você pressionar, e após indicar qual arquivo, o tamanho e de
  onde, ele baixa a compilação estável mais recente do ffmpeg de [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)
  (GitHub; essa página mostra como cada compilação é feita e de quais fontes), verifica-a contra o SHA-256 que o GitHub
  fornece para esse arquivo e extrai `ffmpeg.exe` e `ffprobe.exe` (com a licença da compilação) para a própria pasta do
  aplicativo. Nada é instalado no Windows. A extração usa o próprio `tar.exe` do Windows (em `System32`); se isso falhar, o
  `Expand-Archive` do Windows PowerShell é tentado. Ambos fazem parte do Windows, são executados em segundo plano e nada mais é enviado pela
  internet. Se nenhum funcionar, a mensagem indica o que cada um respondeu e onde o arquivo baixado é mantido, para que
  você possa extraí-lo você mesmo e usar **Escolher um arquivo…** (essa mensagem está apenas em inglês por enquanto).
- O ffmpeg obtido por meio de **Obter** é mantido em uma pasta, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Outros aplicativos aGolden usam a mesma pasta, então o ffmpeg obtido em um deles é encontrado pelos outros: obtenha-o uma vez. Ele é procurado primeiro, depois o arquivo que você escolheu, as pastas de instalação habituais e o PATH.
- **Já tem ffmpeg?** O aplicativo também o encontra em suas pastas de instalação habituais, nas pastas do winget, Chocolatey e
  Scoop e no seu PATH. Ou pressione **Escolher um arquivo…** (Configurações → Ferramentas) para apontar para sua cópia (lembrado apenas neste
  dispositivo; **Esquecer minha escolha** desfaz isso). Ele nunca procura nas pastas próprias de outros aplicativos.
- **Linux:** instale-o com o gerenciador de pacotes do seu sistema (por exemplo `sudo apt install ffmpeg`).

Até que o ffmpeg esteja lá, o aplicativo informa isso.

As outras ferramentas (LibreOffice, pandoc, Calibre, Ghostscript, ImageMagick, 7-Zip) não fazem parte do aplicativo: você as instala
você mesmo, dos seus próprios criadores, sob suas próprias licenças.

## Pop-ups e janelas de comando

Cada pergunta e mensagem é um pop-up próprio do aplicativo, com sua própria aparência. Uma janela de comando aparece apenas em dois casos, e um pop-up do próprio aplicativo avisa antes, explicando o que ele faz: durante a instalação de uma atualização (**Atualizar para v…**, **Forçar atualização** ou **Instalar imediatamente quando eu pressionar Verificar atualizações**: o próprio prompt de comando do Windows aguarda o aplicativo fechar, substitui o antigo .exe pela nova versão, abre o aplicativo novamente e fecha-se) e para **Redefinir o aplicativo** / **Desinstalar** na Zona de Perigo (ele conclui o trabalho assim que o aplicativo for fechado).

**Forçar encerramento** (oferecido quando você abre uma segunda cópia enquanto uma já está aberta): se a cópia aberta estiver sendo executada como administrador e o Windows se recusar a encerrá-la, uma janela pop-up informará isso e fará a pergunta primeiro. Somente após **Sim** o aplicativo iniciará o Windows PowerShell uma vez, sem uma janela, para solicitar ao Windows os direitos de administrador (o Windows exibirá sua própria pergunta) e encerrar aquela cópia; nada mais será executado. **Não** mantém tudo como está.

A pergunta **Sair …?** (exibida quando **Perguntar antes de sair** está ativado) possui uma caixa **Não perguntar novamente**: ao marcá-la e pressionar **Sair**, o **Perguntar antes de sair** é desativado, e as Configurações o reativam. Nenhum outro pop-up possui tal caixa; a Zona de Perigo e qualquer ação que mova ou exclua arquivos perguntam sempre.

## Verifique você mesmo

- **O código:** tudo o que o app executa está neste repositório (`desktop/` e `web/`).
- **Construído pelo GitHub:** cada release é feita pelo GitHub Actions a partir deste código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), nas próprias máquinas do GitHub (Windows e Linux); nada é enviado manualmente. Cada release nomeia o commit e faz link para o build exato.
- **Atestações assinadas:** o GitHub assina um registro de qual build gerou cada arquivo. Com o [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenConverter.exe -R SirGoldenTaco/agoldenconverter-public
  gh attestation verify aGoldenConverter.AppImage -R SirGoldenTaco/agoldenconverter-public
  ```

- **SHA-256 and VirusTotal:** cada lançamento lista o SHA-256 de cada arquivo e vincula sua varredura no VirusTotal (cerca de 70 motores de antivírus).
- **Sem servidor de logs:** o aplicativo não possui nenhum endereço para enviar logs ou relatórios.
- **Compile você mesmo:** faça um fork do repositório e execute o workflow *Build apps*, ou no seu PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Removendo-o

> ⚠️ **Reset the app** and **Uninstall** não podem ser desfeitos: eles apagam as configurações, suas chaves de IA, o log de erros e as ferramentas para as quais você o apontou com Choose a file… **Os arquivos que você salvou permanecem**, a menos que você marque a caixa abaixo, assim como as cópias do Backup (`Backups`, e os locais que você escolheu): exclua-os você mesmo se quiser que desapareçam.

**Do aplicativo:** Settings → **Danger zone** (vermelho escuro, recolhido até você abri-lo). Pressione um botão 3 vezes, então o aplicativo
pergunta mais uma vez e mostra exatamente o que vai e o que fica; nada acontece a menos que você diga Sim.

- **Reset the app** esvazia sua pasta `Settings` e a abre novamente.
- **Uninstall** remove suas pastas `Settings` e `bin`, seus atalhos e o início com o Windows (Linux: ao fazer login), então informa
  onde o .exe está (ele também é excluído apenas quando está dentro da pasta do aplicativo; caso contrário, exclua-o você mesmo).
  **Os arquivos convertidos permanecem**, a menos que você marque **Also delete my saved files (N files, X MB)** (desmarcado inicialmente). Uma pasta que
  você escolheu você mesmo sempre permanece. A pasta do aplicativo vai embora apenas se nada ficar nela.

**Manualmente:**

**Windows:** Feche-o (também da bandeja) e exclua `aGoldenConverter.exe` onde quer que você o tenha colocado, depois `C:\Users\<you>\aGolden\aGoldenConverter`
(sua pasta `Files` contém o que você salvou: mantenha-a se quiser). Se você ativou *Start with Windows*, desative-o primeiro. As ferramentas obtidas com *Get it* estão em `%LOCALAPPDATA%\aGolden tools` (outros aplicativos aGolden também as usam: exclua apenas se nenhum precisar delas).

**Linux:** Feche-o (também da bandeja) e exclua `aGoldenConverter.AppImage`, depois `~/aGolden/aGoldenConverter`. Se você ativou *Start when I sign in*,
desative-o primeiro (ou exclua seu arquivo em `~/.config/autostart`). Uma chave mantida em seu cofre de chaves do sistema permanece lá até que você a remova
com o aplicativo de cofre de chaves da sua área de trabalho. As ferramentas estão em `~/.local/share/aGolden tools`.

## O que mudou

Veja [CHANGELOG.md](CHANGELOG.md).

## Licença

MIT, veja [LICENSE](LICENSE). As ferramentas gratuitas que utiliza possuem suas próprias licenças (veja acima). Um projeto de hobby, fornecido como está, sem garantia.
