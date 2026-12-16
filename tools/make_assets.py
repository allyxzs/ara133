#!/usr/bin/env python3
"""Gera assets/logo.svg, assets/print.png e assets/demo.gif com PIL.

Cena: dashboard grafite escuro, vidro fosco, neon âmbar — painel
"antes" cheio de linhas de texto, seta de compressão e painel
"depois" com a síntese. Números reais da demo (rodada via Node).
"""
import json
import os
import subprocess
import textwrap

from PIL import Image, ImageDraw, ImageFont

RAIZ = os.path.join(os.path.dirname(__file__), "..")
L, A = 1100, 640
FUNDO = (20, 23, 29)
VIDRO = (34, 39, 48)
BORDA = (70, 76, 90)
TEXTO = (240, 236, 226)
MUTED = (168, 176, 189)
AMBAR = (245, 184, 61)
LARANJA = (224, 127, 46)


def fonte(tamanho, negrito=False):
    nome = "DejaVuSans-Bold.ttf" if negrito else "DejaVuSans.ttf"
    for pasta in ("/usr/share/fonts/truetype/dejavu/", "/usr/share/fonts/"):
        caminho = pasta + nome
        if os.path.exists(caminho):
            return ImageFont.truetype(caminho, tamanho)
    return ImageFont.load_default()


def dados_demo():
    saida = subprocess.run(
        ["node", "-e",
         "import('./src/demo.ts').then(m=>console.log(JSON.stringify(m.demo())))"],
        cwd=RAIZ, capture_output=True, text=True, check=True)
    return json.loads(saida.stdout)


def painel(dr, caixa, titulo):
    dr.rounded_rectangle(caixa, 22, fill=VIDRO, outline=BORDA, width=2)
    dr.text((caixa[0] + 24, caixa[1] + 18), titulo,
            font=fonte(17, True), fill=MUTED)


def cena(d, progresso=1.0):
    """progresso 0..1 anima a compressão (para o GIF)."""
    e = d["estatisticas"]
    img = Image.new("RGB", (L, A), FUNDO)
    dr = ImageDraw.Draw(img, "RGBA")
    dr.ellipse([760, -260, 1280, 220], fill=(58, 44, 16, 120))  # brilho âmbar
    dr.text((48, 36), "133", font=fonte(40, True), fill=AMBAR)
    dr.text((140, 40), "Resumos Poderosos", font=fonte(36, True), fill=TEXTO)
    dr.text((48, 92), "conteúdo longo vira síntese útil — sem sair da máquina",
            font=fonte(19), fill=MUTED)
    for i, pil in enumerate(["local 127.0.0.1:1330", "extrativo", "sem nuvem"]):
        x = 640 + i * 152
        dr.rounded_rectangle([x, 44, x + 142, 82], 19, outline=BORDA, width=2)
        dr.text((x + 14, 54), pil, font=fonte(14), fill=TEXTO)
    # Antes: muitas linhas
    painel(dr, [48, 140, 470, 520], "ANTES · TEXTO LONGO")
    y = 196
    for i in range(13):
        largura = 380 - (i % 4) * 46
        cor = AMBAR if i in (0, 5, 11) else (96, 104, 120)
        dr.rounded_rectangle([76, y, 76 + largura, y + 13], 6, fill=cor)
        y += 25
    dr.text((76, 478), f"{e['palavrasOriginal']} palavras · {e['frasesOriginal']} frases",
            font=fonte(18, True), fill=TEXTO)
    # Seta + percentual
    pct = round(e["compressaoPercentual"] * progresso)
    dr.text((492, 268), f"-{pct}%", font=fonte(44, True), fill=AMBAR)
    dr.text((500, 322), "compressão", font=fonte(15), fill=MUTED)
    dr.line([(492, 356), (606, 356)], fill=AMBAR, width=6)
    dr.polygon([(606, 342), (632, 356), (606, 370)], fill=AMBAR)
    # Depois: síntese
    painel(dr, [648, 140, 1052, 520], "DEPOIS · SÍNTESE ÚTIL")
    linhas = textwrap.wrap(d["resumo"], 44)[:11]
    y = 196
    mostrar = max(1, int(len(linhas) * progresso))
    for linha in linhas[:mostrar]:
        dr.text((676, y), linha, font=fonte(16), fill=TEXTO)
        y += 24
    dr.text((676, 478), f"{e['palavrasResumo']} palavras · {e['frasesResumo']} frases",
            font=fonte(18, True), fill=AMBAR)
    # Rodapé: palavras-chave
    x = 48
    for p in d["palavrasChave"][:6]:
        rotulo = f"{p['termo']} · {p['ocorrencias']}"
        w = 26 + len(rotulo) * 9
        dr.rounded_rectangle([x, 548, x + w, 588], 20,
                             fill=(245, 184, 61, 36), outline=AMBAR, width=1)
        dr.text((x + 13, 558), rotulo, font=fonte(15), fill=(255, 217, 138))
        x += w + 12
    dr.text((48, 604), "ARA 133 · resumo extrativo local · 127.0.0.1:1330",
            font=fonte(14), fill=MUTED)
    return img


LOGO = """<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256" role="img" aria-label="ARA 133 Resumos Poderosos">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="#f5b83d"/><stop offset="1" stop-color="#e07f2e"/></linearGradient></defs>
<rect width="256" height="256" rx="56" fill="#14171d"/>
<rect x="34" y="44" width="86" height="168" rx="16" fill="#262b34" stroke="#46505e" stroke-width="3"/>
<g fill="#7c8594"><rect x="50" y="66" width="54" height="9" rx="4"/><rect x="50" y="88" width="54" height="9" rx="4"/>
<rect x="50" y="110" width="40" height="9" rx="4"/><rect x="50" y="132" width="54" height="9" rx="4"/>
<rect x="50" y="154" width="46" height="9" rx="4"/><rect x="50" y="176" width="54" height="9" rx="4"/></g>
<path d="M128 128h34m0 0-12-12m12 12-12 12" stroke="url(#g)" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="170" y="74" width="58" height="108" rx="16" fill="#2e2410" stroke="#f5b83d" stroke-width="3"/>
<g fill="#f5b83d"><rect x="184" y="96" width="30" height="9" rx="4"/><rect x="184" y="118" width="30" height="9" rx="4"/>
<rect x="184" y="140" width="22" height="9" rx="4"/></g>
</svg>
"""


def main():
    d = dados_demo()
    os.makedirs(os.path.join(RAIZ, "assets"), exist_ok=True)
    cena(d).save(os.path.join(RAIZ, "assets", "print.png"))
    quadros = [cena(d, p / 10) for p in range(2, 11)]
    quadros += [cena(d, 1.0)] * 6
    quadros[0].save(os.path.join(RAIZ, "assets", "demo.gif"),
                    save_all=True, append_images=quadros[1:],
                    duration=180, loop=0)
    with open(os.path.join(RAIZ, "assets", "logo.svg"), "w") as f:
        f.write(LOGO)
    print("assets gerados: logo.svg print.png demo.gif")


if __name__ == "__main__":
    main()
