"use strict";

const one = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const header = one(".header");
const toggle = one(".toggle");
const menu = one("#menu");
const links = all("nav a");
const mobile = matchMedia("(max-width: 53rem)");

// Exibe o mesmo endereço do link para facilitar a cópia.
const emailLink = one('.channels a[href^="mailto:"]');
if (emailLink) one(".email-address").textContent = emailLink.pathname;

function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  menu.classList.toggle("open", open);
  toggle.querySelector("path").setAttribute("d",
    open ? "M3 3l18 18M21 3 3 21" : "M2 5h20M2 12h20M2 19h20");
}

toggle.hidden = false;
toggle.addEventListener("click", () => {
  const open = !menu.classList.contains("open");
  setMenu(open);
  if (open) links[0].focus({ preventScroll: true });
});
document.addEventListener("click", event => {
  if (menu.classList.contains("open") && !toggle.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.classList.contains("open")) {
    setMenu(false);
    toggle.focus();
  }
});
header.addEventListener("focusout", event => {
  if (menu.classList.contains("open") && !header.contains(event.relatedTarget)) setMenu(false);
});
mobile.addEventListener("change", () => setMenu(false));

const sections = [...links, one(".bar .outline")].map(link => one(link.hash));
let active;
function trackSection() {
  const threshold = header.offsetHeight + innerHeight * 0.25;
  const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const current = bottom ? sections.at(-1) :
    sections.filter(section => section.getBoundingClientRect().top <= threshold).at(-1);
  if (active === current) return;
  active = current;
  for (const link of links) {
    if (link.hash === "#" + active.id) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
window.addEventListener("scroll", trackSection, { passive: true });
window.addEventListener("resize", trackSection);

// Cada cartão de serviço aponta para sua própria demonstração.
const choices = all(".choices button");
const demos = all(".demo");
function choose(id) {
  for (const button of choices) {
    button.setAttribute("aria-pressed", String(button.getAttribute("aria-controls") === id));
  }
  for (const demo of demos) demo.hidden = demo.id !== id;
}
function fromHash() {
  const demo = demos.find(panel => "#" + panel.id === location.hash);
  if (demo) {
    choose(demo.id);
    demo.focus({ preventScroll: true });
    one("#exemplos").scrollIntoView();
  }
}
for (const button of choices) {
  button.addEventListener("click", () => {
    const id = button.getAttribute("aria-controls");
    choose(id);
    if (location.hash.startsWith("#exemplo-")) history.replaceState(null, "", "#" + id);
  });
}
for (const link of all(".card a")) {
  link.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, "", link.hash);
    fromHash();
  });
}
window.addEventListener("hashchange", fromHash);

const categories = all(".filters button");
function filterMenu(selected) {
  for (const option of categories) {
    option.setAttribute("aria-pressed", String(option === selected));
    document.getElementById(option.dataset.grupo).hidden = option !== selected;
  }
}
for (const option of categories) option.addEventListener("click", () => filterMenu(option));

const pages = one("#quantidade");
const printType = one("#impressao");
const price = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
function quote() {
  const cents = pages.valueAsNumber * Number(printType.value);
  one("#orcamento").value = pages.validity.valid
    ? "Total de " + price.format(cents / 100)
    : "Informem um número inteiro de 1 a 10.000 páginas.";
}
pages.addEventListener("input", quote);
printType.addEventListener("change", quote);

const combine = one("#reunir");
const summary = one("#resumo");
combine.addEventListener("click", () => {
  if (summary.value) {
    summary.value = "";
    combine.textContent = "Gerar resumo";
    return;
  }
  const orders = all("#exemplo-automacao strong").flatMap(el => el.textContent.split(/,\s*/));
  const unique = new Set(orders);
  summary.value = unique.size + " pedidos únicos (" + [...unique].join(", ") + "). " +
    (orders.length - unique.size) + " repetido removido.";
  combine.textContent = "Reiniciar";
});

filterMenu(categories[0]);
quote();
choose(demos[0].id);
document.documentElement.classList.add("js");
fromHash();
trackSection();
