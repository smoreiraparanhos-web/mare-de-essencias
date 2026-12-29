/*
 * Maré de Essências: partes comuns a todas as páginas.
 * Contato pelo WhatsApp, sacola com pedido pelo WhatsApp (guardada no navegador), cartões de produto,
 * busca rápida, menu do celular e temas por coleção.
 * Depende de js/produtos.js (carregado antes).
 */
(() => {
  'use strict';

  const D = window.MareDados;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Contato ---------- */
  const WHATS = '5551998561648';
  const WHATS_TXT = '(51) 99856-1648';
  const waLink = (msg) => `https://wa.me/${WHATS}?text=${encodeURIComponent(msg)}`;
  const waProduto = (p) => waLink(`Olá! Vi o ${p.nome} (${p.marca}) no site da Maré de Essências e gostaria de saber o preço e a disponibilidade.`);
  const waIcon = '<svg class="wa-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2a8.7 8.7 0 0 0-7.5 13.1L3.3 20.8l4.6-1.2A8.7 8.7 0 1 0 12 3.2Z"/><path d="M9.1 7.9c.2-.4.4-.4.7-.4h.5c.2 0 .4 0 .5.4l.7 1.7c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.4.8 1.3 1.8 2.5 2.4.2.1.4.1.5-.1l.7-.8c.2-.2.3-.2.6-.1l1.6.8c.2.1.4.2.4.4 0 .4-.1 1.1-.6 1.5-.5.5-1.4.8-2.3.6-1.1-.3-2.6-.9-4-2.4-1.3-1.3-2-2.7-2.2-3.6-.2-1 .2-1.8.4-2.1Z" class="wa-phone"/></svg>';

  /* ---------- Coleções e temas ---------- */
  const plural = { Masculino: 'Masculinos', Feminino: 'Femininos', Unissex: 'Unissex', 'Árabe': 'Árabes', Nicho: 'Nicho', Teen: 'Teen' };
  const famPlural = { Fresco: 'Frescos', Floral: 'Florais', Amadeirado: 'Amadeirados', Oriental: 'Orientais' };
  const tema = (cat) => ({ Masculino: 'tema-masculino', Feminino: 'tema-feminino', Unissex: 'tema-unissex', 'Árabe': 'tema-arabe', Nicho: 'tema-nicho', Teen: 'tema-teen' }[cat] || 'tema-neutro');
  const temas = ['tema-masculino', 'tema-feminino', 'tema-unissex', 'tema-arabe', 'tema-nicho', 'tema-teen', 'tema-neutro'];
  const aplicarTema = (el, cat) => { el.classList.remove(...temas); el.classList.add(tema(cat)); };

  /* Faixas de preço (pelo preço do tamanho padrão, o mesmo do cartão). Usadas no catálogo (?preco=ate-300) e em "Presente na medida". */
  const faixas = [
    { id: 'ate-300', nome: 'Até R$ 300', min: 0, max: 300 },
    { id: '300-500', nome: 'R$ 300 a R$ 500', min: 300, max: 500 },
    { id: '500-800', nome: 'R$ 500 a R$ 800', min: 500, max: 800 },
    { id: '800-mais', nome: 'Acima de R$ 800', min: 800, max: Infinity }
  ];
  const faixaPorId = Object.fromEntries(faixas.map((f) => [f.id, f]));
  const naFaixa = (p, id) => { const f = faixaPorId[id]; return !!(f && p.preco && p.preco >= f.min && p.preco < f.max); };

  const byId = (id) => D.produtos.find((p) => p.id === Number(id));
  const comFotoPrimeiro = (a, b) => ((b.foto ? 2 : 0) + (b.preco ? 1 : 0)) - ((a.foto ? 2 : 0) + (a.preco ? 1 : 0));
  /* Cada perfume tem uma página própria (gerada por scripts/gerar-paginas.js). */
  const linkProduto = (p) => (p.slug ? `perfume-${p.slug}.html` : `perfume.html?id=${p.id}`);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- Ocasiões: que notas aparecem em cada momento ---------- */
  const ocasioes = D.ocasioes;
  const ocasiaoPorId = Object.fromEntries(ocasioes.map((o) => [o.id, o]));
  const listaNotas = (txt) => {
    const n = txt.split(' · ').map((x) => x.toLowerCase()).slice(0, 3);
    return n.length > 1 ? `${n.slice(0, -1).join(', ')} e ${n[n.length - 1]}` : n[0];
  };
  const frasesOcasiao = {
    dia: (n) => `A saída de ${n} deixa o perfume leve e fácil de usar a qualquer hora.`,
    trabalho: (n) => `De perto, o que se sente é ${n}: presença discreta, sem invadir o espaço de quem está ao lado.`,
    calor: (n, pl) => `${n.charAt(0).toUpperCase() + n.slice(1)} na abertura ${pl ? 'refrescam' : 'refresca'}; prefira poucas borrifadas no pescoço e nos pulsos.`,
    encontro: (n) => `O coração de ${n} é a parte que fica no abraço e se percebe de perto.`,
    noite: (n) => `O fundo de ${n} é o que segura o perfume na pele ao longo da noite.`,
    frio: (n, pl) => `No frio, ${n} ${pl ? 'ganham' : 'ganha'} corpo e ${pl ? 'combinam' : 'combina'} com roupas mais pesadas.`
  };
  /* Devolve [{ nome, texto }] para cada ocasião do perfume, usando as notas da camada certa. */
  const dicasOcasiao = (p) => (p.ocasioes || []).map((id) => {
    const o = ocasiaoPorId[id];
    const fonte = p.piramide ? p.piramide[o.camada] : (p.principais || p.notas);
    return { id, nome: o.nome, texto: frasesOcasiao[id](listaNotas(fonte), fonte.includes(' · ') || /s$/.test(fonte)) };
  });

  /* ---------- Cores e frasco ilustrado (sem foto) ---------- */
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const toHex = (c) => '#' + c.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
  const mix = (a, b, k) => { const A = hex(a), B = hex(b); return toHex(A.map((v, i) => v + (B[i] - v) * k)); };
  let uid = 0;
  function bottleSVG(p) {
    const u = 'b' + (++uid), L = p.liquido, C = p.tampa;
    const shapes = {
      classic: { body: '<rect x="40" y="112" width="120" height="168" rx="20"/>', neck: [84, 94, 32, 22], cap: '<rect x="66" y="40" width="68" height="58" rx="9"/>' },
      round: { body: '<circle cx="100" cy="200" r="80"/>', neck: [84, 104, 32, 20], cap: '<rect x="70" y="50" width="60" height="58" rx="28"/>' },
      tall: { body: '<rect x="58" y="92" width="84" height="188" rx="16"/>', neck: [86, 76, 28, 20], cap: '<rect x="73" y="26" width="54" height="54" rx="7"/>' },
      square: { body: '<rect x="34" y="122" width="132" height="158" rx="12"/>', neck: [84, 106, 32, 20], cap: '<rect x="70" y="58" width="60" height="52" rx="5"/>' },
      facet: { body: '<polygon points="62,112 138,112 170,150 170,244 138,280 62,280 30,244 30,150"/>', neck: [84, 96, 32, 20], cap: '<polygon points="74,40 126,40 138,70 126,100 74,100 62,70"/>' },
      drop: { body: '<path d="M100 98C64 148 36 186 36 220a64 60 0 0 0 128 0c0-34-28-72-64-122Z"/>', neck: [87, 82, 26, 22], cap: '<circle cx="100" cy="54" r="30"/>' }
    };
    const s = shapes[p.forma] || shapes.classic;
    const [nx, ny, nw, nh] = s.neck;
    return `<svg class="bottle-svg" viewBox="0 0 200 300" role="img" aria-label="Ilustração do frasco de ${esc(p.nome)}">
      <defs>
        <linearGradient id="${u}l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(L, '#ffffff', .45)}"/><stop offset="1" stop-color="${mix(L, '#000000', .12)}"/></linearGradient>
        <linearGradient id="${u}c" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${mix(C, '#000000', .22)}"/><stop offset=".45" stop-color="${mix(C, '#ffffff', .45)}"/><stop offset="1" stop-color="${mix(C, '#000000', .12)}"/></linearGradient>
        <linearGradient id="${u}g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".35" stop-color="#fff" stop-opacity=".08"/><stop offset=".8" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".35"/></linearGradient>
        <clipPath id="${u}k">${s.body}</clipPath>
      </defs>
      <ellipse cx="100" cy="288" rx="78" ry="8" fill="#3a2a20" opacity=".14"/>
      <rect x="${nx}" y="${ny}" width="${nw}" height="${nh + 4}" fill="${mix(C, '#000000', .1)}"/>
      <g fill="url(#${u}c)">${s.cap}</g>
      <g clip-path="url(#${u}k)">
        <rect width="200" height="300" fill="url(#${u}l)"/><rect width="200" height="300" fill="url(#${u}g)"/>
        <rect x="52" y="100" width="9" height="170" rx="4.5" fill="#fff" opacity=".5"/>
      </g>
      <g fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="3">${s.body}</g>
    </svg>`;
  }

  const media = (p, eager = false) => p.foto
    ? `<img class="photo${p.alta ? ' fit' : ''}" src="${p.foto}" alt="Frasco de ${esc(p.nome)}, ${esc(p.marca)}" ${eager ? '' : 'loading="lazy" '}decoding="async">`
    : bottleSVG(p);
  const mediaAttrs = (p) => p.foto ? ` has-photo" style="--photo-bg:${p.fundo}` : `" style="--tint:${mix(p.liquido, '#fbf6f1', .72)}`;

  /* Resumo de notas para o cartão. */
  const notasCurtas = (p) => p.notas;

  /* ---------- Sacola, guardada só neste navegador ---------- */
  /* Chave do item -> quantidade. A chave é "id" ou "id:ml" (perfume com tamanhos).
     Lê também a antiga "seleção" (cada perfume com 1 unidade). */
  const KEY = 'mare-sacola';
  const sacola = new Map();
  const tamanhoDe = (p, ml) => (p.tamanhos || []).find((t) => t.ml === Number(ml));
  const chave = (p, ml) => {
    if (!p.tamanhos) return String(p.id);
    const t = tamanhoDe(p, ml) || tamanhoDe(p, p.tamanhoPadrao);
    return `${p.id}:${t.ml}`;
  };
  /* "8:50" -> { p, t } (t = tamanho escolhido ou undefined); chave inválida -> null */
  const item = (k) => {
    const [id, ml] = String(k).split(':');
    const p = byId(id);
    if (!p) return null;
    if (!p.tamanhos) return ml === undefined ? { p } : null;
    const t = tamanhoDe(p, ml);
    return t ? { p, t } : null;
  };
  const precoItem = ({ p, t }) => (t ? t.preco : p.preco);
  const rotuloTamanho = (t) => (t && t.ml ? `${t.ml} ml` : '');
  const naSacola = (id) => [...sacola.keys()].some((k) => k.split(':')[0] === String(id));
  try {
    const salva = JSON.parse(localStorage.getItem(KEY));
    if (salva && typeof salva === 'object') Object.entries(salva).forEach(([k, q]) => {
      let it = item(k);
      if (!it && byId(k)) it = item(chave(byId(k)));  /* sacola antiga, antes dos tamanhos */
      if (it && q > 0) sacola.set(chave(it.p, it.t && it.t.ml), Math.min(9, Number(q)));
    });
    else (JSON.parse(localStorage.getItem('mare-selecao')) || []).forEach((id) => byId(id) && sacola.set(chave(byId(id)), 1));
  } catch (e) { /* sem armazenamento: a sacola vale só nesta página */ }
  const salvar = () => { try { localStorage.setItem(KEY, JSON.stringify(Object.fromEntries(sacola))); } catch (e) { /* ignora */ } };
  const qtdTotal = () => [...sacola.values()].reduce((s, q) => s + q, 0);
  const heart = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V7a3 3 0 0 1 6 0v1"/></svg>';
  /* Preço em reais: "R$ 1.250,00" ou "R$ 89,90". Sem preço cadastrado: null. */
  const reais = (v) => 'R$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  /* Preço do cartão: reais grandes e centavos menores, para ler de relance. */
  const precoCartao = (p) => (p.preco ? reais(p.preco).replace(/(,\d\d)$/, '<small>$1</small>') : 'Sob consulta');
  /* "100 ml · Eau de Parfum": o que diferencia um frasco do outro na comparação de preço. */
  const medida = (p) => [p.tamanhoPadrao ? `${p.tamanhoPadrao} ml` : '', p.conc].filter(Boolean).join(' · ');
  const precoTexto = (p) => (p.preco ? reais(p.preco) : 'Preço sob consulta');
  const precoOuConsulta = (v) => (v ? reais(v) : 'Sob consulta');

  function card(p) {
    const on = naSacola(p.id), url = linkProduto(p);
    return `<article class="product">
      <div class="product-media${mediaAttrs(p)}">
        <a class="media-link" href="${url}" tabindex="-1" aria-hidden="true">${media(p)}</a>
        <span class="chip">${p.familia}</span>${p.encomenda && !D.todosEncomenda ? '<span class="tag-encomenda">Sob encomenda</span>' : ''}
        <button class="fav" data-fav="${p.id}" aria-pressed="${on}" aria-label="${on ? 'Tirar' : 'Pôr'} ${esc(p.nome)} ${on ? 'da' : 'na'} sacola">${heart}</button>
      </div>
      <div class="product-info">
        <span class="brand">${p.marca}</span>
        <h3><a href="${url}">${p.nome}</a></h3>
        <p class="notes">${notasCurtas(p)}</p>
        <p class="medida">${medida(p)}</p>
        <div class="product-foot">
          <span class="price${p.preco ? ' has-price' : ''}">${precoCartao(p)}</span>
          <button class="mini-btn buy-btn" data-comprar="${p.id}" aria-label="Comprar ${esc(p.nome)}">Comprar</button>
        </div>
      </div>
    </article>`;
  }

  function syncFavs() {
    $$('[data-fav]').forEach((b) => {
      const id = Number(b.dataset.fav), on = naSacola(id), p = byId(id);
      b.setAttribute('aria-pressed', on);
      if (b.dataset.label === 'texto') b.querySelector('span').textContent = on ? 'Na sacola' : 'Pôr na sacola';
      else if (b.dataset.label === 'curto') b.querySelector('span').textContent = on ? 'Na sacola' : 'Pôr na sacola';
      else if (!b.classList.contains('pick')) b.setAttribute('aria-label', `${on ? 'Tirar' : 'Pôr'} ${p.nome} ${on ? 'da' : 'na'} sacola`);
    });
    const n = qtdTotal();
    $$('.bag-count').forEach((c) => { c.textContent = n; });
    const bag = $('#bag');
    if (bag) {
      bag.setAttribute('aria-label', `Minha sacola, ${n} ${n === 1 ? 'item' : 'itens'}`);
      bag.classList.remove('pop'); void bag.offsetWidth; bag.classList.add('pop');
    }
  }

  document.addEventListener('click', (e) => {
    const comprar = e.target.closest('[data-comprar]');
    if (comprar) {
      const k = chave(byId(comprar.dataset.comprar), comprar.dataset.ml);
      if (!sacola.has(k)) sacola.set(k, 1);
      salvar(); syncFavs(); abrirSelecao(byId(comprar.dataset.comprar));
      return;
    }
    const b = e.target.closest('[data-fav]');
    if (!b) return;
    const id = Number(b.dataset.fav);
    if (naSacola(id)) [...sacola.keys()].forEach((k) => { if (k.split(':')[0] === String(id)) sacola.delete(k); });
    else { sacola.set(chave(byId(id)), 1); aviso(byId(id)); }
    salvar(); syncFavs();
  });

  /* Aviso curto quando um perfume entra na sacola pelo ícone (sem abrir a sacola). */
  let avisoTimer;
  function aviso(p) {
    let el = $('#aviso-sacola');
    if (!el) {
      el = document.createElement('div');
      el.id = 'aviso-sacola'; el.className = 'aviso-sacola'; el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.innerHTML = `<span><b>Na sacola</b>${esc(p.nome)}</span><button type="button" data-open-bag>Ver sacola</button>`;
    el.querySelector('[data-open-bag]').addEventListener('click', () => { el.classList.remove('on'); abrirSelecao(); });
    el.classList.add('on');
    clearTimeout(avisoTimer); avisoTimer = setTimeout(() => el.classList.remove('on'), 4500);
  }

  /* ---------- Sacola: itens, entrega, pagamento e pedido pelo WhatsApp ---------- */
  const CIDADE = 'Eldorado do Sul e região';
  const pedido = { entrega: 'local', pagamento: 'Pix' };

  function mensagemPedido() {
    const itens = [...sacola].map(([k, q]) => [item(k), q]).filter(([it]) => it);
    const linhas = itens.map(([it, q]) => `🛍️ ${q}x ${it.p.nome} (${it.p.marca})${it.t && it.t.ml ? ' ' + rotuloTamanho(it.t) : ''}${it.p.encomenda && !D.todosEncomenda ? ' [sob encomenda]' : ''}${precoItem(it) ? ' · ' + reais(precoItem(it) * q) : ' · valor a confirmar'}`);
    const total = itens.reduce((s, [it, q]) => s + (precoItem(it) || 0) * q, 0);
    const semPreco = itens.some(([it]) => !precoItem(it));
    const f = (id) => { const el = $(id); return el ? el.value.trim() : ''; };
    const msg = ['Olá! 👋 Vim pelo site da Maré de Essências e quero fazer um pedido.', '', ...linhas, ''];
    if (total) msg.push(`💰 Total dos itens: ${reais(total)}${semPreco ? ' (mais os itens a confirmar)' : ''}`);
    if (pedido.entrega === 'local') msg.push(`🛵 Entrega em ${CIDADE}${f('#ped-bairro') ? ': ' + f('#ped-bairro') : ''}`);
    else msg.push(`📦 Envio para outra cidade${f('#ped-cep') ? ', CEP ' + f('#ped-cep') : ''}`);
    msg.push(`💳 Pagamento: ${pedido.pagamento === 'Pix' ? 'Pix' : 'cartão, por link de pagamento'}`);
    if (f('#ped-nome')) msg.push(`🙋 Nome: ${f('#ped-nome')}`);
    if (f('#ped-obs')) msg.push(`📝 Observação: ${f('#ped-obs')}`);
    msg.push('', pedido.entrega === 'local' ? 'Qual o valor da entrega e quando chega?' : 'Qual o valor do frete e o prazo de entrega?');
    return { texto: msg.join('\n'), total, semPreco };
  }

  function atualizarPedido() {
    const enviar = $('#send-selection');
    if (!enviar) return;
    const { texto, total, semPreco } = mensagemPedido();
    enviar.href = waLink(texto);
    const tot = $('#bag-total');
    if (tot) tot.innerHTML = total
      ? `<span>Total dos itens</span><b>${reais(total)}</b>${semPreco ? '<small>Alguns itens têm valor a confirmar na conversa.</small>' : ''}`
      : '<span>Total dos itens</span><b>A confirmar</b><small>O valor é informado na conversa pelo WhatsApp.</small>';
    const local = pedido.entrega === 'local';
    const bairro = $('#campo-bairro'), cep = $('#campo-cep');
    if (bairro) bairro.hidden = !local;
    if (cep) cep.hidden = local;
  }

  function abrirSelecao(adicionado) {
    const dialog = $('#selection');
    if (!dialog) return;
    /* Confirmação no topo quando a sacola abre depois de "Comprar" */
    let ok = $('#bag-added');
    if (!ok) { ok = document.createElement('p'); ok.id = 'bag-added'; ok.className = 'bag-added'; $('#selected').before(ok); }
    ok.hidden = !(adicionado && adicionado.nome);
    if (!ok.hidden) ok.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg><span><b>${esc(adicionado.nome)}</b> entrou na sacola.</span>`;
    /* Botão para continuar vendo, ao lado do envio */
    if (!$('#keep-shopping')) {
      const b = document.createElement('button');
      b.type = 'button'; b.id = 'keep-shopping'; b.className = 'btn btn-outline btn-block keep-shopping'; b.textContent = 'Continuar vendo perfumes';
      b.addEventListener('click', () => dialog.close());
      $('#send-selection').after(b);
    }
    const itens = [...sacola].map(([k, q]) => [k, item(k), q]).filter(([, it]) => it);
    $('#selected').innerHTML = itens.length
      ? itens.map(([k, { p, t }, q]) => `<div class="selected-item bag-item">
          <span class="sel-thumb${mediaAttrs(p)}">${media(p)}</span>
          <a href="${linkProduto(p)}"><b>${p.nome}</b><small>${[p.marca, rotuloTamanho(t), precoItem({ p, t }) ? reais(precoItem({ p, t })) : 'Preço sob consulta'].filter(Boolean).join(' · ')}</small></a>
          <span class="qty" role="group" aria-label="Quantidade de ${esc(p.nome)}">
            <button type="button" data-qty="${k}" data-d="-1" aria-label="Tirar uma unidade">−</button>
            <output aria-live="polite">${q}</output>
            <button type="button" data-qty="${k}" data-d="1" aria-label="Pôr mais uma unidade"${q >= 9 ? ' disabled' : ''}>+</button>
          </span>
          <button class="link-btn" data-remove="${k}">Remover</button>
        </div>`).join('')
      : '<p class="empty">Sua sacola está vazia. Toque em “Comprar” num perfume para começar o pedido.</p>';
    const form = $('#bag-form');
    if (form) form.hidden = !itens.length;
    $('#send-selection').hidden = !itens.length;
    atualizarPedido();
    if (!dialog.open) dialog.showModal();
  }

  /* ---------- Busca rápida ---------- */
  function buscar(q) {
    q = q.trim().toLowerCase();
    if (!q) return [];
    return D.produtos.filter((p) => `${p.nome} ${p.marca} ${p.notas} ${p.familia} ${p.cat} ${p.sub || ''}`.toLowerCase().includes(q));
  }

  function initShell() {
    /* Menu do celular: painel lateral com busca, coleções em cartões, links e contato */
    const menu = $('.menu-btn');
    if (menu) {
      const seta = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-5-5 5 5-5 5"/></svg>';
      const painel = document.createElement('dialog');
      painel.className = 'mnav'; painel.id = 'mnav'; painel.setAttribute('aria-label', 'Menu');
      painel.innerHTML = `<div class="mnav-in">
        <div class="mnav-top"><span class="logo-name">Maré <i>de</i> Essências</span>
          <button type="button" class="mnav-close" aria-label="Fechar menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
        <form class="mnav-search" action="catalogo.html" role="search">
          <label class="sr-only" for="mnav-q">Buscar perfume</label>
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>
          <input id="mnav-q" name="q" type="search" placeholder="Perfume, marca ou nota" autocomplete="off" enterkeyhint="search">
        </form>
        <p class="mnav-label">Coleções</p>
        <div class="mnav-cols">${D.colecoes.map((c) => `<a class="mnav-col ${tema(c)}" href="catalogo.html?cat=${encodeURIComponent(c)}"><span>${plural[c]}</span></a>`).join('')}</div>
        <nav class="mnav-links" aria-label="Atalhos">
          <a href="catalogo.html">Todos os perfumes${seta}</a>
          <a href="index.html#presentes">Presentes por faixa de preço${seta}</a>
          <a href="index.html#guia">Descubra o seu perfume${seta}</a>
          <a href="como-comprar.html">Como comprar${seta}</a>
        </nav>
        <div class="mnav-foot">
          <a class="btn btn-wa btn-block" href="${waLink('Olá! Vim pelo site da Maré de Essências.')}" target="_blank" rel="noopener">${waIcon}Falar no WhatsApp</a>
          <a class="mnav-ig" href="https://www.instagram.com/smp_paranhos/" target="_blank" rel="noopener">Instagram Maré de Essências</a>
        </div></div>`;
      document.body.appendChild(painel);
      const fechar = () => { if (painel.open) painel.close(); };
      painel.addEventListener('close', () => { menu.setAttribute('aria-expanded', 'false'); document.body.classList.toggle('no-scroll', false); });
      menu.setAttribute('aria-controls', 'mnav');
      menu.addEventListener('click', () => { painel.showModal(); menu.setAttribute('aria-expanded', 'true'); document.body.classList.toggle('no-scroll', true); });
      $('.mnav-close', painel).addEventListener('click', fechar);
      painel.addEventListener('click', (e) => { if (e.target === painel || e.target.closest('a')) fechar(); });
    }

    /* Celular: menu fixo embaixo, ao alcance do polegar. Substitui o botão flutuante do WhatsApp. */
    const aqui = document.body.classList.contains('pg-catalogo') || document.body.classList.contains('pg-lista') ? 'perfumes' : $('#hero') ? 'inicio' : '';
    const ico = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
    const rodape = document.createElement('nav');
    rodape.className = 'tabbar'; rodape.setAttribute('aria-label', 'Atalhos');
    rodape.innerHTML = `
      <a href="index.html"${aqui === 'inicio' ? ' aria-current="page"' : ''}>${ico('<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1Z"/>')}<span>Início</span></a>
      <a href="catalogo.html"${aqui === 'perfumes' ? ' aria-current="page"' : ''}>${ico('<rect x="6" y="10" width="12" height="11" rx="2.5"/><path d="M10 10V7h4v3M9 4h6v3H9Z"/>')}<span>Perfumes</span></a>
      <button type="button" data-tab="busca">${ico('<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>')}<span>Buscar</span></button>
      <button type="button" data-tab="sacola">${ico('<path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V7a3 3 0 0 1 6 0v1"/>')}<span>Sacola</span><b class="bag-count">0</b></button>
      <a data-wa href="https://wa.me/${WHATS}">${ico('<path d="M12 3.2a8.7 8.7 0 0 0-7.5 13.1L3.3 20.8l4.6-1.2A8.7 8.7 0 1 0 12 3.2Z"/>')}<span>WhatsApp</span></a>`;
    document.body.appendChild(rodape);
    rodape.addEventListener('click', (e) => {
      const t = e.target.closest('[data-tab]');
      if (t) (t.dataset.tab === 'busca' ? $('#open-search') : $('#bag')).click();
    });

    /* Cabeçalho ao rolar. O botão do WhatsApp sai da frente enquanto a pessoa desce lendo e volta quando ela sobe. */
    const header = $('.header'), flutuante = $('.wa-float');
    let antes = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (header) header.classList.toggle('scrolled', y > 40);
      if (Math.abs(y - antes) < 8) return;
      if (flutuante) flutuante.classList.toggle('recolhido', y > antes && y > 120);
      antes = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* Busca */
    const sDialog = $('#search-dialog'), qs = $('#quick-search'), qr = $('#quick-results');
    if (sDialog) {
      const render = () => {
        const q = qs.value.trim();
        const list = q ? buscar(q).slice(0, 6) : D.maisAmados.slice(0, 4).map(byId);
        qr.innerHTML = (q ? '' : '<span class="eyebrow">Destaques</span>') + (list.length
          ? list.map((p) => `<a class="quick-item" href="${linkProduto(p)}"><span class="sel-thumb${mediaAttrs(p)}">${media(p)}</span><span><b>${p.nome}</b><small>${p.marca} · ${plural[p.cat]} · ${famPlural[p.familia]}</small></span></a>`).join('')
            + (q ? `<a class="quick-all" href="catalogo.html?q=${encodeURIComponent(q)}">Ver todos os resultados para “${esc(q)}” →</a>` : '')
          : '<p class="empty">Nada encontrado. Tente o nome, a marca ou uma nota, como “baunilha”.</p>');
      };
      $('#open-search').addEventListener('click', () => { sDialog.showModal(); qs.focus(); render(); });
      qs.addEventListener('input', render);
      $('.search-form').addEventListener('submit', (e) => {
        if (!qs.value.trim()) return;
        e.preventDefault();
        location.href = `catalogo.html?q=${encodeURIComponent(qs.value.trim())}`;
      });
    }

    /* Sacola */
    const dialog = $('#selection');
    if (dialog) {
      $('#selected').addEventListener('click', (e) => {
        const q = e.target.closest('[data-qty]');
        if (q) {
          const k = q.dataset.qty, n = (sacola.get(k) || 0) + Number(q.dataset.d);
          n > 0 ? sacola.set(k, Math.min(9, n)) : sacola.delete(k);
          salvar(); syncFavs(); abrirSelecao();
          return;
        }
        const b = e.target.closest('[data-remove]');
        if (!b) return;
        sacola.delete(b.dataset.remove);
        salvar(); syncFavs(); abrirSelecao();
      });
      const form = $('#bag-form');
      if (form) {
        form.addEventListener('change', (e) => {
          if (e.target.name === 'entrega') pedido.entrega = e.target.value;
          if (e.target.name === 'pagamento') pedido.pagamento = e.target.value;
          atualizarPedido();
        });
        form.addEventListener('input', atualizarPedido);
        form.addEventListener('submit', (e) => e.preventDefault());
      }
      $$('[data-open-selection]').forEach((b) => b.addEventListener('click', abrirSelecao));
      $('#close').addEventListener('click', () => dialog.close());
    }
    [dialog, sDialog].forEach((d) => d && d.addEventListener('click', (e) => { if (e.target === d) d.close(); }));

    /* Links do WhatsApp com mensagem padrão */
    $$('[data-wa]').forEach((a) => {
      a.href = waLink(a.dataset.wa || 'Olá! Vim pelo site da Maré de Essências e gostaria de ajuda para escolher um perfume.');
      a.target = '_blank'; a.rel = 'noopener';
    });

    syncFavs();
    revelar();
  }

  /* ---------- Entradas suaves ---------- */
  /* Atraso do escalonamento: passos que diminuem (60, 45, 30, 20, 15 ms) leem como onda;
     passos iguais leem como metrônomo. Do 6º item em diante, todos chegam juntos. */
  const PASSOS = [0, 60, 105, 135, 155, 170];
  const atraso = (i) => `${PASSOS[Math.min(i, PASSOS.length - 1)]}ms`;
  function revelar() {
    const els = $$('.reveal:not(.visible)');
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('visible')); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach((e) => io.observe(e));
  }

  window.Mare = {
    ...D, $, $$, reduceMotion, byId, comFotoPrimeiro, linkProduto, esc, mix,
    WHATS_TXT, waLink, waProduto, waIcon, plural, famPlural, tema, aplicarTema, ocasioes, ocasiaoPorId, dicasOcasiao,
    faixas, faixaPorId, naFaixa, bottleSVG, media, mediaAttrs, card, heart, sacola, selected: sacola, naSacola, rotuloTamanho, reais, precoTexto, precoOuConsulta, syncFavs, abrirSelecao, buscar, initShell, revelar, atraso
  };
})();
