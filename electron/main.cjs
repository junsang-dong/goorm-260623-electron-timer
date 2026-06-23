const { app, BrowserWindow, ipcMain } = require('electron')
const path = require('path')

let win

function createWindow() {
  win = new BrowserWindow({
    width: 640,
    height: 320,
    minWidth: 640,
    minHeight: 320,
    maxWidth: 640,
    maxHeight: 320,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    vibrancy: 'ultra-dark',
    visualEffectState: 'active',
    titleBarStyle: 'hidden',
    resizable: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  })

  if (process.env.NODE_ENV === 'development') {
    win.loadURL('http://localhost:5173')
    win.webContents.openDevTools({ mode: 'detach' })
  } else {
    win.loadFile(path.join(__dirname, '../dist/index.html'))
  }
}

app.whenReady().then(createWindow)

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow()
})

ipcMain.on('close-window', () => win && win.close())
ipcMain.on('minimize-window', () => win && win.minimize())
ipcMain.on('toggle-always-on-top', () => {
  if (win) win.setAlwaysOnTop(!win.isAlwaysOnTop())
})
