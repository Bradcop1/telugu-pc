const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("teluguPC", {
  loadContent: () => ipcRenderer.invoke("content:load"),
  loadProgress: () => ipcRenderer.invoke("progress:load"),
  saveProgress: (data) => ipcRenderer.invoke("progress:save", data),
  exportProgress: (payload) => ipcRenderer.invoke("progress:export", payload),
  importProgress: () => ipcRenderer.invoke("progress:import"),
  isDesktop: true,
});
