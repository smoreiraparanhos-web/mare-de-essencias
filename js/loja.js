/*
 * Maré de Essências: página inicial.
 * Vitrines (mais amados, Top 5, coleções em abas), perfumes por ocasião e pirâmide olfativa.
 * Dados em js/produtos.js; cartões, sacola e WhatsApp em js/base.js.
 */
(() => {
  'use strict';

  const M = window.Mare;
  const { $, $$, byId } = M;

  /* ---------- Molduras com foto de produto (banner e história) ---------- */
  $$('[data-frame]').forEach((el) => {
    const p = byId(el.dataset.frame);
    if (!p || !p.foto) return;
    el.innerHTML = `<a href="${M.linkProduto(p)}" class="frame-link"><img src="${p.foto}" alt="Frasco de ${M.esc(p.nome)}, ${M.esc(p.marca)}" decoding="async"${el.dataset.eager ? '' : ' loading="lazy"'}>
      <figcaption><span class="brand">${p.marca}</span><b>${p.nome}</b></figcaption></a>`;
  });

  /* ---------- Compre por coleção ---------- */
  const chamadas = {
    Masculino: 'Quentes, amadeirados e marcantes', Feminino: 'Florais, delicados e envolventes', Unissex: 'Para dividir, sem regras',
    'Árabe': 'Intensos, doces e duradouros', Nicho: 'Criações raras e autorais', Teen: 'Leves e divertidos'
  };
  const destaqueCol = { Masculino: 51, Feminino: 1, Unissex: 26, 'Árabe': 20, Nicho: 10 };
  $('#col-tiles').innerHTML = M.colecoes.map((cat, i) => {
    const n = M.produtos.filter((p) => p.cat === cat).length;
    const p = byId(destaqueCol[cat]);
    const arte = p ? `<span class="col-art${M.mediaAttrs(p)}">${M.media(p)}</span>`
      : '<span class="col-art col-art-teen" aria-hidden="true"><i></i><i></i><i></i></span>';
    return `<a class="col-tile reveal ${M.tema(cat)}" style="--d:${M.atraso(i)}" href="catalogo.html?cat=${encodeURIComponent(cat)}">
      <span class="col-copy"><span class="col-kicker">${n ? 'Coleção' : 'Em breve'}</span>
      <span class="col-name">${M.plural[cat]}</span><span class="col-desc">${chamadas[cat]}</span></span>${arte}</a>`;
  }).join('');

  /* ---------- Os mais amados ---------- */
  $('#loved-rail').innerHTML = M.maisAmados.map((id) => M.card(byId(id))).join('');
  $$('[data-rail]').forEach((b) => b.addEventListener('click', () => {
    const rail = document.getElementById(b.dataset.rail);
    rail.scrollBy({ left: Number(b.dataset.dir) * rail.clientWidth * 0.8, behavior: M.reduceMotion.matches ? 'auto' : 'smooth' });
  }));

  /* ---------- Top 5 ---------- */
  $('#top-grid').innerHTML = M.top5.map((id, i) => {
    const p = byId(id);
    return `<li class="top-card reveal" style="--d:${M.atraso(i)}">
      <a class="top-media${M.mediaAttrs(p)}" href="${M.linkProduto(p)}" tabindex="-1" aria-hidden="true">${M.media(p)}</a>
      <span class="brand">${p.marca}</span>
      <h3><a href="${M.linkProduto(p)}">${p.nome}</a></h3>
      <span class="top-sub">${p.sub || p.familia}</span>
      <span class="top-price">${M.precoTexto(p)}</span>
      <button class="link-btn" data-fav="${p.id}" data-label="curto" aria-pressed="${M.sacola.has(p.id)}">${M.heart} <span>${M.sacola.has(p.id) ? 'Na sacola' : 'Pôr na sacola'}</span><span class="sr-only"> ${M.esc(p.nome)}</span></button>
    </li>`;
  }).join('');

  /* ---------- Coleções em abas (cada coleção com seu tema) ---------- */
  const tabs = $$('[data-tab]'), panel = $('#tab-panel'), section = $('#colecoes'), verTodos = $('#open-catalog');
  const tabList = tabs[0].parentElement;

  /* Indicador que desliza até a aba ativa. A posição vai em variáveis CSS (--ix, --iw)
     e o CSS anima com transform; sem animação na primeira pintura e ao redimensionar. */
  function moverIndicador(animar = true) {
    const alvo = tabs.find((t) => t.getAttribute('aria-selected') === 'true');
    tabList.classList.toggle('no-anim', !animar);
    tabList.style.setProperty('--ix', `${alvo.offsetLeft}px`);
    tabList.style.setProperty('--iw', `${alvo.offsetWidth}px`);
    tabList.classList.add('has-indicator');
  }

  function showTab(cat, focus = false) {
    const primeira = !tabList.classList.contains('has-indicator');
    tabs.forEach((t) => {
      const on = t.dataset.tab === cat;
      t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
      if (on) { panel.setAttribute('aria-labelledby', t.id); if (focus) t.focus(); }
    });
    moverIndicador(!primeira);
    M.aplicarTema(section, cat);
    const list = M.produtos.filter((p) => p.cat === cat).sort(M.comFotoPrimeiro).slice(0, 8);
    panel.classList.remove('swap'); void panel.offsetWidth; panel.classList.add('swap');
    panel.innerHTML = list.length ? list.map(M.card).join('') : `<div class="empty-col">
        <span class="eyebrow">Coleção ${M.plural[cat]}</span>
        <h3>Estamos montando esta seleção.</h3>
        <p>Enquanto isso, fale com a gente: indicamos opções leves e divertidas, na medida certa para cada idade.</p>
        <a class="btn btn-wa" href="${M.waLink(`Olá! Gostaria de sugestões de perfumes ${M.plural[cat].toLowerCase()}.`)}" target="_blank" rel="noopener">${M.waIcon}Pedir sugestões no WhatsApp</a>
      </div>`;
    verTodos.href = `catalogo.html?cat=${encodeURIComponent(cat)}`;
    verTodos.textContent = list.length ? `Ver todos os ${M.plural[cat].toLowerCase()}` : 'Ver catálogo completo';
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => showTab(t.dataset.tab));
    t.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); showTab(tabs[(i + d + tabs.length) % tabs.length].dataset.tab, true); }
    });
  });
  showTab('Masculino');
  /* As larguras das abas mudam quando a fonte carrega e quando a tela muda de tamanho. */
  if (document.fonts) document.fonts.ready.then(() => moverIndicador(false));
  let resizeRaf = 0;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(resizeRaf);
    resizeRaf = requestAnimationFrame(() => moverIndicador(false));
  });

  /* ---------- Para cada ocasião ---------- */
  const textosOcasiao = {
    dia: { texto: 'Leves e versáteis, para usar da manhã ao fim da tarde sem pensar duas vezes.', notas: 'Cítricos, bergamota, lavanda, chá verde e almíscar limpo', cta: 'Ver todos para o dia a dia' },
    trabalho: { texto: 'Presença elegante e discreta, que se percebe de perto e não incomoda quem divide a sala com você.', notas: 'Íris, lavanda, sálvia, cedro e vetiver', cta: 'Ver todos para o trabalho' },
    calor: { texto: 'Frescos e luminosos, que não pesam quando a temperatura sobe.', notas: 'Limão, toranja, notas marinhas, menta e hortelã', cta: 'Ver todos para dias quentes' },
    encontro: { texto: 'Perfumes que se sentem no abraço: macios, envolventes e com personalidade.', notas: 'Rosa, jasmim, flor de laranjeira, baunilha e fava tonka', cta: 'Ver todos para um encontro' },
    noite: { texto: 'Mais intensos e marcantes, para jantares, festas e eventos que vão até tarde.', notas: 'Âmbar, couro, oud, especiarias e baunilha', cta: 'Ver todos para a noite' },
    frio: { texto: 'Notas quentes que ganham corpo no frio e combinam com roupas mais pesadas.', notas: 'Canela, cardamomo, tabaco, praliné e madeiras', cta: 'Ver todos para dias frios' }
  };
  const ocTabs = $('#oc-tabs');
  ocTabs.innerHTML = M.ocasioes.map((o, i) => `<button role="tab" id="oc-${o.id}" data-oc="${o.id}" aria-controls="oc-panel" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ''}>${o.nome}</button>`).join('');
  const ocBtns = $$('[data-oc]');
  function showOcasiao(id, focus = false) {
    ocBtns.forEach((b) => {
      const on = b.dataset.oc === id;
      b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1;
      if (on) { $('#oc-panel').setAttribute('aria-labelledby', b.id); if (focus) b.focus(); }
    });
    const o = M.ocasiaoPorId[id], tx = textosOcasiao[id];
    $('#oc-name').textContent = o.nome;
    $('#oc-text').textContent = tx.texto;
    $('#oc-notes').textContent = tx.notas;
    const go = $('#oc-go'); go.textContent = tx.cta; go.href = `catalogo.html?ocasiao=${id}`;
    /* Só perfumes com foto e preço; um de cada marca para variar a vitrine. */
    const marcas = new Set();
    const cands = M.produtos.filter((p) => p.ocasioes.includes(id) && p.foto && p.preco)
      .sort((a, b) => a.ocasioes.length - b.ocasioes.length || b.preco - a.preco)
      .filter((p) => !marcas.has(p.marca) && marcas.add(p.marca));
    /* Um masculino, um feminino e o próximo da lista (qualquer coleção). */
    const masc = cands.find((p) => p.cat === 'Masculino'), fem = cands.find((p) => p.cat === 'Feminino');
    const lista = [masc, fem].filter(Boolean);
    cands.forEach((p) => { if (lista.length < 3 && !lista.includes(p)) lista.push(p); });
    $('#oc-grid').innerHTML = lista.map(M.card).join('');
    M.syncFavs();
  }
  ocBtns.forEach((b, i) => {
    b.addEventListener('click', () => showOcasiao(b.dataset.oc));
    b.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); showOcasiao(ocBtns[(i + d + ocBtns.length) % ocBtns.length].dataset.oc, true); }
    });
  });
  showOcasiao(M.ocasioes[0].id);

  /* ---------- Pirâmide olfativa ---------- */
  const camadas = [
    { tempo: 'Primeiros 15 minutos', titulo: 'A primeira impressão', texto: 'É o que você sente assim que borrifa. Costumam ser notas leves e brilhantes, como limão, bergamota e frutas. Passam rápido, por isso vale esperar um pouco antes de decidir.' },
    { tempo: 'De 30 minutos a algumas horas', titulo: 'A alma do perfume', texto: 'Quando a saída vai embora, aparece o coração: flores, especiarias e frutas mais suaves. É aqui que você descobre a personalidade da fragrância.' },
    { tempo: 'O que fica até o fim do dia', titulo: 'A lembrança na pele', texto: 'As notas de fundo são as mais profundas, como baunilha, âmbar, madeiras e almíscar. São elas que fazem o seu perfume ser notado horas depois.' }
  ];
  const pyBtns = $$('.py-buttons button'), pyLayers = $$('.py-layer');
  function showLayer(i) {
    pyBtns.forEach((b, k) => b.setAttribute('aria-selected', k === i));
    pyLayers.forEach((l, k) => l.classList.toggle('on', k === i));
    $('#py-time').textContent = camadas[i].tempo;
    $('#py-title').textContent = camadas[i].titulo;
    $('#py-desc').textContent = camadas[i].texto;
    const box = $('.py-text'); box.classList.remove('swap'); void box.offsetWidth; box.classList.add('swap');
  }
  pyBtns.forEach((b) => b.addEventListener('click', () => showLayer(Number(b.dataset.layer))));
  pyLayers.forEach((l) => l.addEventListener('click', () => showLayer(Number(l.dataset.layer))));
  showLayer(0);

  M.initShell();
})();
