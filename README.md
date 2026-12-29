# Maré de Essências · perfumaria

Site estático e responsivo de uma loja de perfumes que vende pelo WhatsApp. O cliente monta a sacola, escolhe entrega e pagamento e envia o pedido pronto para o WhatsApp da loja; o pagamento (Pix ou link de cartão) e o frete são combinados na conversa. Não há pagamento automático nem cadastro no site. Perfumes sem foto aparecem com ilustração em SVG.

## Preços
Em `js/produtos.js`, preencha o objeto `precos` (id do perfume -> valor em reais). Perfume sem preço aparece como "Preço sob consulta" e entra no pedido como "valor a confirmar".

## Páginas geradas (SEO e compartilhamento)
Cada perfume tem uma página própria (`perfume-<marca>-<nome>.html`) com título, descrição, imagem de compartilhamento e dados estruturados de produto. Também são geradas `sobre.html`, `como-comprar.html`, `trocas-e-devolucoes.html`, `privacidade.html`, `404.html`, `sitemap.xml` e `robots.txt`, além do bloco de SEO de `index.html` e `catalogo.html`.

Depois de mudar perfumes, preços ou fotos, rode (Node.js 18 ou mais novo):

```bash
node scripts/gerar-paginas.js
```

Com domínio próprio: `SITE_URL=https://www.seudominio.com.br/ node scripts/gerar-paginas.js`. Não edite as páginas geradas à mão: o modelo é `perfume.html`. As imagens de compartilhamento ficam em `assets/og/` (JPG 1200x630).

Ao mudar `css/` ou `js/`, aumente o número `?v=` nos links de `index.html`, `catalogo.html` e `perfume.html` e rode o gerador.

## Aparecer nas buscas
- O gerador também cria uma página por coleção (`perfumes-arabes.html`...) e por marca com 3 perfumes ou mais (`perfumes-lattafa.html`...). As listas ficam em `paginaColecao` e `paginaMarca`, em `js/produtos.js`.
- O Google só lê `robots.txt` na raiz do domínio. Enquanto o site estiver em `github.io/mare-de-essencias/`, o `sitemap.xml` precisa ser enviado à mão no Google Search Console.
- Para confirmar o site no Search Console, cole o código da metatag em `GOOGLE_VERIFICACAO` (`scripts/gerar-paginas.js`) e rode o gerador.

## Fotos novas
Depois de pôr uma foto em `assets/produtos/`, rode `python3 scripts/enquadrar-fotos.py` (Pillow e numpy): ele deixa todas no quadro 4:5 sem cortar o frasco.

## Executar
Rode um servidor local na pasta do projeto (`npx http-server`) e abra o endereço mostrado. Abrir o `index.html` direto também funciona.

## Estrutura
- `index.html`: página inicial. `catalogo.html`: catálogo com filtros. `perfume.html?id=13`: ficha de cada perfume.
- `js/produtos.js`: **lista de perfumes e fichas** (o arquivo a editar para incluir ou corrigir perfumes e fotos).
- `js/base.js`: partes comuns (WhatsApp, seleção, cartões, busca, temas). `js/loja.js`, `js/catalogo.js` e `js/perfume.js`: cada página.
- `css/loja.css`: identidade visual e temas por coleção (bloco "Edição 11" no fim). `css/paginas.css`: catálogo e ficha.
- O número do WhatsApp fica em `js/base.js` (constante `WHATS`) e nos links `wa.me` do HTML.
- `docs/BRIEFING.md`: dados da marca e operação comercial.
- `CLAUDE.md`: instruções para evolução com Claude Code.

## Imagens
- `assets/produtos/`: fotos dos perfumes (webp) e recortes sem fundo (`*-recorte.webp`).
- `assets/fundos/`: fundos das seções no tamanho original (1672x941). Use só em seções de altura moderada para não ampliar a imagem.

## Trocar ilustrações por fotos reais
Em `js/produtos.js`, adicione o arquivo ao objeto `fotos` (id do produto, nome do arquivo em `assets/produtos/` e cor do fundo da foto) ou, se for foto de fundo branco em quadro 625x1000, ao objeto `fotosBrancas`. Use fotos com direito de uso. As ocasiões de cada perfume saem do campo `ocasiao` da ficha (veja `regras` em `js/produtos.js`).

## Para vender perfumes de verdade
Confirmar fornecedores e autorização de revenda, estoque e preços; obter fotos com direito de uso; integrar uma plataforma de e-commerce confiável com checkout, frete, pagamentos, pedidos e políticas de privacidade e devolução; validar obrigações fiscais e legais. Não coletar cartão diretamente neste frontend.

## Atualizar o site sem visual quebrado
Ao mudar `css/loja.css` ou `js/loja.js`, aumente o número `?v=` nos links do `index.html` (ex.: `?v=13`), nas três páginas. Isso obriga o navegador a baixar o arquivo novo em vez de usar uma cópia antiga guardada.
