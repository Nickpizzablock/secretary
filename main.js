const { app, BrowserWindow, Tray, ipcMain } = require('electron')
const path = require('path')

let tray = null
let currentIsRed = true

const createWindow = () => {
  const win = new BrowserWindow({
    width: 338,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  })

  win.loadFile('index.html')
}

function createTray () {
  const iconPath = path.join(__dirname, 'images', currentIsRed ? 'red.png' : 'green.png')
  tray = new Tray(iconPath)
  tray.setToolTip('Secretary')
}

app.whenReady().then(() => {
  createWindow()
  createTray()

  // Listen for toggle requests from renderer
  ipcMain.on('toggle-icon', () => {
    currentIsRed = !currentIsRed
    if (tray) {
      const icon = path.join(__dirname, 'images', currentIsRed ? 'red.png' : 'green.png')
      tray.setImage(icon)
    }
  })
})

app.on('window-all-closed', () => {
  // On macOS it's common for apps to stay active until the user quits explicitly
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow()
})
