# Evolução para uma loja real

1. Validar nome, marca, público e proposta comercial.
2. Confirmar fornecedores e direitos de revenda; obter catálogo e imagens reais.
3. Selecionar plataforma de e-commerce com pagamentos, estoque, frete e pedidos.
4. Integrar a experiência editorial com catálogo e checkout reais.
5. Configurar domínio, SEO, páginas legais e canais de suporte.
6. Testar compra completa em ambiente apropriado, acessibilidade e dispositivos.
7. Publicar apenas após revisão comercial e técnica.

## Estado atual
Protótipo visual navegável, filtros e seleção local temporária; não há venda ativa.


## Edição 2
- 36 fragrâncias demonstrativas, com filtros e botão de carregar mais.
- Seção de atendimento acolhedor, editorial oceânico e revista olfativa.
- Microinterações em cards, animações com suporte a movimento reduzido.
- Pendente: imagens reais licenciadas, dados de estoque, backend, carrinho, checkout e testes completos em navegadores.

## Edição 3: o mergulho
- Abertura cinematográfica controlada pelo scroll (`js/cinema.js`, `css/cinema.css`): do céu do amanhecer, a câmera atravessa a superfície e desce até a areia, onde o frasco repousa sob um raio de sol. Tudo desenhado em canvas, sem vídeo nem imagens externas.
- Medidor de profundidade com os quatro capítulos da abertura.
- Momento interativo "Qual maré combina com você?": controle deslizante que muda a cor do frasco e filtra o catálogo pela família.
- Movimento leve no resto do site: faixa deslizante, ondas que se desenham ao rolar, bolhas no manifesto.
- Movimento reduzido e sem JavaScript: a abertura vira uma capa estática com todo o texto.
- Pendente: imagens reais licenciadas; avaliar vídeo gerado para a abertura quando houver ferramenta de geração conectada.

## Edição 4: loja feminina
- Site refeito do zero com estrutura de perfumaria online e identidade própria: creme, nude, rosé e dourado, formas arredondadas e em arco, Bodoni Moda e Jost.
- Banner em carrossel (3 destaques), famílias olfativas em arcos, "Os mais amados" (trilho com setas), "Top 5 da curadoria", coleções em abas (Femininos, Masculinos, Árabes, Nicho).
- 26 perfumes reais de mercado com notas principais e "preço sob consulta". Frascos ilustrados em SVG, com campo `foto` pronto para imagens reais.
- Catálogo completo escondido, aberto por botão, famílias ou busca rápida.
- Seletor de maré mantido e ampliado: muda a cor do frasco e sugere perfumes da família.
- Novas seções: guia com pirâmide olfativa interativa e intensidades, nossa história, chamada final para a seleção.
- Removidos: abertura em canvas (`js/cinema.js`), estilos e scripts antigos.
- Pendente: fotos reais com direito de uso (ou geradas com Higgsfield), preços reais, canal de atendimento, plataforma de vendas.

## Edição 5: visual masculino para todos os públicos
- Identidade trocada para grafite, preto, dourado e areia, com cantos levemente arredondados e Playfair Display nos títulos.
- Cabeçalho, banner, Top 5 e rodapé escuros; textos sem linguagem feminina.
- Nova aba e categoria Unissex; mais masculinos (Eros, Invictus, 212 VIP Men, Y) e unissex (Ombré Leather, Wood Sage & Sea Salt, Erba Pura). Total: 33 perfumes.
- Coleções abrem em Masculinos por padrão.

## Edição 6: mais vida
- Nova camada de movimento em `js/vida.js`: poeira dourada e névoa no banner, frascos que seguem o mouse, borrifada ao trocar de destaque.
- Faixa de marcas deslizando, títulos que sobem palavra por palavra, parallax ao rolar.
- Cartões com inclinação 3D, brilho e borrifada ao passar o mouse; luz que segue o mouse no Top 5; trilho que pode ser arrastado.
- Barra dourada de progresso no cabeçalho.
- Tudo desliga com "reduzir movimento"; efeitos de mouse só em telas com mouse.
- Próximo passo para ainda mais vida: fotos e vídeo realistas (Higgsfield ou fotos com direito de uso).

