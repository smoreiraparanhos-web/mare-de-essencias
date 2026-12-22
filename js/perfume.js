/*
 * Maré de Essências: página do perfume (perfume-<slug>.html, gerada; ou perfume.html?id=13).
 * Foto, ficha completa, pirâmide olfativa, preço e botão Comprar (sacola com pedido pelo WhatsApp).
 */
(() => {
  'use strict';

  const M = window.Mare;
  const { $ } = M;
  const p = M.byId(document.body.dataset.produto || new URLSearchParams(location.search).get('id'));
  const pdp = $('#pdp');

  if (!p) {
    pdp.innerHTML = `<div class="pdp-missing"><span class="eyebrow">Perfume não encontrado</span>
      <h1>Não achamos <em>este perfume.</em></h1>
      <p>Ele pode ter saído do catálogo ou o endereço está incompleto.</p>
      <a class="btn" href="catalogo.html">Ver todos os perfumes</a></div>`;
    M.initShell();
    return;
  }

  M.aplicarTema(document.body, p.cat);
  document.title = `${p.nome} · ${p.marca} · Maré de Essências`;
  const resumo = (p.desc && p.desc[0]) || `${p.nome}, de ${p.marca}.`;
  document.querySelector('meta[name="description"]').setAttribute('content', `${p.nome} (${p.marca}): ${resumo}`);
  document.querySelector('meta[property="og:title"]').setAttribute('content', `${p.nome} · ${p.marca}`);
  document.querySelector('meta[property="og:description"]').setAttribute('content', resumo);
  document.querySelectorAll('[data-nav]').forEach((a) => a.toggleAttribute('aria-current', a.dataset.nav === p.cat));

  const catLink = `catalogo.html?cat=${encodeURIComponent(p.cat)}`;
  const linha = [p.conc, p.sub || p.familia].filter(Boolean).join(' · ');
  const chips = (p.principais || (p.piramide ? p.piramide.join(' · ') : p.notas)).split(' · ').slice(0, 6);
  const tempos = ['Primeiros minutos', 'Após 30 minutos', 'O que fica na pele'];
  const nomes = ['Saída', 'Coração', 'Fundo'];
  const piramide = p.piramide
    ? `<ol class="pdp-pyramid">${p.piramide.map((n, i) => `<li><span class="py-step">${nomes[i]}<small>${tempos[i]}</small></span><span>${n.replace(/ · /g, ', ')}</span></li>`).join('')}</ol>`
    : p.principais
      ? `<p>A marca não divulga a divisão em saída, coração e fundo. As notas principais são:</p><p class="pdp-main-notes">${p.principais.replace(/ · /g, ', ')}.</p>`
      : '<p>As notas deste perfume ainda não foram publicadas pela marca. Fale com a gente pelo WhatsApp para saber mais.</p>';

  const usoConc = {
    Parfum: 'Por ser muito concentrado, uma ou duas borrifadas bastam.',
    'Eau de Parfum': 'De duas a quatro borrifadas costumam ser suficientes para o dia todo.',
    'Eau de Parfum Extrême': 'É intenso: comece com duas borrifadas.',
    'Deo Parfum': 'De duas a quatro borrifadas garantem boa presença.',
    'Eau de Toilette': 'Mais leve, pode ser reaplicado ao longo do dia.',
    Cologne: 'Leve e fresco, pode ser reaplicado à vontade.',
    'Desodorante Colônia': 'Leve, pode ser reaplicado ao longo do dia.'
  };

  const attrs = [
    ['Coleção', `<a href="${catLink}">${M.plural[p.cat]}</a>`],
    ['Família olfativa', `<a href="catalogo.html?familia=${encodeURIComponent(p.familia)}">${M.famPlural[p.familia]}</a>`],
    ['Subfamília', p.sub],
    ['Concentração', p.conc],
    ['Ocasião', p.ocasiao],
    ['Marca', `<a href="catalogo.html?marca=${encodeURIComponent(p.marca)}">${p.marca}</a>`]
  ].filter(([, v]) => v);

  /* Tamanhos (quando a loja tem preço por tamanho) */
  const padrao = p.tamanhos ? (p.tamanhos.find((t) => t.ml === p.tamanhoPadrao) || p.tamanhos[0]) : null;
  const tamanhosHTML = p.tamanhos && p.tamanhos.some((t) => t.ml)
    ? `<fieldset class="pdp-sizes"><legend>Tamanho</legend>${p.tamanhos.map((t) => `<label><input type="radio" name="tamanho" value="${t.ml}"${t === padrao ? ' checked' : ''}><span><b>${t.ml} ml</b><small>${M.precoOuConsulta(t.preco)}</small></span></label>`).join('')}</fieldset>`
    : '';

  pdp.innerHTML = `
    <nav class="crumbs" aria-label="Você está em"><a href="index.html">Início</a><span aria-hidden="true">›</span><a href="catalogo.html">Perfumes</a><span aria-hidden="true">›</span><a href="${catLink}">${M.plural[p.cat]}</a><span aria-hidden="true">›</span><span aria-current="page">${p.nome}</span></nav>
    <div class="pdp-grid">
      <div class="pdp-gallery">
        <div class="pdp-photo${M.mediaAttrs(p)}">${M.media(p, true)}<span class="chip">${p.familia}</span></div>
      </div>

      <div class="pdp-buy">
        <div class="pdp-top">
          <a class="brand" href="catalogo.html?marca=${encodeURIComponent(p.marca)}">${p.marca}</a>
          <button class="icon-btn pdp-share" id="share" aria-label="Compartilhar este perfume"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4"/></svg></button>
        </div>
        <h1>${p.nome}</h1>
        ${linha ? `<p class="pdp-line">${linha}</p>` : ''}
        <p class="pdp-lead">${resumo}</p>
        <ul class="pdp-chips" aria-label="Notas principais">${chips.map((n) => `<li>${n}</li>`).join('')}</ul>
        ${tamanhosHTML}
        <div class="pdp-price"><b id="pdp-preco">${p.tamanhos ? M.precoOuConsulta(padrao.preco) : M.precoTexto(p)}</b>${p.preco ? '' : '<span>Valor e disponibilidade são informados na conversa pelo WhatsApp.</span>'}</div>
        ${p.encomenda ? '<p class="pdp-encomenda"><b>Sob encomenda</b>Sai direto do fornecedor. Confirmamos a disponibilidade e o prazo de entrega no WhatsApp antes do pagamento.</p>' : ''}
        <button class="btn btn-gold btn-block" id="pdp-comprar" data-comprar="${p.id}"${p.tamanhos ? ` data-ml="${padrao.ml}"` : ''}>Comprar</button>
        <ul class="pdp-trust">
          <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>Você só paga depois de confirmar tudo no WhatsApp</li>
          <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>Pix ou cartão por link de pagamento</li>
          <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>Entrega em Eldorado do Sul e envio para todo o Brasil</li>
        </ul>
        <a class="btn btn-outline btn-block" href="${M.waProduto(p)}" target="_blank" rel="noopener">${M.waIcon}Tirar dúvidas pelo WhatsApp</a>
        <ul class="pdp-perks">
          <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/></svg><span><b>Loja online em Eldorado do Sul (RS)</b>Sem loja física: atendimento pelo WhatsApp</span></li>
          <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-5 4v-4H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"/></svg><span><b>Ajuda para escolher</b>Tire dúvidas sobre notas, fixação e presentes</span></li>
        </ul>
      </div>

      <div class="pdp-details">
        <dl class="pdp-attrs">${attrs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
        ${p.desc ? `<details open><summary>Sobre o perfume</summary><div class="acc">${p.desc.map((t) => `<p>${t}</p>`).join('')}</div></details>` : '' /* sem descrição: o resumo do topo já diz tudo, não repetir */}
        <section class="pdp-when" aria-labelledby="when-title">
          <h2 id="when-title">Quando usar</h2>
          <ul>${M.dicasOcasiao(p).map((d) => `<li><a class="when-tag" href="catalogo.html?ocasiao=${d.id}">${d.nome}</a><p>${d.texto}</p></li>`).join('')}</ul>
        </section>
        <details open><summary>Pirâmide olfativa</summary><div class="acc">${piramide}</div></details>
        <details><summary>Como usar</summary><div class="acc">
          <p>Aplique nos pontos de pulsação, como pescoço, pulsos e atrás das orelhas, a cerca de 15 cm da pele. Não esfregue os pulsos: isso acelera a evaporação das notas de saída.</p>
          ${p.conc && usoConc[p.conc] ? `<p>${usoConc[p.conc]}</p>` : ''}
          <p>Guarde o frasco longe do sol e do calor para preservar a fragrância.</p></div></details>
        <details><summary>Como comprar</summary><div class="acc">
          <p>Toque em “Comprar” para pôr o perfume na sacola. Na sacola você escolhe a quantidade, a entrega (Eldorado do Sul e região) ou o envio pelos Correios, e a forma de pagamento.</p>
          <p>Ao enviar, o pedido pronto abre no WhatsApp da loja. Lá confirmamos a disponibilidade, o frete e mandamos a chave Pix ou o link de pagamento do cartão.</p>
          <p><a href="como-comprar.html">Ver o passo a passo completo</a></p></div></details>
      </div>
    </div>`;

  /* Barra fixa de compra no celular: aparece quando o botão Comprar sai da tela. */
  const barra = document.createElement('div');
  barra.className = 'buy-bar'; barra.setAttribute('aria-hidden', 'true');
  barra.innerHTML = `<span class="bb-info"><b>${M.esc(p.nome)}</b><span class="bb-preco">${p.tamanhos ? `${M.precoOuConsulta(padrao.preco)} · ${padrao.ml} ml` : M.precoTexto(p)}</span></span>
    <button class="btn btn-gold" data-comprar="${p.id}"${p.tamanhos ? ` data-ml="${padrao.ml}"` : ''} tabindex="-1">Comprar</button>`;
  document.body.appendChild(barra);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => {
      const mostrar = !e.isIntersecting && e.boundingClientRect.top < 0;
      barra.classList.toggle('on', mostrar); document.body.classList.toggle('has-buybar', mostrar);
    }).observe($('#pdp-comprar'));
  }

  /* Trocar o tamanho muda o preço e o que o botão Comprar põe na sacola. */
  const sizes = $('.pdp-sizes');
  if (sizes) sizes.addEventListener('change', (e) => {
    const t = p.tamanhos.find((x) => x.ml === Number(e.target.value));
    if (!t) return;
    $('#pdp-preco').textContent = M.precoOuConsulta(t.preco);
    $('#pdp-comprar').dataset.ml = t.ml;
    barra.querySelector('[data-comprar]').dataset.ml = t.ml;
    barra.querySelector('.bb-preco').textContent = `${M.precoOuConsulta(t.preco)} · ${t.ml} ml`;
  });

  /* Compartilhar */
  $('#share').addEventListener('click', async () => {
    const dados = { title: `${p.nome} · ${p.marca}`, text: `Olha este perfume: ${p.nome} (${p.marca})`, url: location.href };
    try {
      if (navigator.share) await navigator.share(dados);
      else { await navigator.clipboard.writeText(location.href); $('#share').setAttribute('aria-label', 'Link copiado'); $('#share').classList.add('done'); }
    } catch (e) { /* compartilhamento cancelado */ }
  });

  /* Você também pode gostar */
  const rel = M.produtos.filter((x) => x.id !== p.id && x.familia === p.familia)
    .sort((a, b) => (b.cat === p.cat) - (a.cat === p.cat) || M.comFotoPrimeiro(a, b)).slice(0, 4);
  if (rel.length) {
    $('#related-grid').innerHTML = rel.map(M.card).join('');
    $('#related').hidden = false;
  }

  /* Dados estruturados: as páginas geradas já trazem o seu (com preço); aqui só para perfume.html?id= */
  if (document.body.dataset.produto) { M.initShell(); return; }
  const ld = document.createElement('script');
  ld.type = 'application/ld+json';
  ld.textContent = JSON.stringify({
    '@context': 'https://schema.org', '@type': 'Product', name: p.nome, brand: { '@type': 'Brand', name: p.marca },
    description: (p.desc || [resumo]).join(' '), category: `Perfumes ${M.plural[p.cat].toLowerCase()}`,
    ...(p.foto ? { image: new URL(p.foto, location.href).href } : {})
  });
  document.head.appendChild(ld);

  M.initShell();
})();
