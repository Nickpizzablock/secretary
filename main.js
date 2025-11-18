const { app, BrowserWindow, screen } = require('electron')

const WINDOW_WIDTH = 338
const WINDOW_HEIGHT = 600
const MARGIN = 10 // distance from screen edge

function calculatePosition(width = WINDOW_WIDTH, height = WINDOW_HEIGHT) {
  // Use primary display's work area so we avoid taskbar / docks
  const display = screen.getPrimaryDisplay()
  const workArea = display.workArea // { x, y, width, height }

  // Default: bottom-right of the work area (near Windows notification area)
  let x = workArea.x + workArea.width - width - MARGIN
  let y = workArea.y + workArea.height - height - MARGIN

  // Platform-specific tweaks
  if (process.platform === 'darwin') {
    // macOS menu bar is at top — put window at top-right instead to be less intrusive
    y = workArea.y + MARGIN
  }

  // Clamp so the window is always within the work area
  x = Math.max(workArea.x + MARGIN, Math.min(x, workArea.x + workArea.width - width - MARGIN))
  y = Math.max(workArea.y + MARGIN, Math.min(y, workArea.y + workArea.height - height - MARGIN))

  return { x, y }
}

const createWindow = () => {
  const { x, y } = calculatePosition(WINDOW_WIDTH, WINDOW_HEIGHT)

  const win = new BrowserWindow({
    width: WINDOW_WIDTH,
    height: WINDOW_HEIGHT,
    x,
    y,
    resizable: false,
    useContentSize: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  })

  // Load the renderer
  win.loadFile('index.html')

  // If display configuration changes (e.g., user moves taskbar), reposition on next show
  const reposition = () => {
    try {
      const pos = calculatePosition(WINDOW_WIDTH, WINDOW_HEIGHT)
      win.setBounds({ x: pos.x, y: pos.y, width: WINDOW_WIDTH, height: WINDOW_HEIGHT })
    } catch (e) {
      // ignore if window destroyed
    }
  }

  screen.on('display-metrics-changed', reposition)
  screen.on('display-added', reposition)
  screen.on('display-removed', reposition)

  return win
}

app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  // On macOS it's common for apps to stay open until user explicitly quits
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
