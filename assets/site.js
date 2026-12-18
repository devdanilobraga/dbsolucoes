const menu = document.querySelector("#menu");
const filters = document.querySelector(".filters");
if (filters) {
  const projects = [...document.querySelectorAll(".project")];
  const buttons = [...filters.querySelectorAll("button")];
  filters.hidden = false;
  function applyFilter(button) {
    buttons.forEach((b) =>
      b.setAttribute("aria-pressed", String(b === button)),
    );
    const ids = button.dataset.ids.split(" ");
    projects.forEach(
      (a) =>
        (a.hidden =
          !!button.dataset.ids &&
          !ids.includes(a.pathname.slice("/projeto-".length))),
    );
    document.querySelector("#results").textContent =
      projects.filter((a) => !a.hidden).length + " projetos";
  }
  buttons.forEach((b) => (b.onclick = () => applyFilter(b)));
  applyFilter(buttons[0]);
}
function toggle(open) {
  document.querySelector("nav").classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
}
menu.onclick = () => toggle(menu.getAttribute("aria-expanded") !== "true");
document.onkeydown = (e) => {
  if (e.key === "Escape") toggle(false);
};
const dialog = document.querySelector("dialog");
document.querySelector("#privacy").onclick = () => dialog.showModal();
const measurement = document.querySelector("meta[name=db-metrics]").content;
const consent = () => {
  try {
    return localStorage.getItem("metrics") === "yes";
  } catch {
    return false;
  }
};
const queue = [];
function gtag() {
  queue.push(arguments);
}
let started = false;
function startAnalytics() {
  if (!consent() || !measurement || started) return;
  window.dataLayer = queue;
  started = true;
  const manager = measurement.startsWith("GTM-");
  gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  if (manager) queue.push({ "gtm.start": Date.now(), event: "gtm.js" });
  else {
    gtag("js", new Date());
    gtag("config", measurement, {
      page_location: location.origin + location.pathname,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
  }
  const script = document.createElement("script");
  script.async = true;
  script.src =
    "https://www.googletagmanager.com/" +
    (manager ? "gtm.js" : "gtag/js") +
    "?id=" +
    measurement;
  document.head.append(script);
}
startAnalytics();
dialog.onclose = () => {
  if (!dialog.returnValue) return;
  try {
    localStorage.setItem("metrics", dialog.returnValue);
  } catch {
    return;
  }
  if (!consent() && started) {
    gtag("consent", "update", { analytics_storage: "denied" });
    location.reload();
  } else startAnalytics();
};
function track(event, fields = {}) {
  if (!consent()) return;
  const data = { page: location.pathname, ...fields };
  if (measurement.startsWith("G-")) gtag("event", event, data);
  else (window.dataLayer ||= queue).push({ event, ...data });
}
window.dbEvent = track;
if (location.pathname.startsWith("/projeto-")) track("project_view");
document.addEventListener("click", (e) => {
  const a = e.target.closest("a");
  if (!a) return;
  toggle(false);
  if (a.hostname === "wa.me") {
    track("whatsapp_click");
    if (a.closest("form")) {
      track("quote_request");
    }
  }
  if (a.hostname === "danilo.dbsolucoes.online") track("cross_site");
  if (a.pathname === "/laboratorio") track("lab_open");
  if (a.matches("#solucoes a")) track("service_click");
  if (a.pathname === "/orcamento") track("quote_start");
});
const form = document.querySelector("#quote");
if (form) {
  const steps = [...form.querySelectorAll("fieldset")];
  let current = 0;
  function show(i) {
    current = i;
    form.querySelector("progress").value = i + 1;
    steps.forEach((step, j) => {
      step.hidden = step.disabled = i !== j;
    });
    const legend = steps[i].querySelector("legend");
    legend.tabIndex = -1;
    legend.focus();
    legend.scrollIntoView({ block: "center" });
  }
  form
    .querySelectorAll("button[type=button]")
    .forEach((b) => (b.onclick = () => show(current - 1)));
  form.onsubmit = (e) => {
    e.preventDefault();
    if (current === 1) {
      steps[0].disabled = false;
      const lines = [...new FormData(form)]
        .filter(([, v]) => v.trim())
        .map(([k, v]) => k + ": " + v.trim());
      const msg = [
        "Olá, DB Soluções! Gostaria de um orçamento.",
        ...lines,
      ].join("\n");
      form.querySelector("pre").textContent = msg;
      form.querySelector("a").href =
        "https://wa.me/5521971536909?text=" + encodeURIComponent(msg);
    }
    if (current < 2) show(current + 1);
  };
}
