const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("fontAPI", {
  generatePreview: (options) => ipcRenderer.invoke("generatePreview", options),
  getFontInfo: (fontPath, styleIndex) =>
    ipcRenderer.invoke("getFontInfo", fontPath, styleIndex),
});
