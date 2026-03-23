const { app, BrowserWindow, ipcMain } = require('electron')
const path = require('node:path')
const { generatePreview, listFonts } = require("./fontPreviewService.js");

const FONT_DIRS = [
  __dirname,
  path.join(__dirname, 'sample-fonts'),
];

ipcMain.handle('listFonts', () => listFonts(FONT_DIRS));

ipcMain.handle('generatePreview', (_event, opts) => generatePreview(opts));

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
