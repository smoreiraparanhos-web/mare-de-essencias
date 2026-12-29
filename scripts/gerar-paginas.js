#!/usr/bin/env node
/* Maré de Essências: gerador de páginas estáticas.

   O catálogo vive em js/produtos.js. Este script cria, a partir dele:
   - uma página por perfume (perfume-<marca>-<nome>.html), com título, descrição, imagem de
     compartilhamento (WhatsApp e redes) e dados estruturados de produto (schema.org/Product);
   - uma página por coleção (perfumes-arabes.html...) e por marca com 3 perfumes ou mais, para as buscas;
   - as páginas Sobre, Como comprar, Trocas e devoluções e Privacidade, e a 404;
   - os blocos de SEO de index.html e catalogo.html, sitemap.xml e robots.txt.

   Uso:   node scripts/gerar-paginas.js
          SITE_URL=https://www.seudominio.com.br/ node scripts/gerar-paginas.js

   Rode de novo sempre que mudar perfumes, preços ou o endereço do site.
   As páginas geradas não devem ser editadas à mão: edite perfume.html (modelo) ou este script. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const SITE_URL = (process.env.SITE_URL || 'https://smoreiraparanhos-web.github.io/mare-de-essencias/').replace(/\/?$/, '/');
const SITE = 'Maré de Essências';
const WHATS_TXT = '(51) 99856-1648';
/* Imagens de compartilhamento em JPG 1200x630 (o WhatsApp nem sempre mostra WebP): assets/og/. */
const IMG_PADRAO = 'assets/og/mare-de-essencias.jpg';
const imgOg = (p) => (p.foto && fs.existsSync(path.join(ROOT, `assets/og/${p.slug}.jpg`)) ? `assets/og/${p.slug}.jpg` : IMG_PADRAO);

/* ---------- dados ---------- */
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/produtos.js'), 'utf8'), ctx, { filename: 'produtos.js' });
const PRODUTOS = ctx.window.MareDados.produtos;
const { ocasioes: OCASIOES, colecoes: COLECOES, paginaColecao: PG_COLECAO, paginaMarca: PG_MARCA } = ctx.window.MareDados;
/* Código do Google Search Console (só o valor de content da metatag). Vazio = não escreve nada. */
const GOOGLE_VERIFICACAO = '';

