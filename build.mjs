import { mkdirSync, cpSync, writeFileSync } from "node:fs";
import { compile } from "sass";
import { services, projects } from "./content.mjs";
import { lab } from "./assets/lab.mjs";
import { picture, project, hiring } from "./showcase.mjs";
import { filters } from "./filters.mjs";
mkdirSync("dist", { recursive: true });
cpSync("assets", "dist/assets", { recursive: true });
const write = (name, s) => writeFileSync("dist/" + name, s);
write("style.css", compile("style.scss", { style: "compressed" }).css);
const base = "https://dbsolucoes.online",
  person = "https://danilo.dbsolucoes.online/",
  wa = "https://wa.me/5521971536909";
const logo = '<a class="brand" href="/"><b>DB</b> Soluções</a>';
const cta =
  '<a class="btn" href="/orcamento">Solicite um orçamento <span>↗</span></a>';
const contact = `<a class="btn" href="${wa}">Conversar no WhatsApp ↗</a>`;
const nav =
  '<a href="/">Início</a><a href="/#solucoes">Soluções</a><a href="/laboratorio">Laboratório</a><a href="/portfolio">Portfólio</a><a href="/sobre">Sobre</a><a href="/contato">Contato</a>';
const urls = [];
const env = globalThis.process.env;
const gtm = /^GTM-[A-Z0-9]+$/.test(env.GTM_ID) ? env.GTM_ID : "";
const ga = /^G-[A-Z0-9]+$/.test(env.GA4_ID) ? env.GA4_ID : "";
const verify = /^[a-zA-Z0-9_-]{10,150}$/.test(
  env.SEARCH_CONSOLE_VERIFICATION || "",
)
  ? env.SEARCH_CONSOLE_VERIFICATION
  : "";
function page(path, name, desc, body, type = "WebPage", img = "social") {
  const url = base + "/" + path,
    title = name + " | DB Soluções";
  if (path !== "404") urls.push(url);
  const schema = {
    "@context": "https://schema.org",
    "@type": type,
    name,
    url,
    description: desc,
    publisher: {
      "@type": "Organization",
      name: "DB Soluções",
      url: base,
      areaServed: "Brasil",
      founder: { "@type": "Person", name: "Danilo Braga", url: person },
    },
  };
  if (path.startsWith("projeto-"))
    schema.about = { "@type": "CreativeWork", name, description: desc };
  if (services.some(([id]) => id === path))
    schema.mainEntity = {
      "@type": "Service",
      name,
      areaServed: "Brasil",
      provider: schema.publisher,
    };
  write(
    (path || "index") + ".html",
    `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">${verify ? '<meta name="google-site-verification" content="' + verify + '">' : ""}<meta name="db-metrics" content="${gtm || ga}">${path === "404" ? '<meta name="robots" content="noindex">' : ""}<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="revision" content="${globalThis.process.env.VERCEL_GIT_COMMIT_SHA || "v3"}"><title>${title}</title><meta name="description" content="${desc}"><link rel="canonical" href="${url}"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${url}"><meta property="og:type" content="website"><meta property="og:image" content="${base}/assets/${img}.webp"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/assets/icon.svg"><link rel="preload" href="/assets/font.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/style.css"><script type="application/ld+json">${JSON.stringify(schema)}</script><script type="module" src="/assets/lab.mjs"></script><script defer src="/assets/site.js"></script></head>
<body data-path="${path}"><a class="skip" href="#main">Ir ao conteúdo</a><header><div class="wrap">${logo}<nav id="links">${nav}</nav>${cta}<button id="menu" aria-expanded="false" aria-controls="links">Menu</button></div></header><main id="main" class="wrap">${body}</main>
<footer><div class="wrap"><div>${logo}<p>Rio de Janeiro e Baixada Fluminense<br>Atendimento em todo o Brasil</p>${contact}</div><div>${nav}</div><div><a href="/privacidade">Política de privacidade</a><a href="/termos">Termos de uso</a><a href="${person}">Danilo Braga ↗</a><button id="privacy">Preferências de privacidade</button></div></div></footer>
<dialog><h2>Medição de uso</h2><p>Podemos medir páginas visitadas e cliques para melhorar o site? O conteúdo do orçamento fica fora da medição. Você pode mudar sua escolha no rodapé.</p><form method="dialog"><button value="no">Recusar</button> <button class="btn" value="yes">Permitir</button></form></dialog></body></html>`,
  );
}
const section = (tag, title, s, id = "") =>
  `<section id="${id || tag.split(" ")[0]}"><small>${tag}</small><h2>${title}</h2>${s}</section>`;
