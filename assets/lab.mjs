export const names = {
  logistica: "Logística",
  estoque: "Estoque",
  conferencia: "Conferência",
  vendas: "Vendas",
  automacao: "Automação",
  convites: "Convites",
  estudo: "Estudos",
};
const currency = (n) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const button = (label, op, index = 0, pressed = null, disabled = false) =>
  `<button ${["minus", "add", "in", "out"].includes(op) ? 'aria-label="' + label + " " + products[index] + '"' : ""} type="button" data-op="${op}" data-i="${index}" ${pressed === null ? "" : 'aria-pressed="' + pressed + '"'} ${disabled ? "disabled" : ""}>${label}</button>`;
const group = (items, op, index) =>
  `<div class="switches">${items.map((v, i) => button(v, op, i, i === index)).join("")}</div>`;
const rows = (items) =>
  items
    .map(([a, b]) => `<div class="row"><span>${a}</span><b>${b}</b></div>`)
    .join("");
const products = ["Caderno", "Garrafa", "Mochila"];
const questions = [
  ["Quanto é 15% de 200?", ["15", "30", "45"], 1, "0,15 × 200 = 30."],
  [
    "Qual é a média de 6, 8 e 10?",
    ["8", "9", "12"],
    0,
    "A soma é 24. Dividindo por três, temos 8.",
  ],
  [
    "Qual é a próxima potência de dois após 16?",
    ["18", "24", "32"],
    2,
    "Cada potência é o dobro da anterior.",
  ],
];
function initial() {
  return {
    tab: 0,
    stock: [18, 6, 2],
    scan: [0, 0, 0],
    cart: [0, 0, 0],
    flow: 0,
    guests: 0,
    answers: [],
  };
}
function chart(values) {
  const max = Math.max(...values) * 1.15;
  const points = values.map((v, i) => [i * 80, 144 - (v / max) * 144]);
  const line = points
    .slice(1)
    .reduce(
      (d, [x, y], i) =>
        d + ` C${x - 40} ${points[i][1]} ${x - 40} ${y} ${x} ${y}`,
      "M" + points[0].join(" "),
    );
  return `<svg viewBox="-6 -4 492 158" aria-hidden="true"><defs><linearGradient id="area" x2="0" y2="1"><stop stop-color="#19bbff" stop-opacity=".5"/><stop offset="1" stop-color="#1760ee" stop-opacity="0"/></linearGradient></defs>
 <path d="M0 12H480M0 55H480M0 98H480M0 141H480" stroke="#2a405d" stroke-dasharray="4 6"/>
 <path d="${line}V148H0Z" fill="url(#area)"/><path d="${line}" fill="none" stroke="#55dcff" stroke-width="4"/>
 ${points.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" stroke="#baf7ff" stroke-width="2" fill="#0878ec"/>`).join("")}</svg>`;
}
function view(key, s) {
  const t = s.tab;
  switch (key) {
    case "logistica": {
      const data = [
        [12, 31, 23, 52, 40, 61, 72],
        [18, 14, 33, 29, 47, 50, 42],
        [25, 34, 43, 39, 55, 51, 66],
      ][t];
      const days = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
      return `<div class="row"><b>Central de entregas</b>${group(["Norte", "Sul", "Oeste"], "tab", t)}</div>
 <div class="kpis">${[
   ["Entregues", data.reduce((a, b) => a + b)],
   ["Em rota", [32, 19, 27][t]],
   ["Pendentes", [6, 3, 9][t]],
 ]
   .map(([a, b]) => `<div>${a}<b>${b}</b></div>`)
   .join("")}</div>
 <div class="graph">Entregas por dia · última semana${chart(data)}
 <div class="axis">${days.map((d, i) => `<span>${d}<b>${data[i]}</b></span>`).join("")}</div></div>`;
    }
    case "estoque":
      return `<h3>Movimentar mercadorias</h3>${group(["Todos", "Abaixo de 5"], "tab", t)}${rows(products.flatMap((p, i) => (t && s.stock[i] >= 5 ? [] : [[p + " · " + s.stock[i] + " un.", button("Retirar", "out", i, null, !s.stock[i]) + button("Repor", "in", i)]])))}${s.stock.every((v) => v >= 5) ? "<p>Todos os itens estão acima do mínimo de reposição.</p>" : ""}`;
    case "conferencia": {
      const expected = [2, 1, 3];
      return `<h3>Conferir pedido #DB42</h3>Simule a leitura de cada etiqueta.${rows(products.map((p, i) => [p + " · " + s.scan[i] + "/" + expected[i], button("Ler " + (101 + i), "scan", i, null, s.scan[i] === expected[i])]))}<p>${s.scan.reduce((a, b) => a + b) === 6 ? "Pedido conferido. Pronto para expedição." : "Faltam " + (6 - s.scan.reduce((a, b) => a + b)) + " unidades."}</p>`;
    }
    case "vendas": {
      const price = [24, 39, 110],
        sum = price.reduce((n, v, i) => n + v * s.cart[i], 0);
      return `<h3>Venda de balcão</h3>${rows(products.map((p, i) => [p + " · " + currency(price[i]), button("−", "minus", i, null, !s.cart[i]) + " " + s.cart[i] + " " + button("+", "add", i)]))}${group(["Cartão", "Pix · 5% de desconto"], "tab", t)}${rows([["Total", currency(sum * (t ? 0.95 : 1))]])}`;
    }
    case "automacao":
      return `<h3>Triagem de pedidos</h3>${group(["Com estoque", "Sem estoque"], "tab", t)}
 ${rows(["Pedido recebido", t ? "Gerar alerta de compra" : "Reservar itens", t ? "Avisar compras" : "Enviar à expedição"].map((v, i) => [v, s.flow > i ? "✓ Feito" : "Aguardando"]))}
 ${button(s.flow === 3 ? "Fluxo concluído" : s.flow ? "Executar próxima etapa" : "Iniciar fluxo", "step", 0, null, s.flow === 3)}`;
    case "convites":
      return `<h3>Seu convite</h3>${group(["Jardim", "Noturno", "Solar"], "tab", t)}<div class="invite theme${t}">Festa de primavera<br><b>19 de outubro · 16h</b></div>${group(["Sem resposta", "Vou sozinho", "Vou com acompanhante"], "rsvp", s.guests)}<p>Presenças confirmadas · ${s.guests}</p>`;
    case "estudo": {
      const q = questions[s.answers.length];
      const score = s.answers.filter((a, i) => questions[i][2] === a).length;
      return `<h3>Matemática · ${score} de 3 acertos</h3>${s.answers.length ? `<p>${s.answers.at(-1) === questions[s.answers.length - 1][2] ? "Acertou!" : "Vamos revisar."} ${questions[s.answers.length - 1][3]}</p>` : ""}${q ? `<b>${q[0]}</b><div class="switches">${q[1].map((v, i) => button(v, "answer", i)).join("")}</div>` : "Atividade concluída. Reinicie para tentar de novo."}`;
    }
  }
}
export function lab(key = "logistica", compact = false) {
  return `<div class="lab" data-lab="${key}">
 ${
   compact
     ? ""
     : `<div class="tabs" role="group" aria-label="Demonstrações">${Object.entries(
         names,
       )
         .map(
           ([k, n]) =>
             `<button data-demo="${k}" aria-pressed="${key === k}">${n}</button>`,
         )
         .join("")}</div>`
 }
 <div class="device"><div class="chrome"><b>DB <span>/ LAB</span></b><span>Dados fictícios</span><i aria-hidden="true">•••</i></div>
 <div class="screen" aria-live="polite">${view(key, initial())}</div>
 <div class="controls">${compact ? '<a href="/laboratorio">Explorar laboratório ↗</a>' : button("Reiniciar", "reset")}<span>Simulação local</span></div></div></div>`;
}
if (typeof document !== "undefined")
  for (const box of document.querySelectorAll("[data-lab]")) {
    let s = initial();
    const valid = (k) => Object.hasOwn(names, k);
    const screen = box.querySelector(".screen");
    const sync = (k) => {
      box.dataset.lab = k;
      s = initial();
      for (const b of box.querySelectorAll("[data-demo]"))
        b.setAttribute("aria-pressed", String(b.dataset.demo === k));
      screen.innerHTML = view(k, s);
    };
    const fromHash = () =>
      sync(
        valid(location.hash.slice(1)) ? location.hash.slice(1) : "logistica",
      );
    if (location.pathname === "/laboratorio") {
      fromHash();
      window.addEventListener("hashchange", fromHash);
    }
    box.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      const { demo, op, i } = b.dataset;
      const n = +i;
      if (demo) {
        if (location.pathname === "/laboratorio")
          history.pushState(null, "", "#" + demo);
        sync(demo);
      } else {
        switch (op) {
          case "tab":
            s.tab = n;
            s.flow = 0;
            break;
          case "in":
            s.stock[n]++;
            break;
          case "out":
            s.stock[n]--;
            break;
          case "scan":
            s.scan[n]++;
            break;
          case "add":
            s.cart[n]++;
            break;
          case "minus":
            s.cart[n]--;
            break;
          case "step":
            s.flow++;
            break;
          case "rsvp":
            s.guests = n;
            break;
          case "answer":
            s.answers.push(n);
            break;
          case "reset":
            s = initial();
            break;
        }
        screen.innerHTML = view(box.dataset.lab, s);
        const next =
          screen.querySelector(`[data-op="${op}"][data-i="${i}"]:enabled`) ||
          screen.querySelector("button:enabled") ||
          box.querySelector("[data-op=reset]");
        if (!b.isConnected) next?.focus({ preventScroll: true });
      }
      window.dbEvent?.("demo_interaction", {
        demo: box.dataset.lab,
        action: op || "open",
      });
    });
  }
