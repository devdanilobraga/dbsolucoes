import { lab } from "./assets/lab.mjs";
import { clientCase } from "./case.mjs";
const info = {
  julia: [
    "Como ajudar o visitante a escolher um atendimento?",
    "Site publicado",
    null,
    "https://www.amarracoesdoamor.com.br/",
  ],
  royal: [
    "Jogar xadrez sem depender de conexão, mantendo o tabuleiro legível no celular.",
    "Site do jogo publicado",
    null,
    "https://royalchess.dbsolucoes.online/",
  ],
  play: [
    "Reunir conteúdo por assinatura e liberar o acesso após a confirmação do pagamento.",
    "Catálogo publicado",
    null,
    "https://catalogo-playstoria.vercel.app/",
  ],
  rinhas: [
    "Organizar escolhas de equipe e combate em uma tela sensível ao toque.",
    "Em desenvolvimento",
  ],
  aprova10: [
    "Revisar assuntos específicos sem perder o histórico de estudo.",
    "Aplicativo desenvolvido · distribuição não confirmada",
    "estudo",
  ],
  fluxoeasy: [
    "Relacionar cada venda ao estoque disponível em diferentes armazéns.",
    "Produto próprio · versão demonstrativa nesta página",
    "vendas",
  ],
  convites: [
    "Unir a personalização do convite e o controle de entrada no evento.",
    "Projeto comercial · acesso reservado",
    "convites",
  ],
  coletor: [
    "Identificar itens faltantes ou duplicados antes da expedição.",
    "Aplicação de uso restrito",
    "conferencia",
  ],
  operacao: [
    "Investigar diferenças entre saldo do sistema e contagem física.",
    "Sistema de uso interno",
    "estoque",
  ],
  logistica: [
    "Localizar pendências sem consultar várias listas de transporte.",
    "Painel de uso interno",
    "logistica",
  ],
  cardapio: [
    "Consolidar escolhas individuais em quantidades úteis para a cozinha.",
    "Sistema de uso interno",
  ],
  agenda: [
    "Evitar que prazos, aulas e eventos fiquem dispersos em anotações.",
    "Aplicação publicada",
    null,
    "https://uniagenda-5qq2.vercel.app/",
  ],
  prospect: [
    "Dar continuidade ao atendimento sem perder o contexto do último contato.",
    "Produto de uso interno",
    "automacao",
  ],
};
const samples = {
  aprova10: [
    "Revisão diária",
    "Quanto é 15% de 200?",
    "A   15",
    "B   30 ✓",
    "C   45",
  ],
  fluxoeasy: [
    "Balcão • Venda 07",
    "R$ 134,00",
    "Mochila × 1",
    "Caderno × 1",
    "Receber por Pix",
  ],
  convites: [
    "19 OUT • 16H",
    "Festa de primavera",
    "Jardim das Flores",
    "Cerimônia ao ar livre",
    "Confirmar presença",
  ],
  coletor: [
    "Conferência • DB42",
    "▌▐▌▌ ▌▐▌▌ ▐▌▌",
    "101 • Caderno",
    "2 de 2 unidades",
    "Leitura confirmada",
  ],
  operacao: [
    "Inventário",
    "Posição de estoque",
    "Caderno  ·  18 un.",
    "Garrafa  ·  6 un.",
    "Mochila  ·  2 un.",
  ],
  logistica: [
    "Rota Norte",
    "Entregas na semana",
    "▂ ▅ ▃ ▇ ▅ ▇ █",
    "Em trânsito  ·  32",
    "Pendências  ·  6",
  ],
  cardapio: [
    "Menu • Terça",
    "Escolha seu almoço",
    "01  Frango com legumes",
    "02  Risoto de cogumelos",
    "Registrar escolha",
  ],
  agenda: [
    "Abril • Semana 02",
    "Terça, 09",
    "08h   Cálculo",
    "11h   Seminário",
    "16h   Biblioteca",
  ],
  prospect: [
    "Atendimento",
    "Próxima ação",
    "01    Entrada",
    "02    Análise",
    "03    Contato",
  ],
};
export function picture([id, n]) {
  const mobile = ["agenda", "coletor", "aprova10", "convites"].includes(id);
  const sample = samples[id];
  return `<div class="stage ${id} ${mobile ? "mobile" : ""}"><div class="frame">${
    sample
      ? `<div class="sample"><span>${sample[0]}</span><b>${sample[1]}</b>${sample
          .slice(2)
          .map((line) => `<span>${line}</span>`)
          .join("")}</div>`
      : `<img src="/assets/${id}.webp" alt="Interface de ${n}" width="1100" height="619" loading="lazy">`
  }</div>${sample ? '<span class="fiction">Ilustração · dados fictícios</span>' : ""}</div>`;
}
export function project(p, intro, section, end) {
  const [id, n, kind, solution, features, stack] = p;
  const [problem, status, demo, url] = info[id];
  if (id === "julia") return clientCase(intro, section, end);
  return (
    intro(
      kind,
      n,
      solution,
      `<div class="actions">${demo ? '<a href="#experimente" class="btn">Testar simulação ↓</a>' : ""}${url ? `<a class="outline" href="${url}" rel="noopener" target="_blank">Visitar site oficial ↗</a>` : ""}<a href="/portfolio">Todos os projetos →</a></div>`,
    ) +
    `<div class="case-layout">${picture(p)}<div><small>${status}</small><h2>O desafio</h2><p>${problem}</p><h3>O que desenvolvemos</h3><p>${features}</p><b>${stack}</b></div></div>` +
    (demo
      ? section(
          "Laboratório DB",
          "Experimente um fluxo semelhante",
          `<p>Esta simulação ilustra parte da solução com dados fictícios. As ações ficam neste navegador e são descartadas ao recarregar.</p>${lab(demo, true)}`,
          "experimente",
        )
      : "") +
    end
  );
}
export const hiring = `<div class="timeline">${[
  [
    "Diagnóstico",
    "Conte como a equipe trabalha e onde o processo trava. Identificamos usuários, restrições e objetivos.",
  ],
  [
    "Escopo e proposta",
    "Detalhamos entregas, dependências, critérios de aceite e o que fica de fora. Valores e prazos seguem na proposta para sua aprovação.",
  ],
  [
    "Desenvolvimento",
    "Validamos os fluxos em protótipos e apresentamos versões funcionais para orientar ajustes.",
  ],
  [
    "Homologação",
    "Sua equipe testa os cenários definidos em um ambiente separado e registra os pontos de revisão.",
  ],
  [
    "Implantação",
    "Planejamos publicação, migração e orientação dos usuários de acordo com o escopo aprovado.",
  ],
  [
    "Suporte e manutenção",
    "Canais, cobertura, correções e evolução do produto são definidos no contrato.",
  ],
]
  .map(
    ([a, b], i) =>
      `<details><summary><span>0${i + 1}</span>${a}</summary><p>${b}</p></details>`,
  )
  .join(
    "",
  )}</div><div class="terms"><div><h3>Segurança das informações</h3><p>Definimos os acessos necessários, o tratamento de dados e os ambientes de teste. Para o diagnóstico, use exemplos sem informações pessoais ou credenciais.</p></div><div><h3>Propriedade do código</h3><p>Entrega do código-fonte, licenças de terceiros, direitos de uso e acesso aos repositórios dependem das condições acordadas no contrato.</p></div></div>`;
