# Tiny Potion Shelf

Game 2D cozy puzzle / manajemen toko ramuan dengan 15 level. Racik bahan, layani pelanggan, dan kembangkan tokomu.

Versi 1.0.0 (rilis pertama).

## Menjalankan

Butuh [Node.js](https://nodejs.org) (versi LTS).

```
npm install
npm start
```

## Membuat berkas .exe

```
npm run dist             # satu file portable: dist/TinyPotionShelf.exe
npm run dist:installer   # installer: dist/TinyPotionShelf-Setup.exe
```

## Struktur

| Berkas | Fungsi |
|---|---|
| `main.js` | Proses utama Electron (jendela, F11 layar penuh) |
| `src/index.html` | Seluruh game (HTML, CSS, JS) |
| `src/*.mp3` | Musik |
| `build/icon.png` | Ikon aplikasi |

Data simpanan memakai `localStorage` milik Electron, di folder data aplikasi pada `%APPDATA%`.

## Catatan

Semua hak dilindungi. Musik dibuat dengan Suno; periksa lisensi sebelum penggunaan komersial.
