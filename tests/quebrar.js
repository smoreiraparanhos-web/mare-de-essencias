/*
 * Captura as telas com dados de pior caso (tests/pior-caso.js) em 320, 390 e 1440px.
 * Uso: node tests/quebrar.js <pasta-de-saída>   (requer Playwright)
 * Também mede estouros: elementos cujo conteúdo passa da própria caixa.
 */
const { chromium } = require('playwright');
const path = require('path');

const raiz = 'file://' + path.resolve(__dirname, '..') + '/';
const fixture = path.join(__dirname, 'pior-caso.js');
const out = process.argv[2] || '.';

const telas = [
  ['home', 'index.html', null],
  ['catalogo', 'catalogo.html?cat=Masculino', null],
  ['um-resultado', 'catalogo.html?q=Profondo', null],
  ['nenhum', 'catalogo.html?q=oud%20de%20sândalo%20raro', null],
  ['ficha-minima', 'perfume.html?id=13', null],
  ['ficha-longa', 'perfume.html?id=34', null],
  ['selecao', 'index.html', async (p) => { await p.click('#bag'); await p.waitForTimeout(400); }],
  ['busca', 'index.html', async (p) => { await p.click('#open-search'); await p.fill('#quick-search', 'a'); await p.waitForTimeout(300); }]
];

(async () => {
  const b = await chromium.launch();
  for (const w of [320, 390, 1440]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' });
    await ctx.addInitScript({ path: fixture });
    for (const [nome, url, acao] of telas) {
      const p = await ctx.newPage();
      const erros = [];
      p.on('pageerror', (e) => erros.push(e.message));
      await p.goto(raiz + url, { waitUntil: 'networkidle' });
      await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 30)); } scrollTo(0, 0); });
      await p.waitForTimeout(300);
      if (acao) await acao(p);
      const estouros = await p.evaluate(() => {
        const r = [];
        document.querySelectorAll('h1, h2, h3, .brand, .notes, .product-foot, .mini-btn, .top-card, .selected-item, .quick-item, .pick, .bag-count, .col-name, .pdp-buy, .chip, #result-count').forEach((e) => {
          if (!e.offsetParent && getComputedStyle(e).position !== 'fixed') return;
          if (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflowX !== 'auto') r.push(`${e.tagName.toLowerCase()}.${e.className} "${e.textContent.trim().slice(0, 40)}" ${e.scrollWidth}>${e.clientWidth}`);
        });
        if (document.documentElement.scrollWidth > innerWidth) r.push('PÁGINA com rolagem lateral');
        return r;
      });
      const full = !acao;
      await p.screenshot({ path: `${out}/${nome}-${w}.png`, fullPage: full });
      console.log(`${nome} @${w}:`, estouros.length ? estouros : 'ok', erros.length ? erros : '');
      await p.close();
    }
    await ctx.close();
  }
  await b.close();
})();
