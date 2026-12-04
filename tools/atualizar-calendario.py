#!/usr/bin/env python3
"""Atualiza assets/data/calendario.json somando o iCal do Airbnb com os bloqueios da OLX.

Uso:
    python3 tools/atualizar-calendario.py            # atualiza o arquivo
    python3 tools/atualizar-calendario.py --seco     # só mostra o resultado

O link iCal fica em assets/data/fontes.json, no formato:
    {"airbnb_ical": "https://www.airbnb.com/calendar/ical/123.ics?s=..."}

Os bloqueios manuais da OLX ficam em assets/data/bloqueios-olx.json:
    [{"de": "2026-12-20", "ate": "2026-12-27", "nota": "reserva pela OLX"}]

O iCal do Airbnb usa DTEND exclusivo (a saída é o primeiro dia livre), então o
script recua um dia para o intervalo ficar como o hóspede entende.
"""

import json
import re
import sys
import urllib.request
from datetime import date, datetime, timedelta
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
FONTES = RAIZ / "assets/data/fontes.json"
OLX = RAIZ / "assets/data/bloqueios-olx.json"
SAIDA = RAIZ / "assets/data/calendario.json"
CABECALHO = {"User-Agent": "Mozilla/5.0 (Casa Azul Boicucanga)"}


def baixar_ical(url: str) -> str:
    requisicao = urllib.request.Request(url, headers=CABECALHO)
    with urllib.request.urlopen(requisicao, timeout=60) as resposta:
        return resposta.read().decode("utf-8", errors="replace")


def ler_data(valor: str) -> date:
    valor = valor.strip().split("T")[0]
    return datetime.strptime(valor, "%Y%m%d").date()


def eventos_do_ical(texto: str):
    """Devolve [(de, ate)] no formato de noites ocupadas, com 'ate' inclusivo."""
    eventos = []
    for bloco in re.findall(r"BEGIN:VEVENT(.*?)END:VEVENT", texto, re.S):
        inicio = re.search(r"DTSTART(?:;VALUE=DATE)?:(\d{8})", bloco)
        fim = re.search(r"DTEND(?:;VALUE=DATE)?:(\d{8})", bloco)
        if not inicio:
            continue
        de = ler_data(inicio.group(1))
        ate = ler_data(fim.group(1)) - timedelta(days=1) if fim else de
        resumo = re.search(r"SUMMARY:(.*)", bloco)
        titulo = resumo.group(1).strip() if resumo else ""
        if "Not available" in titulo or "Airbnb" in titulo:
            eventos.append((de, ate, "Airbnb"))
        else:
            eventos.append((de, ate, "Airbnb"))
    return eventos


def juntar_intervalos(itens):
    """Une intervalos que se tocam ou se sobrepõem."""
    itens = sorted(itens, key=lambda i: i[0])
    juntos = []
    for de, ate, origem in itens:
        if juntos and de <= juntos[-1][1] + timedelta(days=1):
            juntos[-1][1] = max(juntos[-1][1], ate)
            if origem not in juntos[-1][2]:
                juntos[-1][2].append(origem)
        else:
            juntos.append([de, ate, [origem]])
    return juntos


def main():
    seco = "--seco" in sys.argv
    if not FONTES.exists():
        sys.exit(f"Falta o arquivo {FONTES} com o link iCal do Airbnb.")
    fontes = json.loads(FONTES.read_text(encoding="utf-8"))
    url = fontes.get("airbnb_ical", "").strip()
    if not url.startswith("http"):
        sys.exit("O campo airbnb_ical em fontes.json ainda não tem um link válido.")

    eventos = eventos_do_ical(baixar_ical(url))
    if OLX.exists():
        for item in json.loads(OLX.read_text(encoding="utf-8")):
            eventos.append((date.fromisoformat(item["de"]), date.fromisoformat(item["ate"]), "OLX"))

    juntos = juntar_intervalos(eventos)
    bloqueios = [
        {"de": de.isoformat(), "ate": ate.isoformat(), "origem": " + ".join(origens)}
        for de, ate, origens in juntos
    ]
    resultado = {
        "atualizado": date.today().isoformat(),
        "observacao": "Datas ocupadas somando Airbnb e OLX. Gerado por tools/atualizar-calendario.py.",
        "bloqueios": bloqueios,
    }
    texto = json.dumps(resultado, ensure_ascii=False, indent=2) + "\n"
    if seco:
        print(texto)
    else:
        SAIDA.write_text(texto, encoding="utf-8")
        print(f"{SAIDA} atualizado com {len(bloqueios)} período(s).")


if __name__ == "__main__":
    main()
