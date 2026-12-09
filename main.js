// Tiny Potion Shelf - proses utama Electron.
// Tugasnya hanya membuka jendela dan memuat src/index.html. Logika game tidak diubah.
const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

// Hanya satu jendela game pada satu waktu.
if (!app.requestSingleInstanceLock()) {
  app.quit();
}

let win = null;

function createWindow() {
  win = new BrowserWindow({
    width: 1280,
    height: 760,
    minWidth: 960,
    minHeight: 600,
    show: false,                 // tampil setelah siap, supaya tidak berkedip putih
    backgroundColor: '#1d1b2e',
    title: 'Tiny Potion Shelf',
    icon: path.join(__dirname, 'build', 'icon.png'),
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,    // game tidak butuh Node; ini lebih aman
      autoplayPolicy: 'no-user-gesture-required', // musik latar boleh langsung main
    },
  });

  Menu.setApplicationMenu(null); // hilangkan menu File/Edit/View bawaan
  win.loadFile(path.join(__dirname, 'src', 'index.html'));
  win.once('ready-to-show', () => win.show());

  // F11 = layar penuh. Ctrl+Shift+I = DevTools (hanya saat pengembangan: npm start).
  win.webContents.on('before-input-event', (event, input) => {
    if (input.type !== 'keyDown') return;
    if (input.key === 'F11') {
      win.setFullScreen(!win.isFullScreen());
      event.preventDefault();
    }
    if (!app.isPackaged && input.control && input.shift && input.key.toLowerCase() === 'i') {
      win.webContents.toggleDevTools();
      event.preventDefault();
    }
  });

  win.on('closed', () => { win = null; });
}

app.on('second-instance', () => {
  if (win) {
    if (win.isMinimized()) win.restore();
    win.focus();
  }
});

app.whenReady().then(createWindow);

app.on('window-all-closed', () => app.quit());
