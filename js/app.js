// ===== Insetário: funções compartilhadas por todas as páginas =====

// Insetos que já vêm no catálogo
const BASE = [
  { id: "b1", emoji: "🐞", nome: "Joaninha", cient: "Coccinellidae", info: "Come pulgões e protege plantações. As pintas não indicam a idade." },
  { id: "b2", emoji: "🐝", nome: "Abelha-europeia", cient: "Apis mellifera", info: "Polinizadora essencial. Uma colmeia pode ter mais de 50 mil abelhas." },
  { id: "b3", emoji: "🦋", nome: "Borboleta-monarca", cient: "Danaus plexippus", info: "Migra milhares de quilômetros e passa por quatro gerações na viagem." },
  { id: "b4", emoji: "🪲", nome: "Besouro-rinoceronte", cient: "Dynastinae", info: "Consegue carregar muitas vezes o próprio peso." },
  { id: "b5", emoji: "🦗", nome: "Grilo", cient: "Gryllidae", info: "Canta esfregando as asas, e o ritmo muda com a temperatura." },
  { id: "b6", emoji: "🪰", nome: "Libélula", cient: "Anisoptera", info: "Existe há mais de 300 milhões de anos e é uma caçadora ágil." }
];

// ----- Armazenamento (localStorage) -----
function ler(chave, padrao) {
  try { return JSON.parse(localStorage.getItem(chave)) ?? padrao; }
  catch { return padrao; }
}
function gravar(chave, valor) { localStorage.setItem(chave, JSON.stringify(valor)); }

function todosInsetos() { return [...ler("meus", []), ...BASE]; }
function favoritos() { return ler("favs", []); }

function alternarFavorito(id) {
  const favs = favoritos();
  const i = favs.indexOf(id);
  if (i >= 0) favs.splice(i, 1); else favs.push(id);
  gravar("favs", favs);
}

function excluirInseto(id) {
  const meus = ler("meus", []).filter((i) => i.id !== id);
  gravar("meus", meus);
  gravar("favs", favoritos().filter((f) => f !== id));
}

// Usado pela página "Registrar" (novo.js)
function salvarInseto(inseto) {
  const meus = ler("meus", []);
  inseto.id = "u" + Date.now();
  inseto.data = new Date().toLocaleDateString("pt-BR");
  meus.unshift(inseto);
  gravar("meus", meus);
  notificar("Inseto registrado! 🐛", inseto.nome + " entrou no seu catálogo.");
}

// ----- Notificações -----
async function pedirNotificacao() {
  if (!("Notification" in window)) return "unsupported";
  return Notification.requestPermission();
}
async function notificar(titulo, corpo) {
  if (!("Notification" in window) || Notification.permission !== "granted") return;
  const reg = await navigator.serviceWorker.ready;
  reg.showNotification(titulo, { body: corpo, icon: "./icons/icon-192.png" });
}

// ----- Cards na tela -----
function esc(t) {
  const d = document.createElement("div");
  d.textContent = t ?? "";
  return d.innerHTML;
}

function criarCard(i) {
  const ehFav = favoritos().includes(i.id);
  const imagem = i.foto
    ? `<img class="foto" src="${i.foto}" alt="Foto de ${esc(i.nome)}">`
    : `<div class="emoji" aria-hidden="true">${i.emoji}</div>`;
  const local = i.local ? `<div class="meta">📍 ${esc(i.local)}</div>` : "";
  const data = i.data ? `<div class="meta">📅 Achado em ${esc(i.data)}</div>` : "";
  // só os registros criados pelo usuário (id começa com "u") podem ser excluídos
  const excluir = i.id.startsWith("u")
    ? `<button class="excluir" data-id="${i.id}">🗑 Excluir</button>`
    : "";
  return `
    <article class="card">
      <button class="fav ${ehFav ? "ativo" : ""}" data-id="${i.id}" aria-label="Favoritar ${esc(i.nome)}">${ehFav ? "♥" : "♡"}</button>
      ${imagem}
      <h3>${esc(i.nome)}</h3>
      <p class="cient">${esc(i.cient || "")}</p>
      <p>${esc(i.info || "")}</p>
      ${local}${data}
      ${excluir}
    </article>`;
}

function mostrar(lista, destino, msgVazio) {
  destino.innerHTML = lista.length
    ? lista.map(criarCard).join("")
    : `<p class="vazio">${msgVazio}</p>`;
}

function iniciarCatalogo() {
  const destino = document.querySelector("#lista");
  if (!destino) return;
  const soFavoritos = document.body.dataset.pagina === "favoritos";
  const busca = document.querySelector("#busca");

  function desenhar() {
    const termo = busca ? busca.value.trim().toLowerCase() : "";
    let lista = todosInsetos();
    if (soFavoritos) lista = lista.filter((i) => favoritos().includes(i.id));
    if (termo) lista = lista.filter((i) => (i.nome + " " + (i.cient || "")).toLowerCase().includes(termo));
    mostrar(lista, destino, soFavoritos
      ? "Você ainda não favoritou nenhum inseto. Toque no ♡ no catálogo."
      : "Nenhum inseto encontrado.");
  }

  destino.addEventListener("click", (e) => {
    const botaoExcluir = e.target.closest(".excluir");
    if (botaoExcluir) {
      if (confirm("Excluir este registro?")) {
        excluirInseto(botaoExcluir.dataset.id);
        desenhar();
      }
      return;
    }
    const botao = e.target.closest(".fav");
    if (!botao) return;
    alternarFavorito(botao.dataset.id);
    desenhar();
  });
  if (busca) busca.addEventListener("input", desenhar);
  desenhar();
}

// ----- Service Worker -----
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js")
    .then(() => console.log("Service Worker registrado"))
    .catch((e) => console.error("Erro no Service Worker:", e));
}

document.addEventListener("DOMContentLoaded", iniciarCatalogo);