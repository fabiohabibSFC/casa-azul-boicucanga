// Agenda da Casa Azul: lê assets/data/calendario.json, desenha três meses e
// monta o link do Airbnb com as datas escolhidas.

const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const DIAS = ["D", "S", "T", "Q", "Q", "S", "S"];
const LINK_AIRBNB = "https://www.airbnb.com.br/rooms/1831901500024042736?adults=14";
const MS_DIA = 86400000;

const caixaMeses = document.getElementById("agenda-meses");
const textoEscolha = document.getElementById("agenda-escolha");
const linkDatas = document.getElementById("link-airbnb-datas");
const textoNota = document.getElementById("agenda-nota");

let bloqueios = [];
let entrada = null;
let saida = null;

const paraData = (iso) => {
  const [a, m, d] = iso.split("-").map(Number);
  return new Date(a, m - 1, d);
};

const chave = (data) => {
  const m = String(data.getMonth() + 1).padStart(2, "0");
  const d = String(data.getDate()).padStart(2, "0");
  return `${data.getFullYear()}-${m}-${d}`;
};

const formatar = (data) => `${data.getDate()} de ${MESES[data.getMonth()]}`;

function ocupado(data) {
  const t = data.getTime();
  return bloqueios.some((b) => {
    const de = paraData(b.de).getTime();
    const ate = paraData(b.ate).getTime() + MS_DIA - 1;
    return t >= de && t <= ate;
  });
}

function montarMes(ano, mes) {
  const bloco = document.createElement("div");
  bloco.className = "agenda-mes";

  const titulo = document.createElement("p");
  titulo.className = "agenda-mes-nome";
  titulo.textContent = `${MESES[mes]} ${ano}`;
  bloco.appendChild(titulo);

  const grade = document.createElement("div");
  grade.className = "agenda-grade";

  DIAS.forEach((d) => {
    const c = document.createElement("span");
    c.className = "agenda-dia-semana";
    c.textContent = d;
    grade.appendChild(c);
  });

  const primeiro = new Date(ano, mes, 1);
  const diasNoMes = new Date(ano, mes + 1, 0).getDate();
  for (let i = 0; i < primeiro.getDay(); i++) {
    const vazio = document.createElement("span");
    vazio.className = "agenda-vazio";
    grade.appendChild(vazio);
  }

  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  for (let dia = 1; dia <= diasNoMes; dia++) {
    const data = new Date(ano, mes, dia);
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "agenda-dia";
    botao.textContent = String(dia);
    botao.dataset.data = chave(data);

    if (data < hoje) {
      botao.disabled = true;
      botao.classList.add("passado");
      botao.setAttribute("aria-label", `${dia} de ${MESES[mes]}, data passada`);
    } else if (ocupado(data)) {
      botao.disabled = true;
      botao.classList.add("ocupado");
      botao.setAttribute("aria-label", `${dia} de ${MESES[mes]}, ocupado`);
    } else {
      botao.classList.add("livre");
      botao.setAttribute("aria-label", `${dia} de ${MESES[mes]}, livre`);
      if (entrada && saida && data >= entrada && data <= saida) botao.classList.add("escolhido");
      if (entrada && !saida && data.getTime() === entrada.getTime()) botao.classList.add("escolhido");
      botao.addEventListener("click", () => escolher(data));
    }
    grade.appendChild(botao);
  }

  bloco.appendChild(grade);
  return bloco;
}

function temOcupadoEntre(inicio, fim) {
  for (let t = inicio.getTime(); t <= fim.getTime(); t += MS_DIA) {
    if (ocupado(new Date(t))) return true;
  }
  return false;
}

function escolher(data) {
  if (!entrada || (entrada && saida)) {
    entrada = data;
    saida = null;
  } else if (data.getTime() === entrada.getTime()) {
    entrada = null;
  } else if (data < entrada) {
    const troca = entrada;
    entrada = data;
    saida = troca;
  } else if (temOcupadoEntre(entrada, data)) {
    entrada = data;
    saida = null;
  } else {
    saida = data;
  }
  desenhar();
}

function atualizarTexto() {
  if (!entrada) {
    textoEscolha.textContent = "Nenhuma data escolhida ainda.";
    linkDatas.href = LINK_AIRBNB;
    return;
  }
  if (!saida) {
    textoEscolha.textContent = `Entrada em ${formatar(entrada)}. Toque no dia da saída.`;
    linkDatas.href = LINK_AIRBNB;
    return;
  }
  const noites = Math.round((saida - entrada) / MS_DIA);
  textoEscolha.textContent = `De ${formatar(entrada)} a ${formatar(saida)} — ${noites} ${noites === 1 ? "noite" : "noites"}.`;
  linkDatas.href = `${LINK_AIRBNB}&check_in=${chave(entrada)}&check_out=${chave(saida)}`;
}

function desenhar() {
  const hoje = new Date();
  caixaMeses.textContent = "";
  for (let i = 0; i < 3; i++) {
    const d = new Date(hoje.getFullYear(), hoje.getMonth() + i, 1);
    caixaMeses.appendChild(montarMes(d.getFullYear(), d.getMonth()));
  }
  atualizarTexto();
}

if (caixaMeses) {
  fetch("assets/data/calendario.json")
    .then((r) => r.json())
    .then((dados) => {
      bloqueios = dados.bloqueios || [];
      if (textoNota) {
        const [a, m, d] = (dados.atualizado || "").split("-");
        textoNota.textContent = d ? `Agenda conferida em ${d}/${m}/${a}. Datas novas podem ser reservadas a qualquer momento — confirme no WhatsApp antes de fechar a viagem.` : "";
      }
      desenhar();
    })
    .catch(() => {
      caixaMeses.textContent = "Não foi possível carregar a agenda agora. Chame no WhatsApp para confirmar as datas.";
    });
}
