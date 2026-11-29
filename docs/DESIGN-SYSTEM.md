# Sistema de design — Maré de Essências

Fonte da verdade: os tokens em `:root` no topo de `css/loja.css`. Use sempre o token; valor fixo só quando for algo único (ex.: o degradê de uma foto).

## Cores

| Token | Valor | Uso |
| --- | --- | --- |
| `--night` / `--night-2` | #121418 / #1c1f24 | Cabeçalho, Top 5, rodapé, botão flutuante |
| `--ink` | #17191d | Texto principal, botão padrão |
| `--muted` | #676b72 | Texto secundário |
| `--cream` | #f4f1eb | Fundo da página |
| `--pearl` | #ebe6dd | Fundo de seção alternada, caixas |
| `--sand` / `--sand-deep` | #e2dccf / #d3c9b8 | Camadas da pirâmide, hover de ícone |
| `--line` | #ddd6ca | Divisórias e bordas |
| `--gold` | #b8935a | Destaque: eyebrows, `em` dos títulos, botão dourado |
| `--gold-soft` | #dcc394 | Dourado sobre fundo escuro |
| `--brass` | #c7a56f | Camada ativa da pirâmide, barras de concentração |
| `--bronze` | #9a7440 | Links de texto, foco, sublinhado do menu |
| `--navy` | #1e2b3a | Texto sobre selos claros (chip, rótulo do frasco) |
| `--wa` / `--wa-hover` | #1e7c4f / #16653f | Somente WhatsApp |

**Temas por coleção** (`.tema-masculino`, `.tema-feminino`, `.tema-teen`, `.tema-arabe`) redefinem `--acc`, `--acc-soft`, `--acc-deep`, `--surface`, `--surface-2` e `--band`. Componentes que devem mudar de clima usam esses tokens, não as cores fixas acima.

## Forma

| Token | Valor | Uso |
| --- | --- | --- |
| `--r-xs` | 6px | Chips |
| `--r-sm` | 10px | Botões, abas, campos |
| `--r-md` | 12px | Mídia dentro de cartões, miniaturas |
| `--radius` | 16px | Cartão de produto |
| `--r-lg` | 18px | Cartões de coleção e família, molduras, diálogos |
| `--r-xl` | 22px | Painéis grandes |
| `--r-pill` | 99px | Só contadores e selos pequenos |

Regra do projeto: cantos de 10 a 22px; nada de arco nem canto vivo.

## Tipografia

- `--display` (Playfair Display): títulos; `em` em itálico dourado para a segunda metade do título.
- `--body` (Jost 300/400/500): texto. Rótulos em caixa alta: 11–12px, `letter-spacing` .16–.28em.
- Títulos usam `text-wrap: balance`; parágrafos, `text-wrap: pretty`.

## Movimento

| Token | Valor | Quando |
| --- | --- | --- |
| `--ease` | cubic-bezier(.23, 1, .32, 1) | Entradas, hover, toque (saída forte) |
| `--ease-in-out` | cubic-bezier(.77, 0, .175, 1) | Algo que se desloca na tela (indicador das abas) |
| `--t-press` | .16s | Resposta ao toque (`:active` com `scale(.97)`; ícones `.92`) |
| `--t-ui` | .22s | Troca de cor, hover |

- Hover que desloca só dentro de `@media (hover: hover) and (pointer: fine)`.
- Escalonamento com `M.atraso(i)` (js/base.js): passos decrescentes, nunca iguais. Sem escalonamento em ação repetida (abas).
- Entrada ao rolar usa a propriedade `translate` (não `transform`), para não anular o hover.
- Movimento reduzido: sem deslocamento, esmaecimentos mantidos.

## Componentes

| Componente | Classe | Variantes | Estados |
| --- | --- | --- | --- |
| Botão | `.btn` | `.btn-gold`, `.btn-ghost` (sobre escuro), `.btn-outline`, `.btn-wa`, `.btn-block` | hover (cor), active (escala), focus-visible |
| Botão pequeno | `.mini-btn` | `.wa-btn` | hover, active |
| Link de ação | `.link-btn` | com coração (`aria-pressed`) | active, pressed |
| Ícone | `.icon-btn`, `.round-btn` | — | hover, active |
| Favorito | `.fav` | — | `aria-pressed="true"` com pulso |
| Cartão de produto | `.product` (gerado por `M.card`) | tema por coleção | hover (mouse) |
| Abas | `.tabs` + `button[role=tab]` | indicador `::before` | selecionada, teclado ← → |
| Diálogo | `dialog` | `.search-dialog` | entrada .28s, saída .18s |
