// Casa Azul em Boiçucanga — menu, galeria ampliada e revelações de rolagem.

const fotos = [
  { arquivo: "gal-deck", legenda: "O deck lateral" },
  { arquivo: "gal-casa-piscina", legenda: "Casa e piscina, de lado" },
  { arquivo: "gal-piscina-2", legenda: "A piscina, do deck" },
  { arquivo: "gal-janela-lateral", legenda: "A janela da parede lateral" },
  { arquivo: "gal-cachoeira-banho", legenda: "A piscina natural, ao pé da queda" },
  { arquivo: "gal-cachoeira-trilha", legenda: "A placa da trilha das cachoeiras" },
  { arquivo: "gal-praia-canoa", legenda: "A praia, com a serra ao fundo" },
  { arquivo: "gal-praia-serra", legenda: "A enseada e a serra" },
  { arquivo: "gal-por-do-sol-pedras", legenda: "O sol caindo atrás das pedras" },
  { arquivo: "19-casa-noite", legenda: "A casa no fim da tarde" },
  { arquivo: "21-enseada", legenda: "A enseada, vista do alto" }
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

// Tour por ambientes: cada cômodo com suas fotos, sem vídeo
const dadosTour = document.getElementById("tv-dados");
const palcoTour = document.querySelector("[data-tour]");

if (dadosTour && palcoTour) {
  const ambientes = JSON.parse(dadosTour.textContent);
  const foto = palcoTour.querySelector(".tv-foto");
  const fundo = palcoTour.querySelector(".tv-fundo");
  const nome = palcoTour.querySelector("[data-tv-nome]");
  const legenda = palcoTour.querySelector("[data-tv-legenda]");
  const conta = palcoTour.querySelector("[data-tv-conta]");
  const total = palcoTour.querySelector("[data-tv-total]");
  const barra = palcoTour.querySelector("[data-tv-barra]");
  const botoesAmbiente = Array.from(document.querySelectorAll(".tv-ambiente-botao"));
  const botaoAntes = palcoTour.querySelector(".tv-antes");
  const botaoDepois = palcoTour.querySelector(".tv-depois");

  let ambienteAtual = 0;
  let fotoAtual = 0;
  let troca = 0;

  function pintar() {
    const ambiente = ambientes[ambienteAtual];
    const item = ambiente.fotos[fotoAtual];
    foto.classList.add("trocando");
    window.clearTimeout(troca);
    troca = window.setTimeout(() => {
      const caminho = "assets/img/full/" + item.slug + ".webp";
      foto.src = caminho;
      foto.alt = item.alt;
      if (fundo) fundo.style.backgroundImage = 'url("' + caminho + '")';
      foto.classList.remove("trocando");
    }, 140);
    nome.textContent = ambiente.nome;
    legenda.textContent = item.legenda;
    conta.textContent = String(fotoAtual + 1);
    total.textContent = String(ambiente.fotos.length);
    barra.style.width = ((fotoAtual + 1) / ambiente.fotos.length) * 100 + "%";

    botoesAmbiente.forEach((botao, i) => {
      botao.classList.toggle("ativo", i === ambienteAtual);
      botao.setAttribute("aria-current", i === ambienteAtual ? "true" : "false");
    });

    // já deixa a próxima foto baixando
    const proxima = ambiente.fotos[fotoAtual + 1] || ambientes[(ambienteAtual + 1) % ambientes.length].fotos[0];
    if (proxima) {
      const pre = new Image();
      pre.src = "assets/img/full/" + proxima.slug + ".webp";
    }
  }

  function irPara(indiceAmbiente, indiceFoto) {
    ambienteAtual = (indiceAmbiente + ambientes.length) % ambientes.length;
    fotoAtual = Math.max(0, Math.min(indiceFoto, ambientes[ambienteAtual].fotos.length - 1));
    pintar();
  }

  function proxima() {
    const lista = ambientes[ambienteAtual].fotos;
    if (fotoAtual + 1 < lista.length) irPara(ambienteAtual, fotoAtual + 1);
    else irPara(ambienteAtual + 1, 0);
  }

  function anterior() {
    if (fotoAtual > 0) irPara(ambienteAtual, fotoAtual - 1);
    else {
      const anteriorIndice = (ambienteAtual - 1 + ambientes.length) % ambientes.length;
      irPara(anteriorIndice, ambientes[anteriorIndice].fotos.length - 1);
    }
  }

  botoesAmbiente.forEach((botao) => {
    botao.addEventListener("click", () => irPara(Number(botao.dataset.ambiente), 0));
  });
  botaoAntes.addEventListener("click", anterior);
  botaoDepois.addEventListener("click", proxima);

  palcoTour.addEventListener("keydown", (evento) => {
    if (evento.key === "ArrowRight") { evento.preventDefault(); proxima(); }
    if (evento.key === "ArrowLeft") { evento.preventDefault(); anterior(); }
  });

  let toqueX = null;
  palcoTour.addEventListener("touchstart", (evento) => {
    toqueX = evento.changedTouches[0].clientX;
  }, { passive: true });
  palcoTour.addEventListener("touchend", (evento) => {
    if (toqueX === null) return;
    const delta = evento.changedTouches[0].clientX - toqueX;
    toqueX = null;
    if (Math.abs(delta) > 45) {
      if (delta < 0) proxima();
      else anterior();
    }
  });

  pintar();
}
