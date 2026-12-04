"""Screenshots da capa cinematográfica e das telas de Boiçucanga em vários pontos de rolagem."""
import os
from playwright.sync_api import sync_playwright

OUT = "/home/ubuntu/saida/cinema"
os.makedirs(OUT, exist_ok=True)


def rodar(nome, w, h):
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={"width": w, "height": h})
        pg.goto("http://localhost:3000/", wait_until="networkidle")
        pg.wait_for_timeout(800)
        # centro de cada cena da capa
        passo = pg.evaluate("() => (document.querySelector('.capa').offsetHeight - window.innerHeight) / 3")
        for i in range(3):
            pg.evaluate(f"window.scrollTo(0, {passo} * {i} + 40)")
            pg.wait_for_timeout(350)
            pg.screenshot(path=f"{OUT}/{nome}-cena{i + 1}.png")
        # topo de cada tela de Boiçucanga
        for i, ancora in enumerate(["lugar-praia", "lugar-praca", "lugar-rio", "lugar-cachoeira"]):
            pg.evaluate(f"""() => {{
                const el = document.getElementById('{ancora}');
                const y = el.getBoundingClientRect().top + window.scrollY;
                window.scrollTo(0, y + window.innerHeight * 0.25);
            }}""")
            pg.wait_for_timeout(450)
            pg.screenshot(path=f"{OUT}/{nome}-lugar{i + 1}.png")
        print(nome, "scrollWidth", pg.evaluate("document.documentElement.scrollWidth"), "altura", pg.evaluate("document.documentElement.scrollHeight"))
        b.close()


rodar("desktop", 1366, 900)
rodar("celular", 390, 844)
print("pronto")
