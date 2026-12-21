import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
const {
  slug,
  client: c,
  wa,
  links,
} = JSON.parse(document.querySelector("#config").textContent);
const ads = "https://ads.google.com/";
const money = (n) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const titles = [
  "Acessar o Google Ads",
  "Verificar a conta existente",
  "Criar campanha",
  "Configurar localização",
  "Palavras-chave",
  "Títulos dos anúncios",
  "Descrições e prévia",
  "Orçamento e lances",
  "Adicionar saldo via Pix",
  "Publicar campanha",
  "Acompanhar resultados",
  "Pausar e reativar",
  "Evitar suspensões",
  "Suporte DB Soluções",
];
const pix = [
  "Abra o Google Ads no Chrome e confirme a conta.",
  "No menu, toque em Faturamento e abra Resumo.",
  "Veja o saldo disponível antes de pagar.",
  "Toque em Adicionar fundos ou Efetuar pagamento.",
  "Escolha Pix, se aparecer.",
  "Digite o valor que deseja colocar na conta. Não é o orçamento diário.",
  "Confira o valor e toque para gerar o pagamento.",
  "Copie o código Pix exibido pelo Google.",
  "Abra o aplicativo do seu banco.",
  "Toque em Pix → Pix Copia e Cola e cole o código.",
  "Confira o destinatário e o valor com os dados da cobrança do Google. Se houver diferença, pare. Se tudo estiver certo, confirme no banco.",
  "Volte ao Resumo do Google Ads e atualize o saldo. Se ainda não aparecer, guarde o comprovante e consulte o suporte antes de pagar de novo.",
];
function External({ href = ads, children = "Abrir Google Ads ↗" }) {
  return (
    <a className="action" target="_blank" rel="noopener noreferrer" href={href}>
      {children}
    </a>
  );
}
function Mock({ children, title = "Google Ads" }) {
  return (
    <aside>
      <small>Simulação · A tela real pode variar</small>
      <div className="screen">
        <strong>{title}</strong>
        {children}
      </div>
    </aside>
  );
}
function Copy({ value, label = "Copiar" }) {
  const [state, set] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      set("Copiado ✓");
      setTimeout(() => set(""), 2000);
    } catch {
      set("manual");
    }
  }
  return (
    <>
      <button onClick={copy} aria-live="polite">
        {state === "manual" ? label : state || label}
      </button>
      {state === "manual" && (
        <label>
          Selecione e segure para copiar
          <textarea readOnly value={value} onFocus={(e) => e.target.select()} />
        </label>
      )}
    </>
  );
}
function List({ items, max }) {
  return items.map((v, i) => (
    <div className="row" key={v}>
      <div>
        {max && (
          <small>
            Campo {i + 1} · {[...v].length}/{max}
          </small>
        )}
        {v}
      </div>
      <Copy value={v} />
    </div>
  ));
}
function Budget() {
  const [v, set] = useState(20);
  return (
    <>
      <label>
        Simule o orçamento diário <strong>{money(v)}</strong>
        <input
          type="range"
          min="5"
          max="200"
          value={v}
          onChange={(e) => set(+e.target.value)}
        />
      </label>
      <div className="grid">
        {[7, 15, 30, 30.4].map((d) => (
          <div key={d}>
            {d === 30.4 ? "Limite mensal usual (× 30,4)" : d + " dias"}
            <strong>{money(d * v)}</strong>
          </div>
        ))}
      </div>
      <p>
        São estimativas com a mesma média diária. Na maioria das campanhas, um
        dia pode custar até o dobro da média. Alterar o orçamento pode mudar o
        limite mensal. Não há garantia de resultados.
      </p>
      <p>
        Em Orçamento, digite a média diária que cabe no seu bolso. Em Lances,
        escolha conforme sua meta.
      </p>
      <b>Maximizar cliques</b>
      <p>
        Busca mais cliques dentro do orçamento. Pode ajudar a trazer visitas.
      </p>
      <b>Maximizar conversões</b>
      <p>
        Busca mais ações importantes, como pedidos de contato. Configure e teste
        a medição dessas ações antes de usar.
      </p>
    </>
  );
}
const periods = ["Hoje", "Ontem", "Últimos 7 dias", "Últimos 30 dias"];
function Dashboard() {
  const [i, set] = useState(0);
  const [views, hits, cost, actions, chats, sales] = [
    [320, 16, 12, 4, 2, 1],
    [400, 24, 18, 5, 3, 1],
    [2500, 125, 100, 28, 17, 4],
    [12000, 600, 480, 130, 84, 19],
  ][i];
  return (
    <>
      <p>
        Abra Campanhas, toque no nome da campanha e depois na data no alto da
        tela. Escolha um período e toque em Aplicar. Em Colunas, selecione as
        medidas que quer ver. Experimente abaixo.
      </p>
      <Mock title="Campanhas · Dados fictícios">
        <div className="grid">
          {periods.map((p, j) => (
            <button key={p} aria-pressed={i === j} onClick={() => set(j)}>
              {p}
            </button>
          ))}
        </div>
        {[
          ["Impressões", views, "Vezes que o anúncio apareceu"],
          ["Cliques", hits, "Toques no anúncio"],
          [
            "CTR",
            ((100 * hits) / views).toFixed(1).replace(".", ",") + "%",
            "Porcentagem de impressões que geraram cliques",
          ],
          ["Custo por clique", money(cost / hits), "Gasto médio por clique"],
          ["Valor gasto", money(cost), "Custo no período"],
          [
            "Saldo disponível",
            money(85),
            "Crédito atual em Faturamento, independente do período",
          ],
          [
            "Conversões",
            actions,
            "Ações medidas no site, aqui toques no WhatsApp",
          ],
          [
            "Custo por conversão",
            money(cost / actions),
            "Gasto dividido pelas ações medidas",
          ],
        ].map(([name, value, desc]) => (
          <div className="metric" key={name}>
            <b>
              {name} · {value}
            </b>
            <div>{desc}</div>
          </div>
        ))}
        <p>
          Dos {actions} toques no WhatsApp, {chats} viraram conversas e {sales}{" "}
          resultaram em contratações neste exemplo.
        </p>
      </Mock>
      <p>
        Abrir o WhatsApp não significa enviar mensagem. Confira as conversas e
        vendas nos seus registros. O Google não sabe automaticamente quem
        contratou.
      </p>
    </>
  );
}
const checks = [
  "Conta correta e sem alertas pendentes",
  "Site abre no celular e WhatsApp funciona",
  "Cidades, idioma e redes conferidos",
  "Palavras, títulos e descrições revisados",
  "Lances, orçamento e pagamento conferidos",
  "Políticas da etapa 13 revisadas",
];
function content(go, s, update) {
  return [
    <>
      <p>
        Use a conta Google que já administra os anúncios. Você pode começar pelo
        Chrome ou instalar o aplicativo.
      </p>
      <Mock>
        <p>Escolha uma conta</p>
        <div className="choice">◉　Sua conta Google</div>
        <div>Usar outra conta</div>
      </Mock>
      <h3>Pelo Chrome</h3>
      <p>
        Abra o Google Ads, toque em Entrar e selecione seu e-mail. Se
        solicitado, digite a senha na página do Google e confirme a entrada no
        celular.
      </p>
      <External />
      <p>
        Se faltar um menu, no Chrome toque em ⋮ e procure “Para computador” ou
        “Versão para computador”. Amplie com dois dedos.
      </p>
      <h3>Pelo aplicativo</h3>
      <p>
        Abra a loja do celular abaixo. Confira se o aplicativo é do Google,
        toque em Instalar ou Obter e depois em Abrir. Selecione a mesma conta.
      </p>
      <External href="https://play.google.com/store/apps/details?id=com.google.android.apps.adwords">
        Android · Google Play ↗
      </External>{" "}
      <External href="https://apps.apple.com/br/app/google-ads/id1037457231">
        iPhone · App Store ↗
      </External>
    </>,
    <>
      <p>
        Toque na foto do perfil. Verifique o e-mail e o número da conta com quem
        configurou os anúncios. Abra Campanhas → Campanhas. Remova filtros para
        ver também as pausadas.
      </p>
      <Mock>
        <p>Campanhas　⌄</p>
        <div className="choice">{c.campaign} · Pausada</div>
        <p>Faturamento → Resumo</p>Saldo de exemplo · R$ 50,00
      </Mock>
      <p>
        Leia a coluna Status e os avisos no topo ou no sino. Confira em
        Faturamento → Resumo se há créditos ou pagamentos pendentes. Se houver
        restrição, abra os detalhes e siga as instruções. Em caso de suspensão,
        pare e veja a etapa 13.
      </p>
      <p>
        Se a campanha já está pronta, evite duplicá-la. Confira o orçamento
        antes de adicionar saldo, pois uma campanha ativa pode voltar a gastar.
      </p>
      <button onClick={() => go(7)}>
        Já tenho campanha · Ir ao orçamento →
      </button>
    </>,
    <>
      <p>
        No Chrome, toque em Campanhas → + → Nova campanha. Escolha Leads para
        buscar contatos ou Tráfego do site para visitas, conforme as opções
        disponíveis. Selecione Pesquisa e indique o site.
      </p>
      <Mock>
        <div className="choice">◉ Pesquisa</div>Idioma · Português
        <p>☐ Parceiros de pesquisa</p>☐ Rede de Display
      </Mock>
      <p>
        Deixe as duas redes acima desmarcadas inicialmente. Em Idiomas, escolha
        Português. Copie primeiro o nome da campanha e depois o endereço para o
        campo URL final do anúncio.
      </p>
      <List items={[c.campaign, c.url]} />
      <p>
        Se aparecerem Lances ou Orçamento, consulte a etapa 8 antes de
        continuar.
      </p>
    </>,
    <>
      <p>
        Em Locais, selecione Inserir outro local. Edite as sugestões abaixo, uma
        cidade por linha. Copie cada nome, procure no Google Ads e toque em
        Segmentar na cidade correta do RJ. Remova regiões amplas que não atende.
      </p>
      <label>
        Cidades sugeridas
        <textarea
          rows="6"
          value={s.cities}
          onChange={(e) => update({ cities: e.target.value })}
        />
      </label>
      <List
        items={[
          ...new Set(
            s.cities
              .split("\n")
              .map((v) => v.trim())
              .filter(Boolean),
          ),
        ]}
      />
      <Mock title="Opções de local">
        <div className="choice">◉ Presença</div>○ Presença ou interesse
      </Mock>
      <p>
        Abra Opções de local e marque Presença para alcançar quem está ou
        costuma estar nas regiões escolhidas. Assim você evita incluir alguém só
        por ter demonstrado interesse no local.
      </p>
    </>,
    <>
      <p>
        No grupo de anúncios, cole uma expressão por linha em Palavras-chave.
        Mantenha as aspas retas. Elas indicam correspondência de frase. A
        pesquisa pode ter outras palavras, desde que inclua o sentido da
        expressão.
      </p>
      <Copy label="Copiar todas" value={c.keywords.join("\n")} />
      <List items={c.keywords} />
    </>,
    <>
      <p>
        Em Anúncios, abra o anúncio responsivo de pesquisa. Confirme a URL final
        e cole um título em cada campo. Toque em + Título para incluir mais. O
        Google pode combinar os títulos em ordens diferentes.
      </p>
      <List items={c.titles} max={30} />
    </>,
    <>
      <p>
        Em Descrições, cole um texto por campo. Use + Descrição para abrir
        outros campos.
      </p>
      <List items={c.descriptions} max={90} />
      <Mock title="Pesquisa Google">
        <p>Patrocinado · {new URL(c.url).hostname}</p>
        <h3>
          {c.titles[1]} | {c.titles[4]}
        </h3>
        {c.descriptions[0]}
      </Mock>
      <p>
        Essa é uma combinação possível. Confira o destino antes de publicar.
      </p>
      <External href={c.url}>Conferir site ↗</External>
    </>,
    <Budget />,
    <>
      <p>
        O Pix depende da elegibilidade da conta. Requer pré-pagamento, endereço
        de faturamento no Brasil e moeda em reais. Se não aparecer, consulte as
        opções disponíveis em Faturamento.
      </p>
      <External />
      {["Chrome · Google Ads", "Faturamento · Resumo", "Banco · Pix"].map(
        (title, j) => (
          <Mock title={title} key={title}>
            <ol start={4 * j + 1}>
              {pix.slice(j * 4, j * 4 + 4).map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ol>
          </Mock>
        ),
      )}
      <p>
        Este manual não recebe pagamentos. Use somente o código gerado na sua
        conta.
      </p>
    </>,
    <>
      <h3>Checklist antes de publicar</h3>
      {checks.map((v, i) => (
        <label className="check" key={v}>
          <input
            type="checkbox"
            checked={s.checks.includes(i)}
            onChange={() => update({ checks: toggle(s.checks, i) })}
          />
          {v}
        </label>
      ))}
      <p>
        Em Revisar, abra cada aviso e corrija os erros. Quando estiver tudo
        certo, toque em Publicar campanha no Google Ads. A campanha poderá
        gastar assim que começar a exibir anúncios.
      </p>
      <p>
        Abra Campanhas → Anúncios e consulte Status. Confira também a situação
        da campanha e os alertas da conta.
      </p>
      {[
        "Em análise — Aguarde a verificação do Google.",
        "Qualificada — Pode aparecer, sem garantia de exibição.",
        "Qualificada com limitações — Abra o motivo e confira restrições ou orçamento.",
        "Reprovada — Abra os detalhes da política e corrija o anúncio ou o site.",
        "Pausada — Sem exibição até ser reativada.",
        "Suspensa — A conta não pode anunciar. Siga a etapa 13.",
      ].map((v) => (
        <p key={v}>{v}</p>
      ))}
    </>,
    <Dashboard />,
    <>
      <p>
        Abra Campanhas → Campanhas. Confirme o nome e toque no símbolo de status
        ao lado dele. Escolha Pausar e confira se aparece Pausada.
      </p>
      <Mock title="Status da campanha">
        <div className="choice">Ⅱ　Pausar</div>▶　Ativar
      </Mock>
      <p>
        Para mudar o orçamento, toque no valor diário ou no lápis em Orçamento,
        informe a nova média e salve. Confira o valor salvo.
      </p>
      <p>
        Em Faturamento → Resumo, consulte o saldo. Para colocar créditos, toque
        em Adicionar fundos e siga a etapa 9. Para voltar a anunciar, abra o
        mesmo menu de status e escolha Ativar. Isso pode retomar os gastos.
      </p>
      <button onClick={() => go(8)}>Ver Pix</button>
    </>,
    <>
      <p>{c.advice}</p>
      <p>
        Não envie mensagens em massa sem autorização. Mantenha o site
        transparente sobre serviços, contato e condições. A aprovação depende do
        Google.
      </p>
      <p>
        Nunca crie outra conta para contornar uma suspensão. Leia a notificação,
        corrija o problema e use o link de contestação do aviso oficial. Se
        discordar de uma reprovação, abra os detalhes da política do anúncio e
        solicite revisão, explicando o motivo.
      </p>
      <External href="https://support.google.com/google-ads/gethelp?hl=pt-BR">
        Suporte do Google ↗
      </External>
    </>,
    <>
      <p>
        Informe a etapa e o que apareceu na tela. Não envie senhas, códigos de
        verificação ou dados bancários.
      </p>
      <External
        href={
          wa +
          "?text=" +
          encodeURIComponent(
            "Olá, Danilo! Estou utilizando o manual do Google Ads da " +
              c.short +
              " e preciso de ajuda.",
          )
        }
      >
        Falar com Danilo no WhatsApp ↗
      </External>
    </>,
  ];
}
const toggle = (a, i) => (a.includes(i) ? a.filter((n) => n !== i) : [...a, i]);
const normalize = (t) =>
  t.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const docs = [
  "9510373",
  "2549115",
  "9510373",
  "1722038",
  "7478529",
  "7684791",
  "7684791",
  "6385083",
  "2375433",
  "2549115",
  "2549115",
  "2404259",
  "16701958",
];
function Guide() {
  const key = "db-ads-v1-" + slug;
  const initial = {
    step: 0,
    done: [],
    checks: [],
    cities: c.cities.join("\n"),
  };
  const [s, set] = useState(() => {
    try {
      return { ...initial, ...JSON.parse(localStorage.getItem(key)) };
    } catch {
      return initial;
    }
  });
  const [error, warn] = useState(false);
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(s));
    } catch {
      warn(true);
    }
  }, [s]);
  const update = (patch) => set((old) => ({ ...old, ...patch }));
  const [query, search] = useState("");
  const index = useRef(),
    sections = useRef([]),
    heading = useRef();
  const i = s.step;
  function go(step) {
    update({ step });
    index.current.open = false;
    search("");
    requestAnimationFrame(() => {
      heading.current.focus();
      heading.current.scrollIntoView();
    });
  }
  const pages = content(go, s, update);
  return (
    <>
      <header>
        <a href="/manuais-ads">‹ Central de manuais</a>
        <h1>{c.name}</h1>Google Ads · Passo a passo
        <progress value={s.done.length} max={titles.length} />
        {s.done.length} de {titles.length} etapas concluídas
      </header>
      {error && <p>Este navegador não conseguiu salvar o progresso.</p>}
      <nav>
        <button onClick={() => go(8)}>＋ Saldo Pix</button>
        <button onClick={() => go(10)}>↗ Resultados</button>
      </nav>
      <details ref={index}>
        <summary>Índice e busca por assunto</summary>
        <input
          type="search"
          aria-label="Buscar assunto"
          placeholder="Ex. saldo ou palavras-chave"
          value={query}
          onChange={(e) => search(e.target.value)}
        />
        {titles.map((t, j) =>
          !query ||
          normalize(sections.current[j]?.textContent || "").includes(
            normalize(query.trim()),
          ) ? (
            <button key={t} onClick={() => go(j)}>
              {s.done.includes(j) ? "✓ " : ""}
              {j + 1}. {t}
            </button>
          ) : null,
        )}
        <p className="empty">Nenhuma etapa encontrada.</p>
      </details>
      <div ref={heading} tabIndex="-1" className="focus">
        {pages.map((page, j) => (
          <article
            key={j}
            ref={(el) => (sections.current[j] = el)}
            hidden={i !== j}
          >
            <small>
              ETAPA {String(j + 1).padStart(2, "0")} / {titles.length}
            </small>
            <h2>{titles[j]}</h2>
            {page}
            {docs[j] && (
              <footer>
                <a
                  target="_blank"
                  rel="noreferrer"
                  href={
                    "https://support.google.com/" +
                    (j === 12 ? "adspolicy" : "google-ads") +
                    "/answer/" +
                    docs[j] +
                    "?hl=pt-BR"
                  }
                >
                  Ajuda oficial desta etapa ↗
                </a>
              </footer>
            )}
          </article>
        ))}
      </div>
      <button
        className="complete"
        aria-pressed={s.done.includes(i)}
        onClick={() => update({ done: toggle(s.done, i) })}
      >
        {s.done.includes(i)
          ? "✓ Concluída · Desmarcar"
          : "Marcar etapa como concluída"}
      </button>
      <nav>
        <button disabled={!i} onClick={() => go(i - 1)}>
          ← Voltar
        </button>
        {i < titles.length - 1 ? (
          <button className="primary" onClick={() => go(i + 1)}>
            Avançar →
          </button>
        ) : (
          <button onClick={() => go(0)}>Início ↑</button>
        )}
      </nav>
      <External />
      <details className="help">
        <summary>Glossário</summary>
        <p>
          <b>Lead</b> é alguém que demonstrou interesse. <b>URL final</b> é o
          endereço que abre ao tocar no anúncio. <b>Lance</b> é a oferta para
          disputar uma exibição. <b>Conversão</b> é uma ação que você escolheu
          medir. <b>CTR</b> é a taxa de cliques. <b>CPC</b> é o custo por
          clique.
        </p>
      </details>
      <details className="help">
        <summary>Perguntas frequentes</summary>
        <b>O Pix não aparece?</b>
        <p>
          Verifique as condições na etapa 9. Não pague por links recebidos em
          mensagens.
        </p>
        <b>Por que meu anúncio não aparece?</b>
        <p>
          Confira período, saldo, status e locais. Mesmo qualificada, a campanha
          disputa espaço com outros anúncios.
        </p>
        <b>Posso continuar depois?</b>
        <p>
          Sim, no mesmo navegador e aparelho. Limpar os dados do site apaga seu
          progresso.
        </p>
      </details>
      <button onClick={() => window.print()}>Imprimir ou salvar em PDF</button>{" "}
      <button
        onClick={() => {
          if (confirm("Apagar progresso, cidades editadas e checklist?")) {
            set(initial);
            go(0);
          }
        }}
      >
        Reiniciar manual
      </button>
    </>
  );
}
function App() {
  const [light, theme] = useState(() => {
    try {
      return localStorage.getItem("db-manual-light") === "true";
    } catch {
      return false;
    }
  });
  return (
    <main
      className={light ? "light" : ""}
      style={{ "--wine": c?.color, "--gold": c?.accent }}
    >
      <div className="wrap">
        <div className="top">
          <a href="/">
            <b>DB</b> Soluções
          </a>
          <button
            onClick={() => {
              theme(!light);
              try {
                localStorage.setItem("db-manual-light", !light);
              } catch {}
            }}
          >
            {light ? "☾ Escuro" : "☀ Claro"}
          </button>
        </div>
        {c ? (
          <Guide />
        ) : (
          <>
            <header>
              <small>GOOGLE ADS</small>
              <h1>Central de manuais</h1>Escolha o seu guia para começar ou
              retomar uma etapa.
            </header>
            {links.map(([id, name]) => (
              <a className="action" key={id} href={"/manuais-ads/" + id}>
                {name} →
              </a>
            ))}
          </>
        )}
      </div>
    </main>
  );
}
createRoot(document.querySelector("#root")).render(<App />);
