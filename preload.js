const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {
  toggleIcon: () => ipcRenderer.send('toggle-icon')
})
