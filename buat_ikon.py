"""Membuat ikon PWA Studio AI Lokal (logo yang sama dengan halaman web: cincin gradasi berputar).

    python colab/studio/pwa/buat_ikon.py

Menulis ikon-192.png, ikon-512.png, ikon-maskable-512.png, dan apple-touch-icon.png di folder ini.
"""

from pathlib import Path

import numpy as np
from PIL import Image

DI_SINI = Path(__file__).resolve().parent
LATAR = (11, 11, 15)          # --bg halaman web
TENGAH = (14, 14, 19)         # .logo::after
# .logo di Index.html: conic-gradient(from 210deg, oranye, merah muda, ungu, oranye)
WARNA = np.array([(255, 122, 26), (255, 61, 127), (122, 92, 255), (255, 122, 26)], dtype=float)
SKALA = 4                     # digambar 4x lebih besar lalu diperkecil, supaya tepinya halus


def kotak_bulat(n, sisi, radius):
    """Topeng kotak bersudut bulat berukuran `sisi`, di tengah kanvas n x n."""
    y, x = np.mgrid[0:n, 0:n] + 0.5
    awal = (n - sisi) / 2
    dx = np.maximum(np.maximum(awal + radius - x, x - (awal + sisi - radius)), 0)
    dy = np.maximum(np.maximum(awal + radius - y, y - (awal + sisi - radius)), 0)
    di_dalam = (x >= awal) & (x <= awal + sisi) & (y >= awal) & (y <= awal + sisi)
    return di_dalam & (dx ** 2 + dy ** 2 <= radius ** 2)


def gradasi_konik(n):
    """Warna conic-gradient CSS: 0 derajat di atas, searah jarum jam, mulai dari 210 derajat."""
    y, x = np.mgrid[0:n, 0:n] + 0.5
    sudut = (np.degrees(np.arctan2(x - n / 2, -(y - n / 2))) - 210) % 360 / 360 * (len(WARNA) - 1)
    i = np.minimum(sudut.astype(int), len(WARNA) - 2)
    t = (sudut - i)[..., None]
    return WARNA[i] * (1 - t) + WARNA[i + 1] * t


def ikon(ukuran, logo, latar_bulat):
    """logo: lebar logo terhadap ikon (0-1). latar_bulat: sudut latar dibulatkan (ikon biasa) atau penuh (maskable)."""
    n = ukuran * SKALA
    gambar = np.zeros((n, n, 4))
    latar = kotak_bulat(n, n, n * 0.22) if latar_bulat else np.ones((n, n), bool)
    gambar[latar] = (*LATAR, 255)
    sisi = n * logo
    topeng_logo = kotak_bulat(n, sisi, sisi * 0.3)
    gambar[topeng_logo, :3] = gradasi_konik(n)[topeng_logo]
    gambar[topeng_logo, 3] = 255
    y, x = np.mgrid[0:n, 0:n] + 0.5
    lubang = (x - n / 2) ** 2 + (y - n / 2) ** 2 <= (sisi * 0.2) ** 2
    gambar[lubang] = (*TENGAH, 255)
    hasil = Image.fromarray(gambar.round().astype(np.uint8), "RGBA")
    return hasil.resize((ukuran, ukuran), Image.LANCZOS)


def main():
    besar = ikon(512, 0.56, True)
    besar.save(DI_SINI / "ikon-512.png", optimize=True)
    besar.resize((192, 192), Image.LANCZOS).save(DI_SINI / "ikon-192.png", optimize=True)
    # Maskable: latar penuh, logo di zona aman (lingkaran 80% di tengah).
    ikon(512, 0.46, False).save(DI_SINI / "ikon-maskable-512.png", optimize=True)
    # iPhone membulatkan sudut sendiri dan tidak mendukung transparan.
    ikon(180, 0.56, False).convert("RGB").save(DI_SINI / "apple-touch-icon.png", optimize=True)
    print("ikon ditulis di", DI_SINI)


if __name__ == "__main__":
    main()
