"""Abre o painel Quero reservar e tira screenshots em desktop e celular."""
from playwright.sync_api import sync_playwright

OUT = "/home/ubuntu/saida/checagem"
import os
os.makedirs(OUT, exist_ok=True)

with sync_playwright() as p:
    b = p.chromium.launch()
    for nome, w, h in [("desktop", 1366, 900), ("tablet", 900, 900), ("celular", 390, 844)]:
        pg = b.new_page(viewport={"width": w, "height": h})
        pg.goto("http://localhost:3000/", wait_until="networkidle")
        pg.evaluate("""() => { const b = [...document.querySelectorAll('[data-abrir-reserva]')].find(x => x.offsetParent !== null); if (b) b.click(); }""")
        pg.wait_for_timeout(900)
        # scrolla o dialog até o fim para ver os detalhes
        pg.evaluate("""() => { const d = document.querySelector('#reserva'); if (d) d.scrollTop = d.scrollHeight; }""")
        pg.wait_for_timeout(400)
        pg.screenshot(path=f"{OUT}/painel-{nome}-fim.png")
        pg.evaluate("""() => { const d = document.querySelector('#reserva'); if (d) d.scrollTop = 0; }""")
        pg.wait_for_timeout(300)
        pg.screenshot(path=f"{OUT}/painel-{nome}.png")
        # larguras que estouram?
        estouro = pg.evaluate("""() => {
            const d = document.querySelector('#reserva');
            const r = [];
            d.querySelectorAll('*').forEach(el => {
                const b = el.getBoundingClientRect();
                if (b.width && b.right > d.getBoundingClientRect().right + 1) r.push(el.className + ' ' + Math.round(b.right));
            });
            return r.slice(0, 8);
        }""")
        print(nome, "estouro:", estouro)
        pg.close()
    b.close()
print("pronto")
