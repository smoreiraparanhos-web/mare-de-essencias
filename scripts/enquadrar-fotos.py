#!/usr/bin/env python3
"""Maré de Essências: deixa as fotos de assets/produtos/ no mesmo quadro (4:5).

- Fundo branco: tira o vazio em volta e centraliza o produto, com a mesma margem em todas.
- Fundo de estúdio: completa as laterais (ou o topo e a base) repetindo a borda da própria foto.
Nenhum produto é cortado, esticado ou ampliado. Rodar de novo não muda uma foto já pronta.

Uso: python3 scripts/enquadrar-fotos.py [arquivo.webp ...]   (requer Pillow e numpy)
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image

PASTA = Path(__file__).resolve().parent.parent / 'assets' / 'produtos'
RAZAO = 4 / 5          # largura / altura do quadro
LARG, ALT = .88, .84   # quanto o produto pode ocupar do quadro


def enquadrar(img):
    a = np.asarray(img.convert('RGB')).astype(int)
    h, w, _ = a.shape
    if abs(w / h - RAZAO) < .004:
        return None
    borda = np.concatenate([a[:3].reshape(-1, 3), a[-3:].reshape(-1, 3), a[:, :3].reshape(-1, 3), a[:, -3:].reshape(-1, 3)])
    if (borda.min(axis=1) > 243).mean() > .97:
        m = a.min(axis=2) < 243
        ys, xs = np.where(m.sum(axis=1) > 1)[0], np.where(m.sum(axis=0) > 1)[0]
        x0, x1, y0, y1 = xs[0], xs[-1] + 1, ys[0], ys[-1] + 1
        ow, oh = x1 - x0, y1 - y0
        qw = max(ow / LARG, oh / ALT * RAZAO)
        W, H = round(qw), round(qw / RAZAO)
        novo = np.full((H, W, 3), 255)
        # um respiro mínimo do original evita cortar sombras muito claras
        r = 6
        X0, X1, Y0, Y1 = max(0, x0 - r), min(w, x1 + r), max(0, y0 - r), min(h, y1 + r)
        px, py = (W - ow) // 2 - (x0 - X0), (H - oh) // 2 - (y0 - Y0)
        novo[py:py + Y1 - Y0, px:px + X1 - X0] = a[Y0:Y1, X0:X1]
        return novo
    if w / h < RAZAO:
        falta = round(h * RAZAO) - w
        return np.pad(a, ((0, 0), (falta // 2, falta - falta // 2), (0, 0)), mode='edge')
    falta = round(w / RAZAO) - h
    return np.pad(a, ((falta // 2, falta - falta // 2), (0, 0), (0, 0)), mode='edge')


for f in [Path(x) for x in sys.argv[1:]] or sorted(PASTA.glob('*.webp')):
    with Image.open(f) as im:
        novo = enquadrar(im)
    if novo is not None:
        Image.fromarray(novo.astype('uint8')).save(f, 'WEBP', quality=90, method=6)
        print(f'{f.name}: {novo.shape[1]}x{novo.shape[0]}')
