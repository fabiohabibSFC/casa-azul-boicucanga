// Casa Azul em Boiçucanga — menu, galeria ampliada e revelações de rolagem.

const fotos = [
  { arquivo: "01-casa-fachada", legenda: "Fachada azul da casa, vista da Rua Guilherme dos Santos" },
  { arquivo: "02-piscina-e-casa", legenda: "A piscina com a casa ao fundo" },
  { arquivo: "03-fachada-gramado", legenda: "A churrasqueira coberta, no fundo do quintal" },
  { arquivo: "04-piscina", legenda: "Piscina particular, sempre cuidada" },
  { arquivo: "05-gramado-mato", legenda: "Gramado grande, cercado pela mata" },
  { arquivo: "06-churrasqueira-gramado", legenda: "Gramado, estacionamento e a churrasqueira ao fundo" },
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
  { arquivo: "17-praia", legenda: "Praia de Boiçucanga, vista do deck da orla" },
  { arquivo: "18-cachoeira", legenda: "Cachoeira Samambaiaçu, no Ribeirão de Itu" },
  { arquivo: "19-casa-noite", legenda: "A casa à noite" },
  { arquivo: "20-boiçucanga-aerea", legenda: "Boiçucanga vista de cima, com a enseada em ferradura" },
  { arquivo: "21-enseada", legenda: "A enseada de Boiçucanga e o litoral norte ao fundo" },
  { arquivo: "22-por-do-sol", legenda: "O pôr do sol na praia de Boiçucanga" },
  { arquivo: "31-sala-panorama", legenda: "Sala de estar e de jantar, vista do corredor" },
  { arquivo: "32-sala-sofa", legenda: "Sala com o sofá em L e a mesa grande" },
  { arquivo: "33-sala-janela", legenda: "Sala com a janela em arco e o sofá" },
  { arquivo: "34-cozinha-ampla", legenda: "Cozinha ampla, com geladeira, fogão e armários" },
  { arquivo: "35-hall-espelho", legenda: "Hall de entrada com a cômoda vermelha e o espelho" },
  { arquivo: "36-quarto-azul", legenda: "Quarto com cama de casal e janela de madeira" },
  { arquivo: "37-quarto-duas-camas", legenda: "Quarto com duas camas de solteiro" },
  { arquivo: "38-banheiro-box-vidro", legenda: "Banheiro com box de vidro e vaso" },
  { arquivo: "39-banheiro-maior", legenda: "O banheiro maior, no fim do corredor" },
  { arquivo: "40-banheiro-pia", legenda: "Banheiro com pia e vaso" }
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
const galerias = document.querySelectorAll(".galeria");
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

if (galerias.length && lightbox) {
  galerias.forEach((lista) => {
    lista.addEventListener("click", (evento) => {
      const botao = evento.target.closest("button[data-indice]");
      if (botao) abrirFoto(Number(botao.dataset.indice));
    });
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
const alvos = document.querySelectorAll(".secao-cabecalho, .casa-fotos img, .galeria li, .lista-comodidades li, .grade-quartos article, .cartao-preco, .regras-colunas > div, .arredores-item, .contato-inner, .foto-grande, .galeria-casa-cabecalho");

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

// Topo que fica sólido depois do primeiro rolar
const topo = document.getElementById("topo");

const capaTopo = document.getElementById("capa");

function atualizarTopo() {
  if (!topo) return;
  const limite = capaTopo ? capaTopo.offsetHeight - window.innerHeight - 40 : 40;
  topo.classList.toggle("compacto", window.scrollY > limite);
}

window.addEventListener("scroll", atualizarTopo, { passive: true });
atualizarTopo();

// Capa: as fotos se fundem conforme a rolagem (a pessoa controla o ritmo)
const capa = document.getElementById("capa");
const cenas = Array.from(document.querySelectorAll(".capa-palco .cena"));
const prefereCalma = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let quadroPendente = null;

const dicaRolar = document.getElementById("capa-rolar");
const pontosRolar = dicaRolar ? Array.from(dicaRolar.querySelectorAll(".capa-rolar-pontos i")) : [];

function pintarCapa() {
  quadroPendente = null;
  if (!capa || cenas.length < 2) return;

  const percurso = capa.offsetHeight - window.innerHeight;
  const rolagem = Math.min(Math.max(window.scrollY - capa.offsetTop, 0), percurso);
  const posicao = percurso > 0 ? (rolagem / percurso) * (cenas.length - 1) : 0;

  if (dicaRolar) {
    const atual = Math.round(posicao);
    pontosRolar.forEach((ponto, i) => ponto.classList.toggle("ativo", i === atual));
    dicaRolar.classList.toggle("saiu", rolagem > percurso - window.innerHeight * 0.2);
  }

  cenas.forEach((cena, i) => {
    const t = posicao - i; // negativo: ainda vai chegar; positivo: já está saindo
    const d = Math.abs(t);

    // segura inteira na tela e só então funde para a próxima
    const opacidade = d <= 0.34 ? 1 : Math.max(0, 1 - (d - 0.34) / 0.16);
    cena.style.opacity = opacidade.toFixed(3);
    cena.style.visibility = opacidade > 0.02 ? "visible" : "hidden";

    const foto = cena.querySelector(".cena-midia img");
    const texto = cena.querySelector(".cena-conteudo");

    if (!prefereCalma) {
      if (foto) {
        const zoom = Math.min(1.12, Math.max(1.02, 1.07 + t * 0.07));
        foto.style.transform = "scale(" + zoom.toFixed(3) + ")";
      }
      if (texto) texto.style.transform = "translateY(" + (Math.min(1, d) * 26).toFixed(1) + "px)";
    }
    if (texto) texto.style.opacity = (d <= 0.34 ? 1 : Math.max(0, 1 - (d - 0.34) / 0.16)).toFixed(3);
  });
}

function pedirPintura() {
  if (!quadroPendente) quadroPendente = requestAnimationFrame(pintarCapa);
}

if (cenas.length) {
  window.addEventListener("scroll", pedirPintura, { passive: true });
  window.addEventListener("resize", pedirPintura);
  pintarCapa();
}

// Destaque do item de menu conforme a seção visível
const linksMenu = Array.from(document.querySelectorAll('.menu a[href^="#"]'));
const secoes = linksMenu
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window && secoes.length) {
  const espiar = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      linksMenu.forEach((link) => {
        link.classList.toggle("atual", link.getAttribute("href") === "#" + entrada.target.id);
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  secoes.forEach((secao) => espiar.observe(secao));
}

// Barra de WhatsApp no celular, depois que a capa sai da tela
const barraZap = document.getElementById("barra-zap");

if (barraZap) {
  // Só aparece quando a capa termina: dentro dela já existe o botão de reserva
  const olharBarra = () => {
    const fimCapa = capa ? capa.offsetTop + capa.offsetHeight - window.innerHeight * 0.6 : window.innerHeight * 0.75;
    barraZap.classList.toggle("visivel", window.scrollY > fimCapa);
  };
  window.addEventListener("scroll", olharBarra, { passive: true });
  olharBarra();
}

// Enquanto a capa está na tela, nenhum item do menu fica marcado
window.addEventListener("scroll", () => {
  if (window.scrollY < window.innerHeight * 0.6) {
    linksMenu.forEach((link) => link.classList.remove("atual"));
  }
}, { passive: true });

// Painel de reserva
const reserva = document.getElementById("reserva");
const botoesReserva = Array.from(document.querySelectorAll("[data-abrir-reserva]"));
const fecharReserva = document.querySelector("[data-fechar-reserva]");

function abrirReserva() {
  if (!reserva) return;
  if (menuMobile) {
    menuMobile.hidden = true;
    menuMobile.classList.remove("aberto");
  }
  if (menuBotao) {
    menuBotao.setAttribute("aria-expanded", "false");
    menuBotao.setAttribute("aria-label", "Abrir menu");
  }
  if (typeof reserva.showModal === "function") reserva.showModal();
  else reserva.setAttribute("open", "");
  document.body.style.overflow = "hidden";
}

function fecharPainel() {
  if (!reserva) return;
  if (typeof reserva.close === "function") reserva.close();
  else reserva.removeAttribute("open");
  document.body.style.overflow = "";
}

if (reserva && botoesReserva.length) {
  botoesReserva.forEach((botao) => botao.addEventListener("click", abrirReserva));
  if (fecharReserva) fecharReserva.addEventListener("click", fecharPainel);
  reserva.addEventListener("click", (evento) => {
    if (evento.target === reserva) fecharPainel();
  });
  reserva.addEventListener("close", () => {
    document.body.style.overflow = "";
  });
}

// Tour: um palco fixo onde o vídeo e as fotos trocam conforme a rolagem
const quadrosTour = Array.from(document.querySelectorAll(".tour-quadro"));
const passosTour = Array.from(document.querySelectorAll(".passo"));
const contadorTour = document.querySelector("[data-contador]");
const videoTour = document.querySelector(".tour-quadro video");
const botaoVideoTour = document.querySelector("[data-video-toggle]");
const seccaoTour = document.querySelector(".tour");
const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let quadroAtual = -1;

function mostrarQuadro(indice) {
  quadroAtual = indice;
  quadrosTour.forEach((quadro) => {
    const ativo = Number(quadro.dataset.passo) === indice;
    quadro.classList.toggle("ativo", ativo);
    if (ativo && indice === 0 && videoTour && !semMovimento) {
      videoTour.play().catch(() => {});
    }
  });
  passosTour.forEach((passo) => {
    passo.classList.toggle("ativo", Number(passo.dataset.passo) === indice);
  });
  if (contadorTour) {
    contadorTour.textContent = String(indice + 1).padStart(2, "0");
  }
  if (botaoVideoTour) {
    botaoVideoTour.classList.toggle("visivel", indice === 0);
  }
  if (videoTour && indice !== 0) {
    videoTour.pause();
  }
}

if (quadrosTour.length && passosTour.length) {
  mostrarQuadro(0);

  let pedido = false;
  const calcularTour = () => {
    pedido = false;
    const meio = window.innerHeight * 0.5;
    let melhor = 0;
    let menor = Infinity;
    passosTour.forEach((passo) => {
      const caixa = passo.getBoundingClientRect();
      const centro = caixa.top + caixa.height / 2;
      const distancia = Math.abs(centro - meio);
      if (distancia < menor) {
        menor = distancia;
        melhor = Number(passo.dataset.passo);
      }
    });
    if (melhor !== quadroAtual) {
      mostrarQuadro(melhor);
    }
    if (videoTour && seccaoTour) {
      const caixaSecao = seccaoTour.getBoundingClientRect();
      const fora = caixaSecao.bottom < 80 || caixaSecao.top > window.innerHeight - 80;
      if (fora && !videoTour.paused) {
        videoTour.pause();
      }
    }
  };

  window.addEventListener("scroll", () => {
    if (!pedido) {
      pedido = true;
      requestAnimationFrame(calcularTour);
    }
  }, { passive: true });
  window.addEventListener("resize", calcularTour);
  calcularTour();

  if (videoTour && botaoVideoTour && !semMovimento) {
    botaoVideoTour.classList.add("visivel");
    const alternarVideo = (evento) => {
      evento.stopPropagation();
      if (videoTour.paused) {
        videoTour.play().catch(() => {});
      } else {
        videoTour.pause();
      }
    };
    botaoVideoTour.addEventListener("click", alternarVideo);
    videoTour.addEventListener("click", () => {
      if (quadroAtual === 0) alternarVideo({ stopPropagation() {} });
    });
    videoTour.addEventListener("play", () => botaoVideoTour.setAttribute("aria-label", "Pausar o vídeo da chegada"));
    videoTour.addEventListener("pause", () => botaoVideoTour.setAttribute("aria-label", "Reproduzir o vídeo da chegada"));
  }
}

// Mapa da vizinhança: casa, cachoeira e mercado, sem os pontos do Google
const areaMapa = document.querySelector(".mapa-local");

if (areaMapa && window.L) {
  const montarMapa = () => {
    if (areaMapa.dataset.pronto) return;
    areaMapa.dataset.pronto = "1";

    const casa = [-23.7730, -45.6071];
    const cachoeira = [-23.76296, -45.60664];
    const mercado = [-23.7726, -45.6004];

    const mapa = L.map(areaMapa, {
      scrollWheelZoom: false,
      zoomControl: true,
      attributionControl: true,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      subdomains: "abc",
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
    }).addTo(mapa);

    const pino = (cor) => L.divIcon({
      className: "",
      html: '<span class="pino-mapa pino-' + cor + '"></span>',
      iconSize: [15, 15],
      iconAnchor: [7.5, 7.5],
    });

    const etiqueta = (texto, lado) => ({
      permanent: true,
      direction: lado,
      className: "etiqueta-mapa",
      offset: lado === "right" ? [10, 0] : lado === "left" ? [-10, 0] : [0, -12],
    });

    L.polyline([casa, cachoeira], { color: "#2f8fd6", weight: 2, dashArray: "5 6", opacity: 0.75 }).addTo(mapa);
    L.polyline([casa, mercado], { color: "#2f9e63", weight: 2, dashArray: "5 6", opacity: 0.75 }).addTo(mapa);

    L.marker(casa, { icon: pino("casa") }).addTo(mapa)
      .bindTooltip("Casa Azul", etiqueta("Casa Azul", "bottom"));
    L.marker(cachoeira, { icon: pino("agua") }).addTo(mapa)
      .bindTooltip("Cachoeira da Pedra Lisa", etiqueta("Cachoeira da Pedra Lisa", "right"));
    L.marker(mercado, { icon: pino("mercado") }).addTo(mapa)
      .bindTooltip("Mercado Oliveira", etiqueta("Mercado Oliveira", "right"));

    mapa.fitBounds([casa, cachoeira, mercado], { padding: [30, 30] });
    setTimeout(() => mapa.invalidateSize(), 300);
  };

  if ("IntersectionObserver" in window) {
    const observaMapa = new IntersectionObserver((entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          montarMapa();
          observaMapa.disconnect();
        }
      });
    }, { rootMargin: "200px" });
    observaMapa.observe(areaMapa);
  } else {
    montarMapa();
  }
}