## Edição 7: fotos e fundos da loja
- 24 perfumes com foto real em `assets/produtos/` (webp, 1000px de altura). Cards em 3:4 com fundo na cor da foto e bordas suavizadas; produtos com foto aparecem primeiro.
- Recortes sem fundo (Sauvage, L'Interdit, Invictus Victory) para o banner e a seção "Nossa história".
- 9 fundos da loja em `assets/fundos/` (versão grande e versão `-p` para celular): banner (pedra com arco, âmbar no mar, cristal violeta), famílias (limão, flor, pedra, âmbar), maré (onda japonesa), história (seda rosada), chamada final (praia).
- Originais em PNG retirados da raiz do projeto para não pesar o site (continuam no histórico do Git).
- Banner 2 passou a destacar Orientais (há poucos árabes com foto).
- Confirmado com a loja: Attar Al Wesal é da Al Wataniah e The Blend é do O Boticário.
- A confirmar com a loja: notas dos nacionais (Natura, Eudora, O Boticário); direito de uso das fotos; se o catálogo fica só com os perfumes da loja.

## Edição 8: fundos de seção e fotos inteiras
- Recortes removidos. Fotos dos perfumes ocupam o quadro inteiro (5:8); frascos altos aparecem inteiros, sem corte.
- Fundos da loja agora são fundos de seção, de ponta a ponta, com parallax: banner (pedra, âmbar, cristal violeta), famílias (o fundo troca com a família em foco: limão, flor, pedra, âmbar), mais amados (praia), Top 5 (cristal violeta), maré (onda japonesa), coleções (seda rosada), história (âmbar no mar), chamada final (pedra com arco).
- Banner de ponta a ponta com cartão de vidro mostrando o produto em foto.
- Novos com foto: Lattafa Asad, Clash (O Boticário), The Blend.

## Edição 9: modelo editorial, mais calmo e organizado
- Base visual: a seção "Nossa história" (fundo de ponta a ponta, painel de vidro com texto e foto em moldura) aplicada ao banner, à maré e à chamada final.
- Banner fixo, sem carrossel, com textos novos e três destaques (para todos, curadoria, atendimento).
- Famílias em quatro cartões com foto nítida, sem números e sem troca automática.
- Seções de produto (mais amados, Top 5, coleções) com fundo liso, para não ampliar imagens.
- Fundos exportados em qualidade máxima no tamanho original; versões ampliadas e para celular removidas.
- Removidos: camada de movimento (`js/vida.js`), faixas deslizando, poeira, névoa, inclinação 3D, borrifadas, barra de progresso.

## Edição 10: novos perfumes
- Com foto: Paradoxe, Homem Sagaz, Attar Al Wesal (Al Wataniah), Hawas for Him, Mercedes-Benz Select, Montblanc Individuel, Montblanc Starwalker, Nautica Voyage, Stella Dustin Homme Sport. Fotos de Phantom, Sauvage, Scandal, Sì e The Blend trocadas pelas versões originais.
- Fotos quadradas aproximadas para o frasco ficar em destaque; fotos largas mostradas inteiras.
- Arquivos enviados na raiz convertidos para `assets/produtos/` e retirados da raiz.

## Edição 11: loja com WhatsApp, ficha do perfume e catálogo com filtros
- Contato real: WhatsApp (51) 99626-3127, loja online em Eldorado do Sul (RS), sem loja física. Botão flutuante, ícone no cabeçalho, rodapé com contato e "Consultar" em cada cartão com mensagem pronta.
- Seleção de favoritos guardada no navegador entre páginas e enviada pelo WhatsApp como lista.
- Nova página do perfume (`perfume.html?id=`), inspirada na estrutura de página de produto: foto, marca, concentração, subfamília, notas principais, "Preço sob consulta", consulta pelo WhatsApp, atributos (coleção, família, subfamília, concentração, ocasião, marca), descrição, pirâmide olfativa, como usar, como comprar e "você também pode gostar".
- Novo catálogo (`catalogo.html`), inspirado na estrutura de listagem: faixa da coleção, famílias em botões, filtros laterais (família, marca, concentração, ocasião) com contagem, busca, ordenação e filtros no endereço. No celular, os filtros abrem em painel lateral. A home continua sem o catálogo completo.
- Fichas completas dos 58 perfumes em `js/produtos.js` (único arquivo a editar para o catálogo). Sem preço, estoque ou avaliações.
- Temas por coleção: masculino quente (couro, conhaque e âmbar), feminino rosé, teen vibrante (violeta e água-marinha), árabe dourado. Aplicados no catálogo, na ficha, nas abas da home e na nova seção "Compre por coleção".
- Nova coleção Teen, ainda sem perfumes: mostra convite para pedir sugestões no WhatsApp.
- Código separado em `js/produtos.js` (dados), `js/base.js` (comum), `js/loja.js` (home), `js/catalogo.js`, `js/perfume.js`; estilos novos em `css/paginas.css`. Ícone da aba em `assets/icone.svg`. Fundo da maré recomprimido (567 KB para 289 KB).
- Pirâmides completas conferidas nas fontes oficiais (Natura: Homem Sagaz e Homem Cor.agio; O Boticário: The Blend, Clash, Malbec Magnetic) e em fichas de lojas que concordam entre si (Club 6 Intenso, Club 6 Exclusive, Impression In Black, Stella Dustin Homme Sport). Todos os 58 perfumes têm notas.
- Coleção Teen montada com 7 perfumes de notas conferidas: Thank U, Next e Ari (Ariana Grande), Nina (Nina Ricci), Be Delicious (DKNY), Floratta Blue e Quasar Classic (O Boticário), Kaiak (Natura). Sem fotos ainda: aparecem com ilustração.
- Confirmado com a loja: Stella Dustin Homme Sport é Eau de Parfum.
- Confirmado com a loja: Botica 214 Verano en Firenze é a versão masculina (fougère aromático, Eau de Parfum).
- A confirmar com a loja:
  - horário de atendimento, se quiser mostrar.

## Edição 12: limpeza do CSS e interações mais precisas
- `css/loja.css` passou de 1041 para cerca de 825 linhas: saíram 72 classes que não existiam mais no HTML/JS (restos do carrossel, dos arcos, da borrifada e do cartão 3D das edições 4 a 8) e as animações sem uso. Conferido por comparação de capturas antes e depois.
- Tokens de movimento em `:root`: curva de saída forte (`--ease`), curva de deslocamento (`--ease-in-out`), duração de toque (`--t-press`) e de troca de cor (`--t-ui`). Fim do `transition: all`.
- Tudo que se pressiona encolhe um pouco no toque (botões, abas, corações, chips do catálogo).
- Hover que levanta cartões só vale para mouse (`hover: hover` e `pointer: fine`); no celular o cartão não fica "grudado" levantado depois do toque.
- Corrigido: o hover dos cartões de família, coleção e Top 5 nunca funcionava, porque a entrada ao rolar (`.reveal.visible`) anulava o `transform`. A entrada agora usa a propriedade `translate`.
- Abas da home com indicador que desliza até a aba escolhida, na cor de cada coleção. Troca de aba mais curta (grade inteira em cerca de 0,4 s, antes cerca de 1 s).
- Seletor de maré: o líquido acompanha o controle (0,35 s em vez de 1 s de atraso).
- Diálogos (seleção e busca) entram e saem com transição; a saída é mais rápida que a entrada.
- Títulos com quebra equilibrada (`text-wrap: balance`) e parágrafos sem palavra sozinha na última linha (`text-wrap: pretty`).
- Movimento reduzido: tira deslocamentos e mantém esmaecimentos.

## Edição 13: acabamento com todas as skills de design
- Coreografia: troca de aba sem escalonamento (ação repetida); escalonamentos com passos decrescentes (`M.atraso`); entrada do banner em onda com a foto parada (não atrasa o LCP).
- Sistema de design: tokens com nomes verdadeiros (`--brass`, `--bronze`, `--navy`, `--sand`), escala de raios, 56 definições repetidas fundidas, `docs/DESIGN-SYSTEM.md`. Conferido por capturas e por estilos de hover idênticos em 24 componentes.
- Celular: todo hover só com mouse, toque imediato, áreas seguras (notch e barra de gestos), busca e ordenação com 16px (iOS não amplia), painel de filtros com curva de gaveta.
- Acessibilidade (WCAG 2.1 AA, axe-core sem violações): dourado como texto em dois tons calculados (`--gold-display` 3:1, `--gold-text` 4,5:1), marcos, rótulo da ordenação no celular, filtro com 0 resultados desabilitado de verdade, áreas de toque de 44px. Teclado, foco e zoom de 200% conferidos.
- Pior caso (`tests/pior-caso.js`, `tests/quebrar.js`): cabeçalho cabia mal em 320px, botão de fechar da busca sumia, seleção longa escondia o envio, ficha sem descrição repetia o resumo. Corrigidos.
- Textos: mesma trilha no catálogo e na ficha, "Mais amados" na busca e na home, Top 5 mostra "Guardado", filtros dizem quantos perfumes vão mostrar.
- Materiais: cabeçalho de vidro, borda de luz nos painéis, texto sobre vidro em Jost 400, `prefers-reduced-transparency` e `prefers-contrast`.
- Crítica final: fundo da maré dessaturado (era a única imagem fora da paleta); chamada final com uma ação só.
- Pendente: testar em iPhone e Android reais (toque, áreas seguras, teclado virtual); leitor de tela real (VoiceOver, TalkBack).

## Sacola com pedido pelo WhatsApp
- "Minha seleção" virou "Minha sacola": botão Comprar nos cartões e na página do perfume, quantidade de cada item, total dos itens, entrega (Eldorado do Sul e região ou envio para outra cidade com CEP), pagamento (Pix ou cartão por link), nome e observação.
- O botão "Enviar pedido pelo WhatsApp" monta a mensagem completa, no formato do kit de negócio local (um ícone e uma informação por linha, "Total dos itens" porque o frete é combinado na conversa).
- A sacola fica salva no navegador (localStorage `mare-sacola`); a seleção antiga é aproveitada.
- Preços: objeto `precos` em `js/produtos.js`, a preencher com a lista da loja.

## Catálogo com preços e padrão de site completo
- Lista de preços da loja (50 perfumes, 07/12/2026) aplicada: 11 perfumes que já estavam no site e 39 novos, com ficha completa (subfamília, concentração, ocasião, notas e descrição). Total: 104 perfumes, 50 com preço.
- Notas dos novos conferidas nos sites das marcas ou em fichas de lojas que concordam entre si. A conferir com a loja: Montblanc Signature Absolue Elixir (a linha tem Signature Absolue e Signature Elixir) e Lacoste Pour Homme (sem pirâmide confiável).
- Novos sem foto aparecem com ilustração: enviar fotos para `assets/produtos/`.
- Página própria por perfume, gerada por `scripts/gerar-paginas.js` (título, descrição, imagem JPG para o WhatsApp, schema.org/Product com preço, trilha de navegação), páginas Sobre, Como comprar, Trocas e devoluções, Privacidade, 404, sitemap.xml e robots.txt.
- Catálogo com ordem por menor e maior preço; destaques mostram primeiro os perfumes com foto e preço.

## Edição 9: fotos reais e ocasiões
- 61 fotos novas de fabricante (catálogo público de distribuidor), tratadas em quadro 5:8 com fundo branco (`fotosBrancas` em `js/produtos.js`) e imagens de compartilhamento em `assets/og/`. Agora 95 de 104 perfumes têm foto.
- Fotos corrigidas: 212 Heroes (era a versão feminina), Luna Rossa Ocean e Stronger With You (eram a versão Parfum). Bleu de Chanel usa a foto do frasco Eau de Toilette.
- Ocasiões de uso calculadas para cada perfume (`ocasioes` em `js/produtos.js`): dia a dia, trabalho, dias quentes, encontro, noite e festa, dias frios.
- Página inicial: seção "Para cada ocasião" no lugar do frasco "Qual maré" (notas que funcionam em cada momento + perfumes com foto e preço).
- Página do perfume: bloco "Quando usar", que liga cada ocasião às notas da camada certa da pirâmide; texto "Como comprar" corrigido para o fluxo da sacola; sem dado estruturado duplicado.
- Catálogo: filtro de ocasião em primeiro lugar, endereço por id (`?ocasiao=noite`) e título próprio; sem números de contagem nos filtros.
- Retirados números decorativos: posição 1 a 5 no Top 5 e contagem de perfumes nas coleções. Mais amados e Top 5 só com perfumes de preço informado.
- Fotos acrescentadas: Prada L'Homme, Montblanc Signature (foto do Signature Absolue), Le Male Pride Edition (foto do Le Male, mesmo frasco) e L.12.12 Blanc Intense (foto do L.12.12 Blanc). Ainda com ilustração: Santal 33, Quasar Classic, Chance Eau Splendide, Diamonds for Men e Lacoste Pour Homme (sem foto liberada nas fontes usadas).

## Edição 10: preços por tamanho
- Tabela de preços da loja (dez/2026) aplicada aos 54 perfumes que estavam "sob consulta": objeto `tamanhos` em `js/produtos.js` (id -> [[ml, preço]]). Todos os 104 perfumes têm preço.
- Página do perfume com escolha de tamanho; o preço e o botão Comprar mudam com o tamanho. Cartões mostram "a partir de".
- Sacola guarda o tamanho (chave "id:ml"), mostra o tamanho no item e na mensagem do WhatsApp; sacolas antigas são convertidas para o tamanho padrão (100 ml ou o maior).
- Dados estruturados com AggregateOffer (menor e maior preço) quando há mais de um tamanho.
- A conferir com a loja (da própria tabela): tamanhos menores mais caros que os maiores em Amber Oud Gold, Ombré Leather, Botica 214 Verano, Montblanc Individuel, Thank U Next e Be Delicious 30 ml; Hawas for Him (R$ 911,86) bem acima de outros anúncios; Impression In Black sem volume informado.

## Edição 11: página inicial que ajuda a decidir e catálogo limpo
- Preço do cartão = preço do tamanho padrão (100 ml ou o maior), sem "a partir de".
- Teen com cores mais fortes (violeta, rosa e verde-água).
- Catálogo sem o bloco escuro do topo e sem a fileira repetida de coleções (o menu do cabeçalho já faz isso); filtros numa gaveta aberta pelo botão "Filtros", com selo de quantos estão ligados e fundo escuro que fecha ao tocar.
- Banner: frase nova, atalhos por ocasião e vitrine com três perfumes reais com preço (entrada suave; sem movimento para quem pede menos movimento).
- "Como escolher" (pirâmide) virou o teste "Três respostas, o perfume certo": para quem, momento e tipo de cheiro; sugestões com foto e preço mudam a cada resposta, dica de concentração, link para o catálogo filtrado e mensagem pronta no WhatsApp com as respostas.
- "Nossa história" virou "Por que comprar com a Maré": quatro motivos curtos e o perfume em destaque com botão Comprar. O texto da história segue em sobre.html.
- "Monte sua sacola" virou "Do site ao seu perfume em três passos", com exemplo da conversa no WhatsApp.
- Fotos que faltam (Santal 33, Quasar Classic, Chance Eau Splendide, Diamonds for Men, Lacoste Pour Homme): Sephora, Beleza na Web, Boticário e Amazon bloqueiam acesso automático; dependem de foto do fornecedor.

## Edição 12: cor forte por coleção e banner com perfume em destaque
- Cada coleção tem paleta própria e forte (variáveis `--band`, `--grad`, `--sec` em css/loja.css): Masculinos azul-marinho e cobalto, Femininos rosa-framboesa, Unissex verde-esmeralda, Árabes âmbar e cobre, Nicho preto e champanhe, Teen violeta e rosa. Vale nos cartões de coleção, nas abas da home, no catálogo (faixa colorida atrás da busca, botão Filtros) e na página do perfume (botão Comprar). Novos temas `tema-unissex` e `tema-nicho` em js/base.js.
- Compre por coleção: cartões largos em 3 colunas (2 no tablet, 1 no celular) com foto grande de um perfume real, frase curta e "Ver coleção". Teen agora com foto (Thank U, Next).
- Banner refeito sem o quadro: título à esquerda e, à direita, um perfume por coleção com as notas de saída, coração e fundo em volta do frasco, preço e botão Comprar. A luz do fundo muda para a cor da coleção. Troca a cada 7 s (pausa com mouse, foco, aba oculta ou fora da tela), setas e deslizar no celular; sem troca automática para quem pede menos movimento.
- Catálogo sem o número de perfumes na tela (continua para leitor de tela).
- Retirados os 5 perfumes sem foto liberada (Santal 33, Quasar Classic, Chance Eau Splendide, Diamonds for Men, Lacoste Pour Homme) e suas páginas. Agora 99 perfumes, todos com foto e preço. Para voltar com algum, basta a foto do fornecedor e recolocar a ficha em js/produtos.js.
- Banner (ajuste): texto da esquerda sem cara de convite. Título direto ("Importados, árabes e nacionais. Com preço na tela."), sem itálico dourado; busca de perfume no próprio banner (vai para o catálogo com `?q=`); convite para o teste de 3 perguntas; índice das coleções com a cor de cada uma no lugar dos atalhos em pílula.
- Banner: contador "02 / 06" e setas trocados por pontos pequenos na cor de cada coleção (clicáveis).
- Textura sutil nas seções claras (grão de papel e linhas de maré, só CSS, sem imagem extra) e grão leve no fundo do banner.
- Teste de 3 perguntas: frasco que enche de líquido. A cor segue o tipo de cheiro escolhido (fresco azul, floral rosa, amadeirado madeira, doce âmbar); a cada resposta a tampa sai, o líquido escorre e o frasco volta a encher. Parado para quem pede menos movimento.

## Edição 13: presente por faixa de preço
- Página inicial: seção "Presente na medida do seu bolso" (depois do Top 5) com quatro cartões por faixa de preço (até R$ 300, R$ 300 a R$ 500, R$ 500 a R$ 800, acima de R$ 800), três fotos reais de cada faixa e link para o catálogo já filtrado e ordenado do menor preço. Link para pedir indicação de presente no WhatsApp com mensagem pronta.
- Catálogo: filtro "Quanto quer gastar" (primeiro da gaveta), no endereço como `?preco=ate-300`; título próprio quando só a faixa está ligada. Faixas definidas em `faixas` (js/base.js), pelo preço do tamanho padrão (o mesmo do cartão).
- Prévia 3D do frasco (Three.js) feita fora do site; não aprovada, não entrou.
- Instagram no rodapé de todas as páginas (texto "Instagram Maré de Essências", link para @smp_paranhos, conta pessoal por enquanto; para trocar, mudar em index.html, catalogo.html, perfume.html e `sameAs` em scripts/gerar-paginas.js e rodar o gerador).
- Pendentes que dependem da loja: domínio próprio (.com.br), perfil no Google (Meu Negócio), avaliações reais de clientes e código do Google Analytics.

## Edição 14: tema galáctico
- Seções escuras (banner, Top 5, rodapé): céu profundo com nebulosa (violeta, azul e dourado) e estrelas em SVG (`assets/bg/estrelas.svg`, `estrelas-2.svg`), com brilho lento das estrelas; parado para quem pede menos movimento.
- Seções claras: areia com poeira de estrelas (`assets/bg/estrelas-claras.svg`), nebulosa suave e uma constelação dourada no canto (no lugar das linhas de maré).
- Presente na medida: fotos do leque dimensionadas pela altura, sem corte em tela larga.
- Desenho de cada coleção em estilo gravura fina (SVG em `assets/bg/motivo-*.svg`, gerados por script; usados como máscara com a cor do tema): Masculinos planeta com anel e lua, Femininos peônia com botões e folhas, Unissex astrolábio com sol e lua, Árabes lua crescente e lanterna, Nicho diamante lapidado e constelações, Teen estrela cadente e brilhos (sem figuras infantis). Aparecem nos cartões "Compre por coleção", nas laterais da faixa do catálogo (telas largas) e na página do perfume. Só ilustração, sem texto.
- Sob encomenda (dropshipping): lista `encomenda` em js/produtos.js. Perfume marcado mostra "Sob encomenda" no cartão e um aviso na página (sai do fornecedor; disponibilidade e prazo confirmados no WhatsApp antes do pagamento), e o pedido no WhatsApp leva "[sob encomenda]". Lista vazia por enquanto.

## Edição 15: página inicial enxuta e compra mais direta
- Página inicial no celular caiu de cerca de 19.500 px para 11.000 px (12 para 8 seções). Saíram as seções que repetiam vitrine: Famílias olfativas (virou atalhos "Ou comece pelo cheiro" abaixo das coleções), Para cada ocasião (o teste de 3 perguntas já pergunta o momento; o catálogo mantém o filtro), Coleções em abas, faixa "Como atendemos" e "Por que comprar". Ordem: banner, marcas, coleções, mais amados, Top 5, presentes, teste, como comprar.
- Top 5 no celular desliza na horizontal.
- Página do perfume: três garantias reais logo abaixo do Comprar (paga só depois de confirmar no WhatsApp; Pix ou cartão por link; entrega em Eldorado do Sul e envio para todo o Brasil). Barra fixa no celular com nome, preço, tamanho e Comprar quando o botão principal sai da tela (o botão do WhatsApp sobe para não cobrir).
- Sacola: ao comprar, abre com a confirmação "X entrou na sacola" e o botão "Continuar vendo perfumes". Ao pôr na sacola pelo ícone, aparece um aviso com "Ver sacola".
- Corrigido: os desenhos decorativos alargavam a página do perfume e do catálogo no celular (rolagem lateral).
- Rodapé: "Para cada ocasião" trocado por "Presentes".

## Edição 16: celular com visual próprio
- Menu do celular virou um painel lateral com fundo galáctico: busca, cartões das 6 coleções com os desenhos de cada tema, atalhos (todos, presentes, guia, como comprar) e WhatsApp/Instagram no rodapé. Fecha no X, no fundo, no Esc ou ao tocar num link.
- Botão do menu com borda dourada e cantos arredondados.
- Até 640px: faixa de aviso em uma linha, seções mais curtas, banner com título, busca e um cartão de produto (sem textos extras), marcas em linha deslizante, coleções em grade 2x3, notas escondidas nos cartões, conversa de exemplo escondida, rodapé em 2 colunas.
- Desktop sem mudanças. Página inicial no celular caiu de ~11.000px para ~7.300px de altura.

## Edição 17: catálogo todo sob encomenda
- A loja passou a vender todos os perfumes sob encomenda (dropshipping). `todosEncomenda = true` em `js/produtos.js` marca o catálogo inteiro.
- Com tudo sob encomenda, os cartões não levam etiqueta (seria igual em todos) e o pedido no WhatsApp não repete "[sob encomenda]" por item. A página do perfume mostra o aviso: disponibilidade e prazo confirmados no WhatsApp antes do pagamento.
- Para voltar a marcar só alguns perfumes: `todosEncomenda = false` e ids na lista `encomenda`.

## WhatsApp da loja (09/12/2026)
- Número trocado para o WhatsApp próprio da loja: (51) 99856-1648 (`WHATS` em `js/base.js`, `WHATS_TXT` e `telephone` em `scripts/gerar-paginas.js`, links nas páginas fixas).

## Edição 18: banner cinematográfico
- Banner da página inicial refeito com a imagem de referência do dono (`assets/hero/cena.webp`; celular: `cena-m.webp`), sem os textos da imagem e com o lado esquerdo escurecido para o texto do site.
- Texto: "Curadoria olfativa", título em 3 linhas ("Fragrâncias / que viajam / além do óbvio"), frase em itálico, um botão ("Explorar a coleção") e 4 destaques com ícone. Sem carrossel, sem cartão de preço e sem números. O frasco leva à página do Bleu de Chanel Parfum.
- Saíram do banner: busca, lista de coleções com bolinhas, notas flutuantes e bolinhas coloridas.

## Edição 19: site mais leve (09/12/2026)
- CSS sem regras de versões antigas (PurgeCSS conferindo HTML, JS e o gerador): `loja.css` 124 KB → 82 KB, `paginas.css` 18 KB → 16 KB.
- Sem `backdrop-filter` (cabeçalho, botões, diálogos, menu, Top 5 e convite final com fundo sólido ou mais opaco) e sem a animação infinita das estrelas do Top 5.
- Imagens recomprimidas: fotos de produto com no máximo 800 px de altura (3,0 MB → 1,6 MB no total), banner `cena.webp`/`cena-m.webp` (85/77 KB → 44/44 KB) e `praia-quente.webp` (184 KB → 40 KB). Removidos 8 fundos que não eram usados.
- Página inicial: 1,22 MB → 0,77 MB no carregamento (computador) e 1,48 MB → 0,91 MB rolando até o fim. Visual conferido por comparação de prints (sem diferença perceptível).
- Cache `?v=45`.

## Edição 20: tema galáctico em todo o site (09/12/2026)
- Pedido do dono: o estilo do banner no site inteiro, com tema galáctico por coleção, sem criar conteúdo novo.
- Seções da página inicial, catálogo, página do perfume e páginas de texto no céu escuro (`--space`), com estrelas suaves (`assets/bg/estrelas-suaves.svg`, versão mais fraca de `estrelas.svg` para ficar atrás de texto) e uma nebulosa diferente em cada seção.
- Títulos de seção com a tipografia do banner: maiúsculas, branco-prata e a parte destacada em dourado; rótulo com a estrela dourada.
- Cada coleção tem a sua nebulosa (`--band`, `--glow`, `--glow-2` nos `.tema-*`): masculino azul, feminino rosa, unissex verde-água, árabe âmbar, nicho ouro, teen violeta. Vale nos cartões de coleção, no menu e no alto do catálogo e da página do perfume.
- Cartões de perfume em vidro escuro com filete dourado; a foto continua na placa clara.
- As cores escuras valem só dentro de `<main>`; a sacola e a busca (diálogos) ficam como estavam. Nenhum texto, seção ou função foi alterado.
- Cache `?v=46`.

## Edição 21: Kaiak na coleção certa
- Kaiak (Natura), o tradicional masculino, saiu de Teen e foi para Masculinos. Páginas regeneradas; cache em `?v=47`.

## Edição 22: preços revistos pelo custo do fornecedor
- Custos de fornecedor (Drogaria São Paulo e Época Cosméticos, consultados em 22/12/2026) comparados com o preço do site na planilha de preços da loja.
- A pedido do dono: 14 preços que davam prejuízo subiram até ~15% de margem; 27 preços muito acima do custo (+35%) desceram; 8 tamanhos cujo custo ficaria 35% acima do preço atual viraram "sob consulta" (preço `null` em `tamanhos`, ou removido de `precos`).
- Natura, O Boticário e Eudora ficaram como estavam (compra direta da marca sai mais barato que a revenda).
- Código: `tamanhos` aceita preço `null` (o tamanho padrão prefere um com preço); `precoOuConsulta` em base.js; JSON-LD conta só tamanhos com preço. Cache `?v=48`.

## Edição 23: preços com o frete do fornecedor
- O dono preencheu custo e frete de quase todos os tamanhos na planilha de preços. Com o frete, 31 tamanhos davam prejuízo no site.
- Mesma regra da Edição 22: sobe até ~15% de lucro (7 tamanhos); quando isso passaria de +35% sobre o preço atual, vira "sob consulta" (24 tamanhos, incluindo Natura, Boticário e Eudora, cujo frete come a margem). Cache `?v=49`.
- Asad (R$ 349,90) e Club de Nuit Intense Man (R$ 399,90) voltaram a ter preço, a pedido do dono (lucro pequeno, ~15%). Cache `?v=50`.

## Edição 24: preços por um fornecedor só e 20 árabes novos (25/12/2026)
- Fornecedor de referência: The King of Parfums (preço no Pix e estoque consultados em 25/12/2026).
- Regra: (preço no Pix + R$ 35 de frete) x 1,15, arredondado para cima até terminar em 9,90. Se o preço que já estava no site era menor e ainda deixava 8% ou mais, ficou como estava. Quando a alta passaria de 35%, o tamanho virou "sob consulta".
- Só tamanhos em estoque e com caixa entraram na conta. O que estava esgotado manteve o preço anterior.
- Perfumes de `precos` com tamanho conhecido passaram para `tamanhos`.
- Frasco menor que custava igual ou mais que o maior virou "sob consulta" (Bloom 50 ml, Select 50 ml, Individuel 50 ml).
- 20 perfumes árabes novos (ids 105 a 124), sem foto até haver imagem com direito de uso. Cache `?v=51`.

## Edição 25: fotos dos 20 árabes novos (25/12/2026)
- Os 20 árabes de ids 105 a 124 ganharam foto (500x800 WebP, fundo branco, em `fotosBrancas`) e imagem de compartilhamento em `assets/og/`. Agora os 119 perfumes têm foto.
- Fotos de divulgação dos fabricantes. Fontes: Lattafa USA, distribuidor oficial (Khamrah Qahwa, Fakhar, Fakhar Rose, Bade'e Al Oud Oud for Glory, The Kingdom, Yara Tous, Yara Candy); Intense Oud, distribuidor nos EUA (Asad Bourbon, Qaed Al Fursan, 9pm, 9am Dive, Odyssey Mandarin Sky, Club de Nuit Woman, Liquid Brun); FragranceNet (Sabah Al Ward, Durrat Al Aroos, Ameerati, Salvo); Arabic Parfums (Watani); Triple Traders, sem marca d'água (Sultan Al Lail).
- A confirmar com o fornecedor: autorização de uso das fotos que não vêm do distribuidor oficial. Cache `?v=52`.

## Edição 26: preço nos que estavam "sob consulta" (25/12/2026)
- Mesma regra da Edição 24: custo + 15%, arredondado para cima até terminar em 9,90. Preços consultados em 25/12/2026.
- Natura, O Boticário e Eudora: preço do site oficial de cada marca, sem somar frete (frete grátis conforme o valor, ou retirada na loja).
- The King of Parfums (Pix + R$ 35): Wood Sage & Sea Salt 100 ml, Paradoxe 90 ml, Miss Dream 100 ml, 212 Heroes 150 ml, Vénus 80 ml. Época Cosméticos (Pix + R$ 35): For Her Musc Nude 30 ml.
- Tamanhos sem preço saíram dos perfumes que têm outro tamanho com preço. Botica 214: saiu o de 75 ml, que é a versão feminina.
- Seguem "sob consulta" por falta de estoque ou de preço confirmado: Signature Absolue Elixir, Stronger With You, Armani Code Parfum, Le Male Pride Edition, L.12.12 Blanc Intense e L.12.12 Blanc Eau Fraîche. Cache `?v=53`.

## Ajustes de celular
- Sacola: ícone de sacola no topo e traço visível nos cartões; botão de envio depois das escolhas, sem cobrir o pagamento.
- Preços sempre com centavos; "Os mais amados" virou "Nossos destaques".
- Aviso do topo completo no celular; botão do WhatsApp só depois da abertura.

## Edição 27: cartão direto, tempo na pele e páginas para as buscas (29/12/2026)
- Fotos: as 119 no mesmo quadro 4:5, com o vazio removido e o fundo no mesmo tom (`scripts/enquadrar-fotos.py`).
- Celular: menu fixo embaixo (Início, Perfumes, Buscar, Sacola, WhatsApp) no lugar do botão flutuante; cartão com preço grande, tamanho e um toque para pôr na sacola.
- Catálogo mostra 24 por vez, com "Ver mais"; a quantidade aberta é lembrada ao voltar de um perfume.
- Página do perfume: tamanho, preço e Comprar antes do texto; barra de compra visível sempre que o botão está fora da tela.
- Tempo na pele: a pirâmide olfativa ganhou uma linha do tempo que muda a nebulosa conforme as notas. Com movimento reduzido, muda só quando a pessoa arrasta.
- Buscas: 6 páginas de coleção e 15 de marca, com os perfumes escritos no HTML; títulos com "Perfume", marca e ml; o JavaScript não troca mais o título das páginas geradas.
- Corrigida a página inicial 2px mais larga que a tela. Cache `?v=55`.