const intro = (tag, title, desc, s = "") =>
  `<article><small>${tag}</small><h1>${title}</h1><p>${desc}</p>${s}</article>`;
const icons = ["01", "02", "03", "04", "05", "06", "07"];
const serviceGrid = `<div class="grid services">${services.map(([id, n, d], i) => `<a class="card" href="/${id}"><i aria-hidden="true">${icons[i]}</i><span>↗</span><h3>${n}</h3><p>${d}</p></a>`).join("")}</div>`;
const cards = (limit) =>
  `<div class="grid">${projects
    .slice(0, limit)
    .map(
      (p) =>
        `<a class="card project" href="/projeto-${p[0]}">${picture(p)}<em>${p[2]}</em><h3>${p[1]} ↗</h3><p>${p[3]}</p></a>`,
    )
    .join("")}</div>`;
const founder = `<div class="split"><img loading="lazy" src="/assets/danilo.webp" width="480" height="320" alt="Ilustração de Danilo programando"><div><small>Fundador</small><h2>Danilo Braga</h2><p>Fundador e responsável técnico da DB Soluções, Danilo reúne experiência em interfaces, sistemas de gestão e jogos. Acompanha o projeto desde a primeira conversa sobre a operação até a entrega.</p><a class="outline" href="${person}">Conheça a trajetória de Danilo ↗</a></div></div>`;
const process = section(
  "Contratação",
  "Como trabalhamos",
  hiring,
  "contratacao",
);
const end = section("Próximo passo", "O que você quer construir?", cta);
page(
  "",
  "Desenvolvimento de software, sites e aplicativos no RJ",
  "Sistemas sob medida, sites, aplicativos e automações no Rio de Janeiro e na Baixada Fluminense. Projetos para todo o Brasil.",
  `<div class="hero"><div class="pitch"><small>DB Soluções · Tecnologia e negócios</small><h1>Software sob <br>medida para <strong>sua operação.</strong></h1><p>Conectamos equipes, pedidos e dados em sistemas que acompanham sua rotina. Criamos também sites e aplicativos para seus clientes.</p><div class="actions">${cta}<a class="outline" href="#solucoes">Nossas soluções ↓</a></div></div><div class="live"><div class="live-title"><span></span> Laboratório DB · experimente os filtros</div>${lab("logistica", true)}</div></div>` +
    section(
      "Portfólio",
      "Projetos em destaque",
      cards(3) +
        '<a class="outline" href="/portfolio">Ver todos os projetos →</a>',
    ) +
    section("Soluções", "O que desenvolvemos", serviceGrid, "solucoes") +
    section(
      "Diferenciais",
      "Contato direto com quem desenvolve",
      "<p>Você discute prioridades com o desenvolvedor, acompanha versões funcionais e aprova cada etapa. Escolhemos as tecnologias de acordo com as integrações, os dispositivos e a manutenção do projeto.</p><h3>React &nbsp; / &nbsp; Node.js &nbsp; / &nbsp; PostgreSQL &nbsp; / &nbsp; Godot</h3>",
    ) +
    process +
    founder +
    section(
      "FAQ",
      "Perguntas frequentes",
      [
        [
          "Quanto custa um projeto?",
          "A proposta considera telas, integrações e prazo. Você pode começar sem informar o investimento.",
        ],
        [
          "Posso melhorar um sistema que já existe?",
          "Sim. Primeiro avaliamos a estrutura atual e os pontos de atrito para definir o que vale preservar.",
        ],
        [
          "Atendem fora do Rio de Janeiro?",
          "Sim. Fazemos reuniões, validações e entregas remotas em todo o Brasil.",
        ],
      ]
        .map(
          ([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`,
        )
        .join(""),
    ) +
    end,
);
for (const [id, n, d, ex, diff] of services)
  page(
    id,
    n,
    d,
    intro("Soluções", n, d, cta) +
      section(
        "Na prática",
        "Exemplo de aplicação",
        `<p>${ex}</p><h3>Como trabalhamos</h3><p>${diff}</p><a href="/portfolio">Explorar projetos →</a>`,
      ) +
      end,
  );
page(
  "laboratorio",
  "Laboratório DB | Demonstrações interativas",
  "Teste fluxos de logística, estoque, vendas, automação, educação e eventos com dados fictícios.",
  intro(
    "Experimente nossas soluções",
    "Laboratório DB",
    "Escolha um cenário e teste as ações. As mudanças são locais, usam apenas dados fictícios e somem ao recarregar.",
  ) +
    lab() +
    end,
);
page(
  "portfolio",
  "Portfólio",
  "Conheça sites comerciais, sistemas, aplicativos e jogos desenvolvidos pela DB Soluções.",
  intro(
    "Portfólio",
    "Projetos selecionados",
    "Explore as interfaces, funcionalidades e tecnologias de cada solução.",
  ) +
    filters +
    cards() +
    end,
  "CollectionPage",
);
for (const p of projects) {
  const body = project(p, intro, section, end);
  page(
    "projeto-" + p[0],
    p[1],
    p[3] + " " + p[4],
    body,
    "WebPage",
    p[6] ? "social" : p[0],
  );
}
page(
  "sobre",
  "Sobre a DB Soluções",
  "Conheça Danilo Braga e a forma de trabalho da DB Soluções.",
  intro(
    "Sobre",
    "Tecnologia feita perto da operação",
    "Criamos software no Rio de Janeiro para empresas de todo o Brasil. Começamos entendendo onde a equipe perde tempo, repete trabalho ou precisa de informações melhores.",
  ) +
    founder +
    process +
    end,
  "AboutPage",
);
page(
  "contato",
  "Contato",
  "Converse com a DB Soluções sobre seu projeto.",
  intro(
    "Contato",
    "Fale com a DB Soluções",
    "Para tirar dúvidas, converse diretamente pelo WhatsApp. Para receber uma proposta, organize suas prioridades no orçamento guiado.",
    contact,
  ) + end,
  "ContactPage",
);
page(
  "privacidade",
  "Política de privacidade",
  "Como tratamos dados de navegação e pedidos de orçamento.",
  intro(
    "DB Soluções",
    "Política de privacidade",
    "O formulário prepara a mensagem no navegador. Ao abrir o WhatsApp, o texto segue para esse serviço e fica sujeito às suas políticas. Usamos as mensagens recebidas para responder e preparar propostas. Evite dados sensíveis.",
    "<p>A hospedagem pode registrar dados técnicos como IP para operar o site. A medição opcional de páginas e cliques depende da sua autorização no rodapé. Guardamos a escolha neste navegador. Para consultar, corrigir ou solicitar a exclusão dos seus dados, fale conosco.</p>" +
      contact,
  ),
);
page(
  "termos",
  "Termos de uso",
  "Condições para consultar o portfólio e solicitar propostas.",
  intro(
    "DB Soluções",
    "Termos de uso",
    "O portfólio apresenta exemplos de trabalho. As demonstrações identificadas usam dados fictícios. Imagens e marcas pertencem aos respectivos titulares.",
    "<p>Enviar uma solicitação inicia uma conversa. Preço, prazo, suporte e direitos de uso são definidos na proposta de cada projeto. Compartilhe apenas informações que tem autorização para fornecer.</p>" +
      contact,
  ),
);
page(
  "404",
  "Página não encontrada",
  "Volte para a página inicial.",
  intro(
    "404",
    "Página não encontrada",
    "O endereço pode ter mudado.",
    '<a class="btn" href="/">Voltar ao início</a>',
  ),
);
const select = (name, items, optional = false) =>
  `<label>${name}<select name="${name}" ${optional ? "" : "required"}><option value="">Selecione</option>${items.map((x) => `<option>${x}</option>`).join("")}</select></label>`;
page(
  "orcamento",
  "Solicite um orçamento",
  "Prepare um pedido de orçamento por WhatsApp sem cadastro.",
  intro(
    "Sem cadastro",
    "Solicite um orçamento",
    "Você pode pedir orientação e deixar os detalhes para a conversa. Nenhum valor é calculado aqui.",
    `<p><a href="${wa}" class="quick">Prefiro conversar primeiro ↗</a></p><form id="quote"><progress aria-label="Etapa do orçamento" value="1" max="3"></progress><fieldset><legend>1 de 3 · Seu projeto</legend><label>Qual problema você quer resolver? (opcional)<textarea name="Problema" maxlength="300" placeholder="Hoje preciso conferir pedidos em três planilhas…"></textarea></label>${select("Projeto", [...services.map((x) => x[1]), "Preciso de orientação"])}${select("Objetivo", ["Vender mais", "Organizar processos", "Lançar um produto", "Melhorar um sistema", "Quero orientação", "Outro"])}<button class="btn">Continuar →</button></fieldset>
<fieldset hidden disabled><legend>2 de 3 · Detalhes</legend>${["Login", "Pagamentos", "Relatórios", "Integrações", "Notificações"].map((x) => `<label><input type="checkbox" name="Funcionalidade" value="${x}"> ${x}</label>`).join("")}<label>Quais sistemas precisam se conectar? (opcional)<input type="text" name="Integrações" maxlength="120" placeholder="Ex. ERP, loja virtual ou WhatsApp"></label>${select("Prazo", ["Até 30 dias", "1 a 3 meses", "Mais de 3 meses", "Flexível"])}${select("Investimento opcional", ["Até R$ 5 mil", "R$ 5 a 10 mil", "R$ 10 a 20 mil", "Acima de R$ 20 mil"], true)}<label>Complemento opcional<textarea maxlength="500" name="Detalhes"></textarea></label><button type="button">Voltar</button> <button class="btn">Revisar →</button></fieldset>
<fieldset hidden disabled><legend>3 de 3 · Confira a mensagem</legend><pre></pre><p>Ao continuar, você compartilha este texto com o WhatsApp. Confirme o envio no aplicativo.</p><button type="button">Voltar</button> ${contact}</fieldset></form>`,
  ),
);
// Keep client pages outside page() and its public sitemap.
import { build } from "esbuild";
import { clients } from "./manuals/clients.mjs";
mkdirSync("dist/manuais-ads", { recursive: true });
await build({
  entryPoints: ["manuals/app.jsx"],
  bundle: true,
  minify: true,
  outfile: "dist/manual.js",
});
write("manual.css", compile("manuals/style.scss", { style: "compressed" }).css);
for (const [slug, client] of [["", null], ...Object.entries(clients)]) {
  if (client)
    for (const [items, count, max] of [
      [client.titles, 15, 30],
      [client.descriptions, 4, 90],
    ]) {
      if (
        items.length !== count ||
        items.some((t) => !t.trim() || [...t].length > max)
      )
        throw Error("Revise os anúncios de " + slug);
    }
  const path = "manuais-ads" + (slug ? "/" + slug : "");
  if (!client) urls.push(base + "/" + path);
  write(
    path + ".html",
    `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">${client ? '<meta name="robots" content="noindex">' : ""}<title>${client?.name || "Central de manuais"} · Google Ads | DB Soluções</title><link rel="stylesheet" href="/manual.css"><body><div id="root"></div><script type="application/json" id="config">${JSON.stringify({ slug, client, wa, links: client ? null : Object.entries(clients).map(([id, c]) => [id, c.name]) }).replaceAll("<", "\\u003c")}</script><script src="/manual.js"></script></body></html>`,
  );
}
write(
  "sitemap.xml",
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((url) => `<url><loc>${url}</loc></url>`).join("")}</urlset>`,
);
write(
  "robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + base + "/sitemap.xml",
);
