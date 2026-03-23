const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("fontAPI", {
  listFonts: () => ipcRenderer.invoke("listFonts"),
  generatePreview: (options) => ipcRenderer.invoke("generatePreview", options),
});
