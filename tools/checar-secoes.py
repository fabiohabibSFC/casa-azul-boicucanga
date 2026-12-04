"""Screenshots de cada seção em desktop e celular."""
import os
from playwright.sync_api import sync_playwright

OUT = "/home/ubuntu/saida/checagem"
os.makedirs(OUT, exist_ok=True)
SECOES = ["topo", "sabia", "a-casa", "fotos", "boicucanga", "contato"]

with sync_playwright() as p:
    b = p.chromium.launch()
    for nome, w, h in [("desktop", 1366, 900), ("celular", 390, 844)]:
        pg = b.new_page(viewport={"width": w, "height": h})
        pg.goto("http://localhost:3000/", wait_until="networkidle")
        pg.wait_for_timeout(700)
        pg.screenshot(path=f"{OUT}/{nome}-topo.png")
        for s in SECOES[1:]:
            el = pg.query_selector(f"#{s}")
            if not el:
                print("sem", s)
                continue
            el.scroll_into_view_if_needed()
            pg.wait_for_timeout(450)
            pg.screenshot(path=f"{OUT}/{nome}-{s}.png")
        # estouro horizontal da página?
        print(nome, "scrollWidth", pg.evaluate("document.documentElement.scrollWidth"), "viewport", w)
        pg.close()
    b.close()
print("pronto")