/* ---------- utilitários ---------- */
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const abs = (rel) => new URL(rel, SITE_URL).href;
const clip = (s, n = 155) => (s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…');
const reais = (v) => 'R$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const plural = { Masculino: 'Masculinos', Feminino: 'Femininos', Unissex: 'Unissex', 'Árabe': 'Árabes', Nicho: 'Nicho', Teen: 'Teen' };
const jsonld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
const ler = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const gravar = (f, s) => fs.writeFileSync(path.join(ROOT, f), s);
const trocar = (s, de, para, nome) => {
  if (!s.includes(de)) throw new Error(`Modelo mudou: não achei "${nome}" em perfume.html`);
  return s.replace(de, para);
};
const hoje = new Date().toISOString().slice(0, 10);

const MODELO = ler('perfume.html');

/* Cabeçalho SEO comum: título, descrição, endereço canônico e imagem de compartilhamento. */
function cabecalho(s, { titulo, descricao, url, imagem, imagemAlt, tipo = 'website', extra = '' }) {
  s = s.replace(/<title>[^<]*<\/title>/, `<title>${esc(titulo)}</title>`);
  s = s.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(descricao)}">`);
  s = s.replace(/<meta property="og:type" content="[^"]*">/, `<meta property="og:type" content="${tipo}">`);
  s = s.replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(titulo)}">`);
  s = s.replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(descricao)}">`);
  const seo = [
    `<link rel="canonical" href="${url}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${abs(imagem)}">`,
    `<meta property="og:image:alt" content="${esc(imagemAlt)}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    extra
  ].filter(Boolean).join('\n');
  return s.replace(/(<title>[^<]*<\/title>)/, `$1\n<!-- seo -->\n${seo}\n<!-- /seo -->`);
}

/* ---------- páginas de perfume ---------- */
function paginaPerfume(p) {
  const url = abs(`perfume-${p.slug}.html`);
  const resumo = (p.desc && p.desc[0]) || `${p.nome}, de ${p.marca}.`;
  /* Título do jeito que a pessoa procura: "perfume asad lattafa 100 ml". */
  const mls = (p.tamanhos || []).filter((x) => x.ml);
  const marcaNoNome = p.nome.toLowerCase().includes(p.marca.toLowerCase());
  const titulo = `Perfume ${p.nome}${marcaNoNome ? '' : ` ${p.marca}`}${mls.length === 1 ? ` ${mls[0].ml} ml` : ''} | ${SITE}`;
  const descricao = clip(`${p.nome} ${p.marca}${p.preco ? ` por ${reais(p.preco)}` : ''}, com envio para todo o Brasil. ${resumo}`);
  const imagem = imgOg(p);
  const produto = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.nome,
    brand: { '@type': 'Brand', name: p.marca },
    category: `Perfume ${p.cat.toLowerCase()}`,
    sku: p.slug,
    image: [abs(p.foto || imagem)],
    description: (p.desc || [resumo]).join(' '),
    url
  };
  /* Tamanhos com preço (os sem preço aparecem como "sob consulta"). */
  const comPreco = (p.tamanhos || []).filter((x) => x.preco > 0);
  if (p.preco) {
    produto.offers = comPreco.length > 1
      ? { '@type': 'AggregateOffer', lowPrice: Math.min(...comPreco.map((x) => x.preco)).toFixed(2), highPrice: Math.max(...comPreco.map((x) => x.preco)).toFixed(2), offerCount: comPreco.length, priceCurrency: 'BRL', url, seller: { '@type': 'Organization', name: SITE } }
      : { '@type': 'Offer', price: p.preco.toFixed(2), priceCurrency: 'BRL', url, seller: { '@type': 'Organization', name: SITE } };
  }
  const trilha = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Perfumes', item: abs('catalogo.html') },
      { '@type': 'ListItem', position: 3, name: plural[p.cat] || p.cat, item: abs(PG_COLECAO[p.cat]) },
      { '@type': 'ListItem', position: 4, name: p.nome, item: url }
    ]
  };
  let s = cabecalho(MODELO, {
    titulo, descricao, url, imagem, imagemAlt: `Frasco de ${p.nome}, ${p.marca}`, tipo: 'product',
    extra: [p.preco ? `<meta property="product:price:amount" content="${p.preco.toFixed(2)}">\n<meta property="product:price:currency" content="BRL">` : '', jsonld(produto), jsonld(trilha)].filter(Boolean).join('\n')
  });
  s = trocar(s, '<body class="pg-perfume tema-neutro">', `<body class="pg-perfume tema-neutro" data-produto="${p.id}">`, 'body');
  /* Conteúdo já escrito no HTML (buscadores e quem está sem JavaScript); o JavaScript monta a ficha completa por cima. */
  const pre = `<div class="pdp-pre">
      <p class="brand">${esc(p.marca)}</p>
      <h1>${esc(p.nome)}</h1>
      ${(p.desc || [resumo]).map((d) => `<p>${esc(d)}</p>`).join('\n      ')}
      ${p.piramide ? `<p>Saída: ${esc(p.piramide[0].replace(/ · /g, ', '))}. Coração: ${esc(p.piramide[1].replace(/ · /g, ', '))}. Fundo: ${esc(p.piramide[2].replace(/ · /g, ', '))}.</p>` : p.principais ? `<p>Notas principais: ${esc(p.principais.replace(/ · /g, ', '))}.</p>` : ''}
      ${p.ocasioes && p.ocasioes.length ? `<p>Quando usar: ${OCASIOES.filter((o) => p.ocasioes.includes(o.id)).map((o) => o.nome).join(', ')}.</p>` : ''}
      <p class="pdp-pre-price"><b>${!p.preco ? 'Preço sob consulta' : p.tamanhos && p.tamanhos.some((x) => x.ml) ? p.tamanhos.map((x) => `${x.ml} ml: ${x.preco ? reais(x.preco) : 'sob consulta'}`).join(' · ') : reais(p.preco)}</b></p>
      <p>Pedidos pela sacola do site, finalizados no WhatsApp: ${WHATS_TXT}.</p>
    </div>`;
  s = s.replace(/<noscript><p class="empty">[^<]*<\/p><\/noscript>/, pre);
  return s;
}

/* ---------- páginas de coleção e de marca ---------- */
const SACOLA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V7a3 3 0 0 1 6 0v1"/></svg>';
/* Mesmo cartão de js/base.js, escrito no HTML: o buscador lê sem depender de JavaScript. */
const cartao = (p, i) => `<article class="product">
      <div class="product-media has-photo" style="--photo-bg:${p.fundo}">
        <a class="media-link" href="perfume-${p.slug}.html" tabindex="-1" aria-hidden="true"><img class="photo fit" src="${p.foto}" alt="Perfume ${esc(p.nome)}, ${esc(p.marca)}" ${i < 4 ? '' : 'loading="lazy" '}decoding="async"></a>
        <span class="chip">${p.familia}</span>
        <button class="fav" data-fav="${p.id}" aria-pressed="false" aria-label="Pôr ${esc(p.nome)} na sacola">${SACOLA}</button>
      </div>
      <div class="product-info">
        <span class="brand">${esc(p.marca)}</span>
        <h3><a href="perfume-${p.slug}.html">${esc(p.nome)}</a></h3>
        <p class="notes">${esc(p.notas)}</p>
        <p class="medida">${esc([p.tamanhoPadrao ? `${p.tamanhoPadrao} ml` : '', p.conc].filter(Boolean).join(' · '))}</p>
        <div class="product-foot">
          <span class="price${p.preco ? ' has-price' : ''}">${p.preco ? reais(p.preco).replace(/(,\d\d)$/, '<small>$1</small>') : 'Sob consulta'}</span>
          <button class="mini-btn buy-btn" data-comprar="${p.id}" aria-label="Comprar ${esc(p.nome)}">Comprar</button>
        </div>
      </div>
    </article>`;
const TEXTO_COLECAO = {
  Masculino: 'Amadeirados, especiados e frescos para o trabalho, o dia a dia e a noite.',
  Feminino: 'Florais, gourmands e frescos, dos clássicos aos mais marcantes.',
  Unissex: 'Fragrâncias para usar e dividir, sem rótulo de gênero.',
  'Árabe': 'Âmbar, oud, especiarias e baunilha das casas Lattafa, Al Wataniah, Armaf, Afnan e outras.',
  Nicho: 'Criações autorais, para quem procura um perfume pouco comum.',
  Teen: 'Leves, doces e fáceis de usar, para quem está começando a descobrir perfumes.'
};
const TEMA = { Masculino: 'masculino', Feminino: 'feminino', Unissex: 'unissex', 'Árabe': 'arabe', Nicho: 'nicho', Teen: 'teen' };

function paginaLista(arquivo, { nome, h1, texto, itens, tema, links }) {
  const url = abs(arquivo);
  const precos = itens.filter((p) => p.preco).map((p) => p.preco);
  const faixa = precos.length ? ` Preços de ${reais(Math.min(...precos))} a ${reais(Math.max(...precos))}.` : '';
  const ordenados = [...itens].sort((a, b) => (b.preco ? 1 : 0) - (a.preco ? 1 : 0) || a.nome.localeCompare(b.nome, 'pt'));
  const ld = [{
    '@context': 'https://schema.org', '@type': 'CollectionPage', name: nome, url,
    mainEntity: { '@type': 'ItemList', numberOfItems: ordenados.length, itemListElement: ordenados.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: `${p.nome} ${p.marca}`, url: abs(`perfume-${p.slug}.html`) })) }
  }, {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Perfumes', item: abs('catalogo.html') },
      { '@type': 'ListItem', position: 3, name: nome, item: url }]
  }];
  let s = cabecalho(MODELO, {
    titulo: `${nome}: preços e notas | ${SITE}`, url, imagem: IMG_PADRAO, imagemAlt: SITE,
    descricao: clip(`${nome} com envio para todo o Brasil e pedido pelo WhatsApp.${faixa} ${texto}`), extra: ld.map(jsonld).join('\n')
  });
  s = trocar(s, '<script src="js/perfume.js?', '<script src="js/texto.js?', 'script da página');
  s = trocar(s, '<body class="pg-perfume tema-neutro">', `<body class="pg-texto pg-lista tema-${tema}">`, 'body');
  return s.replace(/<main id="principal">[\s\S]*?<\/main>/, () => `<main id="principal">
  <header class="lista-topo">
    <nav class="crumbs" aria-label="Você está em"><a href="index.html">Início</a><span aria-hidden="true">›</span><a href="catalogo.html">Perfumes</a><span aria-hidden="true">›</span><span aria-current="page">${esc(nome)}</span></nav>
    <h1>${h1}</h1>
    <p>${esc(texto + faixa)}</p>
    ${links.length ? `<nav class="lista-marcas" aria-label="Veja também">${links.map(([t, h]) => `<a href="${h}">${esc(t)}</a>`).join('')}</nav>` : ''}
  </header>
  <section class="lista-grade" aria-labelledby="lista-tit"><h2 class="sr-only" id="lista-tit">${esc(nome)} à venda</h2><div class="product-grid shop-grid">
    ${ordenados.map(cartao).join('\n    ')}
  </div></section>
</main>`);
}

/* ---------- páginas de texto ---------- */
const TEXTOS = {
  sobre: {
    titulo: 'Sobre a Maré de Essências',
    descricao: 'Loja online de perfumes em Eldorado do Sul (RS), com curadoria de masculinos, femininos, unissex, árabes e nicho. Atendimento pelo WhatsApp.',
    eyebrow: 'Nossa história',
    h1: 'Mais que perfume, <em>um jeito de se sentir.</em>',
    corpo: `
      <p>A Maré de Essências nasce da paixão por fragrâncias e pela sensação de encontrar aquela que parece feita para você. Como a maré, cada pessoa muda ao longo do dia, e o perfume acompanha.</p>
      <p>Somos uma loja online de Eldorado do Sul, no Rio Grande do Sul. Não temos loja física: todo o atendimento é feito pelo WhatsApp, com calma e sem pressão para comprar.</p>
      <h2>O que você encontra aqui</h2>
      <ul>
        <li>Clássicos que todo mundo ama e lançamentos das grandes marcas.</li>
        <li>Perfumes árabes, de nicho e opções nacionais.</li>
        <li>Ficha completa de cada perfume: família olfativa, notas, concentração e ocasião.</li>
        <li>Ajuda para escolher ou presentear: é só chamar no WhatsApp.</li>
      </ul>
      <p><a class="btn btn-gold" href="catalogo.html">Ver os perfumes</a></p>`
  },
  'como-comprar': {
    titulo: 'Como comprar',
    descricao: 'Monte sua sacola no site, envie o pedido pelo WhatsApp e pague com Pix ou cartão. Entrega em Eldorado do Sul e região e envio para todo o Brasil.',
    eyebrow: 'Passo a passo',
    h1: 'Como comprar <em>na Maré de Essências</em>',
    corpo: `
      <ol class="texto-passos">
        <li><b>Escolha seus perfumes.</b> Toque em “Comprar” na página do perfume ou no cartão do catálogo. Ele vai para a sua sacola.</li>
        <li><b>Confira a sacola.</b> Ajuste as quantidades e escolha a entrega e a forma de pagamento.</li>
        <li><b>Envie o pedido pelo WhatsApp.</b> O botão “Enviar pedido pelo WhatsApp” abre a conversa com tudo escrito: perfumes, quantidades, total dos itens, entrega e pagamento.</li>
        <li><b>Confirmamos na conversa.</b> Conferimos a disponibilidade e informamos o valor da entrega ou do frete e o prazo.</li>
        <li><b>Pague e receba.</b> Enviamos a chave Pix ou um link de pagamento para cartão. Depois do pagamento, combinamos a entrega ou fazemos o envio.</li>
      </ol>
      <h2>Entrega</h2>
      <ul>
        <li><b>Eldorado do Sul e região:</b> entrega combinada pelo WhatsApp, com dia e valor informados antes do pagamento.</li>
        <li><b>Outras cidades:</b> envio para todo o Brasil pelos Correios ou por transportadora. O frete é calculado pelo CEP e informado na conversa.</li>
      </ul>
      <h2>Pagamento</h2>
      <ul>
        <li><b>Pix:</b> enviamos a chave na conversa.</li>
        <li><b>Cartão de crédito:</b> enviamos um link de pagamento seguro. As condições de parcelamento aparecem no próprio link.</li>
      </ul>
      <p>O site não recebe pagamentos nem guarda dados de cartão: tudo é feito na conversa e no link de pagamento.</p>
      <p><a class="btn btn-gold" href="catalogo.html">Começar meu pedido</a></p>`
  },
  'trocas-e-devolucoes': {
    titulo: 'Trocas e devoluções',
    descricao: 'Como funcionam a desistência da compra, as trocas e os problemas com o produto na Maré de Essências, conforme o Código de Defesa do Consumidor.',
    eyebrow: 'Atendimento',
    h1: 'Trocas e <em>devoluções</em>',
    corpo: `
      <p>Queremos que você fique feliz com o seu perfume. Se algo não sair como esperado, fale com a gente pelo WhatsApp ${WHATS_TXT}.</p>
      <h2>Desistência da compra</h2>
      <p>Como a compra é feita a distância, você pode desistir em até <b>7 dias corridos</b> a partir do recebimento, conforme o artigo 49 do Código de Defesa do Consumidor. O perfume deve voltar sem uso, na embalagem original e lacrada. Devolvemos o valor pago, incluindo o frete de envio.</p>
      <h2>Produto com problema</h2>
      <p>Se o perfume chegar danificado, vazando ou diferente do pedido, avise em até <b>30 dias</b> do recebimento, de preferência com fotos. Combinamos a troca ou a devolução do valor, conforme o Código de Defesa do Consumidor.</p>
      <h2>Como pedir</h2>
      <ol class="texto-passos">
        <li>Chame no WhatsApp e informe o pedido e o motivo.</li>
        <li>Combinamos a forma de devolução do perfume.</li>
        <li>Depois de recebermos e conferirmos o produto, fazemos a troca ou devolvemos o valor pela mesma forma de pagamento.</li>
      </ol>
      <p>Por questões de higiene, não aceitamos de volta perfumes usados, a não ser em caso de defeito.</p>`
  },
  privacidade: {
    titulo: 'Privacidade',
    descricao: 'O site da Maré de Essências não tem cadastro e não coleta dados pessoais. Veja como funcionam a sacola e o pedido pelo WhatsApp.',
    eyebrow: 'Seus dados',
    h1: 'Política de <em>privacidade</em>',
    corpo: `
      <p>O site da Maré de Essências não tem cadastro, não usa cookies de rastreamento e não envia seus dados para servidores da loja.</p>
      <h2>Sacola</h2>
      <p>Os perfumes que você coloca na sacola ficam guardados <b>só no seu navegador</b>, para não se perderem se você fechar a página. Para apagar, remova os itens da sacola ou limpe os dados do site no seu navegador.</p>
      <h2>Pedido pelo WhatsApp</h2>
      <p>Ao enviar o pedido, o WhatsApp abre com a mensagem pronta. O nome, o bairro ou o CEP só são enviados se você preencher e mandar a mensagem. Usamos essas informações apenas para atender o pedido, calcular a entrega e fazer o envio, conforme a Lei Geral de Proteção de Dados (LGPD).</p>
      <h2>Serviços de terceiros</h2>
      <ul>
        <li>As fontes do site são carregadas do Google Fonts.</li>
        <li>O site é hospedado no GitHub Pages.</li>
        <li>Pagamentos por cartão acontecem no site da empresa do link de pagamento, que tem a própria política de privacidade.</li>
      </ul>
      <p>Para pedir a exclusão de uma conversa ou tirar dúvidas, fale com a gente pelo WhatsApp ${WHATS_TXT}.</p>`
  }
};

function paginaTexto(chave, t) {
  const url = abs(`${chave}.html`);
  let s = cabecalho(MODELO, {
    titulo: `${t.titulo} · ${SITE}`, descricao: t.descricao, url, imagem: IMG_PADRAO, imagemAlt: SITE
  });
  s = trocar(s, '<script src="js/perfume.js?', '<script src="js/texto.js?', 'script da página');
  s = trocar(s, '<body class="pg-perfume tema-neutro">', '<body class="pg-texto tema-neutro">', 'body');
  s = s.replace(/<main id="principal">[\s\S]*?<\/main>/, `<main id="principal">
  <article class="texto">
    <nav class="crumbs" aria-label="Você está em"><a href="index.html">Início</a><span aria-hidden="true">›</span><span aria-current="page">${esc(t.titulo)}</span></nav>
    <span class="eyebrow">${esc(t.eyebrow)}</span>
    <h1>${t.h1}</h1>
    ${t.corpo.trim()}
  </article>
</main>`);
  return s;
}

function pagina404() {
  let s = paginaTexto('404', {
    titulo: 'Página não encontrada',
    descricao: 'Esta página não existe ou mudou de endereço.',
    eyebrow: 'Erro 404',
    h1: 'Não achamos <em>esta página.</em>',
    corpo: `<p>Ela pode ter mudado de endereço ou o link está incompleto.</p>
    <p><a class="btn btn-gold" href="catalogo.html">Ver todos os perfumes</a> <a class="btn btn-outline" href="index.html">Ir para o início</a></p>`
  });
  /* A 404 aparece em qualquer endereço: os caminhos partem da raiz do site. */
  s = s.replace('<head>', `<head>\n<base href="${new URL(SITE_URL).pathname}">`);
  s = s.replace(/<link rel="canonical"[^>]*>\n/, '').replace(/<meta property="og:url"[^>]*>\n/, '');
  return s.replace('<meta name="description"', '<meta name="robots" content="noindex">\n<meta name="description"');
}

/* ---------- bloco SEO das páginas principais ---------- */
function seoPrincipal(arquivo, { titulo, descricao, url, extra }) {
  let s = ler(arquivo).replace(/\n<!-- seo -->[\s\S]*?<!-- \/seo -->/, '');
  s = cabecalho(s, { titulo, descricao, url, imagem: IMG_PADRAO, imagemAlt: SITE, extra });
  gravar(arquivo, s);
}

/* ---------- gerar ---------- */
for (const f of fs.readdirSync(ROOT)) if (/^perfumes?-.+\.html$/.test(f)) fs.unlinkSync(path.join(ROOT, f));
for (const p of PRODUTOS) gravar(`perfume-${p.slug}.html`, paginaPerfume(p));
for (const c of COLECOES) {
  const itens = PRODUTOS.filter((p) => p.cat === c), nome = c === 'Nicho' ? 'Perfumes de nicho' : `Perfumes ${plural[c].toLowerCase()}`;
  const marcas = Object.keys(PG_MARCA).filter((m) => itens.some((p) => p.marca === m));
  gravar(PG_COLECAO[c], paginaLista(PG_COLECAO[c], {
    nome, h1: nome.replace(/^Perfumes /, 'Perfumes <em>') + '</em>', texto: TEXTO_COLECAO[c], itens, tema: TEMA[c], links: marcas.map((m) => [m, PG_MARCA[m]])
  }));
}
for (const [m, arquivo] of Object.entries(PG_MARCA)) {
  const itens = PRODUTOS.filter((p) => p.marca === m), cats = COLECOES.filter((c) => itens.some((p) => p.cat === c));
  const fams = [...new Set(itens.map((p) => p.familia.toLowerCase()))];
  const listaFams = fams.length > 1 ? `${fams.slice(0, -1).join(', ')} e ${fams[fams.length - 1]}` : fams[0];
  gravar(arquivo, paginaLista(arquivo, {
    nome: `Perfumes ${m}`, h1: `Perfumes <em>${esc(m)}</em>`, tema: cats.length === 1 ? TEMA[cats[0]] : 'neutro', itens,
    texto: `${itens.length} perfumes ${m} com ficha completa, em ${fams.length > 1 ? 'famílias' : 'família'} como ${listaFams}.`.replace('em família como', 'da família'),
    links: cats.map((c) => [c === 'Nicho' ? 'Perfumes de nicho' : `Perfumes ${plural[c].toLowerCase()}`, PG_COLECAO[c]])
  }));
}
for (const [chave, t] of Object.entries(TEXTOS)) gravar(`${chave}.html`, paginaTexto(chave, t));
gravar('404.html', pagina404());

const loja = {
  '@context': 'https://schema.org',
  '@type': 'Store',
  name: SITE,
  url: SITE_URL,
  image: abs(IMG_PADRAO),
  telephone: '+55 51 99856-1648',
  address: { '@type': 'PostalAddress', addressLocality: 'Eldorado do Sul', addressRegion: 'RS', addressCountry: 'BR' },
  paymentAccepted: 'Pix, cartão de crédito',
  currenciesAccepted: 'BRL',
  sameAs: ['https://www.instagram.com/smp_paranhos/']
};
seoPrincipal('index.html', {
  titulo: `Perfumes importados, árabes e nacionais | ${SITE}`,
  descricao: 'Perfumes masculinos, femininos, unissex, árabes e de nicho com preço, ficha completa e pedido pelo WhatsApp. Entrega em Eldorado do Sul e envio para todo o Brasil.',
  url: SITE_URL,
  extra: (GOOGLE_VERIFICACAO ? `<meta name="google-site-verification" content="${GOOGLE_VERIFICACAO}">\n` : '') + jsonld(loja)
});
seoPrincipal('catalogo.html', {
  titulo: `Todos os perfumes e preços | ${SITE}`,
  descricao: 'Catálogo completo da Maré de Essências: filtre por coleção, família olfativa e marca, compare preços e monte seu pedido.',
  url: abs('catalogo.html')
});

const LISTAS = [...Object.values(PG_COLECAO), ...Object.values(PG_MARCA)];
const urls = ['', 'catalogo.html', ...LISTAS, ...Object.keys(TEXTOS).map((k) => `${k}.html`), ...PRODUTOS.map((p) => `perfume-${p.slug}.html`)];
gravar('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${abs(u)}</loc><lastmod>${hoje}</lastmod></url>`).join('\n')}\n</urlset>\n`);
gravar('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${abs('sitemap.xml')}\n`);

console.log(`Gerado: ${PRODUTOS.length} páginas de perfume, ${LISTAS.length} de coleção e marca, ${Object.keys(TEXTOS).length} páginas de texto, 404, sitemap.xml e robots.txt (${SITE_URL}).`);
