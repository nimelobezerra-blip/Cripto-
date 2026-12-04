// ===== EDITE AQUI os seus dados =====
const DADOS = {
  nome: "Nicolas Bezerra",
  whatsapp: "351937149917", // indicativo do país + número, só dígitos
  email: "nimelobezerra@gmail.com",
};
// ====================================

document.querySelectorAll("[data-campo]").forEach((el) => {
  const v = DADOS[el.dataset.campo];
  if (v) el.textContent = v;
});

const msg = encodeURIComponent("Olá! Vi o seu portfólio.");
const links = {
  whatsapp: `https://wa.me/${DADOS.whatsapp}?text=${msg}`,
  email: `mailto:${DADOS.email}?subject=${encodeURIComponent("Contacto pelo portfólio")}`,
};
document.querySelectorAll("[data-link]").forEach((a) => {
  a.href = links[a.dataset.link];
  if (a.dataset.link !== "email") {
    a.target = "_blank";
    a.rel = "noopener";
  }
});

document.getElementById("ano").textContent = new Date().getFullYear();

// Filtro da galeria
const filtros = document.querySelectorAll(".filtro");
const itens = [...document.querySelectorAll(".galeria li")];
const vazio = document.querySelector(".vazio");
const extras = document.querySelectorAll(".trab-extra");
const visiveis = () => itens.filter((li) => !li.hidden);
function filtrar(b) {
  filtros.forEach((x) => {
    x.classList.toggle("ativo", x === b);
    x.setAttribute("aria-pressed", x === b);
  });
  itens.forEach((li) => (li.hidden = li.dataset.cat !== b.dataset.filtro));
  let extra = false;
  extras.forEach((e) => {
    e.hidden = e.dataset.cat !== b.dataset.filtro;
    if (!e.hidden) extra = true;
  });
  vazio.hidden = extra || visiveis().length > 0;
}
filtros.forEach((b) => b.addEventListener("click", () => { filtrar(b); compMeio(); }));
filtrar(document.querySelector(".filtro.ativo") || filtros[0]);

// Foto ampliada
const caixa = document.querySelector(".caixa-foto");
const cImg = caixa.querySelector("img");
const cLeg = caixa.querySelector("figcaption");
let atual = 0;
function mostrar(li) {
  const b = li.querySelector("button");
  cImg.src = `fotos/${b.dataset.foto}.webp`;
  cImg.alt = li.querySelector("img").alt;
  cLeg.textContent = b.dataset.legenda;
  atual = visiveis().indexOf(li);
}
function passar(d) {
  const v = visiveis();
  mostrar(v[(atual + d + v.length) % v.length]);
}
itens.forEach((li) =>
  li.querySelector("button").addEventListener("click", () => {
    mostrar(li);
    caixa.showModal();
  })
);
caixa.querySelector(".fechar").addEventListener("click", () => caixa.close());
caixa.querySelector(".ant").addEventListener("click", () => passar(-1));
caixa.querySelector(".prox").addEventListener("click", () => passar(1));
caixa.addEventListener("click", (e) => e.target === caixa && caixa.close());
caixa.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") passar(-1);
  if (e.key === "ArrowRight") passar(1);
});
let toqueX = null;
caixa.addEventListener("touchstart", (e) => (toqueX = e.touches[0].clientX), { passive: true });
caixa.addEventListener("touchend", (e) => {
  if (toqueX === null) return;
  const dx = e.changedTouches[0].clientX - toqueX;
  if (Math.abs(dx) > 50) passar(dx < 0 ? 1 : -1);
  toqueX = null;
});

// Antes e depois
const comps = document.querySelectorAll(".comparar");
comps.forEach((c) =>
  c.querySelector("input").addEventListener("input", (e) =>
    c.style.setProperty("--pos", e.target.value + "%")
  )
);
// Começa sempre a meio (o navegador pode lembrar a posição anterior)
function compMeio() {
  comps.forEach((c) => {
    c.querySelector("input").value = 50;
    c.style.setProperty("--pos", "50%");
  });
}
compMeio();
addEventListener("pageshow", compMeio);

// Serviços: toque para abrir e ver detalhes
document.querySelectorAll(".servico button").forEach((b) =>
  b.addEventListener("click", () => {
    const li = b.closest(".servico");
    const abrir = !li.classList.contains("aberto");
    li.classList.toggle("aberto", abrir);
    b.setAttribute("aria-expanded", abrir);
  })
);

// Faixa em movimento: duplica o conteúdo para o ciclo não ter cortes
const trilho = document.querySelector(".faixa-trilho");
if (trilho) trilho.innerHTML += trilho.innerHTML;

// Elementos aparecem ao rolar a página
document.documentElement.classList.add("js");
const revelar = document.querySelectorAll(
  ".secao-topo, .servico, .comparar, .filtros, .vazio, .galeria, .dados-contato, .contato-acoes"
);
// Revela tudo o que já entrou na tela ou ficou acima dela (também ao saltar pelo menu)
revelar.forEach((el, i) => {
  el.classList.add("revelar");
  if (el.classList.contains("servico")) el.style.transitionDelay = (i % 7) * 60 + "ms";
});
let pendente = false;
function verificar() {
  pendente = false;
  revelar.forEach((el) => {
    if (!el.classList.contains("visivel") && el.getBoundingClientRect().top < innerHeight - 40) {
      el.classList.add("visivel");
      setTimeout(() => (el.style.transitionDelay = ""), 1400);
    }
  });
}
addEventListener("scroll", () => {
  if (!pendente) { pendente = true; requestAnimationFrame(verificar); }
}, { passive: true });
addEventListener("resize", verificar);
verificar();
