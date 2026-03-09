const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow () {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'electron-preload.js'),
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  // Load local file from packaged www directory if present, otherwise open index
  const startUrl = path.join(__dirname, 'www', 'MainPage.html');
  win.loadFile(startUrl).catch(err => {
    // fallback to root MainPage.html
    win.loadFile(path.join(__dirname, 'MainPage.html'))
  });
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit();
});
