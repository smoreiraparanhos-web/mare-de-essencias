# Direção de desenvolvimento — Maré de Essências

Perfumaria com curadoria para todos os públicos: masculinos, femininos, unissex, árabes e nicho. Visual masculino e sóbrio, sem parecer feminino: tema galáctico no estilo do banner em todo o site (céu escuro com estrelas e nebulosa suave), dourado como destaque e uma nebulosa própria para cada coleção. A sacola e a busca continuam claras. Cantos levemente arredondados (10 a 22px), sem arcos nem formas totalmente quadradas. Tipografia Playfair Display (títulos) e Jost (texto). O tema do mar aparece de forma sutil (ondas, maré). Evitar template genérico e excesso de ornamentos.

Estrutura de loja inspirada em perfumarias online (banner em carrossel, famílias olfativas, mais amados, top 5, coleções em abas, faixa de cuidado). Catálogo completo fica escondido até ser pedido.

## Regras
- Não exibir instruções de desenvolvimento no site. Comentários técnicos apenas no código/documentação.
- Produtos podem ter nomes reais de mercado, mas não inventar preços, estoque, disponibilidade, avaliações, descontos, frete ou autenticidade. Preços só os que a loja passar (objeto `precos` em js/produtos.js); sem preço, "Preço sob consulta".
- Fotos de produto só com direito de uso (do fornecedor, próprias ou geradas). Perfume sem foto não aparece no site (pedido do dono, 25/12/2026).
- A venda acontece pela sacola do site, que monta o pedido e abre o WhatsApp da loja; o pagamento (Pix ou link de cartão) e o frete são combinados na conversa. Não afirmar que existe pagamento automático no site.
- Respeitar acessibilidade, mobile, redução de movimento e desempenho.
- Analisar antes de refatorar; testar antes de declarar pronto.
- Não copiar identidade, textos, logo ou imagens de outras lojas (O Boticário, The King of Parfums ou qualquer outra). Inspiração de estrutura é permitida.
- As páginas `perfume-*.html`, as páginas de texto, `404.html`, `sitemap.xml` e `robots.txt` são geradas por `scripts/gerar-paginas.js`: edite o modelo (`perfume.html`) ou o script e rode o gerador de novo.
- Atualizar docs/ROADMAP.md após alterações relevantes.
