/*
 * Maré de Essências: página inicial.
 * Vitrines (banner, mais amados, Top 5, coleções em abas), perfumes por ocasião e teste para descobrir o perfume.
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
    Masculino: 'Amadeirados e frescos que marcam presença', Feminino: 'Florais e doces que deixam rastro', Unissex: 'Limpos e versáteis, para dividir',
    'Árabe': 'Intensos, doces e de longa duração', Nicho: 'Assinaturas raras para quem quer ser lembrado', Teen: 'Leves, alegres e fáceis de usar'
  };
  const destaqueCol = { Masculino: 51, Feminino: 1, Unissex: 26, 'Árabe': 20, Nicho: 10, Teen: 59 };
  $('#col-tiles').innerHTML = M.colecoes.map((cat, i) => {
    const p = byId(destaqueCol[cat]);
    return `<a class="col-tile reveal ${M.tema(cat)}" style="--d:${M.atraso(i)}" href="catalogo.html?cat=${encodeURIComponent(cat)}">
      <span class="col-copy"><span class="col-name">${M.plural[cat]}</span><span class="col-desc">${chamadas[cat]}</span>
      <span class="col-go">Ver coleção <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-5-5 5 5-5 5"/></svg></span></span>
      ${p ? `<span class="col-art${M.mediaAttrs(p)}">${M.media(p)}</span>` : ''}
      <svg class="col-wave" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 22c50-14 100-14 150 0s100 14 150 0 70-10 100-6"/></svg></a>`;
  }).join('');

  /* ---------- Presente na medida: uma faixa de preço por cartão ---------- */
  const preferidos = new Set([...M.maisAmados, ...(window.MareDados.top5 || [])]);
  $('#gift-grid').innerHTML = M.faixas.map((f, i) => {
    const lista = M.produtos.filter((p) => p.foto && M.naFaixa(p, f.id))
      .sort((a, b) => (preferidos.has(b.id) - preferidos.has(a.id)) || a.preco - b.preco);
    const fotos = [], cats = new Set();
    lista.forEach((p) => { if (fotos.length < 3 && !cats.has(p.cat)) { cats.add(p.cat); fotos.push(p); } });
    lista.forEach((p) => { if (fotos.length < 3 && !fotos.includes(p)) fotos.push(p); });
    const nomes = fotos.map((p) => p.nome).join(', ');
    return `<a class="gift reveal" style="--d:${M.atraso(i)}" href="catalogo.html?preco=${f.id}&amp;ordem=menor-preco">
      <span class="gift-fan" aria-hidden="true">${fotos.map((p) => `<img src="${p.foto}" alt="" loading="lazy" decoding="async">`).join('')}</span>
      <span class="gift-price">${f.nome}</span>
      <span class="gift-names">${M.esc(nomes)}${lista.length > 3 ? ' e mais' : ''}</span>
      <span class="col-go">Ver opções <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-5-5 5 5-5 5"/></svg></span></a>`;
  }).join('');
  $('#gift-wa').href = M.waLink('Olá! Quero dar um perfume de presente. Posso te contar um pouco sobre a pessoa e o valor para vocês me indicarem opções?');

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
      <button class="link-btn" data-fav="${p.id}" data-label="curto" aria-pressed="${M.naSacola(p.id)}">${M.heart} <span>${M.naSacola(p.id) ? 'Na sacola' : 'Pôr na sacola'}</span><span class="sr-only"> ${M.esc(p.nome)}</span></button>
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

  /* ---------- Banner: um perfume por coleção, com as notas em volta do frasco ----------
     Troca sozinho a cada 7 s (pausa com o mouse em cima, com foco ou fora da tela).
     Com redução de movimento não troca sozinho; as setas continuam funcionando. */
  const destaques = [14, 2, 20, 10, 26, 60].map(byId).filter((p) => p && p.foto);
  const stage = $('#hx-stage'), hero = $('#hero');
  const camadas = ['Saída', 'Coração', 'Fundo'];
  let hx = 0, timer = 0, pausado = false, visivel = true;
  const notasDe = (p) => (p.piramide || [p.notas, '', '']).map((c) => c.split(' · ').slice(0, 2).join(' · '));
  function mostrarDestaque(i) {
    hx = (i + destaques.length) % destaques.length;
    const p = destaques[hx], url = M.linkProduto(p);
    hero.dataset.col = M.tema(p.cat);
    stage.classList.remove('is-in'); void stage.offsetWidth; stage.classList.add('is-in');
    $('#hx-tag').textContent = M.plural[p.cat];
    $$('#hx-dots button').forEach((d, k) => d.setAttribute('aria-current', k === hx ? 'true' : 'false'));
    const plate = $('#hx-plate');
    plate.href = url;
    plate.innerHTML = M.media(p, true);
    plate.style.background = p.fundo && p.fundo.toLowerCase() !== '#ffffff' ? p.fundo : '';
    plate.setAttribute('aria-label', `Ver ${p.nome}, ${p.marca}`);
    $('#hx-notes').innerHTML = notasDe(p).map((n, k) => n ? `<li class="hx-note n${k}"><small>${camadas[k]}</small>${n}</li>` : '').join('');
    $('#hx-buy').innerHTML = `<span class="hx-brand">${p.marca}</span>
      <a class="hx-name" href="${url}">${p.nome}</a>
      <span class="hx-sub">${[p.sub, p.conc].filter(Boolean).join(' · ')}</span>
      <span class="hx-row"><span class="hx-price">${M.precoTexto(p)}${p.tamanhoPadrao ? `<small>${p.tamanhoPadrao} ml</small>` : ''}</span>
      <button class="btn btn-gold hx-cta" data-comprar="${p.id}"${p.tamanhos ? ` data-ml="${p.tamanhoPadrao}"` : ''}>Comprar</button></span>`;
  }
  const autoplay = () => !M.reduceMotion.matches && !pausado && visivel && !document.hidden;
  function agendar() {
    clearTimeout(timer);
    stage.classList.toggle('is-playing', autoplay());
    if (autoplay()) timer = setTimeout(() => { mostrarDestaque(hx + 1); agendar(); }, 7000);
  }
  if (destaques.length) {
    $('#hx-dots').innerHTML = destaques.map((p, k) => `<button type="button" class="${M.tema(p.cat)}" data-hx="${k}" aria-label="${M.plural[p.cat]}: ${M.esc(p.nome)}"></button>`).join('');
    mostrarDestaque(0);
    $$('[data-hx]').forEach((b) => b.addEventListener('click', () => { mostrarDestaque(Number(b.dataset.hx)); agendar(); }));
    stage.addEventListener('pointerenter', () => { pausado = true; agendar(); });
    stage.addEventListener('pointerleave', () => { pausado = false; agendar(); });
    stage.addEventListener('focusin', () => { pausado = true; agendar(); });
    stage.addEventListener('focusout', (e) => { if (!stage.contains(e.relatedTarget)) { pausado = false; agendar(); } });
    document.addEventListener('visibilitychange', agendar);
    if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { visivel = e.isIntersecting; agendar(); }).observe(stage);
    let x0 = null;
    stage.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) { mostrarDestaque(hx + (dx < 0 ? 1 : -1)); agendar(); }
    });
    agendar();
  }

  /* ---------- Descubra o seu perfume (três perguntas) ---------- */
  const perguntas = {
    quem: [
      { v: 'Masculino', t: 'Masculino', d: 'Amadeirados, frescos e especiados' },
      { v: 'Feminino', t: 'Feminino', d: 'Florais, doces e luminosos' },
      { v: '', t: 'Tanto faz', d: 'Mostrar todos, inclusive unissex' }
    ],
    momento: M.ocasioes.map((o) => ({ v: o.id, t: o.nome })),
    cheiro: [
      { v: 'Fresco', t: 'Limpo e fresco', d: 'Cítricos, notas marinhas e ervas. Sensação de banho tomado.' },
      { v: 'Floral', t: 'Floral', d: 'Rosa, jasmim e flor de laranjeira. Delicado e elegante.' },
      { v: 'Amadeirado', t: 'Amadeirado', d: 'Cedro, sândalo e vetiver. Sóbrio e seguro.' },
      { v: 'Oriental', t: 'Doce e quente', d: 'Baunilha, âmbar e especiarias. Marcante e envolvente.' }
    ]
  };
  const escolha = { quem: 'Masculino', momento: 'noite', cheiro: 'Oriental' };
  const opcao = (grupo, o) => `<label class="q-opt"><input type="radio" name="${grupo}" value="${o.v}"${escolha[grupo] === o.v ? ' checked' : ''}><span><b>${o.t}</b>${o.d ? `<small>${o.d}</small>` : ''}</span></label>`;
  $('#q-quem').innerHTML = perguntas.quem.map((o) => opcao('quem', o)).join('');
  $('#q-momento').innerHTML = perguntas.momento.map((o) => opcao('momento', o)).join('');
  $('#q-cheiro').innerHTML = perguntas.cheiro.map((o) => opcao('cheiro', o)).join('');
  const dicaConc = {
    dia: 'Dica: para o dia a dia, Eau de Toilette é leve e pode ser reaplicado.',
    trabalho: 'Dica: no trabalho, poucas borrifadas bastam. Eau de Toilette ou Eau de Parfum leve.',
    calor: 'Dica: no calor, prefira perfumes frescos e Eau de Toilette, que não pesam.',
    encontro: 'Dica: para um encontro, Eau de Parfum fica mais tempo perto da pele.',
    noite: 'Dica: à noite, Eau de Parfum ou Parfum duram mais e marcam presença.',
    frio: 'Dica: no frio, notas quentes e Eau de Parfum rendem mais.'
  };
  /* Frasco que enche: a cor do líquido segue o tipo de cheiro escolhido.
     A cada resposta o frasco esvazia um pouco e volta a encher (só com movimento liberado). */
  const corCheiro = { Fresco: '#5fc4d8', Floral: '#e889a8', Amadeirado: '#a8743f', Oriental: '#d9962e' };
  const fill = $('#finder-fill');
  fill.innerHTML = `<svg viewBox="0 0 120 200" focusable="false">
      <defs><clipPath id="fb-clip"><rect x="16" y="58" width="88" height="134" rx="18"/></clipPath>
      <linearGradient id="fb-shine" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".25" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
      <rect class="fb-cap" x="42" y="8" width="36" height="30" rx="6"/><rect class="fb-neck" x="52" y="38" width="16" height="20" rx="2"/>
      <g clip-path="url(#fb-clip)"><g class="fb-liquid"><path class="fb-wave" d="M-120 6c15-8 30-8 45 0s30 8 45 0 30-8 45 0 30 8 45 0 30-8 45 0 30 8 45 0 30-8 45 0 30 8 45 0V220h-360Z"/>
      <circle class="fb-bub b1" cx="40" cy="120" r="2.6"/><circle class="fb-bub b2" cx="70" cy="140" r="2"/><circle class="fb-bub b3" cx="86" cy="110" r="1.6"/></g></g>
      <rect class="fb-glass" x="16" y="58" width="88" height="134" rx="18"/><rect x="22" y="64" width="40" height="122" rx="14" fill="url(#fb-shine)"/>
    </svg><span class="fb-stream"></span>`;
  let enchido = false, ttFill = 0;
  function encher() {
    fill.style.setProperty('--liq', corCheiro[escolha.cheiro]);
    if (!enchido || M.reduceMotion.matches) return;
    clearTimeout(ttFill);
    fill.classList.add('is-pouring'); fill.classList.remove('is-full');
    ttFill = setTimeout(() => { fill.classList.add('is-full'); setTimeout(() => fill.classList.remove('is-pouring'), 900); }, 420);
  }
  if ('IntersectionObserver' in window && !M.reduceMotion.matches) {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); fill.classList.add('is-pouring'); setTimeout(() => { fill.classList.add('is-full'); enchido = true; setTimeout(() => fill.classList.remove('is-pouring'), 1400); }, 150); } }, { threshold: .6 });
    io.observe(fill);
  } else { fill.classList.add('is-full'); }

  function sugerir() {
    encher();
    const quemOk = (p) => !escolha.quem || p.cat === escolha.quem || p.cat === 'Unissex';
    const lista = M.produtos.filter((p) => p.foto && p.preco && quemOk(p))
      .map((p) => ({ p, s: (p.ocasioes.includes(escolha.momento) ? 2 : 0) + (p.familia === escolha.cheiro ? 2 : 0) + (p.cat === escolha.quem ? 0.5 : 0) }))
      .filter((x) => x.s >= 2).sort((a, b) => b.s - a.s || a.p.preco - b.p.preco);
    const top = lista.slice(0, 3).map((x) => x.p);
    $('#finder-list').innerHTML = top.length
      ? top.map((p) => `<a class="finder-item" href="${M.linkProduto(p)}"><span class="sel-thumb${M.mediaAttrs(p)}">${M.media(p)}</span><span><small>${p.marca}</small><b>${p.nome}</b><em>${p.notas}</em></span><strong>${M.precoTexto(p)}</strong></a>`).join('')
      : '<p class="empty">Nenhum perfume com essa combinação. Troque uma das respostas ou peça ajuda no WhatsApp.</p>';
    $('#finder-tip').textContent = dicaConc[escolha.momento] || '';
    const u = new URLSearchParams();
    if (escolha.quem) u.set('cat', escolha.quem);
    u.set('ocasiao', escolha.momento); u.set('familia', escolha.cheiro);
    $('#finder-all').href = `catalogo.html?${u}`;
    $('#finder-all').textContent = lista.length > 3 ? 'Ver todas as opções' : 'Ver no catálogo';
    const nomeCheiro = perguntas.cheiro.find((o) => o.v === escolha.cheiro).t.toLowerCase();
    $('#finder-wa').href = M.waLink(`Olá! Fiz o teste no site da Maré de Essências: perfume ${escolha.quem ? escolha.quem.toLowerCase() : 'sem preferência de gênero'}, para ${M.ocasiaoPorId[escolha.momento].nome.toLowerCase()}, com cheiro ${nomeCheiro}. Pode me indicar?`);
  }
  $('#finder').addEventListener('change', (e) => { if (e.target.name) { escolha[e.target.name] = e.target.value; sugerir(); } });
  sugerir();

  /* ---------- Perfume em destaque na seção "Por que comprar" ---------- */
  const sp = $('#story-pick'), pd = byId(sp.dataset.produto);
  if (pd) sp.innerHTML = `<a class="sp-photo${M.mediaAttrs(pd)}" href="${M.linkProduto(pd)}">${M.media(pd)}</a>
    <div class="sp-info"><small>${pd.marca}</small><b>${pd.nome}</b><span>${M.precoTexto(pd)}${pd.tamanhos ? ` · ${pd.tamanhoPadrao} ml` : ''}</span>
    <button class="btn btn-gold btn-block" data-comprar="${pd.id}">Comprar</button></div>`;

  /* ---------- Exemplo de mensagem do pedido ---------- */
  const ex = byId(14);
  if (ex) $('#chat-pedido').innerHTML = `Olá! 👋 Quero fazer um pedido.<br>🛍️ 1x ${ex.nome} (${ex.marca}) · ${M.precoTexto(ex)}<br>🛵 Entrega em Eldorado do Sul<br>💳 Pagamento: Pix`;

  M.initShell();
})();
