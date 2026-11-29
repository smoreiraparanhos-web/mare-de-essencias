/*
 * Dados de pior caso para testar a interface (não é carregado pelo site).
 * Uso: injetado pelo Playwright antes de js/produtos.js (ver tests/quebrar.js).
 * Troca dados reais por casos extremos plausíveis: nomes de mercado longos, nome de uma letra,
 * marca com "&", apóstrofo, notas longas e ficha sem os campos opcionais.
 */
(() => {
  const casos = {
    34: { nome: 'Le Male Le Parfum Eau de Parfum Intense', marca: 'Jean Paul Gaultier' },
    47: { nome: 'Y', marca: 'Yves Saint Laurent' },
    51: { nome: 'Acqua di Giò Profondo', marca: 'Giorgio Armani', notas: 'Bergamota da Calábria · Pimenta-rosa · Lavanda · Alecrim · Patchouli · Âmbar cinza' },
    35: { nome: 'Spicebomb Extreme', marca: 'Viktor&Rolf' },
    13: { nome: "L'Homme Idéal Parfum Édition Collector", marca: 'Guerlain', sub: '', conc: '', ocasiao: '', piramide: null, principais: null, desc: null },
    45: { nome: 'Baccarat Rouge 540 Extrait de Parfum', marca: 'Maison Francis Kurkdjian' },
    43: { marca: 'Al Haramain Perfumes' }
  };
  let dados;
  Object.defineProperty(window, 'MareDados', {
    configurable: true,
    get: () => dados,
    set: (v) => {
      v.produtos.forEach((p) => { if (casos[p.id]) Object.assign(p, casos[p.id]); });
      dados = v;
    }
  });
  // Seleção cheia: 12 perfumes guardados (contador com dois dígitos, diálogo longo)
  try { localStorage.setItem('mare-selecao', JSON.stringify([34, 47, 51, 35, 13, 45, 43, 3, 20, 36, 41, 37])); } catch (e) { /* sem armazenamento */ }
})();
