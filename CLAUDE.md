# Direção de desenvolvimento — Maré de Essências

Perfumaria com curadoria para todos os públicos: masculinos, femininos, unissex, árabes e nicho. Visual masculino e sóbrio, sem parecer feminino: grafite e preto (cabeçalho, banner, Top 5, rodapé), areia clara nas seções, dourado como destaque. Cantos levemente arredondados (10 a 22px), sem arcos nem formas totalmente quadradas. Tipografia Playfair Display (títulos) e Jost (texto). O tema do mar aparece de forma sutil (ondas, maré). Evitar template genérico e excesso de ornamentos.

Estrutura de loja inspirada em perfumarias online (banner em carrossel, famílias olfativas, mais amados, top 5, coleções em abas, faixa de cuidado). Catálogo completo fica escondido até ser pedido.

## Regras
- Não exibir instruções de desenvolvimento no site. Comentários técnicos apenas no código/documentação.
- Produtos podem ter nomes reais de mercado, mas não inventar preços, estoque, disponibilidade, avaliações, descontos, frete ou autenticidade. Preços só os que a loja passar (objeto `precos` em js/produtos.js); sem preço, "Preço sob consulta".
- Fotos de produto só com direito de uso (do fornecedor, próprias ou geradas). Sem foto, usar a ilustração em SVG.
- A venda acontece pela sacola do site, que monta o pedido e abre o WhatsApp da loja; o pagamento (Pix ou link de cartão) e o frete são combinados na conversa. Não afirmar que existe pagamento automático no site.
- Respeitar acessibilidade, mobile, redução de movimento e desempenho.
- Analisar antes de refatorar; testar antes de declarar pronto.
- Não copiar identidade, textos, logo ou imagens de outras lojas (O Boticário, The King of Parfums ou qualquer outra). Inspiração de estrutura é permitida.
- Atualizar docs/ROADMAP.md após alterações relevantes.
