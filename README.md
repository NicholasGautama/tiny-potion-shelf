# Tiny Potion Shelf

Game 2D cozy puzzle / manajemen toko ramuan (15 level). Dibuat dengan HTML, CSS, dan JavaScript, dibungkus dengan Electron.

> Status: dalam pengembangan dan pengujian (versi 0.17).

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
| `src/*.mp3` | Musik latar dan efek |
| `build/icon.png` | Ikon aplikasi |

Data simpanan memakai `localStorage` (di Windows: `%APPDATA%\tiny-potion-shelf`).

## Catatan

Semua hak dilindungi. Musik dibuat dengan Suno; periksa lisensi sebelum penggunaan komersial.
