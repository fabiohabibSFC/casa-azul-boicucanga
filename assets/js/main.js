// Casa Azul em Boiçucanga — menu, galeria ampliada e revelações de rolagem.

const fotos = [
  { arquivo: "01-casa-fachada", legenda: "Fachada azul da casa, vista da Rua Guilherme dos Santos" },
  { arquivo: "02-piscina-e-casa", legenda: "A piscina com a casa ao fundo" },
  { arquivo: "03-fachada-gramado", legenda: "Fachada e o gramado da frente" },
  { arquivo: "04-piscina", legenda: "Piscina particular, sempre cuidada" },
  { arquivo: "05-gramado-mato", legenda: "Gramado grande, cercado pela mata" },
  { arquivo: "06-churrasqueira-gramado", legenda: "Churrasqueira e área externa" },
  { arquivo: "07-varanda", legenda: "Varanda com rede" },
  { arquivo: "08-sala", legenda: "Sala ampla com TV" },
  { arquivo: "09-sala-jantar", legenda: "Mesa de jantar para o grupo inteiro" },
  { arquivo: "10-cozinha", legenda: "Cozinha completa" },
  { arquivo: "11-quarto-casal", legenda: "Suíte do casal" },
  { arquivo: "12-quarto-duplo", legenda: "Quarto com duas camas de solteiro" },
  { arquivo: "13-quarto-solteiro", legenda: "Suíte com cama de casal e cama extra" },
  { arquivo: "14-quarto-extra", legenda: "Quarto solteiro" },
  { arquivo: "15-banheiro-box", legenda: "Banheiro com box" },
  { arquivo: "16-banheiro", legenda: "Um dos quatro banheiros" },
  { arquivo: "17-praia", legenda: "Praia de Boiçucanga, a poucos minutos da casa" },
  { arquivo: "18-cachoeira", legenda: "Cachoeira de Boiçucanga" },
  { arquivo: "19-casa-noite", legenda: "A casa à noite" }
];

const menuBotao = document.querySelector(".menu-botao");
const menuMobile = document.querySelector(".menu-mobile");

if (menuBotao && menuMobile) {
  menuBotao.addEventListener("click", () => {
    const aberto = menuBotao.getAttribute("aria-expanded") === "true";
    menuBotao.setAttribute("aria-expanded", String(!aberto));
    menuBotao.setAttribute("aria-label", aberto ? "Abrir menu" : "Fechar menu");
    menuMobile.hidden = aberto;
    menuMobile.classList.toggle("aberto", !aberto);
  });

  menuMobile.addEventListener("click", (evento) => {
    if (evento.target.closest("a")) {
      menuBotao.setAttribute("aria-expanded", "false");
      menuBotao.setAttribute("aria-label", "Abrir menu");
      menuMobile.hidden = true;
      menuMobile.classList.remove("aberto");
    }
  });
}

// Galeria ampliada
const galeria = document.getElementById("galeria");
const lightbox = document.getElementById("lightbox");
const lbImagem = document.getElementById("lb-imagem");
const lbLegenda = document.getElementById("lb-legenda");
const lbFechar = lightbox ? lightbox.querySelector(".lb-fechar") : null;
const lbAnterior = lightbox ? lightbox.querySelector(".lb-anterior") : null;
const lbProximo = lightbox ? lightbox.querySelector(".lb-proximo") : null;
let atual = 0;
let ultimoFoco = null;

function abrirFoto(indice) {
  if (!lightbox) return;
  atual = (indice + fotos.length) % fotos.length;
  const foto = fotos[atual];
  lbImagem.src = "assets/img/full/" + foto.arquivo + ".webp";
  lbImagem.alt = foto.legenda;
  lbLegenda.textContent = foto.legenda + " · " + (atual + 1) + " de " + fotos.length;
  ultimoFoco = document.activeElement;
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  lbFechar.focus();
}

function fecharFoto() {
  if (!lightbox) return;
  lightbox.hidden = true;
  document.body.style.overflow = "";
  if (ultimoFoco) ultimoFoco.focus();
}

if (galeria && lightbox) {
  galeria.addEventListener("click", (evento) => {
    const botao = evento.target.closest("button[data-indice]");
    if (botao) abrirFoto(Number(botao.dataset.indice));
  });

  lbFechar.addEventListener("click", fecharFoto);
  lbAnterior.addEventListener("click", () => abrirFoto(atual - 1));
  lbProximo.addEventListener("click", () => abrirFoto(atual + 1));

  lightbox.addEventListener("click", (evento) => {
    if (evento.target === lightbox) fecharFoto();
  });

  document.addEventListener("keydown", (evento) => {
    if (lightbox.hidden) return;
    if (evento.key === "Escape") fecharFoto();
    if (evento.key === "ArrowLeft") abrirFoto(atual - 1);
    if (evento.key === "ArrowRight") abrirFoto(atual + 1);
  });
}

// Revelação suave das seções
const reduzirMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const alvos = document.querySelectorAll(".secao-cabecalho, .casa-fotos img, .galeria li, .lista-comodidades li, .grade-quartos article, .cartao-preco, .regras-colunas > div, .arredores-item, .contato-inner");

if ("IntersectionObserver" in window && !reduzirMovimento) {
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visivel");
        observador.unobserve(entrada.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px" });

  alvos.forEach((alvo) => {
    alvo.classList.add("revelar");
    observador.observe(alvo);
  });
}

// Slide da abertura
const slides = Array.from(document.querySelectorAll(".abertura-foto .slide"));
const pontos = Array.from(document.querySelectorAll(".slide-ponto"));
const legendaAbertura = document.getElementById("abertura-legenda");
const caixaAbertura = document.querySelector(".abertura-foto");
let slideAtual = 0;
let relogioSlide = null;

function mostrarSlide(indice) {
  if (!slides.length) return;
  slideAtual = (indice + slides.length) % slides.length;
  slides.forEach((img, i) => img.classList.toggle("ativo", i === slideAtual));
  pontos.forEach((ponto, i) => {
    ponto.classList.toggle("ativo", i === slideAtual);
    ponto.setAttribute("aria-pressed", String(i === slideAtual));
  });
  if (legendaAbertura) legendaAbertura.textContent = slides[slideAtual].dataset.legenda || "";
}

function pararSlide() {
  if (relogioSlide) {
    clearInterval(relogioSlide);
    relogioSlide = null;
  }
}

function tocarSlide() {
  pararSlide();
  if (reduzirMovimento || slides.length < 2) return;
  relogioSlide = setInterval(() => mostrarSlide(slideAtual + 1), 5500);
}

if (slides.length > 1) {
  pontos.forEach((ponto, i) => {
    ponto.addEventListener("click", () => {
      mostrarSlide(i);
      tocarSlide();
    });
  });

  if (caixaAbertura) {
    caixaAbertura.addEventListener("mouseenter", pararSlide);
    caixaAbertura.addEventListener("mouseleave", tocarSlide);
    caixaAbertura.addEventListener("focusin", pararSlide);
    caixaAbertura.addEventListener("focusout", tocarSlide);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pararSlide();
    else tocarSlide();
  });

  tocarSlide();
}
