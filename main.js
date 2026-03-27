const { app, BrowserWindow, ipcMain } = require('electron')
const path = require('node:path')
const { generatePreview, getFontInfo } = require("./fontPreviewService.js");

ipcMain.handle('generatePreview', (_event, opts) => generatePreview(opts));

ipcMain.handle('getFontInfo', (_event, fontPath, styleIndex) =>
  getFontInfo(fontPath, styleIndex),
);

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1100,
    height: 800,
    minWidth: 700,
    minHeight: 500,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
    },
  })

  if (process.env.VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(process.env.VITE_DEV_SERVER_URL)
  } else {
    mainWindow.loadFile(path.join(__dirname, 'dist', 'index.html'))
  }
}

app.whenReady().then(() => {
  createWindow()
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
